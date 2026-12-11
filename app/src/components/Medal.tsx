const PATHS: Record<string, string> = {
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20',
  star: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z',
  planet: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM6.2 14.2c-2.6 1.8-3.6 3.5-2.4 4.1 1.6.8 6.4-.9 10.6-3.6 4.2-2.8 6.9-5.8 5.8-6.8-.7-.6-2.4-.2-4.4.9',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  flame: 'M12 21c-3.9 0-7-2.8-7-6.6 0-3.1 2-5.2 3.6-7 .4 1.8 1.4 3 2.6 3.6C11 7.6 12.4 5 15 3c-.3 3 1 4.6 2.4 6.3 1 1.3 1.6 2.7 1.6 4.6 0 4-3.1 7.1-7 7.1z',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9',
  book: 'M4 19V5a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
  sunrise: 'M3 18h18M6 18a6 6 0 0 1 12 0M12 5v3M5 9l2 2M19 9l-2 2',
  people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c0-3 2.7-5 6-5s6 2 6 5M16 5.5a3 3 0 0 1 0 5.5M18 14c2 .6 3 2.4 3 5',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8',
};
const TIERS: Record<string, string> = { bronze: '#C98A5B', silver: '#A9B0BC', gold: '#E2B33C', none: '#D8CDBE' };

type Props = { icon?: string; tier?: string; locked?: boolean | string; tint?: string; size?: number | string };

/** Badge medal: icon in a tier-coloured ring, dashed and greyed when locked. */
export default function Medal({ icon = 'heart', tier = 'bronze', locked = false, tint = '#FBE1E4', size = 96 }: Props) {
  const px = Number(size);
  const isLocked = locked === true || locked === 'true';
  const lock = Math.round(px * 0.34);
  return (
    <div
      role="img"
      aria-label={(isLocked ? 'Locked badge' : tier + ' badge') + ', ' + icon}
      style={{ width: px, height: px, position: 'relative', flex: 'none', fontFamily: 'Figtree, system-ui, sans-serif' }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: px,
          height: px,
          boxSizing: 'border-box',
          borderRadius: '50%',
          background: isLocked ? '#F1ECE4' : tint,
          border: `${Math.max(2, Math.round(px * 0.075))}px ${isLocked ? 'dashed' : 'solid'} ${isLocked ? '#CFC7BA' : TIERS[tier] || TIERS.bronze}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isLocked ? 'none' : '0 4px 12px rgba(31,27,45,0.12)',
        }}
      >
        <svg
          width={Math.round(px * 0.46)}
          height={Math.round(px * 0.46)}
          viewBox="0 0 24 24"
          fill="none"
          stroke={isLocked ? '#8F889A' : '#1F1B2D'}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={PATHS[icon] || PATHS.heart} />
        </svg>
      </div>
      {isLocked && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: lock,
            height: lock,
            borderRadius: '50%',
            background: '#FFFFFF',
            border: '1px solid #E4DED4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="60%"
            height="60%"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6B6675"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" />
          </svg>
        </div>
      )}
    </div>
  );
}
