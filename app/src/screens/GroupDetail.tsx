import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/GroupDetail.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { metric: 'minutes' };
  }
  renderVals() {
    const people = {
      ines: { n: 'Inês', i: 'I', bg: '#EFE8FC', fg: '#4B3790', me: true },
      ana: { n: 'Ana', i: 'A', bg: '#DCEBDF', fg: '#24563A' },
      joao: { n: 'João', i: 'J', bg: '#DCE6F5', fg: '#1F3E73' },
      tiago: { n: 'Tiago', i: 'T', bg: '#FBEBC7', fg: '#6B4A0A' },
      marta: { n: 'Marta', i: 'M', bg: '#F6DCE4', fg: '#7A2442' },
      rita: { n: 'Rita', i: 'R', bg: '#E3F1F1', fg: '#1F5656' },
      duarte: { n: 'Duarte', i: 'D', bg: '#EDE6DC', fg: '#5A4630' },
    };
    const data = {
      minutes: { ines: this.props.app.state.sprintMinutes, ana: 412, joao: 350, tiago: 301, marta: 280, rita: 190, duarte: 150 },
      pages: { joao: 1240, ana: 1105, marta: 980, ines: 912, tiago: 860, rita: 540, duarte: 410 },
      books: { ana: 5, ines: 4, joao: 3, marta: 3, tiago: 2, rita: 2, duarte: 1 },
    };
    const units = { minutes: 'min', pages: 'pages', books: 'books' };
    const metric = this.state.metric;
    const ranked = Object.entries(data[metric] as Record<string, number>)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v], idx) => {
        const p = people[k];
        return { ...p, v: v.toLocaleString('en-GB'), rank: idx + 1, label: p.me ? 'You' : p.n };
      });
    const shape = [
      { h: 86, av: 56, ped: '#E6E8EE', pedInk: '#4A5060' },
      { h: 118, av: 70, ped: '#F6E2A8', pedInk: '#6B4A0A' },
      { h: 64, av: 56, ped: '#F1D9C6', pedInk: '#7A4A26' },
    ];
    const podium = [ranked[1], ranked[0], ranked[2]].map((p, idx) => ({
      ...p,
      ...shape[idx],
      ring: p.me ? '#C24A1A' : '#FFFFFF',
    }));
    const rest = ranked.slice(3).map((r) => ({
      ...r,
      rowBg: r.me ? '#FCE7DA' : '#FFFFFF',
      rowLine: r.me ? '#F1C3A6' : '#ECE5DA',
      weight: r.me ? 800 : 600,
    }));
    const metrics = [
      { id: 'minutes', label: 'Minutes' },
      { id: 'pages', label: 'Pages' },
      { id: 'books', label: 'Books' },
    ].map((m) => {
      const on = m.id === metric;
      return {
        ...m,
        pressed: on ? 'true' : 'false',
        bg: on ? '#1F1B2D' : '#FFFFFF',
        color: on ? '#FFFFFF' : '#1F1B2D',
        border: on ? '#1F1B2D' : '#E2D9CB',
        pick: () => this.setState({ metric: m.id }),
      };
    });
    const sess = this.props.app.state.lastSession;
    const myRank = ranked.find((r) => r.me)?.rank;
    const moveText = sess ? `+${sess.minutes} min just now. You're #${myRank}` : '';
    return { podium, rest, metrics, unit: units[metric], showMove: metric === 'minutes' && !!sess, moveText };
  }
}

