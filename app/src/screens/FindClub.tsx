import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import type { BookRef, NewClub } from '../store/AppStore';

// Find a public club to join, or start your own.
const BOOKS: BookRef[] = [
  { t: 'Orbitfall', a: 'Kenji Arata', bg: '#0F3B4A', fg: '#A8E6E2', ac: '#A8E6E2', m: 'arch' },
  { t: 'The Glass Detective', a: 'R. M. Hale', bg: '#3B2B4F', fg: '#EDE2FA', ac: '#B99CF0', m: 'lines' },
  { t: 'The Long Tide', a: 'Noah Whitlock', bg: '#DCE6F0', fg: '#1F3E73', ac: '#5A86C2', m: 'wave' },
  { t: 'Ember and Ash', a: 'Sera Quinn', bg: '#7A2E1F', fg: '#F7D9B0', ac: '#F08A4B', m: 'sun' },
  { t: 'Harbour Lights', a: 'E. Moreno', bg: '#F6CFC4', fg: '#5A1E2A', ac: '#C24A1A', m: 'sun' },
];

const PUBLIC: { name: string; members: number; about: string; book: BookRef }[] = [
  { name: 'Porto Mystery Readers', members: 31, about: 'Whodunits, one a month', book: BOOKS[1] },
  { name: 'Slow Sunday Classics', members: 18, about: 'A chapter a week, no rush', book: BOOKS[2] },
  { name: 'Fantasy Night Owls', members: 46, about: 'Late-night epic fantasy', book: BOOKS[3] },
  { name: 'Coastal Fiction Club', members: 12, about: 'Stories by the sea', book: BOOKS[4] },
  { name: 'Hard Sci-Fi Hangout', members: 27, about: 'Big ideas, real physics', book: BOOKS[0] },
];

const label = { marginTop: '18px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' } as const;

class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { tab: 'find', q: '', name: '', book: 0, isPublic: true };
  }
  renderVals() {
    const st = this.state;
    const app = this.props.app;
    const joinedNames = new Set(app.state.clubs.map((c) => c.name));
    const q = st.q.trim().toLowerCase();
    const results = PUBLIC.filter((c) => !q || c.name.toLowerCase().includes(q) || c.about.toLowerCase().includes(q) || c.book.t.toLowerCase().includes(q)).map(
      (c) => {
        const joined = joinedNames.has(c.name);
        return {
          ...c,
          meta: `${c.members} members · ${c.about}`,
          joined,
          join: () => {
            if (joined) return;
            const club: NewClub = { name: c.name, book: c.book, members: c.members + 1, isPublic: true, mine: false };
            app.set((s) => ({ ...s, clubs: [club, ...s.clubs], openClub: club }));
            this.props.nav('ClubDetail.dc.html');
          },
        };
      },
    );
    const tabs = [
      { id: 'find', label: 'Find a club' },
      { id: 'create', label: 'Create one' },
    ].map((t) => {
      const on = t.id === st.tab;
      return {
        ...t,
        sel: on ? 'true' : 'false',
        bg: on ? '#FFFFFF' : 'transparent',
        shadow: on ? '0 1px 3px rgba(31,27,45,0.1)' : 'none',
        color: on ? '#1F1B2D' : '#5E5868',
        pick: () => this.setState({ tab: t.id }),
      };
    });
    const books = BOOKS.map((b, i) => ({ ...b, sel: i === st.book, pick: () => this.setState({ book: i }) }));
    const vis = [
      { id: true, label: 'Public' },
      { id: false, label: 'Private' },
    ].map((o) => {
      const on = o.id === st.isPublic;
      return {
        ...o,
        sel: on ? 'true' : 'false',
        bg: on ? '#1F1B2D' : '#FFFFFF',
        color: on ? '#FFFFFF' : '#1F1B2D',
        border: on ? '#1F1B2D' : '#E2D9CB',
        pick: () => this.setState({ isPublic: o.id }),
      };
    });
    const canCreate = st.name.trim().length > 0;
    return {
      isFind: st.tab === 'find',
      tabs,
      q: st.q,
      setQ: (e) => this.setState({ q: e.target.value }),
      results,
      noResults: results.length === 0,
      name: st.name,
      setName: (e) => this.setState({ name: e.target.value }),
      books,
      vis,
      visHint: st.isPublic ? 'Anyone can find and join it.' : 'Only people with your invite link can join.',
      canCreate,
      create: () => {
        if (!canCreate) return;
        const club: NewClub = { name: st.name.trim(), book: BOOKS[st.book], members: 1, isPublic: st.isPublic, mine: true };
        app.set((s) => ({ ...s, clubs: [club, ...s.clubs], openClub: club }));
        this.props.nav('ClubDetail.dc.html');
      },
    };
  }
}

