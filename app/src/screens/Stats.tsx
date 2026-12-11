import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/Stats.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { month: 'dec', period: 'week' };
  }
  renderVals() {
    const months = {
      nov: {
        label: 'November 2026',
        offset: 6,
        days: 30,
        mins: [22, 35, 0, 41, 18, 25, 30, 0, 12, 45, 38, 20, 0, 55, 33, 28, 40, 0, 15, 22, 61, 0, 0, 37, 42, 25, 31, 48, 26, 32],
        today: 0,
      },
      dec: { label: 'December 2026', offset: 1, days: 31, mins: [45, 32, 60, 28, 51, 18], today: 6 },
    };
    const m = months[this.state.month];
    const cells = [];
    for (let i = 0; i < m.offset; i++) cells.push({ d: '', bg: 'transparent', border: '0', ink: '#1F1B2D', weight: 500, tip: '' });
    for (let d = 1; d <= m.days; d++) {
      const v = m.mins[d - 1];
      const future = v === undefined;
      let bg = '#F1EADF';
      if (!future && v > 0) bg = v < 20 ? '#FBD9C4' : v < 40 ? '#F4A577' : '#E8692F';
      if (future) bg = 'transparent';
      const isToday = d === m.today;
      cells.push({
        d,
        bg,
        border: isToday ? '2px solid #1F1B2D' : '0',
        ink: future ? '#9C95A6' : '#1F1B2D',
        weight: isToday ? 800 : 600,
        tip: future ? '' : d + ' ' + m.label.split(' ')[0] + ': ' + v + ' min',
      });
    }
    const data = {
      week: [
        ['266', 'minutes'],
        ['248', 'pages'],
        ['1', 'book finished'],
        ['38 min', 'average per day'],
      ],
      month: [
        ['234', 'minutes so far'],
        ['214', 'pages'],
        ['1', 'book finished'],
        ['39 min', 'average per day'],
      ],
      year: [
        ['9,840', 'minutes'],
        ['11,200', 'pages'],
        ['38', 'books finished'],
        ['29 min', 'average per day'],
      ],
    };
    const periods = [
      { id: 'week', label: 'Week' },
      { id: 'month', label: 'Month' },
      { id: 'year', label: 'Year' },
    ].map((p) => {
      const on = p.id === this.state.period;
      return {
        ...p,
        sel: on ? 'true' : 'false',
        bg: on ? '#FFFFFF' : 'transparent',
        shadow: on ? '0 1px 3px rgba(31,27,45,0.1)' : 'none',
        color: on ? '#1F1B2D' : '#5E5868',
        pick: () => this.setState({ period: p.id }),
      };
    });
    const isDec = this.state.month === 'dec';
    return {
      streak: this.props.app.state.streak,
      cells,
      monthLabel: m.label,
      prevInk: isDec ? '#1F1B2D' : '#B5AEA3',
      nextInk: isDec ? '#B5AEA3' : '#1F1B2D',
      prev: () => this.setState({ month: 'nov' }),
      next: () => this.setState({ month: 'dec' }),
      periods,
      tiles: data[this.state.period].map(([v, l]) => ({ v, l })),
    };
  }
}

export default function StatsScreen() {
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
        paddingTop: '54px',
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div style={{ height: '56px', padding: '0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <A
          href="Main.dc.html"
          aria-label="Back to Home"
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
        <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>Streak and stats</h1>
      </div>
      <div style={{ flex: '1', overflow: 'auto', padding: '10px 20px 30px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
          <div style={{ padding: '14px 16px', borderRadius: '18px', background: '#FCE7DA', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 21c-3.9 0-7-2.8-7-6.6 0-3.1 2-5.2 3.6-7 .4 1.8 1.4 3 2.6 3.6C11 7.6 12.4 5 15 3c-.3 3 1 4.6 2.4 6.3 1 1.3 1.6 2.7 1.6 4.6 0 4-3.1 7.1-7 7.1z"
                fill="#E8692F"
              />
            </svg>
            <div>
              <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '700', lineHeight: '1' }}>{v.streak} days</div>
              <div style={{ marginTop: '2px', fontSize: '13px', color: '#8A3412', fontWeight: '700' }}>Current streak</div>
            </div>
          </div>
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '1px solid #ECE5DA',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#B88A1C"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8" />
            </svg>
            <div>
              <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '700', lineHeight: '1' }}>31 days</div>
              <div style={{ marginTop: '2px', fontSize: '13px', color: '#5E5868', fontWeight: '700' }}>Best · March</div>
            </div>
          </div>
        </div>
        <section
          aria-label="Reading calendar"
          style={{ marginTop: '12px', padding: '14px 14px 16px', borderRadius: '22px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button
              type="button"
              onClick={v.prev}
              aria-label="Previous month"
              style={{
                width: '40px',
                height: '40px',
                border: '0',
                borderRadius: '50%',
                background: '#F6F1E9',
                color: v.prevInk,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <h2 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '19px', fontWeight: '600' }}>{txt(v.monthLabel)}</h2>
            <button
              type="button"
              onClick={v.next}
              aria-label="Next month"
              style={{
                width: '40px',
                height: '40px',
                border: '0',
                borderRadius: '50%',
                background: '#F6F1E9',
                color: v.nextInk,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          <div
            style={{
              marginTop: '10px',
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: '4px',
              textAlign: 'center',
              fontSize: '12px',
              fontWeight: '800',
              color: '#5E5868',
            }}
          >
            <span>M</span>
            <span>T</span>
            <span>W</span>
            <span>T</span>
            <span>F</span>
            <span>S</span>
            <span>S</span>
          </div>
          <div style={{ marginTop: '6px', display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '4px' }}>
            {(v.cells ?? []).map((c: any, c_i: number) => (
              <Fragment key={c_i}>
                <span title={c?.tip} style={{ height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span
                    style={{
                      width: '36px',
                      height: '36px',
                      boxSizing: 'border-box',
                      borderRadius: '50%',
                      background: c?.bg,
                      border: c?.border,
                      color: c?.ink,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: c?.weight,
                    }}
                  >
                    {txt(c?.d)}
                  </span>
                </span>
              </Fragment>
            ))}
          </div>
          <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px', fontSize: '12px', color: '#5E5868' }}>
            Less
            <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#F1EADF' }} />
            <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#FBD9C4' }} />
            <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#F4A577' }} />
            <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#E8692F' }} />
            More
          </div>
        </section>
        <div role="tablist" aria-label="Period" style={{ marginTop: '16px', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}>
          {(v.periods ?? []).map((p: any, p_i: number) => (
            <Fragment key={p_i}>
              <button
                type="button"
                role="tab"
                aria-selected={p?.sel}
                onClick={p?.pick}
                style={{
                  flex: '1',
                  height: '38px',
                  border: '0',
                  borderRadius: '11px',
                  background: p?.bg,
                  boxShadow: p?.shadow,
                  color: p?.color,
                  fontFamily: 'inherit',
                  fontSize: '15px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                {txt(p?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
          {(v.tiles ?? []).map((t: any, t_i: number) => (
            <Fragment key={t_i}>
              <div style={{ padding: '14px 16px', borderRadius: '18px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
                <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '700' }}>{txt(t?.v)}</div>
                <div style={{ fontSize: '13px', color: '#5E5868' }}>{txt(t?.l)}</div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
