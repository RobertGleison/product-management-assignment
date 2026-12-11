import { A } from '../dc/A';
import { BOOK, clock, elapsedMs, useApp, useTick } from '../store/AppStore';
import Cover from './Cover';

/** "Reading in progress" pill shown above the tab bar while the timer runs. Hidden otherwise. */
export default function NowPill() {
  const app = useApp();
  const t = app.state.timer;
  const running = !!t?.startedAt;
  useTick(running);
  if (!t) return null;
  return (
    <div style={{ width: '100%', flex: 'none', boxSizing: 'border-box', padding: '6px 12px 10px', fontFamily: 'Figtree, system-ui, sans-serif' }}>
      <div
        style={{
          height: 56,
          borderRadius: 28,
          background: '#1F1B2D',
          color: '#FBF7F0',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 6px 0 8px',
          boxShadow: '0 10px 24px rgba(31, 27, 45, 0.28)',
        }}
      >
        <A
          href={t.ebook ? 'EReader.dc.html' : 'Timer.dc.html'}
          aria-label="Open reading session"
          style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 12, color: '#FBF7F0', textDecoration: 'none' }}
        >
          <Cover {...BOOK} w={28} />
          <span style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
            <span style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{BOOK.t}</span>
            <span style={{ fontSize: 12, color: '#CFC8DA', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#F08A4B' }} />
              {running ? 'Reading' : 'Paused'} · {clock(elapsedMs(t))}
            </span>
          </span>
        </A>
        <button
          type="button"
          aria-label={running ? 'Pause timer' : 'Resume timer'}
          onClick={() => app.togglePause()}
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: 0,
            background: '#E8692F',
            color: '#1F1B2D',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flex: 'none',
          }}
        >
          {running ? (
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1.5" fill="#1F1B2D" />
              <rect x="14" y="5" width="4" height="14" rx="1.5" fill="#1F1B2D" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4.8v14.4L19 12z" fill="#1F1B2D" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
