import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/Goals.dc.html
class Logic extends DCLogic {
  renderVals() {
    const clock = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2';
    const book = 'M4 19V5a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13';
    const st = this.props.app.state;
    const units = { books: 'books', minutes: 'min', pages: 'pages' };
    const per = { day: 'per day', week: 'per week', month: 'per month', year: 'in 2027' };
    const created = st.goals.map((g) => ({
      d: g.kind === 'books' ? book : clock,
      title: `Read ${g.target.toLocaleString('en-GB')} ${units[g.kind]} ${per[g.period]}`,
      sub: 'Just started',
      prog: `0 / ${g.target.toLocaleString('en-GB')}`,
      pct: 0,
    }));
    return {
      goals: [
        {
          d: clock,
          title: `Read ${st.goalMinutes} min per day`,
          sub: 'Today',
          prog: `${st.minutesToday} / ${st.goalMinutes}`,
          pct: Math.min(100, Math.round((st.minutesToday / st.goalMinutes) * 100)),
        },
        { d: book, title: 'Read 5 books per month', sub: 'December', prog: '1 / 5', pct: 20 },
        { d: clock, title: '10,000 min in 2026', sub: '25 days left', prog: '9,840', pct: 98 },
        { d: book, title: 'Read 40 books in 2026', sub: '25 days left', prog: '38 / 40', pct: 95 },
        ...created,
      ],
    };
  }
}

export default function GoalsScreen({ embedded = false }: { embedded?: boolean }) {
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
        padding: embedded ? '4px 20px 18px' : 'calc(var(--sat) + 8px) 20px 34px',
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      {!embedded && (
        <div style={{ height: '56px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <A
            href="Profile.dc.html"
            aria-label="Back to profile"
            style={{
              width: '44px',
              height: '44px',
              marginLeft: '-10px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1F1B2D',
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </A>
          <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>Goals</h1>
        </div>
      )}
      <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {(v.goals ?? []).map((g: any, g_i: number) => (
          <Fragment key={g_i}>
            <div style={{ padding: '16px', borderRadius: '20px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: '#FCE7DA',
                    color: '#C24A1A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={g?.d} />
                  </svg>
                </span>
                <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontWeight: '700', fontSize: '15px' }}>{txt(g?.title)}</span>
                  <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(g?.sub)}</span>
                </span>
                <span style={{ fontSize: '14px', fontWeight: '800' }}>{txt(g?.prog)}</span>
              </div>
              <div style={{ marginTop: '12px', height: '8px', borderRadius: '4px', background: '#F1EADF' }}>
                <div style={{ height: '8px', borderRadius: '4px', background: '#E8692F', width: `${txt(g?.pct)}%` }} />
              </div>
            </div>
          </Fragment>
        ))}
      </div>
      {!embedded && (
        <A
          href="Languages.dc.html"
          style={{
            marginTop: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '14px 16px',
            borderRadius: '18px',
            background: '#F1EADF',
            color: '#1F1B2D',
            textDecoration: 'none',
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
            <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9" />
          </svg>
          <span style={{ flex: '1', fontSize: '14px', fontWeight: '600' }}>Language goals live in the Languages tab</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </A>
      )}
      <div style={{ flex: '1', minHeight: '16px' }} />
      <A
        href="NewGoal.dc.html"
        style={{
          height: '60px',
          borderRadius: '30px',
          background: '#C24A1A',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '18px',
          fontWeight: '700',
          textDecoration: 'none',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        New goal
      </A>
    </div>
  );
}
