import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import Medal from '../components/Medal';
import TabBar from '../components/TabBar';
import TopBar from '../components/TopBar';
import Segmented from '../components/Segmented';
import GoalsScreen from './Goals';
import BadgesScreen from './Badges';

// Converted from mockup/Languages.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { lang: 'en', view: 'goals' };
  }
  renderVals() {
    const lv = {
      Beginner: ['#E3F1E6', '#1E5A34'],
      Intermediate: ['#FBEBC7', '#6B4A0A'],
      Advanced: ['#EFE8FC', '#3E2D7A'],
    };
    const data = {
      en: {
        name: 'English',
        books: '3 books',
        mins: '640 min',
        goals: [
          { title: 'Read 2 books in English this quarter', prog: '1 / 2', pct: 50 },
          { title: '20 min in English every day', prog: '14 / 20 min', pct: 70 },
        ],
        discover: [
          { lv: 'Beginner', t: 'The Long Tide', a: 'Noah Whitlock', bg: '#DCE6F0', fg: '#1F3E73', ac: '#5A86C2', m: 'wave' },
          { lv: 'Intermediate', t: 'The Winter Bookshop', a: 'Hana Okafor', bg: '#C9D8E6', fg: '#233047', ac: '#FFFFFF', m: 'sun' },
          { lv: 'Advanced', t: 'Pride and Prejudice', a: 'Jane Austen', bg: '#F4E4D0', fg: '#6B2A3A', ac: '#6B2A3A', m: 'lines' },
        ],
      },
      fr: {
        name: 'French',
        books: '1 book',
        mins: '210 min',
        goals: [{ title: '300 min in French this month', prog: '210 / 300', pct: 70 }],
        discover: [
          { lv: 'Beginner', t: 'Le Jardin des Heures', a: 'Margaux Lefèvre', bg: '#D8E3D0', fg: '#23402E', ac: '#6F9E6B', m: 'arch' },
          { lv: 'Intermediate', t: 'Les Lettres du Phare', a: 'Camille Roux', bg: '#F2DCC2', fg: '#3B2A1A', ac: '#C24A1A', m: 'wave' },
          { lv: 'Advanced', t: 'Le Comte de Monte-Cristo', a: 'Alexandre Dumas', bg: '#2B2233', fg: '#E9C987', ac: '#E9C987', m: 'arch' },
        ],
      },
      es: {
        name: 'Spanish',
        books: '0 books',
        mins: '45 min',
        goals: [{ title: 'Finish 1 book in Spanish by March', prog: '45 / 220 pages', pct: 20 }],
        discover: [
          { lv: 'Beginner', t: 'Verano en Cádiz', a: 'Pablo Ruiz', bg: '#F6D7A7', fg: '#7A2E1F', ac: '#E8692F', m: 'sun' },
          { lv: 'Intermediate', t: 'La Casa de las Palabras', a: 'Lucía Ferrer', bg: '#C94F3D', fg: '#FFF1DD', ac: '#FFD08A', m: 'lines' },
          { lv: 'Advanced', t: 'Don Quijote', a: 'Miguel de Cervantes', bg: '#E7D3A8', fg: '#4A2F12', ac: '#A0522D', m: 'sun' },
        ],
      },
    };
    for (const g of this.props.app.state.langGoals) {
      data[g.lang]?.goals.push({ title: g.title, prog: `0 / ${g.target.toLocaleString('en-GB')} ${g.unit}`, pct: 0 });
    }
    const st = this.state;
    const cur = data[st.lang];
    const langs = ['en', 'fr', 'es'].map((k) => {
      const on = k === st.lang;
      return {
        ...data[k],
        gb: k === 'en',
        fr: k === 'fr',
        es: k === 'es',
        sel: on ? 'true' : 'false',
        ring: on ? '#1F1B2D' : '#ECE5DA',
        pick: () => this.setState({ lang: k }),
      };
    });
    const tabs = [
      { id: 'goals', label: 'Goals' },
      { id: 'discover', label: 'Discover' },
    ].map((t) => {
      const on = t.id === st.view;
      return {
        ...t,
        sel: on ? 'true' : 'false',
        bg: on ? '#FFFFFF' : 'transparent',
        shadow: on ? '0 1px 3px rgba(31,27,45,0.1)' : 'none',
        color: on ? '#1F1B2D' : '#5E5868',
        pick: () => this.setState({ view: t.id }),
      };
    });
    const app = this.props.app;
    return {
      hub: app.state.goalsView ?? 'reading',
      hubs: (
        [
          { id: 'reading', label: 'Reading' },
          { id: 'languages', label: 'Languages' },
          { id: 'badges', label: 'Badges' },
        ] as const
      ).map((h) => ({ ...h, pick: () => app.set((s) => ({ ...s, goalsView: h.id })) })),
      langs,
      tabs,
      langName: cur.name,
      goals: cur.goals,
      discover: cur.discover.map((d) => ({ ...d, lvBg: lv[d.lv][0], lvInk: lv[d.lv][1] })),
      vGoals: st.view === 'goals',
      vDiscover: st.view === 'discover',
      vBadges: st.view === 'badges',
    };
  }
}

