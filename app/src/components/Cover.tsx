type Props = { t?: string; a?: string; bg?: string; fg?: string; ac?: string; m?: string; w?: number | string };

/** Generated book cover: title, author and one of four motifs. */
export default function Cover({ t = 'A Map of Small Hours', a = 'Tomás Reis', bg = '#1F2A44', fg = '#F2C46D', ac = '#F2C46D', m = 'arch', w = 120 }: Props) {
  const width = Number(w);
  const ts = Math.round(width * 0.135 * 10) / 10;
  const as = Math.max(5, Math.round(width * 0.06 * 10) / 10);
  return (
    <div
      role="img"
      aria-label={`Cover of ${t} by ${a}`}
      style={{
        width,
        height: Math.round(width * 1.5),
        borderRadius: Math.max(3, Math.round(width * 0.05)),
        background: bg,
        color: fg,
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        padding: Math.round(width * 0.1),
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flex: 'none',
        boxShadow: width > 50 ? '0 6px 16px rgba(31,27,45,0.18)' : '0 2px 6px rgba(31,27,45,0.18)',
        fontFamily: 'Fraunces, Georgia, serif',
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 150"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{ position: 'absolute', left: 0, top: 0 }}
      >
        {m === 'sun' && (
          <>
            <circle cx="68" cy="104" r="24" fill={ac} opacity="0.85" />
            <path d="M0 128 H100 M0 136 H100 M0 144 H100" stroke={fg} strokeWidth="1.6" opacity="0.35" />
          </>
        )}
        {m === 'wave' && (
          <>
            <path d="M0 112 C16 104 30 104 50 112 S84 120 100 112 V150 H0 Z" fill={ac} opacity="0.55" />
            <path d="M0 124 C16 116 30 116 50 124 S84 132 100 124 V150 H0 Z" fill={fg} opacity="0.25" />
          </>
        )}
        {m === 'arch' && (
          <>
            <path d="M26 150 V108 A24 24 0 0 1 74 108 V150 Z" fill={ac} opacity="0.8" />
            <circle cx="80" cy="66" r="3" fill={ac} />
            <circle cx="18" cy="84" r="2" fill={ac} />
          </>
        )}
        {m === 'lines' && (
          <>
            <path d="M12 96 H88 M12 102 H88 M50 110 V146" stroke={ac} strokeWidth="2" opacity="0.9" />
            <rect x="38" y="116" width="24" height="24" fill="none" stroke={ac} strokeWidth="2" transform="rotate(45 50 128)" />
          </>
        )}
      </svg>
      {width >= 56 && (
        <>
          <div style={{ position: 'relative', fontSize: ts, lineHeight: 1.05, fontWeight: 600, letterSpacing: '-0.01em' }}>{t}</div>
          <div
            style={{
              position: 'relative',
              fontFamily: 'Figtree, system-ui, sans-serif',
              fontSize: as,
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {a}
          </div>
        </>
      )}
    </div>
  );
}
