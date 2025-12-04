import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDrivers, useManufacturers, useCreateTeam } from '../hooks/useTeam';
import type { Driver } from '../services/teamService';

const MAX_DRIVERS = 5;
const MAX_BUDGET = 100;

const CreateTeam: React.FC = () => {
  const { rallyId } = useParams<{ rallyId: string }>();
  const navigate = useNavigate();
  
  const [selectedDrivers, setSelectedDrivers] = useState<number[]>([]);
  const [selectedManufacturer, setSelectedManufacturer] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'drivers' | 'constructors'>('drivers');
  const [searchTerm, setSearchTerm] = useState('');

  const { data: drivers = [], isLoading: driversLoading } = useDrivers();
  const { data: manufacturers = [], isLoading: manufacturersLoading } = useManufacturers();
  const createTeamMutation = useCreateTeam();

  // Calculate budget used
  const budget = useMemo(() => {
    const driversTotal = selectedDrivers.reduce((sum, driverId) => {
      const driver = drivers.find(d => d.id === driverId);
      return sum + (driver?.price || 0);
    }, 0);
    const manufacturerPrice = manufacturers.find(m => m.id === selectedManufacturer)?.price || 0;
    return driversTotal + manufacturerPrice;
  }, [selectedDrivers, selectedManufacturer, drivers, manufacturers]);

  const remainingBudget = MAX_BUDGET - budget;
  const isOverBudget = budget > MAX_BUDGET;

  // Debug logging
  useEffect(() => {
    console.log('Selected Drivers:', selectedDrivers);
  }, [selectedDrivers]);

  useEffect(() => {
    console.log('Selected Manufacturer:', selectedManufacturer);
  }, [selectedManufacturer]);

  const toggleDriver = (driverId: number, price: number) => {
    setSelectedDrivers(prev => {
      if (prev.includes(driverId)) {
        // Removing: always allow
        console.log('Removing driver:', driverId);
        return prev.filter(id => id !== driverId);
      } else {
        // Adding: check budget and slots
        console.log('Adding driver:', driverId, 'Price:', price, 'Current budget:', budget);
        if (prev.length < MAX_DRIVERS && budget + price <= MAX_BUDGET) {
          return [...prev, driverId];
        } else {
          console.log('Cannot add driver - slots full or over budget');
        }
        return prev;
      }
    });
  };

  const toggleManufacturer = (manufacturerId: number, price: number) => {
    setSelectedManufacturer(prev => {
      if (prev === manufacturerId) {
        return null;
      } else {
        if (budget - (manufacturers.find(m => m.id === prev)?.price || 0) + price <= MAX_BUDGET) {
          return manufacturerId;
        }
        return prev;
      }
    });
  };

  const handleReset = () => {
    setSelectedDrivers([]);
    setSelectedManufacturer(null);
    setSearchTerm('');
  };

  const handleSubmit = () => {
    if (!rallyId || selectedDrivers.length !== MAX_DRIVERS || !selectedManufacturer || isOverBudget) {
      alert('Please complete your team: 5 drivers and 1 constructor within budget!');
      return;
    }

    createTeamMutation.mutate(
      {
        rally_id: parseInt(rallyId),
        manufacturer_id: selectedManufacturer,
        driver_ids: selectedDrivers,
      },
      {
        onSuccess: () => {
          alert('Team created successfully!');
          navigate('/my-teams');
        },
        onError: (error: any) => {
          alert(`Failed to create team: ${error.message}`);
        },
      }
    );
  };

  // Filter and search
  const filteredDrivers = drivers.filter(driver =>
    driver.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredManufacturers = manufacturers.filter(mfr =>
    mfr.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get selected items
  const selectedDriverObjects = selectedDrivers.map(id => drivers.find(d => d.id === id)).filter(Boolean) as Driver[];
  const selectedManufacturerObject = manufacturers.find(m => m.id === selectedManufacturer);

  if (driversLoading || manufacturersLoading) {
    return (
      <div className="min-h-screen bg-[#0A0E17] flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0E17] py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Create Your Team</h1>
          <p className="text-gray-400">Build your dream WRC fantasy team</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* LEFT SIDE - Team Formation (3/5 width) */}
          <div className="lg:col-span-3">
            <div className="bg-[#1A1A1A] rounded-lg p-6 border border-gray-800">
              {/* Budget Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-gray-400 text-sm">Cost Cap:</span>
                    <span className="text-white text-2xl font-bold ml-2">${budget}.0M</span>
                    <span className="text-gray-500 text-lg">/${MAX_BUDGET}.0M</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleReset}
                      className="px-4 py-2 text-gray-400 hover:text-white transition-colors font-semibold"
                    >
                      Reset
                    </button>
                    <button
                      className="px-6 py-2 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2"
                    >
                      <span>✨</span> Auto fill
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={selectedDrivers.length !== MAX_DRIVERS || !selectedManufacturer || isOverBudget || createTeamMutation.isPending}
                      className="px-6 py-2 bg-[#FF3A2F] text-white rounded-full font-semibold hover:bg-[#E6342A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {createTeamMutation.isPending ? 'Creating...' : 'Continue'}
                    </button>
                  </div>
                </div>
                {/* Budget Progress Bar */}
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isOverBudget ? 'bg-red-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min((budget / MAX_BUDGET) * 100, 100)}%` }}
                  />
                </div>
                {isOverBudget && (
                  <p className="text-red-400 text-sm mt-2">⚠️ Over budget by ${budget - MAX_BUDGET}.0M</p>
                )}
                <p className="text-gray-500 text-sm mt-1">
                  Remaining: ${remainingBudget >= 0 ? remainingBudget : 0}.0M
                </p>
              </div>

              {/* Formation Layout - Tactical Shape */}
              <div className="relative" style={{ minHeight: '600px' }}>
                {/* Background pitch/field effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#1a3a1a]/20 to-transparent rounded-lg" />
                
                {/* Constructor at bottom - Full width */}
                <div className="relative mb-8">
                  <div className="flex justify-center">
                    {selectedManufacturerObject ? (
                      <div className="relative group">
                        <div className="w-48 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 border-2 border-orange-400 shadow-lg shadow-orange-500/50">
                          <button
                            onClick={() => setSelectedManufacturer(null)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold hover:bg-red-600 transition-colors z-10"
                          >
                            ×
                          </button>
                          <div className="flex flex-col items-center justify-center h-full">
                            <div className="text-white font-bold text-lg mb-1">
                              {selectedManufacturerObject.name}
                            </div>
                            <div className="text-orange-200 text-sm font-semibold">
                              ${selectedManufacturerObject.price}.0M
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setActiveTab('constructors')}
                        className="w-48 h-24 border-2 border-dashed border-gray-700 rounded-lg hover:border-orange-500 transition-colors flex flex-col items-center justify-center group"
                      >
                        <div className="text-4xl text-gray-600 group-hover:text-orange-500 mb-1">+</div>
                        <div className="text-gray-500 group-hover:text-orange-400 text-sm font-semibold">
                          Add Constructor
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                {/* Drivers Formation - Triangle/Cone Shape */}
                <div className="space-y-6">
                  {/* Bottom Row - 3 drivers */}
                  <div className="flex justify-center gap-4">
                    {[0, 1, 2].map((index) => {
                      const driver = selectedDriverObjects[index];
                      return (
                        <div key={`driver-${driver?.id || 'empty'}-${index}`} className="relative">
                          {driver ? (
                            <div className="relative group">
                              <div className="w-32 h-40 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg p-3 border-2 border-cyan-400 shadow-lg shadow-cyan-500/50">
                                <button
                                  onClick={() => toggleDriver(driver.id, driver.price)}
                                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold hover:bg-red-600 transition-colors z-10"
                                >
                                  ×
                                </button>
                                <div className="flex flex-col items-center justify-between h-full">
                                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2">
                                    <span className="text-2xl">🏎️</span>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-white font-bold text-sm mb-1 leading-tight">
                                      {driver.name}
                                    </div>
                                    <div className="text-cyan-200 text-xs font-semibold">
                                      ${driver.price}.0M
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setActiveTab('drivers')}
                              className="w-32 h-40 border-2 border-dashed border-gray-700 rounded-lg hover:border-cyan-500 transition-colors flex flex-col items-center justify-center group"
                            >
                              <div className="text-3xl text-gray-600 group-hover:text-cyan-500 mb-2">+</div>
                              <div className="text-gray-500 group-hover:text-cyan-400 text-xs font-semibold text-center px-2">
                                Add Driver
                              </div>
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Top Row - 2 drivers (centered) */}
                  <div className="flex justify-center gap-4">
                    {[3, 4].map((index) => {
                      const driver = selectedDriverObjects[index];
                      return (
                        <div key={`driver-${driver?.id || 'empty'}-${index}`} className="relative">
                          {driver ? (
                            <div className="relative group">
                              <div className="w-32 h-40 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg p-3 border-2 border-cyan-400 shadow-lg shadow-cyan-500/50">
                                <button
                                  onClick={() => toggleDriver(driver.id, driver.price)}
                                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold hover:bg-red-600 transition-colors z-10"
                                >
                                  ×
                                </button>
                                <div className="flex flex-col items-center justify-between h-full">
                                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2">
                                    <span className="text-2xl">🏎️</span>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-white font-bold text-sm mb-1 leading-tight">
                                      {driver.name}
                                    </div>
                                    <div className="text-cyan-200 text-xs font-semibold">
                                      ${driver.price}.0M
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setActiveTab('drivers')}
                              className="w-32 h-40 border-2 border-dashed border-gray-700 rounded-lg hover:border-cyan-500 transition-colors flex flex-col items-center justify-center group"
                            >
                              <div className="text-3xl text-gray-600 group-hover:text-cyan-500 mb-2">+</div>
                              <div className="text-gray-500 group-hover:text-cyan-400 text-xs font-semibold text-center px-2">
                                Add Driver
                              </div>
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Team Stats */}
                <div className="mt-8 pt-6 border-t border-gray-800">
                  <div className="flex justify-between text-sm">
                    <div>
                      <span className="text-gray-400">Drivers:</span>
                      <span className="text-white ml-2 font-semibold">{selectedDrivers.length}/5</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Constructor:</span>
                      <span className="text-white ml-2 font-semibold">{selectedManufacturer ? '1/1' : '0/1'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Available Drivers/Constructors (2/5 width) */}
          <div className="lg:col-span-2">
            <div className="bg-[#1A1A1A] rounded-lg border border-gray-800 sticky top-4">
              {/* Tabs */}
              <div className="flex border-b border-gray-800">
                <button
                  onClick={() => setActiveTab('drivers')}
                  className={`flex-1 px-4 py-4 font-semibold transition-colors ${
                    activeTab === 'drivers'
                      ? 'text-white border-b-2 border-[#FF3A2F]'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Drivers
                  <div className="flex gap-1 justify-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i < selectedDrivers.length ? 'bg-cyan-500' : 'bg-gray-700'
                        }`}
                      />
                    ))}
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('constructors')}
                  className={`flex-1 px-4 py-4 font-semibold transition-colors ${
                    activeTab === 'constructors'
                      ? 'text-white border-b-2 border-[#FF3A2F]'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Constructors
                  <div className="flex gap-1 justify-center mt-1">
                    <div className={`w-2 h-2 rounded-full ${selectedManufacturer ? 'bg-orange-500' : 'bg-gray-700'}`} />
                  </div>
                </button>
              </div>

              {/* Search Bar */}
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
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                    >
                      ×
                    </button>
                  )}
                </div>
                <div className="flex gap-2 mt-3 text-xs">
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500">Sort by:</span>
                  </div>
                  <button className="text-gray-400 hover:text-white">% Picked</button>
                  <button className="text-gray-400 hover:text-white">Season Pts</button>
                  <button className="text-white">Value</button>
                </div>
              </div>

              {/* List */}
              <div className="overflow-y-auto" style={{ maxHeight: '600px' }}>
                {activeTab === 'drivers' ? (
                  <div>
                    {filteredDrivers.map((driver) => {
                      const isSelected = selectedDrivers.includes(driver.id);
                      const canAfford = budget + driver.price <= MAX_BUDGET || isSelected;
                      const slotsFull = selectedDrivers.length >= MAX_DRIVERS && !isSelected;

                      return (
                        <div
                          key={driver.id}
                          className={`p-4 border-b border-gray-800 hover:bg-[#0A0E17] transition-colors ${
                            isSelected ? 'bg-cyan-500/10' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 flex-1">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                                isSelected ? 'bg-cyan-500' : 'bg-gray-700'
                              }`}>
                                🏎️
                              </div>
                              <div className="flex-1">
                                <div className="text-white font-semibold">{driver.name}</div>
                                <div className="text-gray-400 text-xs">{driver.team}</div>
                                <div className="text-gray-500 text-xs mt-1">
                                  <span className="mr-3">23% picked</span>
                                  <span>678 Pts</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right ml-4">
                              <div className="text-white font-bold text-lg">${driver.price}.0M</div>
                              <button
                                onClick={() => toggleDriver(driver.id, driver.price)}
                                disabled={(!canAfford || slotsFull) && !isSelected}
                                className={`mt-2 w-8 h-8 rounded-full font-bold transition-colors ${
                                  isSelected
                                    ? 'bg-red-500 text-white hover:bg-red-600'
                                    : 'bg-white text-black hover:bg-gray-200 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed'
                                }`}
                              >
                                {isSelected ? '×' : '+'}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div>
                    {filteredManufacturers.map((manufacturer) => {
                      const isSelected = selectedManufacturer === manufacturer.id;
                      const currentMfrPrice = selectedManufacturer
                        ? manufacturers.find(m => m.id === selectedManufacturer)?.price || 0
                        : 0;
                      const canAfford = budget - currentMfrPrice + manufacturer.price <= MAX_BUDGET || isSelected;

                      return (
                        <div
                          key={manufacturer.id}
                          className={`p-4 border-b border-gray-800 hover:bg-[#0A0E17] transition-colors ${
                            isSelected ? 'bg-orange-500/10' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 flex-1">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                                isSelected ? 'bg-orange-500' : 'bg-gray-700'
                              }`}>
                                🏭
                              </div>
                              <div className="flex-1">
                                <div className="text-white font-semibold">{manufacturer.name}</div>
                                <div className="text-gray-500 text-xs mt-1">
                                  <span className="mr-3">45% picked</span>
                                  <span>892 Pts</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right ml-4">
                              <div className="text-white font-bold text-lg">${manufacturer.price}.0M</div>
                              <button
                                onClick={() => toggleManufacturer(manufacturer.id, manufacturer.price)}
                                disabled={!canAfford && !isSelected}
                                className={`mt-2 w-8 h-8 rounded-full font-bold transition-colors ${
                                  isSelected
                                    ? 'bg-red-500 text-white hover:bg-red-600'
                                    : 'bg-white text-black hover:bg-gray-200 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed'
                                }`}
                              >
                                {isSelected ? '×' : '+'}
                              </button>
                            </div>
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
      </div>
    </div>
  );
};

export default CreateTeam;
