import { useState } from 'react';
import type { Driver, Manufacturer } from '../../services/teamService';
import PickerRow from './PickerRow';

export type PickerTab = 'drivers' | 'constructors';

interface PickerPanelProps {
  activeTab: PickerTab;
  onTabChange: (tab: PickerTab) => void;
  drivers: Driver[];
  manufacturers: Manufacturer[];
  selectedDrivers: number[];
  selectedManufacturer: number | null;
  maxDrivers: number;
  canAffordDriver: (driver: Driver) => boolean;
  canAffordManufacturer: (manufacturer: Manufacturer) => boolean;
  onToggleDriver: (driver: Driver) => void;
  onToggleManufacturer: (manufacturer: Manufacturer) => void;
}

const tabClass = (active: boolean) =>
  `flex-1 px-4 py-4 font-semibold transition-colors ${
    active ? 'text-white border-b-2 border-[#FF3A2F]' : 'text-gray-500 hover:text-gray-300'
  }`;

const PickerPanel = ({
  activeTab,
  onTabChange,
  drivers,
  manufacturers,
  selectedDrivers,
  selectedManufacturer,
  maxDrivers,
  canAffordDriver,
  canAffordManufacturer,
  onToggleDriver,
  onToggleManufacturer,
}: PickerPanelProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const term = searchTerm.toLowerCase();
  const filteredDrivers = drivers.filter(
    (d) => d.name.toLowerCase().includes(term) || d.team.toLowerCase().includes(term),
  );
  const filteredManufacturers = manufacturers.filter((m) => m.name.toLowerCase().includes(term));

  return (
    <div className="bg-[#1A1A1A] rounded-lg border border-gray-800 sticky top-4">
      <div className="flex border-b border-gray-800">
        <button type="button" onClick={() => onTabChange('drivers')} className={tabClass(activeTab === 'drivers')}>
          Drivers
          <div className="flex gap-1 justify-center mt-1">
            {Array.from({ length: maxDrivers }, (_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i < selectedDrivers.length ? 'bg-cyan-500' : 'bg-gray-700'}`} />
            ))}
          </div>
        </button>
        <button type="button" onClick={() => onTabChange('constructors')} className={tabClass(activeTab === 'constructors')}>
          Constructors
          <div className="flex gap-1 justify-center mt-1">
            <div className={`w-2 h-2 rounded-full ${selectedManufacturer ? 'bg-orange-500' : 'bg-gray-700'}`} />
          </div>
        </button>
      </div>

      <div className="p-4 border-b border-gray-800">
        <div className="relative">
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0A0E17] border border-gray-700 rounded-md px-4 py-2 pl-10 text-white focus:outline-none focus:ring-2 focus:ring-[#FF3A2F]"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
          {searchTerm && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="overflow-y-auto" style={{ maxHeight: '600px' }}>
        {activeTab === 'drivers'
          ? filteredDrivers.map((driver) => {
              const isSelected = selectedDrivers.includes(driver.id);
              const slotsFull = selectedDrivers.length >= maxDrivers;
              return (
                <PickerRow
                  key={driver.id}
                  icon="🏎️"
                  name={driver.name}
                  details={`${driver.team || 'No team'} • ${driver.nationality}`}
                  price={driver.price}
                  confirmed={driver.confirmed}
                  isSelected={isSelected}
                  disabled={slotsFull || !canAffordDriver(driver)}
                  accent="cyan"
                  onToggle={() => onToggleDriver(driver)}
                />
              );
            })
          : filteredManufacturers.map((manufacturer) => (
              <PickerRow
                key={manufacturer.id}
                icon="🏭"
                name={manufacturer.name}
                details={manufacturer.car}
                price={manufacturer.price}
                confirmed={manufacturer.confirmed}
                isSelected={selectedManufacturer === manufacturer.id}
                disabled={!canAffordManufacturer(manufacturer)}
                accent="orange"
                onToggle={() => onToggleManufacturer(manufacturer)}
              />
            ))}
      </div>
    </div>
  );
};

export default PickerPanel;
