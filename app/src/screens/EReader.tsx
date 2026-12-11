import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { BOOK, clock, elapsedMs, useApp, useTick } from '../store/AppStore';

// Mock e-reader. Opening it starts the session timer; closing it logs the
// session with the page you stopped on, so no manual page entry is needed.
const SENTENCES = [
  'The harbour was quiet that morning, the boats knocking softly against the pier.',
  'Elena folded the letter twice and slipped it into the pocket of her coat.',
  'Somewhere above the rooftops a gull complained about the wind.',
  'She had promised herself she would not read it again, and she had already broken that promise four times.',
  'The ink had faded where his thumb must have rested, as if he had held the page a long while before sending it.',
  '“You came back,” said the old man at the ferry window, not looking up from his ledger.',
  'The town smelled of salt and diesel and bread from the bakery on Rua das Flores.',
  'Every letter began the same way, and every letter ended before saying what it meant.',
  'She walked the length of the sea wall, counting the lamps the way she had as a child.',
  'By noon the fog had lifted, and the lighthouse stood out white against a hard blue sky.',
  'There are things you can only say to someone who is far away, he had written.',
  'The café owner set down two cups without asking, as though the second chair would soon be filled.',
];

function pageText(page: number) {
  // Deterministic shuffle of the sentence pool, different for every page.
  let seed = page * 2654435761;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return Math.floor(seed / 65536) / 32768;
  };
  const pool = [...SENTENCES];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return [pool.slice(0, 4), pool.slice(4, 7), pool.slice(7, 11)].map((p) => p.join(' '));
}

export default function EReaderScreen() {
  const app = useApp();
  const navigate = useNavigate();
  const { bookPages } = app.state;
  const [page, setPage] = useState(app.state.page);
  const t = app.state.timer;
  useTick(!!t?.startedAt);

  useEffect(() => {
    app.startTimer(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const turn = (d: number) => setPage((p) => Math.max(1, Math.min(bookPages, p + d)));
  const close = () => {
    app.finishSession(Math.max(page, app.state.page));
    setTimeout(() => navigate('/Celebrate', { replace: true }), 140);
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        background: '#F7F1E6',
        color: '#2A2420',
        fontFamily: 'Fraunces, Georgia, serif',
        display: 'flex',
        flexDirection: 'column',
        padding: 'calc(var(--sat) + 4px) 0 0',
      }}
    >
      <div style={{ height: '56px', display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px', fontFamily: 'Figtree, system-ui, sans-serif' }}>
        <button
          type="button"
          onClick={close}
          style={{
            height: '40px',
            padding: '0 14px 0 10px',
            borderRadius: '20px',
            border: '1px solid #E2D9CB',
            background: '#FFFFFF',
            color: '#1F1B2D',
            fontFamily: 'inherit',
            fontSize: '14px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
          Close
        </button>
        <div style={{ flex: '1', minWidth: '0', textAlign: 'center', fontSize: '14px', fontWeight: '600', color: '#5E5868', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {BOOK.t}
        </div>
        <span style={{ fontSize: '14px', fontWeight: '700', color: '#8A3412', fontVariantNumeric: 'tabular-nums', minWidth: '62px', textAlign: 'right' }}>
          {clock(elapsedMs(t))}
        </span>
      </div>

      <div style={{ position: 'relative', flex: '1', minHeight: '0', overflow: 'hidden' }}>
        <article style={{ height: '100%', overflow: 'hidden', padding: '12px 28px', boxSizing: 'border-box', fontSize: '18px', lineHeight: '1.65' }}>
          {page === app.state.page && (
            <div style={{ fontFamily: 'Figtree, system-ui, sans-serif', fontSize: '12px', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#B07A5A', marginBottom: '8px' }}>
              You left off here
            </div>
          )}
          {pageText(page).map((para, i) => (
            <p key={i} style={{ margin: '0 0 14px', textIndent: i ? '1.4em' : 0 }}>
              {para}
            </p>
          ))}
        </article>
        {/* Tap zones: left third goes back, the rest turns forward. */}
        <button type="button" aria-label="Previous page" onClick={() => turn(-1)} style={{ position: 'absolute', inset: '0 66% 0 0', background: 'transparent', border: 0 }} />
        <button type="button" aria-label="Next page" onClick={() => turn(1)} style={{ position: 'absolute', inset: '0 0 0 34%', background: 'transparent', border: 0 }} />
      </div>

      <div style={{ padding: '10px 24px 30px', fontFamily: 'Figtree, system-ui, sans-serif' }}>
        <div style={{ height: '4px', borderRadius: '2px', background: '#E6DCCB', overflow: 'hidden' }}>
          <div style={{ width: `${(page / bookPages) * 100}%`, height: '100%', background: '#C24A1A' }} />
        </div>
        <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#5E5868', fontWeight: '600' }}>
          <span>
            Page {page} of {bookPages}
          </span>
          <span>{page > app.state.page ? `+${page - app.state.page} this session` : 'Tap the right side to turn'}</span>
        </div>
      </div>
    </div>
  );
}
