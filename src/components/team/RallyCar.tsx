import { carImageFor, type Livery } from '../../utils/livery';

interface RallyCarProps {
  // No livery draws an empty grey outline, used for empty slots
  livery?: Livery;
  team?: string;
  className?: string;
}

const RallyCar = ({ livery, team, className = 'w-24' }: RallyCarProps) => {
  const image = carImageFor(team);
  if (image) {
    return (
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className={`${className} max-h-full aspect-[2.2/1] object-contain`}
      />
    );
  }

  const body = livery?.body ?? 'transparent';
  const accent = livery?.accent ?? 'transparent';
  const outline = livery ? 'rgba(255,255,255,0.45)' : '#4b5563';

  return (
    <svg viewBox="0 0 120 56" className={className} aria-hidden="true">
      <rect
        x="5"
        y="16"
        width="18"
        height="3"
        rx="1"
        fill={livery ? accent : 'none'}
        stroke={outline}
        strokeWidth="1"
      />
      <path d="M12 19 L14 25" stroke={outline} strokeWidth="2" />
      <path
        d="M8 41 L9 31 Q10 26 17 25 L34 23 L46 12 Q48 10 52 10 L80 10 Q85 10 88 14 L98 23 L108 25 Q114 26 115 31 L116 40 Q116 43 112 43 L11 43 Q8 43 8 41 Z"
        fill={body}
        stroke={outline}
        strokeWidth="1.5"
        strokeDasharray={livery ? undefined : '4 3'}
      />
      {livery && (
        <>
          <path d="M49 14 L79 14 Q82 14 84 16 L91 23 L40 23 Z" fill="#111827" opacity="0.85" />
          <path d="M65 14 L65 23" stroke={body} strokeWidth="2" />
          <path d="M10 33 L115 33 L115 37 L10 37 Z" fill={accent} />
          <circle cx="58" cy="30" r="4.5" fill="#ffffff" stroke={accent} strokeWidth="1" />
        </>
      )}
      {[30, 94].map((cx) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="43"
            r="9"
            fill={livery ? '#111111' : 'none'}
            stroke={livery ? '#111111' : outline}
            strokeWidth="1.5"
          />
          {livery && <circle cx={cx} cy="43" r="4" fill="#9ca3af" />}
        </g>
      ))}
    </svg>
  );
};

export default RallyCar;