export default function FindClubScreen() {
  const v: any = useDC(Logic);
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
        padding: 'calc(var(--sat) + 8px) 20px 34px',
      }}
    >
      <div style={{ height: '56px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <A
          href="Clubs.dc.html"
          aria-label="Back to Clubs"
          style={{ width: '44px', height: '44px', marginLeft: '-10px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1F1B2D' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </A>
        <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>Join a club</h1>
      </div>

      <div role="tablist" aria-label="Find or create" style={{ marginTop: '12px', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}>
        {(v.tabs ?? []).map((t: any) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.sel}
            onClick={t.pick}
            style={{
              flex: '1',
              height: '40px',
              border: '0',
              borderRadius: '11px',
              background: t.bg,
              boxShadow: t.shadow,
              color: t.color,
              fontFamily: 'inherit',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {truthy(v.isFind) ? (
        <>
          <input
            type="search"
            value={v.q}
            onChange={v.setQ}
            placeholder="Search public clubs or books"
            aria-label="Search public clubs"
            style={{
              marginTop: '16px',
              height: '48px',
              boxSizing: 'border-box',
              padding: '0 16px',
              borderRadius: '24px',
              border: '1px solid #E2D9CB',
              background: '#FFFFFF',
              fontFamily: 'inherit',
              fontSize: '16px',
              color: '#1F1B2D',
              outlineColor: '#E8692F',
            }}
          />
          <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {(v.results ?? []).map((c: any, i: number) => (
              <Fragment key={i}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px', borderRadius: '20px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
                  <Cover {...c.book} w="48" />
                  <div style={{ flex: '1', minWidth: '0' }}>
                    <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '17px', fontWeight: '600' }}>{txt(c.name)}</div>
                    <div style={{ fontSize: '13px', color: '#5E5868' }}>{txt(c.meta)}</div>
                    <div style={{ marginTop: '2px', fontSize: '13px', fontWeight: '600' }}>Reading: {txt(c.book.t)}</div>
                  </div>
                  <button
                    type="button"
                    onClick={c.join}
                    disabled={c.joined}
                    style={{
                      height: '38px',
                      padding: '0 16px',
                      borderRadius: '19px',
                      border: '0',
                      background: c.joined ? '#E3F1E6' : '#C24A1A',
                      color: c.joined ? '#1E5A34' : '#FFFFFF',
                      fontFamily: 'inherit',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: c.joined ? 'default' : 'pointer',
                    }}
                  >
                    {c.joined ? 'Joined' : 'Join'}
                  </button>
                </div>
              </Fragment>
            ))}
            {truthy(v.noResults) && (
              <div style={{ padding: '24px 8px', textAlign: 'center', color: '#5E5868', fontSize: '15px' }}>No public club matches that. Why not create one?</div>
            )}
          </div>
        </>
      ) : (
        <>
          <label htmlFor="cname" style={label}>
            Club name
          </label>
          <input
            id="cname"
            type="text"
            value={v.name}
            onChange={v.setName}
            placeholder="e.g. Thursday Night Readers"
            style={{
              marginTop: '8px',
              height: '52px',
              boxSizing: 'border-box',
              padding: '0 16px',
              borderRadius: '16px',
              border: '1px solid #E2D9CB',
              background: '#FFFFFF',
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: '20px',
              fontWeight: '600',
              color: '#1F1B2D',
              outlineColor: '#E8692F',
            }}
          />
          <div style={label}>First book</div>
          <div role="radiogroup" aria-label="First book" style={{ marginTop: '8px', display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
            {(v.books ?? []).map((b: any, i: number) => (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={b.sel ? 'true' : 'false'}
                onClick={b.pick}
                style={{
                  flex: 'none',
                  padding: '4px',
                  borderRadius: '10px',
                  border: `3px solid ${b.sel ? '#C24A1A' : 'transparent'}`,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              >
                <Cover t={b.t} a={b.a} bg={b.bg} fg={b.fg} ac={b.ac} m={b.m} w="64" />
              </button>
            ))}
          </div>
          <div style={label}>Who can join</div>
          <div role="radiogroup" aria-label="Visibility" style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
            {(v.vis ?? []).map((o: any) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={o.sel}
                onClick={o.pick}
                style={{
                  height: '40px',
                  padding: '0 18px',
                  borderRadius: '20px',
                  border: `1px solid ${o.border}`,
                  background: o.bg,
                  color: o.color,
                  fontFamily: 'inherit',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
          <div style={{ marginTop: '8px', fontSize: '14px', color: '#5E5868' }}>{txt(v.visHint)}</div>
          <div style={{ flex: '1', minHeight: '24px' }} />
          <button
            type="button"
            onClick={v.create}
            disabled={!v.canCreate}
            style={{
              height: '60px',
              borderRadius: '30px',
              border: '0',
              background: v.canCreate ? '#C24A1A' : '#E2D9CB',
              color: v.canCreate ? '#FFFFFF' : '#5E5868',
              fontFamily: 'inherit',
              fontSize: '18px',
              fontWeight: '700',
              cursor: v.canCreate ? 'pointer' : 'default',
            }}
          >
            Create club
          </button>
        </>
      )}
    </div>
  );
}
