import { primaryButtonClass } from '../../utils/styles';

interface PickButtonProps {
  text: string;
  ariaLabel: string;
  selected: boolean;
  // Why the item can't be picked right now, shown instead of the button
  blockedReason?: string;
  onClick: () => void;
}

export const removeButtonClass =
  'px-3 py-2 rounded-md text-sm font-semibold bg-transparent border border-gray-600 text-gray-200 hover:border-red-500 hover:text-red-400 transition-colors';

const PickButton = ({ text, ariaLabel, selected, blockedReason, onClick }: PickButtonProps) => {
  if (selected) {
    return (
      <button type="button" onClick={onClick} aria-label={ariaLabel} className={`${removeButtonClass} min-w-24`}>
        Remove
      </button>
    );
  }
  if (blockedReason) {
    return <span className="min-w-24 inline-block text-center text-xs text-gray-400 py-2">{blockedReason}</span>;
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${primaryButtonClass} min-w-24 font-semibold`}
    >
      {text}
    </button>
  );
};

export default PickButton;
