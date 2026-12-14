import type { Manufacturer } from '../../services/teamService';

interface ConstructorSlotProps {
  manufacturer?: Manufacturer;
  onRemove: () => void;
  onAdd: () => void;
}

const ConstructorSlot = ({ manufacturer, onRemove, onAdd }: ConstructorSlotProps) => {
  if (!manufacturer) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className="w-48 h-24 border-2 border-dashed border-gray-700 rounded-lg hover:border-orange-500 transition-colors flex flex-col items-center justify-center group"
      >
        <div className="text-4xl text-gray-600 group-hover:text-orange-500 mb-1">+</div>
        <div className="text-gray-500 group-hover:text-orange-400 text-sm font-semibold">Add Constructor</div>
      </button>
    );
  }
  return (
    <div className="relative w-48 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 border-2 border-orange-400 shadow-lg shadow-orange-500/50">
      <button
        type="button"
        aria-label={`Remove ${manufacturer.name}`}
        onClick={onRemove}
        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold hover:bg-red-600 transition-colors z-10"
      >
        ×
      </button>
      <div className="flex flex-col items-center justify-center h-full">
        <div className="text-white font-bold text-lg mb-1 text-center leading-tight">{manufacturer.name}</div>
        <div className="text-orange-200 text-sm font-semibold">${manufacturer.price}.0M</div>
      </div>
    </div>
  );
};

export default ConstructorSlot;
