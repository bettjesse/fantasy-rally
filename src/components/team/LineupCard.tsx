import { liveryFor } from '../../utils/livery';
import { formatPrice } from '../../utils/team';
import RallyCar from './RallyCar';

interface LineupCardProps {
  // Empty slot when title is missing
  title?: string;
  team?: string;
  price?: number;
  emptyLabel: string;
  actionLabel?: string;
  actionAriaLabel?: string;
  onAction?: () => void;
  removable?: boolean;
}

const LineupCard = ({
  title,
  team,
  price,
  emptyLabel,
  actionLabel,
  actionAriaLabel,
  onAction,
  removable,
}: LineupCardProps) => {
  const livery = liveryFor(team);
  const filled = title !== undefined;

  return (
    <div className="flex flex-col items-stretch">
      <div
        className={`rounded-lg overflow-hidden border ${filled ? 'border-gray-700' : 'border-dashed border-gray-700'}`}
      >
        <div className="h-20 flex items-center justify-center px-2 bg-gradient-to-b from-slate-600/50 to-[#0A0E17]">
          <RallyCar livery={livery} className="w-full max-w-28" />
        </div>
        {filled ? (
          <>
            <div
              className="bg-white text-[#0A0E17] text-center text-[11px] sm:text-xs font-bold tracking-tight h-7 leading-7 px-0.5 truncate"
              title={title}
            >
              {title}
            </div>
            <div className="bg-gray-200 text-gray-700 text-center text-xs font-semibold h-5 leading-5" title={team}>
              {formatPrice(price ?? 0)}
            </div>
          </>
        ) : (
          <div className="bg-[#1A1A1A] text-gray-500 text-center text-xs h-12 leading-[3rem]">{emptyLabel}</div>
        )}
      </div>
      {onAction && actionLabel && (
        <button
          type="button"
          aria-label={actionAriaLabel ?? actionLabel}
          onClick={onAction}
          className={`mt-2 px-2 py-1 rounded-md text-xs font-semibold bg-transparent border transition-colors ${
            removable
              ? 'border-gray-600 text-gray-200 hover:border-red-500 hover:text-red-400'
              : 'border-gray-600 text-white hover:border-[#FF3A2F]'
          }`}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default LineupCard;
