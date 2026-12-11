import { A } from '../dc/A';

const TABS = [
  { id: 'home', label: 'Home', href: 'Main.dc.html', d: 'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z' },
  { id: 'library', label: 'Library', href: 'Library.dc.html', d: 'M5 4h4v16H5zM10 4h4v16h-4zM15 5.2l3.6-.9 3 14.6-3.6.9z' },
  {
    id: 'compete',
    label: 'Compete',
    href: 'Compete.dc.html',
    d: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8M9.5 17h5',
  },
  {
    id: 'events',
    label: 'Events',
    href: 'Events.dc.html',
    d: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 10h16M8 2v4M16 2v4M12 13l1.2 2.4 2.6.4-1.9 1.8.5 2.6L12 19l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z',
  },
  {
    id: 'clubs',
    label: 'Clubs',
    href: 'Clubs.dc.html',
    d: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c0-3 2.7-5 6-5s6 2 6 5M16 5.5a3 3 0 0 1 0 5.5M18 14c2 .6 3 2.4 3 5',
  },
  {
    id: 'languages',
    label: 'Languages',
    href: 'Languages.dc.html',
    d: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9',
  },
];

/** Bottom navigation with the six main tabs. */
export default function TabBar({ active = 'home' }: { active?: string }) {
  return (
    <nav
      aria-label="Main"
      style={{
        width: '100%',
        flex: 'none',
        boxSizing: 'border-box',
        padding: '8px 6px calc(var(--sab) + 10px)',
        display: 'flex',
        background: '#FFFDF9',
        borderTop: '1px solid #ECE5DA',
        fontFamily: 'Figtree, system-ui, sans-serif',
      }}
    >
      {TABS.map((t) => {
        const on = t.id === active;
        return (
          <A
            key={t.id}
            href={t.href}
            aria-current={on ? 'page' : undefined}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              textDecoration: 'none',
              color: on ? '#1F1B2D' : '#6B6675',
              fontSize: 10.5,
              fontWeight: on ? 700 : 500,
            }}
          >
            <span
              style={{
                width: 48,
                height: 30,
                borderRadius: 15,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: on ? '#FCE7DA' : 'transparent',
                color: on ? '#C24A1A' : '#6B6675',
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={t.d} />
              </svg>
            </span>
            <span>{t.label}</span>
          </A>
        );
      })}
    </nav>
  );
}
