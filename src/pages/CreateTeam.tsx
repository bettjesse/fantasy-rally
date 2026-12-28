import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  useAutofillTeam,
  useCreateTeam,
  useDrivers,
  useManufacturers,
  useRally,
  useUpdateTeam,
  useUserTeam,
} from '../hooks/useTeam';
import type { Driver, Manufacturer } from '../services/teamService';
import { formatDateRange, isRallyOpen } from '../utils/rally';
import { primaryButtonClass, secondaryButtonClass } from '../utils/styles';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';
import PageContainer from '../components/common/PageContainer';
import LinkButton from '../components/common/LinkButton';
import TeamSummary from '../components/team/TeamSummary';
import ConstructorPicker from '../components/team/ConstructorPicker';
import DriverPicker from '../components/team/DriverPicker';
import SimulationPanel from '../components/team/SimulationPanel';
import { formatPrice, MAX_BUDGET, MAX_DRIVERS, MAX_PER_TEAM, overTeamLimit, scrollToId, teamCount } from '../utils/team';

const CreateTeam = () => {
  const rallyId = Number(useParams<{ rallyId: string }>().rallyId) || 0;
  const navigate = useNavigate();

  const rally = useRally(rallyId);
  const existingTeam = useUserTeam(rallyId);
  const { data: drivers = [], isLoading: driversLoading } = useDrivers();
  const { data: manufacturers = [], isLoading: manufacturersLoading } = useManufacturers();
  const createTeam = useCreateTeam();
  const updateTeam = useUpdateTeam();
  const autofill = useAutofillTeam();

  const [selectedDrivers, setSelectedDrivers] = useState<number[]>([]);
  const [selectedManufacturer, setSelectedManufacturer] = useState<number | null>(null);
  const [captainId, setCaptainId] = useState<number | null>(null);
  const [message, setMessage] = useState<{
    text: string;
    variant: 'error' | 'success' | 'info';
  } | null>(null);

  const team = existingTeam.data ?? null;
  const isEdit = team !== null;

  // Prefill the picker with the saved team once it loads
  useEffect(() => {
    if (team) {
      setSelectedDrivers(team.team_drivers.map((td) => td.driver_id));
      setSelectedManufacturer(team.manufacturer_id);
      setCaptainId(team.captain_id);
    }
  }, [team]);

  const manufacturerPrice = manufacturers.find((m) => m.id === selectedManufacturer)?.price ?? 0;
  const budget = useMemo(
    () =>
      selectedDrivers.reduce((sum, id) => sum + (drivers.find((d) => d.id === id)?.price ?? 0), 0) + manufacturerPrice,
    [selectedDrivers, drivers, manufacturerPrice],
  );
  const remaining = MAX_BUDGET - budget;

  if (rally.isLoading || existingTeam.isLoading || driversLoading || manufacturersLoading) {
    return <Spinner fullPage message="Loading drivers and constructors..." />;
  }
  if (rally.isError || !rally.data) {
    return (
      <PageContainer title="Rally not found">
        <LinkButton to="/dashboard">Back to the calendar</LinkButton>
      </PageContainer>
    );
  }

  const open = isRallyOpen(rally.data);
  const selectedDriverObjects = selectedDrivers
    .map((id) => drivers.find((d) => d.id === id))
    .filter((d): d is Driver => d !== undefined);
  const selectedManufacturerObject = manufacturers.find((m) => m.id === selectedManufacturer);
  const tooManyFromTeam = overTeamLimit(selectedDriverObjects);
  // A captain who has been removed from the team no longer counts
  const captain = captainId !== null && selectedDrivers.includes(captainId) ? captainId : null;
  const captainName = selectedDriverObjects.find((d) => d.id === captain)?.name;
  const complete =
    selectedDrivers.length === MAX_DRIVERS &&
    selectedManufacturer !== null &&
    captain !== null &&
    remaining >= 0 &&
    !tooManyFromTeam;
  const saving = createTeam.isPending || updateTeam.isPending;

  // Warn when the money left can't fill the empty slots even with the cheapest drivers
  const slotsLeft = MAX_DRIVERS - selectedDrivers.length;
  const cheapestFill = drivers
    .filter((d) => !selectedDrivers.includes(d.id) && teamCount(d, selectedDriverObjects) < MAX_PER_TEAM)
    .map((d) => d.price)
    .sort((a, b) => a - b)
    .slice(0, slotsLeft)
    .reduce((sum, p) => sum + p, 0);
  const stuckWarning =
    slotsLeft > 0 && remaining >= 0 && cheapestFill > remaining
      ? `The cheapest ${slotsLeft === 1 ? 'driver costs' : `${slotsLeft} drivers cost`} ${formatPrice(cheapestFill)} but you have ${formatPrice(remaining)} left. Remove a top driver or pick a cheaper constructor.`
      : undefined;

  const toggleDriver = (driver: Driver) => {
    setMessage(null);
    setSelectedDrivers((prev) => {
      if (prev.includes(driver.id)) return prev.filter((id) => id !== driver.id);
      const picked = drivers.filter((d) => prev.includes(d.id));
      if (prev.length >= MAX_DRIVERS || driver.price > remaining || teamCount(driver, picked) >= MAX_PER_TEAM) return prev;
      return [...prev, driver.id];
    });
  };

  const selectManufacturer = (m: Manufacturer) => {
    setMessage(null);
    if (m.price - manufacturerPrice <= remaining) setSelectedManufacturer(m.id);
  };

  const handleAutofill = () => {
    if (!selectedManufacturer) {
      setMessage({
        text: 'Pick a constructor first, then auto-fill the drivers.',
        variant: 'info',
      });
      scrollToId('step-constructor');
      return;
    }
    autofill.mutate(
      { rallyId, manufacturerId: selectedManufacturer },
      {
        onSuccess: (ids) => setSelectedDrivers(ids),
        onError: (error) => setMessage({ text: error.message, variant: 'error' }),
      },
    );
  };

  const handleSubmit = () => {
    if (!complete || selectedManufacturer === null) {
      setMessage({
        text: `Pick ${MAX_DRIVERS} drivers, a captain and 1 constructor within the ${formatPrice(MAX_BUDGET)} budget.`,
        variant: 'error',
      });
      return;
    }
    const input = {
      rally_id: rallyId,
      manufacturer_id: selectedManufacturer,
      driver_ids: selectedDrivers,
      captain_id: captain,
    };
    const mutation = isEdit ? updateTeam : createTeam;
    mutation.mutate(input, {
      onSuccess: () => navigate('/my-teams', { state: { saved: rally.data?.name } }),
      onError: (error) => setMessage({ text: error.message, variant: 'error' }),
    });
  };

  return (
    <PageContainer
      wide
      title={`${isEdit ? 'Edit' : 'Create'} your team`}
      subtitle={`Round ${rally.data.round}: ${rally.data.name} • ${formatDateRange(rally.data.start_date, rally.data.end_date)}`}
      actions={
        <LinkButton to={`/rallies/${rallyId}`} variant="secondary">
          Rally details
        </LinkButton>
      }
    >
      {!open && (
        <div className="mb-6">
          <ErrorMessage
            variant="info"
            message="This rally has started, so team selection is locked. You can still view your team and the leaderboard."
          />
        </div>
      )}
      {message && (
        <div className="mb-6">
          <ErrorMessage message={message.text} variant={message.variant} />
        </div>
      )}

      <div className="space-y-10 pb-24">
        <div>
          <div>
            <TeamSummary
              manufacturer={selectedManufacturerObject}
              drivers={selectedDriverObjects}
              budget={budget}
              editable={open}
              warning={open ? stuckWarning : undefined}
              captainId={captain}
              onSetCaptain={(d) => {
                setMessage(null);
                setCaptainId(d.id);
              }}
              onRemoveDriver={toggleDriver}
              onRemoveManufacturer={() => setSelectedManufacturer(null)}
            >
              {open && (
                <div className="space-y-2 sm:max-w-md sm:ml-auto">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={saving || !complete}
                    className={`${primaryButtonClass} w-full py-3`}
                  >
                    {saving ? 'Saving...' : isEdit ? 'Save changes' : 'Create team'}
                  </button>
                  {!complete && (
                    <p className="text-gray-500 text-xs text-center">
                      {selectedDrivers.length > MAX_DRIVERS
                        ? `Teams now have ${MAX_DRIVERS} drivers: remove ${selectedDrivers.length - MAX_DRIVERS}.`
                        : remaining < 0
                        ? 'Remove someone to get back under budget.'
                        : tooManyFromTeam
                        ? `Max ${MAX_PER_TEAM} drivers from the same team: swap one out.`
                        : `Still to pick: ${[
                            selectedManufacturer === null ? '1 constructor' : '',
                            selectedDrivers.length < MAX_DRIVERS
                              ? `${MAX_DRIVERS - selectedDrivers.length} driver(s)`
                              : '',
                            captain === null ? 'a captain' : '',
                          ]
                            .filter(Boolean)
                            .join(', ')
                            .replace(/, ([^,]*)$/, ' and $1')}`}
                    </p>
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleAutofill}
                      disabled={autofill.isPending}
                      className={`${secondaryButtonClass} flex-1`}
                    >
                      {autofill.isPending ? 'Filling...' : 'Auto-fill drivers'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDrivers([]);
                        setSelectedManufacturer(null);
                        setCaptainId(null);
                        setMessage(null);
                      }}
                      className={secondaryButtonClass}
                    >
                      Clear all
                    </button>
                  </div>
                </div>
              )}
            </TeamSummary>
            <p className="text-gray-500 text-sm mt-3">
              Scoring is explained on the{' '}
              <Link to="/rules" className="underline hover:text-white">
                rules page
              </Link>
              .
            </p>
          </div>
        </div>

        {selectedManufacturerObject && selectedDrivers.length === MAX_DRIVERS && (
          <SimulationPanel
            key={`${selectedManufacturerObject.id}-${selectedDrivers.join(',')}-${captain ?? ''}`}
            rallyId={rallyId}
            rallyName={rally.data.name}
            manufacturerId={selectedManufacturerObject.id}
            manufacturerName={selectedManufacturerObject.name}
            driverIds={selectedDrivers}
            captainId={captain}
            drivers={drivers}
          />
        )}

        <div>
          {open ? (
            <div className="space-y-10">
              <section id="step-constructor" className="scroll-mt-4">
                <h2 className="text-white text-xl font-bold">1. Choose a constructor</h2>
                <p className="text-gray-400 text-sm mb-4">
                  Your constructor scores the points of its best 2 drivers, whether or not they're in your team.
                </p>
                <ConstructorPicker
                  manufacturers={manufacturers}
                  drivers={drivers}
                  selectedId={selectedManufacturer}
                  remaining={remaining}
                  onSelect={selectManufacturer}
                  onRemove={() => setSelectedManufacturer(null)}
                />
              </section>

              <section id="step-drivers" className="scroll-mt-4">
                <h2 className="text-white text-xl font-bold">
                  2. Choose {MAX_DRIVERS} drivers{' '}
                  <span className="text-gray-400 text-base font-normal">
                    ({selectedDrivers.length}/{MAX_DRIVERS} picked)
                  </span>
                </h2>
                <p className="text-gray-400 text-sm mb-4">
                  You can't afford all the top drivers: mix a few stars with cheaper picks. Max {MAX_PER_TEAM} drivers
                  from the same team.
                </p>
                <DriverPicker
                  drivers={drivers}
                  selectedIds={selectedDrivers}
                  selectedDrivers={selectedDriverObjects}
                  selectedManufacturerId={selectedManufacturer}
                  remaining={remaining}
                  onToggle={toggleDriver}
                />
              </section>
            </div>
          ) : (
            <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800 text-gray-400">
              Selection closed. Results and the leaderboard are on the{' '}
              <Link to={`/rallies/${rallyId}`} className="underline hover:text-white">
                rally page
              </Link>
              .
            </div>
          )}
        </div>
      </div>

      {open && (
        <div className="fixed bottom-0 inset-x-0 z-20 bg-[#1A1A1A] border-t border-gray-800 px-4 py-3 flex items-center gap-3">
          <div className="flex-1 text-sm">
            <div className={remaining < 0 ? 'text-red-400 font-semibold' : 'text-green-400 font-semibold'}>
              {remaining < 0 ? `${formatPrice(-remaining)} over budget` : `${formatPrice(remaining)} left`}
            </div>
            <div className="text-gray-400 text-xs">
              {selectedDrivers.length}/{MAX_DRIVERS} drivers ·{' '}
              {selectedManufacturerObject ? selectedManufacturerObject.name : 'no constructor'} ·{' '}
              {captainName ? `captain ${captainName.split(' ').slice(-1)[0]}` : 'no captain'}
            </div>
            {stuckWarning && (
              <div className="text-yellow-300 text-xs">Not enough left for {slotsLeft} more driver(s)</div>
            )}
          </div>
          <button type="button" onClick={handleSubmit} disabled={saving || !complete} className={primaryButtonClass}>
            {saving ? 'Saving...' : isEdit ? 'Save' : 'Create team'}
          </button>
        </div>
      )}
    </PageContainer>
  );
};

export default CreateTeam;
