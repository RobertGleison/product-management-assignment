import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import NowPill from '../components/NowPill';
import TabBar from '../components/TabBar';
import TopBar from '../components/TopBar';

// Mocked events hub: trivia nights, partner leagues with prizes, readathons and author sessions.
// All partners are fictional.
type Ev = {
  id: string;
  kind: 'trivia' | 'league' | 'readathon' | 'author';
  title: string;
  host: string;
  when: string;
  prize: string;
  meta: string;
  ini: string;
  bg: string;
  fg: string;
  href?: string;
  rank?: string;
  pct?: number;
};

const EVENTS: Ev[] = [
  {
    id: 'trivia-fantasy',
    kind: 'trivia',
    title: 'Fantasy Friday Trivia',
    host: 'ReadChamp',
    when: 'Tonight · 21:00',
    prize: '€10 book voucher for the top 3',
    meta: '128 readers registered',
    ini: '?',
    bg: '#EFE8FC',
    fg: '#4B3790',
    href: 'TriviaLobby.dc.html',
  },
  {
    id: 'league-harbour',
    kind: 'league',
    title: 'Harbour Books Weekly League',
    host: 'Harbour Books · partner bookstore',
    when: 'Ends Sunday',
    prize: '€25 store voucher · top 10 get 15% off',
    meta: 'Minutes read this week',
    ini: 'HB',
    bg: '#DCE6F5',
    fg: '#1F3E73',
    rank: '#14 of 320',
    pct: 62,
  },
  {
    id: 'league-lantern',
    kind: 'league',
    title: 'Lantern Press New Voices',
    host: 'Lantern Press · partner publisher',
    when: '12 days left',
    prize: 'Signed first edition + early ebook access',
    meta: 'Read 2 debut novels',
    ini: 'LP',
    bg: '#FBEBC7',
    fg: '#6B4A0A',
    rank: '1 of 2 books',
    pct: 50,
  },
  {
    id: 'trivia-classics',
    kind: 'trivia',
    title: 'Classics Quiz Night',
    host: 'Pagewise Café · partner',
    when: 'Thu 18 Dec · 20:00',
    prize: 'Free coffee + tote bag for winners',
    meta: 'In the app and at the café',
    ini: 'PC',
    bg: '#DCEBDF',
    fg: '#24563A',
  },
  {
    id: 'live-readathon',
    kind: 'readathon',
    title: 'Winter Readathon',
    host: 'Lantern Press',
    when: 'Until Sun 21 Dec',
    prize: 'Everyone inside gets a 15% voucher to buy the ebook or book',
    meta: '412 readers · reach 50,000 min together · only Lantern Press ebooks count',
    rank: '38,420 / 50,000 min',
    pct: 77,
    ini: 'RW',
    bg: '#FCE7DA',
    fg: '#8A3412',
  },
  {
    id: 'live-author',
    kind: 'author',
    title: 'Ask the author: Maya Ellison',
    host: 'Lantern Press',
    when: 'Tue 6 Jan · 19:00',
    prize: '5 signed copies raffled among attendees',
    meta: 'Live Q&A for readers of Letters to a Quiet Harbour',
    ini: 'ME',
    bg: '#F6DCE4',
    fg: '#7A2442',
  },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'trivia', label: 'Trivia' },
  { id: 'league', label: 'Leagues' },
  { id: 'readathon', label: 'Readathons' },
  { id: 'author', label: 'Author talks' },
];

class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { filter: 'all' };
  }
  renderVals() {
    const app = this.props.app;
    const joined = app.state.joinedEvents ?? [];
    const filters = FILTERS.map((f) => {
      const on = f.id === this.state.filter;
      return {
        ...f,
        sel: on ? 'true' : 'false',
        bg: on ? '#1F1B2D' : '#FFFFFF',
        border: on ? '#1F1B2D' : '#E2D9CB',
        color: on ? '#FFFFFF' : '#1F1B2D',
        pick: () => this.setState({ filter: f.id }),
      };
    });
    const events = EVENTS.filter((e) => this.state.filter === 'all' || e.kind === this.state.filter).map((e) => {
      const isIn = joined.includes(e.id) || e.kind === 'league';
      return {
        ...e,
        isIn,
        cta: e.href
          ? 'Join lobby'
          : isIn
            ? e.kind === 'league'
              ? 'Competing'
              : e.kind === 'readathon'
                ? 'Joined'
                : 'Registered'
            : e.kind === 'readathon'
              ? 'Join'
              : 'Register',
        toggle: () =>
          e.kind !== 'league' &&
          app.set((s) => ({
            ...s,
            joinedEvents: (s.joinedEvents ?? []).includes(e.id) ? s.joinedEvents.filter((x) => x !== e.id) : [...(s.joinedEvents ?? []), e.id],
          })),
      };
    });
    return { filters, events };
  }
}

