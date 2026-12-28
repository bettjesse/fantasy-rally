import { useState } from 'react';
import type { Driver } from '../../services/teamService';
import { formatPrice, MAX_DRIVERS, MAX_PER_TEAM, teamCount } from '../../utils/team';
import { inputClass } from '../../utils/styles';
import UnconfirmedBadge from '../common/UnconfirmedBadge';
import PickButton from './PickButton';
import RallyCar from './RallyCar';
import { liveryFor } from '../../utils/livery';

type Sort = 'price-desc' | 'price-asc' | 'name';

const sorters: Record<Sort, (a: Driver, b: Driver) => number> = {
  'price-desc': (a, b) => b.price - a.price,
  'price-asc': (a, b) => a.price - b.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

interface DriverPickerProps {
  drivers: Driver[];
  selectedIds: number[];
  selectedDrivers: Driver[];
  selectedManufacturerId: number | null;
  remaining: number;
  onToggle: (d: Driver) => void;
}

const DriverPicker = ({
  drivers,
  selectedIds,
  selectedDrivers,
  selectedManufacturerId,
  remaining,
  onToggle,
}: DriverPickerProps) => {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<Sort>('price-desc');
  const term = search.toLowerCase();
  const full = selectedIds.length >= MAX_DRIVERS;
  const shown = drivers
    .filter((d) => d.name.toLowerCase().includes(term) || d.team.toLowerCase().includes(term))
    .sort(sorters[sort])
    .sort((a, b) => Number(selectedIds.includes(b.id)) - Number(selectedIds.includes(a.id)));

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-3">
        <input
          type="search"
          placeholder="Search driver or team"
          aria-label="Search drivers"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`${inputClass} flex-1 min-w-40`}
        />
        <select
          aria-label="Sort drivers"
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className={inputClass}
        >
          <option value="price-desc">Price: high to low</option>
          <option value="price-asc">Price: low to high</option>
          <option value="name">Name</option>
        </select>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-3">
        {shown.map((d) => {
          const selected = selectedIds.includes(d.id);
          let blocked: string | undefined;
          if (full) blocked = `${MAX_DRIVERS} drivers picked`;
          else if (teamCount(d, selectedDrivers) >= MAX_PER_TEAM) blocked = `${MAX_PER_TEAM} ${d.team} drivers picked`;
          else if (d.price > remaining) blocked = `Need ${formatPrice(d.price - remaining)} more`;
          return (
            <li
              key={d.id}
              className={`flex items-center gap-4 rounded-lg border p-3 transition-colors ${
                selected ? 'border-green-500/70 bg-green-500/10' : 'border-gray-800 bg-[#1A1A1A]'
              }`}
            >
              <RallyCar livery={liveryFor(d.team)} team={d.team} className="w-16 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-white font-semibold">{d.name}</span>
                  {!d.confirmed && <UnconfirmedBadge />}
                  {selected && <span className="text-green-400 text-xs font-semibold">✓ In your team</span>}
                </div>
                <div className="text-gray-400 text-sm">
                  {d.team || 'No team'} · {d.nationality}
                </div>
                {selectedManufacturerId !== null && d.manufacturer_id === selectedManufacturerId && (
                  <div className="text-gray-300 text-xs mt-1">Drives for your constructor</div>
                )}
              </div>
              <div className="text-right shrink-0 space-y-2">
                <div className="text-white font-bold whitespace-nowrap">
                  {formatPrice(d.price)}
                  {d.price_change !== 0 && (
                    <span
                      className={`ml-1 text-xs ${d.price_change > 0 ? 'text-green-400' : 'text-red-400'}`}
                      title="Price change after the last rally"
                    >
                      {d.price_change > 0 ? `▲${d.price_change}` : `▼${-d.price_change}`}
                    </span>
                  )}
                </div>
                <PickButton
                  text="Add"
                  ariaLabel={selected ? `Remove ${d.name}` : `Add ${d.name}`}
                  selected={selected}
                  blockedReason={blocked}
                  onClick={() => onToggle(d)}
                />
              </div>
            </li>
          );
        })}
        {shown.length === 0 && <li className="col-span-full text-gray-500 text-sm p-3">No drivers match “{search}”.</li>}
      </ul>
    </div>
  );
};

export default DriverPicker;