export default function GroupDetailScreen() {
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
        padding: 'calc(var(--sat) + 8px) 20px 24px',
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div style={{ height: '56px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <A
          href="Compete.dc.html"
          aria-label="Back to Compete"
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
        <div style={{ flex: '1' }}>
          <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>Winter Sprint</h1>
          <div style={{ fontSize: '13px', color: '#5E5868' }}>7 readers · 9 days left · since 16 Nov</div>
        </div>
      </div>
      <div role="tablist" aria-label="Group view" style={{ marginTop: '14px', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}>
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
          Leaderboard
        </span>
        <A
          role="tab"
          aria-selected="false"
          href="GroupChat.dc.html"
          style={{
            flex: '1',
            height: '40px',
            borderRadius: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontWeight: '600',
            fontSize: '15px',
            color: '#5E5868',
            textDecoration: 'none',
          }}
        >
          Chat{' '}
          <span
            style={{
              minWidth: '20px',
              height: '20px',
              padding: '0 6px',
              boxSizing: 'border-box',
              borderRadius: '10px',
              background: '#C24A1A',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: '800',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            3
          </span>
        </A>
      </div>
      <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }} role="group" aria-label="Ranking metric">
        {(v.metrics ?? []).map((m: any, m_i: number) => (
          <Fragment key={m_i}>
            <button
              type="button"
              onClick={m?.pick}
              aria-pressed={m?.pressed}
              style={{
                height: '36px',
                padding: '0 16px',
                borderRadius: '18px',
                border: `1px solid ${txt(m?.border)}`,
                background: m?.bg,
                color: m?.color,
                fontFamily: 'inherit',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              {txt(m?.label)}
            </button>
          </Fragment>
        ))}
      </div>
      {truthy(v.showMove) && (
        <>
          <div
            style={{
              marginTop: '14px',
              alignSelf: 'center',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '999px',
              background: '#E3F1E6',
              color: '#1E5A34',
              fontSize: '13px',
              fontWeight: '700',
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
            {v.moveText}
          </div>
        </>
      )}
      <div style={{ marginTop: '14px', display: 'flex', alignItems: 'flex-end', gap: '10px', height: '246px' }}>
        {(v.podium ?? []).map((p: any, p_i: number) => (
          <Fragment key={p_i}>
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span
                style={{
                  width: `${txt(p?.av)}px`,
                  height: `${txt(p?.av)}px`,
                  borderRadius: '50%',
                  background: p?.bg,
                  color: p?.fg,
                  border: `3px solid ${txt(p?.ring)}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '20px',
                  boxSizing: 'border-box',
                }}
              >
                {txt(p?.i)}
              </span>
              <span style={{ marginTop: '6px', fontWeight: '700', fontSize: '15px' }}>{txt(p?.label)}</span>
              <span style={{ fontSize: '13px', color: '#5E5868' }}>
                {txt(p?.v)} {txt(v.unit)}
              </span>
              <div
                style={{
                  marginTop: '8px',
                  width: '100%',
                  height: `${txt(p?.h)}px`,
                  borderRadius: '16px 16px 6px 6px',
                  background: p?.ped,
                  display: 'flex',
                  justifyContent: 'center',
                  paddingTop: '10px',
                  boxSizing: 'border-box',
                  fontFamily: 'Fraunces, Georgia, serif',
                  fontSize: '26px',
                  fontWeight: '700',
                  color: p?.pedInk,
                }}
              >
                {txt(p?.rank)}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
      <ol style={{ listStyle: 'none', margin: '16px 0 0', padding: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {(v.rest ?? []).map((r: any, r_i: number) => (
          <Fragment key={r_i}>
            <li
              style={{
                height: '56px',
                boxSizing: 'border-box',
                padding: '0 16px',
                borderRadius: '16px',
                background: r?.rowBg,
                border: `1px solid ${txt(r?.rowLine)}`,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span style={{ width: '22px', fontWeight: '800', color: '#5E5868' }}>{txt(r?.rank)}</span>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: r?.bg,
                  color: r?.fg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                }}
              >
                {txt(r?.i)}
              </span>
              <span style={{ flex: '1', fontWeight: r?.weight, fontSize: '15px' }}>{txt(r?.label)}</span>
              <span style={{ fontSize: '15px', fontWeight: '700', fontVariantNumeric: 'tabular-nums' }}>{txt(r?.v)}</span>
            </li>
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