export default function EventsScreen({ embedded = false }: { embedded?: boolean }) {
  const v: any = useDC(Logic);
  const body = (
    <div style={{ flex: '1', overflow: 'auto', padding: '8px 0 16px' }}>
      {/* Live now hero */}
      <A
        href="TriviaLobby.dc.html"
        style={{
          margin: '4px 20px 0',
          padding: '18px',
          borderRadius: '22px',
          background: '#1F1B2D',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          textDecoration: 'none',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 800, letterSpacing: '0.08em', color: '#F2C46D' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#E8692F' }} />
          LIVE IN 2H 14M
        </span>
        <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '24px', fontWeight: 600 }}>Fantasy Friday Trivia</span>
        <span style={{ fontSize: '14px', color: '#D9D3E6' }}>20 questions · 128 readers · prize: €10 book voucher</span>
        <span
          style={{
            marginTop: '8px',
            alignSelf: 'flex-start',
            height: '40px',
            padding: '0 18px',
            borderRadius: '20px',
            background: '#E8692F',
            display: 'flex',
            alignItems: 'center',
            fontWeight: 700,
            fontSize: '15px',
          }}
        >
          Enter lobby
        </span>
      </A>

      {/* Filters */}
      <div
        role="tablist"
        aria-label="Event type"
        style={{ margin: '22px 0 0', padding: '0 20px', display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none' }}
      >
        {(v.filters ?? []).map((f: any) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={f.sel}
            onClick={f.pick}
            style={{
              flex: 'none',
              height: '36px',
              padding: '0 14px',
              borderRadius: '18px',
              border: `1px solid ${f.border}`,
              background: f.bg,
              color: f.color,
              fontFamily: 'inherit',
              fontSize: '14px',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div style={{ margin: '14px 20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {(v.events ?? []).map((e: any) => (
          <div key={e.id} style={{ padding: '16px', borderRadius: '20px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '14px',
                  background: e.bg,
                  color: e.fg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Fraunces, Georgia, serif',
                  fontSize: '18px',
                  fontWeight: 700,
                  flex: 'none',
                }}
              >
                {e.ini}
              </span>
              <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontWeight: 700, fontSize: '16px' }}>{e.title}</span>
                <span style={{ fontSize: '13px', color: '#5E5868' }}>{e.host}</span>
              </span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#8A3412', textAlign: 'right' }}>{e.when}</span>
            </div>
            <div style={{ marginTop: '10px', fontSize: '14px', color: '#5E5868' }}>{e.meta}</div>
            {(e.kind === 'league' || e.kind === 'readathon') && (
              <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ flex: 1, height: '8px', borderRadius: '4px', background: '#F1EADF' }}>
                  <span style={{ display: 'block', height: '8px', borderRadius: '4px', background: '#E8692F', width: `${e.pct}%` }} />
                </span>
                <span style={{ fontSize: '13px', fontWeight: 800 }}>{e.rank}</span>
              </div>
            )}
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: '8px 10px',
                  borderRadius: '12px',
                  background: '#FBF3E2',
                  color: '#6B4A0A',
                  fontSize: '13px',
                  fontWeight: 700,
                }}
              >
                🏆 {e.prize}
              </span>
              {e.href ? (
                <A href={e.href} style={ctaStyle(false)}>
                  {txt(e.cta)}
                </A>
              ) : (
                <button type="button" onClick={e.toggle} aria-pressed={e.isIn} style={ctaStyle(e.isIn)}>
                  {txt(e.cta)}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  if (embedded) return body;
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
        overflowX: 'hidden',
        overflowY: 'auto',
      }}
    >
      <div style={{ height: 'calc(var(--sat) + 4px)', flex: 'none' }} />
      <TopBar heading="Events" />
      {body}
      <NowPill />
      <TabBar active="events" />
    </div>
  );
}

const ctaStyle = (on: boolean) =>
  ({
    flex: 'none',
    height: '38px',
    padding: '0 14px',
    borderRadius: '19px',
    border: on ? '1px solid #E2D9CB' : 0,
    background: on ? '#FFFFFF' : '#C24A1A',
    color: on ? '#1F1B2D' : '#FFFFFF',
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
    cursor: 'pointer',
  }) as const;
