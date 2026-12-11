import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import TabBar from '../components/TabBar';
import TopBar from '../components/TopBar';

// Converted from mockup/Compete.dc.html
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

class Logic extends DCLogic {
  renderVals() {
    const st = this.props.app.state;
    const created = st.groups.map((g) => ({
      ini: initials(g.name),
      name: g.name,
      meta: `${g.metric} · 1 reader`,
      open: () => this.props.app.set((s) => ({ ...s, openChallenge: g.name })),
      rank: 1,
      left: `${g.days} days left`,
      bg: '#EFE8FC',
      fg: '#4B3790',
    }));
    const open = (name: string) => () => this.props.app.set((s) => ({ ...s, openChallenge: name }));
    return {
      groups: [
        ...created,
        {
          ini: 'WS',
          name: 'Winter Sprint',
          meta: 'Minutes · 7 readers',
          rank: st.sprintMinutes >= 412 ? 1 : 2,
          left: '9 days left',
          bg: '#FCE7DA',
          fg: '#8A3412',
          open: open('Winter Sprint'),
        },
        { ini: 'OB', name: 'Office Book Bet', meta: 'Pages · 12 readers', rank: 4, left: '3 days left', bg: '#DCE6F5', fg: '#1F3E73', open: open('Office Book Bet') },
        { ini: 'FP', name: 'Family Page Race', meta: 'Books · 5 readers', rank: 1, left: '21 days left', bg: '#DCEBDF', fg: '#24563A', open: open('Family Page Race') },
      ],
    };
  }
}

export default function CompeteScreen() {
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
      <TopBar heading="Compete" />
      <div role="tablist" aria-label="Compete" style={{ margin: '12px 20px 0', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}>
        <span
          role="tab"
          aria-selected="true"
          style={{
            flex: '1',
            height: '40px',
            borderRadius: '11px',
            background: '#FFFFFF',
            boxShadow: '0 1px 3px rgba(31,27,45,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '700',
            fontSize: '15px',
          }}
        >
          Challenges
        </span>
        <A
          role="tab"
          aria-selected="false"
          href="Trivia.dc.html"
          style={{
            flex: '1',
            height: '40px',
            borderRadius: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '600',
            fontSize: '15px',
            color: '#5E5868',
            textDecoration: 'none',
          }}
        >
          Trivia
        </A>
      </div>
      <div style={{ flex: '1', padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {(v.groups ?? []).map((g: any, g_i: number) => (
          <Fragment key={g_i}>
            <A
              href="GroupDetail.dc.html"
              onClick={g?.open}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '16px',
                borderRadius: '20px',
                background: '#FFFFFF',
                border: '1px solid #ECE5DA',
                color: '#1F1B2D',
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '16px',
                  background: g?.bg,
                  color: g?.fg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Fraunces, Georgia, serif',
                  fontSize: '20px',
                  fontWeight: '700',
                  flex: 'none',
                }}
              >
                {txt(g?.ini)}
              </span>
              <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span style={{ fontWeight: '700', fontSize: '16px' }}>{txt(g?.name)}</span>
                <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(g?.meta)}</span>
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
                <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '24px', fontWeight: '700' }}>#{txt(g?.rank)}</span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#5E5868' }}>{txt(g?.left)}</span>
              </span>
            </A>
          </Fragment>
        ))}
      </div>
      <div style={{ padding: '16px 20px 18px' }}>
        <A
          href="CreateGroup.dc.html"
          style={{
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
          New challenge
        </A>
      </div>
      <TabBar active="compete" />
    </div>
  );
}