export default function LanguagesScreen() {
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
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div style={{ height: 'calc(var(--sat) + 4px)', flex: 'none' }} />
      <TopBar heading="Goals" />
      <Segmented items={v.hubs} active={v.hub} label="Goals" />
      {v.hub === 'reading' && <GoalsScreen embedded />}
      {v.hub === 'badges' && <BadgesScreen embedded />}
      {v.hub === 'languages' && (
        <>
          <div role="radiogroup" aria-label="Language" style={{ marginTop: '16px', padding: '0 20px', display: 'flex', gap: '8px' }}>
            {(v.langs ?? []).map((l: any, l_i: number) => (
              <Fragment key={l_i}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={l?.sel}
                  onClick={l?.pick}
                  style={{
                    flex: '1',
                    minWidth: '0',
                    padding: '10px 10px 10px',
                    borderRadius: '18px',
                    border: `2px solid ${txt(l?.ring)}`,
                    background: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '6px',
                    fontFamily: 'inherit',
                    color: '#1F1B2D',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {truthy(l?.gb) && (
                      <>
                        <svg width="24" height="16" viewBox="0 0 30 20" aria-hidden="true" style={{ borderRadius: '3px' }}>
                          <rect width="30" height="20" fill="#1F3E8F" />
                          <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="4" />
                          <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.4" />
                          <rect x="12" width="6" height="20" fill="#FFFFFF" />
                          <rect y="7" width="30" height="6" fill="#FFFFFF" />
                          <rect x="13.3" width="3.4" height="20" fill="#C8102E" />
                          <rect y="8.3" width="30" height="3.4" fill="#C8102E" />
                        </svg>
                      </>
                    )}
                    {truthy(l?.fr) && (
                      <>
                        <svg width="24" height="16" viewBox="0 0 30 20" aria-hidden="true">
                          <rect width="10" height="20" fill="#1F4BA5" />
                          <rect x="10" width="10" height="20" fill="#FFFFFF" />
                          <rect x="20" width="10" height="20" fill="#D7263D" />
                          <rect x="0.5" y="0.5" width="29" height="19" fill="none" stroke="#E2D9CB" />
                        </svg>
                      </>
                    )}
                    {truthy(l?.es) && (
                      <>
                        <svg width="24" height="16" viewBox="0 0 30 20" aria-hidden="true">
                          <rect width="30" height="20" fill="#C8102E" />
                          <rect y="5" width="30" height="10" fill="#F4C300" />
                        </svg>
                      </>
                    )}
                    <span style={{ fontWeight: '800', fontSize: '15px' }}>{txt(l?.name)}</span>
                  </span>
                  <span style={{ fontSize: '12px', color: '#5E5868', lineHeight: '1.3' }}>
                    {txt(l?.books)}
                    <br />
                    {txt(l?.mins)}
                  </span>
                </button>
              </Fragment>
            ))}
          </div>
          <div
            role="tablist"
            aria-label="Language view"
            style={{ margin: '16px 20px 0', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}
          >
            {(v.tabs ?? []).map((t: any, t_i: number) => (
              <Fragment key={t_i}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={t?.sel}
                  onClick={t?.pick}
                  style={{
                    flex: '1',
                    height: '38px',
                    border: '0',
                    borderRadius: '11px',
                    background: t?.bg,
                    boxShadow: t?.shadow,
                    color: t?.color,
                    fontFamily: 'inherit',
                    fontSize: '15px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  {txt(t?.label)}
                </button>
              </Fragment>
            ))}
          </div>
          <div style={{ flex: '1', padding: '16px 20px 0', display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
            {truthy(v.vGoals) && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {(v.goals ?? []).map((g: any, g_i: number) => (
                    <Fragment key={g_i}>
                      <div style={{ padding: '16px', borderRadius: '20px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' }}>
                          <span style={{ fontWeight: '700', fontSize: '15px', lineHeight: '1.35' }}>{txt(g?.title)}</span>
                          <span style={{ flex: 'none', fontSize: '13px', fontWeight: '800', color: '#5E5868' }}>{txt(g?.prog)}</span>
                        </div>
                        <div style={{ marginTop: '12px', height: '8px', borderRadius: '4px', background: '#F1EADF' }}>
                          <div style={{ height: '8px', borderRadius: '4px', background: '#E8692F', width: `${txt(g?.pct)}%` }} />
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div style={{ flex: '1', minHeight: '16px' }} />
                <A
                  href="LangGoal.dc.html"
                  style={{
                    marginBottom: '18px',
                    height: '56px',
                    borderRadius: '28px',
                    background: '#C24A1A',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '17px',
                    fontWeight: '700',
                    textDecoration: 'none',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  New language goal
                </A>
              </>
            )}
            {truthy(v.vDiscover) && (
              <>
                <p style={{ margin: '0 0 12px', fontSize: '14px', color: '#5E5868' }}>Picked for your {txt(v.langName)} level, easiest first</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingBottom: '16px' }}>
                  {(v.discover ?? []).map((d: any, d_i: number) => (
                    <Fragment key={d_i}>
                      <A
                        href="BookDetail.dc.html"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '14px',
                          padding: '12px',
                          borderRadius: '18px',
                          background: '#FFFFFF',
                          border: '1px solid #ECE5DA',
                          color: '#1F1B2D',
                          textDecoration: 'none',
                        }}
                      >
                        <Cover t={d?.t} a={d?.a} bg={d?.bg} fg={d?.fg} ac={d?.ac} m={d?.m} w="56" />
                        <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span
                            style={{
                              alignSelf: 'flex-start',
                              padding: '3px 8px',
                              borderRadius: '999px',
                              background: d?.lvBg,
                              color: d?.lvInk,
                              fontSize: '11px',
                              fontWeight: '800',
                              letterSpacing: '0.04em',
                              textTransform: 'uppercase',
                            }}
                          >
                            {txt(d?.lv)}
                          </span>
                          <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '17px', fontWeight: '600' }}>{txt(d?.t)}</span>
                          <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(d?.a)}</span>
                        </span>
                      </A>
                    </Fragment>
                  ))}
                </div>
              </>
            )}
            {truthy(v.vBadges) && (
              <>
                <h2 style={{ margin: '0 0 12px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
                  Earned
                </h2>
                <div style={{ display: 'flex', gap: '18px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', width: '96px', textAlign: 'center' }}>
                    <Medal icon="globe" tier="bronze" tint="#DCE6F5" size="72" />
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>Polyglot Starter</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', width: '96px', textAlign: 'center' }}>
                    <Medal icon="book" tier="silver" tint="#E3ECFA" size="72" />
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>Bonjour Reader</span>
                  </div>
                </div>
                <h2
                  style={{ margin: '24px 0 12px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}
                >
                  Next to unlock
                </h2>
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    border: '1px solid #ECE5DA',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                  }}
                >
                  <Medal icon="globe" tier="none" locked="true" size="60" />
                  <div style={{ flex: '1' }}>
                    <div style={{ fontWeight: '700', fontSize: '15px' }}>Bilingual Bookworm</div>
                    <div style={{ fontSize: '13px', color: '#5E5868' }}>Finish a book in two languages</div>
                    <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ flex: '1', height: '6px', borderRadius: '3px', background: '#F1EADF' }}>
                        <span style={{ display: 'block', width: '50%', height: '6px', borderRadius: '3px', background: '#B9A6E8' }} />
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '800', color: '#5E5868' }}>1 / 2</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}
      <TabBar active="languages" />
    </div>
  );
}
