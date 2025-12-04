import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDrivers, useManufacturers, useCreateTeam } from '../hooks/useTeam';

const MAX_DRIVERS = 5;
const MAX_BUDGET = 100;

const CreateTeam: React.FC = () => {
  const { rallyId } = useParams<{ rallyId: string }>();
  const navigate = useNavigate();
  
  const { data: drivers, isLoading: driversLoading } = useDrivers();
  const { data: manufacturers, isLoading: manufLoading } = useManufacturers();
  const { mutate: createTeam, isPending } = useCreateTeam();

  const [selectedDrivers, setSelectedDrivers] = useState<number[]>([]);
  const [selectedManufacturer, setSelectedManufacturer] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'drivers' | 'manufacturers'>('drivers');
  const [searchQuery, setSearchQuery] = useState('');

  // Debug: Log state changes
  React.useEffect(() => {
    console.log('Selected drivers updated:', selectedDrivers);
  }, [selectedDrivers]);

  React.useEffect(() => {
    console.log('Selected manufacturer updated:', selectedManufacturer);
  }, [selectedManufacturer]);

  // Calculate total budget used
  const calculateBudget = () => {
    let total = 0;
    if (selectedManufacturer) {
      const manuf = manufacturers?.find(m => m.id === selectedManufacturer);
      total += manuf?.price || 0;
    }
    selectedDrivers.forEach(driverId => {
      const driver = drivers?.find(d => d.id === driverId);
      total += driver?.price || 0;
    });
    return total;
  };

  const budget = calculateBudget();
  const remainingBudget = MAX_BUDGET - budget;
  const budgetPercentage = (budget / MAX_BUDGET) * 100;

  const toggleDriver = (driverId: number, price: number) => {
    if (selectedDrivers.includes(driverId)) {
      // Removing: always allow
      console.log('Removing driver:', driverId, 'Current drivers:', selectedDrivers);
      setSelectedDrivers(prev => {
        const updated = prev.filter(id => id !== driverId);
        console.log('Updated drivers after removal:', updated);
        return updated;
      });
    } else {
      // Adding: check budget and slots
      console.log('Adding driver:', driverId, 'Current budget:', budget, 'Price:', price);
      if (selectedDrivers.length < MAX_DRIVERS && budget + price <= MAX_BUDGET) {
        setSelectedDrivers(prev => [...prev, driverId]);
      } else {
        console.log('Cannot add driver - slots or budget exceeded');
      }
    }
  };

  const selectManufacturer = (manufId: number) => {
    setSelectedManufacturer(manufId);
  };

  const removeManufacturer = () => {
    setSelectedManufacturer(null);
  };

  const handleSubmit = () => {
    if (!rallyId || !selectedManufacturer || selectedDrivers.length !== MAX_DRIVERS) {
      return;
    }

    createTeam({
      rally_id: parseInt(rallyId),
      manufacturer_id: selectedManufacturer,
      driver_ids: selectedDrivers,
    }, {
      onSuccess: () => {
        navigate('/my-teams');
      },
    });
  };

  const canSubmit = selectedDrivers.length === MAX_DRIVERS && selectedManufacturer && remainingBudget >= 0;

  // Filter drivers based on search
  const filteredDrivers = drivers?.filter(driver => 
    driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    driver.team.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredManufacturers = manufacturers?.filter(manuf =>
    manuf.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (driversLoading || manufLoading) {
    return (
      <div className="min-h-screen bg-[#0A0E17] flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0E17]">
      <div className="flex h-screen">
        {/* LEFT SIDE - Selected Team */}
        <div className="w-[45%] bg-[#0F1419] p-8 overflow-y-auto border-r border-gray-800">
          {/* Budget Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-gray-400 text-sm mb-1">Cost Cap:</div>
                <div className="text-4xl font-bold text-white">${budget.toFixed(1)}M</div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setSelectedDrivers([]);
                    setSelectedManufacturer(null);
                  }}
                  className="px-6 py-2 border border-gray-700 text-white rounded-md hover:bg-gray-800 transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit || isPending}
                  className={`px-8 py-2 rounded-md font-semibold transition-colors ${
                    canSubmit
                      ? 'bg-[#FF3A2F] text-white hover:bg-[#E6342A]'
                      : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isPending ? 'Creating...' : 'Continue'}
                </button>
              </div>
            </div>
            
            {/* Budget Bar */}
            <div className="relative w-full bg-gray-800 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  budgetPercentage > 100 ? 'bg-red-500' : 'bg-[#FF3A2F]'
                }`}
                style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
              />
            </div>
            {remainingBudget < 0 && (
              <div className="text-red-500 text-sm mt-2">Over budget by ${Math.abs(remainingBudget).toFixed(1)}M</div>
            )}
          </div>

          {/* Selected Drivers */}
          <div className="mb-8">
            <h3 className="text-white text-xl font-bold mb-4">
              Drivers <span className="text-gray-500">({selectedDrivers.length}/{MAX_DRIVERS})</span>
            </h3>
            <div className="space-y-3">
              {[...Array(MAX_DRIVERS)].map((_, index) => {
                const driverId = selectedDrivers[index];
                const driver = drivers?.find(d => d.id === driverId);

                if (!driver) {
                  return (
                    <div
                      key={`empty-slot-${index}`}
                      className="flex items-center justify-between p-4 bg-[#1A1A1A] rounded-lg border border-dashed border-gray-700"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-gray-600 text-xl">
                          +
                        </div>
                        <div className="text-gray-600">Add Driver</div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={`driver-${driver.id}-${index}`}
                    className="relative flex items-center justify-between p-4 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-lg border border-cyan-500/30 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <div className="text-white font-semibold">{driver.name}</div>
                        <div className="text-gray-400 text-sm">{driver.team}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-white font-bold">${driver.price}M</div>
                      <button
                        onClick={() => toggleDriver(driver.id, driver.price)}
                        className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Manufacturer */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Constructors</h3>
            {selectedManufacturer ? (
              <div className="relative flex items-center justify-between p-4 bg-gradient-to-r from-orange-500/10 to-transparent rounded-lg border border-orange-500/30">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                    M
                  </div>
                  <div>
                    <div className="text-white font-semibold">
                      {manufacturers?.find(m => m.id === selectedManufacturer)?.name}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-white font-bold">
                    ${manufacturers?.find(m => m.id === selectedManufacturer)?.price}M
                  </div>
                  <button
                    onClick={removeManufacturer}
                    className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center"
                  >
                    ×
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between p-4 bg-[#1A1A1A] rounded-lg border border-dashed border-gray-700">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-gray-600 text-xl">
                    +
                  </div>
                  <div className="text-gray-600">Add Constructor</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE - Available Drivers/Manufacturers */}
        <div className="flex-1 bg-[#0A0E17] overflow-hidden flex flex-col">
          {/* Search and Tabs */}
          <div className="p-6 border-b border-gray-800">
            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setActiveTab('drivers')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                  activeTab === 'drivers'
                    ? 'bg-[#FF3A2F] text-white'
                    : 'bg-[#1A1A1A] text-gray-400 hover:text-white'
                }`}
              >
                Drivers
              </button>
              <button
                onClick={() => setActiveTab('manufacturers')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                  activeTab === 'manufacturers'
                    ? 'bg-[#FF3A2F] text-white'
                    : 'bg-[#1A1A1A] text-gray-400 hover:text-white'
                }`}
              >
                Constructors
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-3 pl-12 text-white placeholder-gray-500 focus:outline-none focus:border-[#FF3A2F]"
              />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'drivers' ? (
              <div className="space-y-3">
                {filteredDrivers?.map((driver) => {
                  const isSelected = selectedDrivers.includes(driver.id);
                  const canAfford = budget + driver.price <= MAX_BUDGET || isSelected;
                  const canAdd = selectedDrivers.length < MAX_DRIVERS || isSelected;

                  return (
                    <div
                      key={driver.id}
                      className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                        isSelected
                          ? 'bg-cyan-500/10 border-cyan-500/50'
                          : 'bg-[#1A1A1A] border-gray-800 hover:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className={`w-16 h-16 rounded-lg flex items-center justify-center font-bold text-xl ${
                          isSelected ? 'bg-cyan-500 text-white' : 'bg-gray-800 text-gray-400'
                        }`}>
                          {driver.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-semibold text-lg">{driver.name}</div>
                          <div className="text-gray-400 text-sm">{driver.team}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="text-white font-bold text-xl">${driver.price}M</div>
                          {!canAfford && !isSelected && (
                            <div className="text-red-400 text-xs">Over budget</div>
                          )}
                        </div>
                        <button
                          onClick={() => toggleDriver(driver.id, driver.price)}
                          disabled={(!canAfford || !canAdd) && !isSelected}
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-2xl transition-all ${
                            isSelected
                              ? 'bg-red-500 text-white hover:bg-red-600'
                              : canAfford && canAdd
                              ? 'bg-[#FF3A2F] text-white hover:bg-[#E6342A]'
                              : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                          }`}
                        >
                          {isSelected ? '×' : '+'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredManufacturers?.map((manuf) => {
                  const isSelected = selectedManufacturer === manuf.id;
                  const canAfford = budget + manuf.price <= MAX_BUDGET || isSelected;

                  return (
                    <div
                      key={manuf.id}
                      className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                        isSelected
                          ? 'bg-orange-500/10 border-orange-500/50'
                          : 'bg-[#1A1A1A] border-gray-800 hover:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className={`w-16 h-16 rounded-lg flex items-center justify-center font-bold text-xl ${
                          isSelected ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-400'
                        }`}>
                          {manuf.name.split(' ')[0].substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-semibold text-lg">{manuf.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="text-white font-bold text-xl">${manuf.price}M</div>
                          {!canAfford && !isSelected && (
                            <div className="text-red-400 text-xs">Over budget</div>
                          )}
                        </div>
                        <button
                          onClick={() => isSelected ? removeManufacturer() : selectManufacturer(manuf.id)}
                          disabled={!canAfford && !isSelected}
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-2xl transition-all ${
                            isSelected
                              ? 'bg-red-500 text-white hover:bg-red-600'
                              : canAfford
                              ? 'bg-[#FF3A2F] text-white hover:bg-[#E6342A]'
                              : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                          }`}
                        >
                          {isSelected ? '×' : '+'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTeam;
