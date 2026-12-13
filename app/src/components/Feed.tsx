import { useApp } from '../store/AppStore';
import { A } from '../dc/A';
import Cover from './Cover';

// Mocked activity. Every item asks for one action, and most lead to a reading session.
type Cta = { label: string; href?: string; toggle?: string; done?: string };
type Item = {
  id: string;
  kind: 'rival' | 'club' | 'duel' | 'live' | 'vote' | 'cheer';
  who?: { ini: string; bg: string; fg: string };
  icon?: string;
  tint: string;
  when: string;
  title: string;
  detail?: string;
  bar?: { now: number; goal: number; color: string };
  book?: { t: string; a: string; bg: string; fg: string; ac: string; m: string };
  primary: Cta;
  secondary?: Cta;
};

const ITEMS: Item[] = [
  {
    id: 'a1',
    kind: 'rival',
    who: { ini: 'AC', bg: '#FCE7DA', fg: '#8A3412' },
    tint: '#FCE7DA',
    when: '12 min ago',
    title: 'Ana passed you in Winter Sprint',
    detail: 'You dropped to #4. You are 12 min behind #3.',
    primary: { label: 'Read 15 min to retake #3', href: 'Timer.dc.html' },
    secondary: { label: 'Ranking', href: 'GroupDetail.dc.html' },
  },
  {
    id: 'a2',
    kind: 'club',
    icon: '👥',
    tint: '#E7E0F6',
    when: '1 h ago',
    title: 'Night Owls is 40 min from the weekly goal',
    detail: '2 days left · 160 of 200 min',
    bar: { now: 160, goal: 200, color: '#6B4FC0' },
    primary: { label: 'Read for the club', href: 'Timer.dc.html' },
    secondary: { label: 'Nudge club', toggle: 'nudge-a2', done: 'Nudged ✓' },
  },
  {
    id: 'a3',
    kind: 'duel',
    who: { ini: 'JM', bg: '#DCE6F5', fg: '#1F3E73' },
    tint: '#DCE6F5',
    when: '2 h ago',
    title: 'João challenged you to a trivia duel',
    detail: '10 questions on Orbitfall · expires in 22 h',
    book: { t: 'Orbitfall', a: 'Kenji Arata', bg: '#0F3B4A', fg: '#A8E6E2', ac: '#A8E6E2', m: 'arch' },
    primary: { label: 'Accept duel', href: 'TriviaLobby.dc.html' },
  },
  {
    id: 'a4',
    kind: 'live',
    icon: '🎙️',
    tint: '#FBEBC7',
    when: 'Tonight 21:00',
    title: 'Live trivia: Fantasy Friday',
    detail: '18 friends are going · top 3 win a seasonal badge',
    primary: { label: 'Remind me', toggle: 'remind-a4', done: 'Reminder set ✓' },
  },
  {
    id: 'a5',
    kind: 'vote',
    who: { ini: 'MS', bg: '#DCEBDF', fg: '#24563A' },
    tint: '#DCEBDF',
    when: '5 h ago',
    title: 'Marta opened the vote for the next club book',
    detail: 'Classics Circle · 6 of 10 voted · closes Sunday',
    primary: { label: 'Vote now', href: 'ClubVote.dc.html' },
  },
  {
    id: 'a6',
    kind: 'cheer',
    who: { ini: 'RP', bg: '#EFE8FC', fg: '#4B3790' },
    tint: '#EFE8FC',
    when: 'Yesterday',
    title: 'Rui hit a 30-day reading streak 🔥',
    detail: '22 min a day on average',
    primary: { label: '👏 Cheer', toggle: 'cheer-a6', done: '👏 Cheered' },
  },
];

const btn = (solid: boolean, on = false) => ({
  border: solid ? 0 : '1.5px solid #E2D9CB',
  background: on ? '#DCEBDF' : solid ? '#C24A1A' : '#FFFFFF',
  color: on ? '#24563A' : solid ? '#FFFFFF' : '#2A2433',
  borderRadius: '999px',
  padding: '10px 16px',
  fontSize: '14px',
  fontWeight: 700,
  fontFamily: 'inherit',
  textDecoration: 'none',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
});

/** Activity: things that changed for you, each with one call to action. */
export default function Feed() {
  const app = useApp();
  const done = app.state.liked ?? [];
  const toggle = (id: string) => app.set((s) => ({ ...s, liked: (s.liked ?? []).includes(id) ? s.liked.filter((x) => x !== id) : [...(s.liked ?? []), id] }));

  const action = (c: Cta, solid: boolean) => {
    if (c.href)
      return (
        <A href={c.href} style={btn(solid)}>
          {c.label}
        </A>
      );
    const on = !!c.toggle && done.includes(c.toggle);
    return (
      <button type="button" aria-pressed={on} onClick={() => c.toggle && toggle(c.toggle)} style={btn(solid && !on, on)}>
        {on ? c.done : c.label}
      </button>
    );
  };

  return (
    <div style={{ padding: '16px 20px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {ITEMS.map((it) => (
        <article key={it.id} style={{ padding: '14px 16px', borderRadius: '20px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <span
              aria-hidden="true"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: it.who?.bg ?? it.tint,
                color: it.who?.fg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: it.who ? '14px' : '20px',
                flex: 'none',
              }}
            >
              {it.who?.ini ?? it.icon}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontSize: '15px', fontWeight: 700, lineHeight: 1.3 }}>{it.title}</span>
              {it.detail && <span style={{ display: 'block', fontSize: '13px', color: '#5E5868', marginTop: '2px' }}>{it.detail}</span>}
              <span style={{ display: 'block', fontSize: '12px', color: '#8A8392', marginTop: '2px' }}>{it.when}</span>
            </span>
          </div>
          {it.bar && (
            <div style={{ marginTop: '10px', height: '8px', borderRadius: '99px', background: '#F1ECE3', overflow: 'hidden' }}>
              <div style={{ width: `${(it.bar.now / it.bar.goal) * 100}%`, height: '100%', background: it.bar.color }} />
            </div>
          )}
          {it.book && (
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', borderRadius: '14px', background: '#FBF7F0' }}>
              <Cover t={it.book.t} a={it.book.a} bg={it.book.bg} fg={it.book.fg} ac={it.book.ac} m={it.book.m} w="36" />
              <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '15px', fontWeight: 600 }}>{it.book.t}</span>
            </div>
          )}
          <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {action(it.primary, true)}
            {it.secondary && action(it.secondary, false)}
          </div>
        </article>
      ))}
    </div>
  );
}
