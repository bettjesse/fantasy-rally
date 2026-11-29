import type { Driver } from '../../services/teamService';

interface DriverSlotProps {
  driver?: Driver;
  onRemove: (driver: Driver) => void;
  onAdd: () => void;
}

const DriverSlot = ({ driver, onRemove, onAdd }: DriverSlotProps) => {
  if (!driver) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className="w-32 h-40 border-2 border-dashed border-gray-700 rounded-lg hover:border-cyan-500 transition-colors flex flex-col items-center justify-center group"
      >
        <div className="text-3xl text-gray-600 group-hover:text-cyan-500 mb-2">+</div>
        <div className="text-gray-500 group-hover:text-cyan-400 text-xs font-semibold text-center px-2">Add Driver</div>
      </button>
    );
  }
  return (
    <div className="relative w-32 h-40 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg p-3 border-2 border-cyan-400 shadow-lg shadow-cyan-500/50">
      <button
        type="button"
        aria-label={`Remove ${driver.name}`}
        onClick={() => onRemove(driver)}
        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold hover:bg-red-600 transition-colors z-10"
      >
        ×
      </button>
      <div className="flex flex-col items-center justify-between h-full">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2">
          <span className="text-2xl">🏎️</span>
        </div>
        <div className="text-center">
          <div className="text-white font-bold text-sm mb-1 leading-tight">{driver.name}</div>
          <div className="text-cyan-200 text-xs font-semibold">${driver.price}.0M</div>
        </div>
      </div>
    </div>
  );
};

export default DriverSlot;
