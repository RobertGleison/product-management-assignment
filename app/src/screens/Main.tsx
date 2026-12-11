import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import Pet from '../components/Pet';
import TabBar from '../components/TabBar';
import TopBar from '../components/TopBar';

// Converted from mockup/Main.dc.html
// Merged with mockup/HomeHappy.dc.html: the screen switches once today's goal is met.
const ANA_MINUTES = 412;

class Logic extends DCLogic {
  renderVals() {
    const { state: st, goalMet } = this.props.app;
    const sprint = st.sprintMinutes;
    const ahead = sprint >= ANA_MINUTES;
    const gap = Math.abs(sprint - ANA_MINUTES);
    const sprintSub = ahead ? (gap ? `${gap} min ahead of Ana` : 'Tied with Ana') : `${gap} min behind Ana`;
    const groups = [
      { name: 'Winter Sprint', rank: ahead ? 1 : 2, sub: sprintSub + ' · 9 days left', bg: '#FCE7DA', fg: '#8A3412', up: ahead },
      ...st.groups.map((g) => ({ name: g.name, rank: 1, sub: `${g.metric} · ${g.days} days left`, bg: '#EFE8FC', fg: '#4B3790' })),
      { name: 'Office Book Bet', rank: 4, sub: 'Pages · 3 days left', bg: '#DCE6F5', fg: '#1F3E73' },
      { name: 'Family Page Race', rank: 1, sub: 'Books · 21 days left', bg: '#DCEBDF', fg: '#24563A' },
    ];
    const left = Math.max(0, st.goalMinutes - st.minutesToday);
    return {
      goalMet,
      streak: st.streak,
      bigLine: goalMet ? 'Goal done' : `${left} min`,
      subLine: goalMet ? 'Pip is wide awake' : 'to wake Pip up',
      progress: Math.min(100, Math.round((st.minutesToday / st.goalMinutes) * 100)),
      tally: `${st.minutesToday} / ${st.goalMinutes}`,
      mood: goalMet ? 'happy' : 'sleepy',
      startLabel: st.timer ? 'Continue reading' : 'Start reading',
      books: [
        {
          t: 'Letters to a Quiet Harbour',
          a: 'Maya Ellison',
          bg: '#EBC1B0',
          fg: '#4A1E22',
          ac: '#C24A1A',
          m: 'wave',
          pct: Math.round((st.page / st.bookPages) * 100),
        },
        { t: 'A Map of Small Hours', a: 'Tomás Reis', bg: '#1F2A44', fg: '#F2C46D', ac: '#F2C46D', m: 'arch', pct: 48 },
        { t: 'Orbitfall', a: 'Kenji Arata', bg: '#0F3B4A', fg: '#A8E6E2', ac: '#A8E6E2', m: 'arch', pct: 12 },
      ],
      groups: groups.map((g, i) => ({ ...g, line: i === 0 ? 'transparent' : '#F1EADF', open: () => this.props.app.set((s) => ({ ...s, openChallenge: g.name })) })),
    };
  }
}

