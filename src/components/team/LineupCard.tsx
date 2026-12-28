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
  // Large tile with a bigger car and name strip
  featured?: boolean;
  captain?: boolean;
  // Shows a captain toggle on the car when set
  onCaptain?: () => void;
  captainAriaLabel?: string;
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
  featured,
  captain,
  onCaptain,
  captainAriaLabel,
}: LineupCardProps) => {
  const livery = liveryFor(team);
  const filled = title !== undefined;

  if (!filled) {
    const content = (
      <>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-gray-600 text-xl leading-none text-gray-400 transition-colors group-hover:border-[#FF3A2F] group-hover:text-white">
          +
        </span>
        <span className="text-sm text-gray-400 transition-colors group-hover:text-white">{emptyLabel}</span>
      </>
    );
    const tileClass = `group flex flex-1 flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-700 bg-[#0A0E17]/40 p-3 transition-colors ${
      featured ? 'min-h-40' : 'min-h-32'
    }`;
    return onAction && actionLabel ? (
      <button
        type="button"
        onClick={onAction}
        aria-label={actionAriaLabel ?? actionLabel}
        className={`${tileClass} hover:border-[#FF3A2F] hover:bg-[#FF3A2F]/5`}
      >
        {content}
      </button>
    ) : (
      <div className={tileClass}>{content}</div>
    );
  }

  return (
    <div className="flex flex-1 flex-col items-stretch">
      <div
        className={`flex-1 rounded-lg overflow-hidden border flex flex-col ${
          captain ? 'border-yellow-400' : 'border-gray-700'
        }`}
      >
        <div
          className={`relative flex-1 flex items-center justify-center bg-gradient-to-b from-slate-600/50 to-[#0A0E17] ${
            featured ? 'min-h-40 px-6 py-4' : 'min-h-24 px-2'
          }`}
        >
          {onCaptain ? (
            <button
              type="button"
              onClick={onCaptain}
              aria-label={captainAriaLabel}
              aria-pressed={captain}
              title={captain ? 'Captain: scores double' : 'Make captain (scores double)'}
              className={`absolute top-1.5 left-1.5 z-10 h-7 min-w-7 px-1.5 rounded-full text-xs font-bold border transition-colors ${
                captain
                  ? 'bg-yellow-400 text-[#0A0E17] border-yellow-400'
                  : 'bg-[#0A0E17]/70 text-gray-300 border-gray-500 hover:border-yellow-400 hover:text-yellow-300'
              }`}
            >
              {captain ? 'C ×2' : 'C'}
            </button>
          ) : (
            captain && (
              <span className="absolute top-1.5 left-1.5 z-10 rounded-full bg-yellow-400 text-[#0A0E17] text-xs font-bold px-1.5 h-7 leading-7">
                C ×2
              </span>
            )
          )}
          <RallyCar livery={livery} team={team} className={featured ? 'w-full max-w-md' : 'w-full'} />
        </div>
        <div
          className={`bg-white text-[#0A0E17] text-center font-bold tracking-tight px-1 truncate ${
            featured ? 'text-lg h-10 leading-10' : 'text-[11px] sm:text-xs h-7 leading-7'
          }`}
          title={title}
        >
          {title}
        </div>
        <div
          className={`bg-gray-200 text-gray-700 text-center font-semibold ${
            featured ? 'text-sm h-7 leading-7' : 'text-xs h-5 leading-5'
          }`}
          title={team}
        >
          {formatPrice(price ?? 0)}
        </div>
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
