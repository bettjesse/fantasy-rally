import type { ReactNode } from 'react';
import type { Driver, Manufacturer } from '../../services/teamService';
import { formatPrice, MAX_BUDGET, MAX_DRIVERS, scrollToId } from '../../utils/team';
import LineupCard from './LineupCard';

interface TeamSummaryProps {
  manufacturer?: Manufacturer;
  drivers: Driver[];
  budget: number;
  editable: boolean;
  warning?: string;
  captainId: number | null;
  onSetCaptain: (d: Driver) => void;
  onRemoveDriver: (d: Driver) => void;
  onRemoveManufacturer: () => void;
  children?: ReactNode;
}

const surname = (name: string) => name.split(' ').slice(-1)[0];

const TeamSummary = ({
  manufacturer,
  drivers,
  budget,
  editable,
  warning,
  captainId,
  onSetCaptain,
  onRemoveDriver,
  onRemoveManufacturer,
  children,
}: TeamSummaryProps) => {
  const remaining = MAX_BUDGET - budget;
  const over = remaining < 0;

  return (
    <div className="bg-[#1A1A1A] rounded-lg border border-gray-800 p-5 space-y-5">
      <div>
        <div className="flex items-baseline justify-between">
          <h2 className="text-white text-lg font-bold">Your team</h2>
          <span className={`text-lg font-bold ${over ? 'text-red-400' : 'text-green-400'}`}>
            {over ? `${formatPrice(-remaining)} over budget` : `${formatPrice(remaining)} left`}
          </span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2 mt-2 overflow-hidden">
          <div
            className={`h-full transition-all ${over ? 'bg-red-500' : 'bg-green-500'}`}
            style={{ width: `${Math.min((budget / MAX_BUDGET) * 100, 100)}%` }}
          />
        </div>
        <div className="text-gray-500 text-xs mt-1">
          {formatPrice(budget)} of {formatPrice(MAX_BUDGET)} spent
        </div>
        {warning && (
          <p
            role="alert"
            className="mt-3 rounded-md border border-yellow-500/40 bg-yellow-500/10 p-2 text-yellow-300 text-xs"
          >
            {warning}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-5">
        <section className="flex flex-col">
          <h3 className="text-gray-400 text-xs uppercase tracking-wide mb-2">Constructor</h3>
          <LineupCard
            featured
            title={manufacturer?.name}
            team={manufacturer?.name}
            price={manufacturer?.price}
            emptyLabel={editable ? 'Choose constructor' : 'No constructor'}
            actionLabel={editable ? (manufacturer ? 'Remove' : 'Choose') : undefined}
            actionAriaLabel={manufacturer ? `Remove ${manufacturer.name}` : 'Choose constructor'}
            removable={manufacturer !== undefined}
            onAction={manufacturer ? onRemoveManufacturer : () => scrollToId('step-constructor')}
          />
        </section>

        <section className="flex flex-col">
          <h3 className="text-gray-400 text-xs uppercase tracking-wide mb-2">
            Drivers ({drivers.length}/{MAX_DRIVERS})
            {editable && drivers.length > 0 && (
              <span className="normal-case tracking-normal text-gray-500">
                {' '}
                · tap <span className="text-yellow-300 font-semibold">C</span> to pick your captain (double points)
              </span>
            )}
          </h3>
          <div className="flex-1 grid grid-cols-2 xl:grid-cols-4 gap-3">
            {drivers.map((d) => (
              <LineupCard
                key={d.id}
                title={surname(d.name)}
                team={d.team}
                price={d.price}
                emptyLabel=""
                actionLabel={editable ? 'Remove' : undefined}
                actionAriaLabel={`Remove ${d.name}`}
                removable
                onAction={() => onRemoveDriver(d)}
                captain={captainId === d.id}
                onCaptain={editable ? () => onSetCaptain(d) : undefined}
                captainAriaLabel={`Make ${d.name} captain`}
              />
            ))}
            {Array.from({ length: Math.max(0, MAX_DRIVERS - drivers.length) }, (_, i) => (
              <LineupCard
                key={`empty-${i}`}
                emptyLabel={editable ? 'Add driver' : 'Empty'}
                actionLabel={editable ? 'Add' : undefined}
                actionAriaLabel="Add a driver"
                onAction={() => scrollToId('step-drivers')}
              />
            ))}
          </div>
        </section>
      </div>

      {children}
    </div>
  );
};

export default TeamSummary;