export default function HomeScreen() {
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
      <TopBar heading="Today" />
      <main style={{ flex: '1', overflow: 'auto', padding: '6px 20px 16px', display: 'flex', flexDirection: 'column' }}>
        <section
          aria-label="Today's goal"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px 14px 16px 18px',
            borderRadius: '24px',
            background: '#FFFFFF',
            border: '1px solid #ECE5DA',
          }}
        >
          <div style={{ flex: '1', minWidth: '0' }}>
            <A
              href="Stats.dc.html"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 11px 5px 8px',
                borderRadius: '999px',
                background: '#FCE7DA',
                color: '#8A3412',
                fontWeight: '800',
                fontSize: '13px',
                textDecoration: 'none',
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 21c-3.9 0-7-2.8-7-6.6 0-3.1 2-5.2 3.6-7 .4 1.8 1.4 3 2.6 3.6C11 7.6 12.4 5 15 3c-.3 3 1 4.6 2.4 6.3 1 1.3 1.6 2.7 1.6 4.6 0 4-3.1 7.1-7 7.1z"
                  fill="#E8692F"
                />
              </svg>
              {v.streak}-day streak
            </A>
            <A href="Goals.dc.html" style={{ display: 'block', marginTop: '10px', color: '#1F1B2D', textDecoration: 'none' }}>
              <span
                style={{
                  display: 'block',
                  fontFamily: 'Fraunces, Georgia, serif',
                  fontSize: '34px',
                  fontWeight: '600',
                  lineHeight: '1',
                  letterSpacing: '-0.01em',
                }}
              >
                {v.bigLine}
              </span>
              <span style={{ display: 'block', marginTop: '4px', fontSize: '14px', color: '#5E5868' }}>{v.subLine}</span>
            </A>
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ flex: '1', height: '8px', borderRadius: '4px', background: '#F1EADF' }}>
                <div style={{ width: `${v.progress}%`, height: '8px', borderRadius: '4px', background: '#E8692F' }} />
              </div>
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#5E5868' }}>{v.tally}</span>
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              width: '112px',
              height: '112px',
              borderRadius: '50%',
              background: '#FDEBD9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <Pet mood={v.mood} size="100" />
            {truthy(v.goalMet) && (
              <span
                style={{
                  position: 'absolute',
                  right: '-2px',
                  top: '-2px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: '#C24A1A',
                  border: '3px solid #FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              </span>
            )}
          </div>
        </section>
        <A
          href="ReadMode.dc.html"
          style={{
            marginTop: '12px',
            height: '56px',
            borderRadius: '28px',
            background: '#C24A1A',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontSize: '18px',
            fontWeight: '700',
            textDecoration: 'none',
            boxShadow: '0 10px 24px rgba(194, 74, 26, 0.24)',
            flex: 'none',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.8v14.4L19 12z" fill="#FFFFFF" />
          </svg>
          {v.startLabel}
        </A>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h2 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Continue reading</h2>
          <A href="Library.dc.html" style={{ fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
            Library
          </A>
        </div>
        <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '14px' }}>
          {(v.books ?? []).map((b: any, b_i: number) => (
            <Fragment key={b_i}>
              <A
                href="BookDetail.dc.html"
                aria-label={`${txt(b?.t)}, ${txt(b?.pct)}% read`}
                style={{ display: 'flex', flexDirection: 'column', gap: '8px', textDecoration: 'none', color: '#5E5868' }}
              >
                <Cover t={b?.t} a={b?.a} bg={b?.bg} fg={b?.fg} ac={b?.ac} m={b?.m} w="84" />
                <span style={{ width: '84px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ flex: '1', height: '5px', borderRadius: '3px', background: '#F1EADF' }}>
                    <span style={{ display: 'block', height: '5px', borderRadius: '3px', background: '#E8692F', width: `${txt(b?.pct)}%` }} />
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: '700' }}>{txt(b?.pct)}%</span>
                </span>
              </A>
            </Fragment>
          ))}
        </div>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h2 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Your challenges</h2>
          <A href="Compete.dc.html" style={{ fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
            Compete
          </A>
        </div>
        <div style={{ marginTop: '10px', borderRadius: '20px', background: '#FFFFFF', border: '1px solid #ECE5DA', overflow: 'hidden', flex: 'none' }}>
          {(v.groups ?? []).map((g: any, g_i: number) => (
            <Fragment key={g_i}>
              <A
                href="GroupDetail.dc.html"
                onClick={g?.open}
                style={{
                  height: '54px',
                  padding: '0 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  borderTop: `1px solid ${txt(g?.line)}`,
                  color: '#1F1B2D',
                  textDecoration: 'none',
                }}
              >
                <span
                  style={{
                    width: '42px',
                    height: '32px',
                    borderRadius: '10px',
                    background: g?.bg,
                    color: g?.fg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Fraunces, Georgia, serif',
                    fontSize: '17px',
                    fontWeight: '700',
                    flex: 'none',
                  }}
                >
                  #{txt(g?.rank)}
                </span>
                <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: '700', fontSize: '15px' }}>{txt(g?.name)}</span>
                  <span style={{ fontSize: '13px', color: '#5E5868', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{txt(g?.sub)}</span>
                </span>
                {truthy(g?.up) && (
                  <span style={{ padding: '4px 8px', borderRadius: '999px', background: '#E3F1E6', color: '#1E5A34', fontSize: '12px', fontWeight: '800' }}>
                    Up 1
                  </span>
                )}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5E5868"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </A>
            </Fragment>
          ))}
        </div>
      </main>
      <TabBar active="home" />
    </div>
  );
}
