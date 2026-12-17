import type { Driver, Manufacturer } from '../../services/teamService';
import { formatPrice } from '../../utils/team';
import UnconfirmedBadge from '../common/UnconfirmedBadge';
import PickButton from './PickButton';
import RallyCar from './RallyCar';
import { liveryFor } from '../../utils/livery';

interface ConstructorPickerProps {
  manufacturers: Manufacturer[];
  drivers: Driver[];
  selectedId: number | null;
  remaining: number;
  onSelect: (m: Manufacturer) => void;
  onRemove: () => void;
}

const ConstructorPicker = ({
  manufacturers,
  drivers,
  selectedId,
  remaining,
  onSelect,
  onRemove,
}: ConstructorPickerProps) => {
  const selectedPrice = manufacturers.find((m) => m.id === selectedId)?.price ?? 0;
  const sorted = [...manufacturers].sort((a, b) => b.price - a.price);

  return (
    <ul className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3">
      {sorted.map((m) => {
        const selected = m.id === selectedId;
        const shortfall = m.price - selectedPrice - remaining;
        const teamDrivers = drivers.filter((d) => d.manufacturer_id === m.id).map((d) => d.name);
        return (
          <li
            key={m.id}
            className={`w-64 shrink-0 snap-start flex flex-col gap-3 rounded-lg border p-4 transition-colors ${
              selected ? 'border-green-500/70 bg-green-500/10' : 'border-gray-800 bg-[#1A1A1A]'
            }`}
          >
            <div className="h-24 flex items-center justify-center rounded-md bg-gradient-to-b from-slate-600/40 to-transparent">
              <RallyCar livery={liveryFor(m.name)} team={m.name} className="w-48" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-white font-semibold">{m.name}</span>
                {selected && <span className="text-green-400 text-xs font-semibold">✓ Yours</span>}
                {!m.confirmed && <UnconfirmedBadge />}
              </div>
              <div className="text-gray-400 text-sm">{m.car}</div>
              <div className="text-gray-500 text-xs mt-1">
                {teamDrivers.length > 0
                  ? `Scores from its best 2 drivers: ${teamDrivers.join(', ')}`
                  : 'Drivers not announced yet'}
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="text-white font-bold">{formatPrice(m.price)}</div>
              <PickButton
                text={selectedId ? 'Switch' : 'Select'}
                ariaLabel={selected ? `Remove ${m.name}` : `Select ${m.name}`}
                selected={selected}
                blockedReason={shortfall > 0 ? `Need ${formatPrice(shortfall)} more` : undefined}
                onClick={() => (selected ? onRemove() : onSelect(m))}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default ConstructorPicker;
