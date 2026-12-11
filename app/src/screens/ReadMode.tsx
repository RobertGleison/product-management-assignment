import { Navigate } from 'react-router';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import { BOOK, useApp } from '../store/AppStore';

// Asked before every reading session: paper book (timer) or e-book (built-in reader).
const option = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  padding: '18px',
  borderRadius: '22px',
  background: '#FFFFFF',
  border: '1px solid #ECE5DA',
  color: '#1F1B2D',
  textDecoration: 'none',
} as const;

const icon = (bg: string) =>
  ({ width: '52px', height: '52px', borderRadius: '16px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }) as const;

export default function ReadModeScreen() {
  const app = useApp();
  const t = app.state.timer;
  // A session is already running: go straight back to it.
  if (t) return <Navigate to={t.ebook ? '/EReader' : '/Timer'} replace />;
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        background: '#FBF7F0',
        color: '#1F1B2D',
        fontFamily: 'Figtree, system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        padding: 'calc(var(--sat) + 8px) 20px 34px',
      }}
    >
      <div style={{ height: '56px', display: 'flex', alignItems: 'center' }}>
        <A
          href="Main.dc.html"
          aria-label="Cancel"
          style={{ width: '44px', height: '44px', marginLeft: '-10px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1F1B2D' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </A>
      </div>
      <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Cover {...BOOK} w={96} />
        <h1 style={{ margin: '18px 0 0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600' }}>How are you reading?</h1>
        <div style={{ marginTop: '6px', fontSize: '15px', color: '#5E5868' }}>
          {BOOK.t} · page {app.state.page} of {app.state.bookPages}
        </div>
      </div>
      <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <A href="Timer.dc.html" style={option}>
          <span style={icon('#FCE7DA')}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8A3412" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 5c3-1.5 7-1.5 10 1 3-2.5 7-2.5 10-1v14c-3-1.5-7-1.5-10 1-3-2.5-7-2.5-10-1zM12 6v14" />
            </svg>
          </span>
          <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span style={{ fontWeight: '700', fontSize: '17px' }}>Physical book</span>
            <span style={{ fontSize: '14px', color: '#5E5868' }}>Start the timer and log your page when you stop</span>
          </span>
        </A>
        <A href="EReader.dc.html" style={option}>
          <span style={icon('#EFE8FC')}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4B3790" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
              <path d="M8.5 7h7M8.5 10.5h7M8.5 14h4" />
            </svg>
          </span>
          <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span style={{ fontWeight: '700', fontSize: '17px' }}>E-book</span>
            <span style={{ fontSize: '14px', color: '#5E5868' }}>Read in the app, pages are tracked for you</span>
          </span>
        </A>
      </div>
    </div>
  );
}
