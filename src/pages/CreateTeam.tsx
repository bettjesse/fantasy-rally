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
import DriverSlot from '../components/team/DriverSlot';
import ConstructorSlot from '../components/team/ConstructorSlot';
import PickerPanel, { type PickerTab } from '../components/team/PickerPanel';

const MAX_DRIVERS = 5;
const MAX_BUDGET = 100;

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
  const [activeTab, setActiveTab] = useState<PickerTab>('drivers');
  const [message, setMessage] = useState<{ text: string; variant: 'error' | 'success' | 'info' } | null>(null);

  const team = existingTeam.data ?? null;
  const isEdit = team !== null;

  // Prefill the picker with the saved team once it loads
  useEffect(() => {
    if (team) {
      setSelectedDrivers(team.team_drivers.map((td) => td.driver_id));
      setSelectedManufacturer(team.manufacturer_id);
    }
  }, [team]);

  const manufacturerPrice = manufacturers.find((m) => m.id === selectedManufacturer)?.price ?? 0;
  const budget = useMemo(
    () => selectedDrivers.reduce((sum, id) => sum + (drivers.find((d) => d.id === id)?.price ?? 0), 0) + manufacturerPrice,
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
  const complete = selectedDrivers.length === MAX_DRIVERS && selectedManufacturer !== null && remaining >= 0;
  const saving = createTeam.isPending || updateTeam.isPending;

  const toggleDriver = (driver: Driver) => {
    setMessage(null);
    setSelectedDrivers((prev) => {
      if (prev.includes(driver.id)) return prev.filter((id) => id !== driver.id);
      if (prev.length >= MAX_DRIVERS || driver.price > remaining) return prev;
      return [...prev, driver.id];
    });
  };

  const toggleManufacturer = (m: Manufacturer) => {
    setMessage(null);
    setSelectedManufacturer((prev) => (prev === m.id ? null : m.price - manufacturerPrice <= remaining ? m.id : prev));
  };

  const handleAutofill = () => {
    if (!selectedManufacturer) {
      setMessage({ text: 'Pick a constructor first, then auto-fill the drivers.', variant: 'info' });
      setActiveTab('constructors');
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
      setMessage({ text: `Pick ${MAX_DRIVERS} drivers and 1 constructor within the ${MAX_BUDGET}M budget.`, variant: 'error' });
      return;
    }
    const input = { rally_id: rallyId, manufacturer_id: selectedManufacturer, driver_ids: selectedDrivers };
    const mutation = isEdit ? updateTeam : createTeam;
    mutation.mutate(input, {
      onSuccess: () => navigate('/my-teams', { state: { saved: rally.data?.name } }),
      onError: (error) => setMessage({ text: error.message, variant: 'error' }),
    });
  };

  return (
    <PageContainer
      title={`${isEdit ? 'Edit' : 'Create'} your team`}
      subtitle={`Round ${rally.data.round}: ${rally.data.name} • ${formatDateRange(rally.data.start_date, rally.data.end_date)}`}
      actions={<LinkButton to={`/rallies/${rallyId}`} variant="secondary">Rally details</LinkButton>}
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

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-3">
              <div>
                <div className="text-gray-400 text-sm">Budget used</div>
                <div className="text-2xl font-bold text-white">
                  ${budget}.0M <span className="text-gray-500 text-base">/ ${MAX_BUDGET}.0M</span>
                </div>
              </div>
              <div className={`text-lg font-semibold ${remaining < 0 ? 'text-red-400' : 'text-green-400'}`}>
                ${remaining}.0M left
              </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all ${remaining < 0 ? 'bg-red-500' : 'bg-gradient-to-r from-green-500 to-cyan-500'}`}
                style={{ width: `${Math.min((budget / MAX_BUDGET) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-gradient-to-b from-[#1A1A1A] to-[#0A0E17] rounded-lg p-8 border border-gray-800">
            <div className="text-center text-gray-400 text-sm uppercase tracking-wide mb-4">Constructor</div>
            <div className="flex justify-center mb-10">
              <ConstructorSlot
                manufacturer={selectedManufacturerObject}
                onAdd={() => setActiveTab('constructors')}
                onRemove={() => open && setSelectedManufacturer(null)}
              />
            </div>
            <div className="text-center text-gray-400 text-sm uppercase tracking-wide mb-4">
              Drivers ({selectedDrivers.length}/{MAX_DRIVERS})
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {Array.from({ length: MAX_DRIVERS }, (_, i) => (
                <DriverSlot
                  key={selectedDriverObjects[i]?.id ?? `empty-${i}`}
                  driver={selectedDriverObjects[i]}
                  onAdd={() => setActiveTab('drivers')}
                  onRemove={(d) => open && toggleDriver(d)}
                />
              ))}
            </div>
          </div>

          {open && (
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={handleSubmit} disabled={saving} className={`${primaryButtonClass} flex-1 py-3`}>
                {saving ? 'Saving...' : isEdit ? 'Save changes' : 'Create team'}
              </button>
              <button type="button" onClick={handleAutofill} disabled={autofill.isPending} className={secondaryButtonClass}>
                {autofill.isPending ? 'Filling...' : 'Auto-fill drivers'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedDrivers([]);
                  setSelectedManufacturer(null);
                  setMessage(null);
                }}
                className={secondaryButtonClass}
              >
                Reset
              </button>
            </div>
          )}
          <p className="text-gray-500 text-sm">
            Scoring is explained on the <Link to="/rules" className="underline hover:text-white">rules page</Link>.
          </p>
        </div>

        <div className="lg:col-span-2">
          {open ? (
            <PickerPanel
              activeTab={activeTab}
              onTabChange={setActiveTab}
              drivers={drivers}
              manufacturers={manufacturers}
              selectedDrivers={selectedDrivers}
              selectedManufacturer={selectedManufacturer}
              maxDrivers={MAX_DRIVERS}
              canAffordDriver={(d) => d.price <= remaining}
              canAffordManufacturer={(m) => m.price - manufacturerPrice <= remaining}
              onToggleDriver={toggleDriver}
              onToggleManufacturer={toggleManufacturer}
            />
          ) : (
            <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800 text-gray-400">
              Selection closed. Results and the leaderboard are on the{' '}
              <Link to={`/rallies/${rallyId}`} className="underline hover:text-white">rally page</Link>.
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
};

export default CreateTeam;
