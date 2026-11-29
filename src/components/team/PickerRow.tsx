import type { ReactNode } from 'react';
import UnconfirmedBadge from '../common/UnconfirmedBadge';

interface PickerRowProps {
  icon: string;
  name: string;
  details: ReactNode;
  price: number;
  confirmed: boolean;
  isSelected: boolean;
  disabled: boolean;
  accent: 'cyan' | 'orange';
  onToggle: () => void;
}

const accentClasses = {
  cyan: { row: 'bg-cyan-500/10', icon: 'bg-cyan-500' },
  orange: { row: 'bg-orange-500/10', icon: 'bg-orange-500' },
};

const PickerRow = ({ icon, name, details, price, confirmed, isSelected, disabled, accent, onToggle }: PickerRowProps) => (
  <div
    className={`p-4 border-b border-gray-800 hover:bg-[#0A0E17] transition-colors ${
      isSelected ? accentClasses[accent].row : ''
    }`}
  >
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 flex-1">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
            isSelected ? accentClasses[accent].icon : 'bg-gray-700'
          }`}
        >
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-white font-semibold">{name}</span>
            {!confirmed && <UnconfirmedBadge />}
          </div>
          <div className="text-gray-400 text-xs">{details}</div>
        </div>
      </div>
      <div className="text-right ml-4">
        <div className="text-white font-bold text-lg">${price}.0M</div>
        <button
          type="button"
          aria-label={isSelected ? `Remove ${name}` : `Add ${name}`}
          onClick={onToggle}
          disabled={disabled && !isSelected}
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

export default PickerRow;
