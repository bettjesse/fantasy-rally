import type { ReactNode } from 'react';
import type { Driver, Manufacturer } from '../../services/teamService';
import { formatPrice, MAX_BUDGET, MAX_DRIVERS, scrollToId } from '../../utils/team';
import { removeButtonClass } from './PickButton';

interface TeamSummaryProps {
  manufacturer?: Manufacturer;
  drivers: Driver[];
  budget: number;
  editable: boolean;
  warning?: string;
  onRemoveDriver: (d: Driver) => void;
  onRemoveManufacturer: () => void;
  children?: ReactNode;
}

const chooseButton =
  'px-3 py-1.5 rounded-md text-sm font-semibold bg-transparent border border-gray-600 text-white hover:border-[#FF3A2F] transition-colors';

const TeamSummary = ({
  manufacturer,
  drivers,
  budget,
  editable,
  warning,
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

      <section>
        <h3 className="text-gray-400 text-xs uppercase tracking-wide mb-2">Constructor</h3>
        {manufacturer ? (
          <div className="flex items-center gap-3 rounded-md border border-green-500/70 bg-green-500/10 p-3">
            <div className="flex-1 min-w-0">
              <div className="text-white font-semibold">{manufacturer.name}</div>
              <div className="text-gray-400 text-xs">{manufacturer.car}</div>
            </div>
            <span className="text-white font-bold">{formatPrice(manufacturer.price)}</span>
            {editable && (
              <div className="flex gap-2">
                <button type="button" onClick={() => scrollToId('step-constructor')} className={chooseButton}>
                  Change
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${manufacturer.name}`}
                  onClick={onRemoveManufacturer}
                  className={removeButtonClass}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-md border border-dashed border-gray-700 p-3">
            <span className="text-gray-500 text-sm">No constructor yet</span>
            {editable && (
              <button type="button" onClick={() => scrollToId('step-constructor')} className={chooseButton}>
                Choose constructor
              </button>
            )}
          </div>
        )}
      </section>

      <section>
        <h3 className="text-gray-400 text-xs uppercase tracking-wide mb-2">
          Drivers ({drivers.length}/{MAX_DRIVERS})
        </h3>
        <ul className="space-y-2">
          {drivers.map((d) => (
            <li
              key={d.id}
              className="flex items-center gap-3 rounded-md border border-green-500/70 bg-green-500/10 p-3"
            >
              <div className="flex-1 min-w-0">
                <div className="text-white font-semibold">{d.name}</div>
                <div className="text-gray-400 text-xs">{d.team}</div>
              </div>
              <span className="text-white font-bold">{formatPrice(d.price)}</span>
              {editable && (
                <button
                  type="button"
                  aria-label={`Remove ${d.name}`}
                  onClick={() => onRemoveDriver(d)}
                  className={removeButtonClass}
                >
                  Remove
                </button>
              )}
            </li>
          ))}
          {Array.from({ length: MAX_DRIVERS - drivers.length }, (_, i) => (
            <li
              key={`empty-${i}`}
              className="flex items-center justify-between rounded-md border border-dashed border-gray-700 p-3"
            >
              <span className="text-gray-500 text-sm">Empty driver slot</span>
              {editable && i === 0 && (
                <button type="button" onClick={() => scrollToId('step-drivers')} className={chooseButton}>
                  Choose drivers
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      {children}
    </div>
  );
};

export default TeamSummary;
