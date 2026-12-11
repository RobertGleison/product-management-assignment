import { A } from '../dc/A';

/** Screen header: avatar (to Profile), title, search. */
export default function TopBar({ heading = 'Today' }: { heading?: string }) {
  return (
    <header
      style={{
        width: '100%',
        height: 56,
        boxSizing: 'border-box',
        padding: '0 16px 0 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flex: 'none',
        fontFamily: 'Figtree, system-ui, sans-serif',
        color: '#1F1B2D',
      }}
    >
      <A
        href="Profile.dc.html"
        aria-label="Your profile"
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: '#EFE8FC',
          color: '#4B3790',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: 15,
          textDecoration: 'none',
          flex: 'none',
        }}
      >
        IN
      </A>
      <h1 style={{ flex: 1, margin: 0, fontFamily: 'Fraunces, Georgia, serif', fontSize: 26, fontWeight: 600, letterSpacing: '-0.01em' }}>{heading}</h1>
      <A
        href="Search.dc.html"
        aria-label="Search books and readers"
        style={{ width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1F1B2D' }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
      </A>
    </header>
  );
}
