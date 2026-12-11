import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/NewGoal.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { metric: 'pages', period: 'week', target: 250 };
  }
  renderVals() {
    const st = this.state;
    const cfg = { books: { step: 1, def: 2, unit: 'books' }, minutes: { step: 10, def: 30, unit: 'min' }, pages: { step: 50, def: 250, unit: 'pages' } };
    const words = { day: 'every day', week: 'every week', month: 'every month', year: 'in 2027' };
    const metrics = [
      { id: 'books', label: 'Books' },
      { id: 'minutes', label: 'Minutes' },
      { id: 'pages', label: 'Pages' },
    ].map((m) => {
      const on = m.id === st.metric;
      return {
        ...m,
        sel: on ? 'true' : 'false',
        bg: on ? '#FFFFFF' : 'transparent',
        shadow: on ? '0 1px 3px rgba(31,27,45,0.1)' : 'none',
        color: on ? '#1F1B2D' : '#5E5868',
        pick: () => this.setState({ metric: m.id, target: cfg[m.id].def }),
      };
    });
    const periods = [
      { id: 'day', label: 'Day' },
      { id: 'week', label: 'Week' },
      { id: 'month', label: 'Month' },
      { id: 'year', label: 'Year' },
    ].map((p) => {
      const on = p.id === st.period;
      return {
        ...p,
        sel: on ? 'true' : 'false',
        bg: on ? '#1F1B2D' : '#FFFFFF',
        color: on ? '#FFFFFF' : '#1F1B2D',
        border: on ? '#1F1B2D' : '#E2D9CB',
        pick: () => this.setState({ period: p.id }),
      };
    });
    const c = cfg[st.metric];
    const unit = st.metric === 'books' && st.target === 1 ? 'book' : c.unit;
    return {
      metrics,
      periods,
      target: st.target.toLocaleString('en-GB'),
      unit,
      summary: (st.metric === 'books' ? 'Finish ' : 'Read ') + st.target.toLocaleString('en-GB') + ' ' + unit + ' ' + words[st.period],
      dec: () => this.setState({ target: Math.max(c.step, this.state.target - c.step) }),
      inc: () => this.setState({ target: this.state.target + c.step }),
      save: () => this.props.app.set((s) => ({ ...s, goals: [...s.goals, { kind: st.metric, target: st.target, period: st.period }] })),
    };
  }
}

export default function NewGoalScreen() {
  const v: any = useDC(Logic);
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        background: '#8F8A96',
        color: '#1F1B2D',
        fontFamily: 'Figtree, system-ui, sans-serif',
        position: 'relative',
        overflowX: 'hidden',
        overflowY: 'auto',
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <A href="Goals.dc.html" aria-label="Close" style={{ position: 'absolute', left: '0', top: '0', right: '0', height: '280px' }} />
      <section
        aria-labelledby="ng-title"
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          bottom: '0',
          height: '570px',
          boxSizing: 'border-box',
          background: '#FBF7F0',
          borderRadius: '28px 28px 0 0',
          padding: '12px 22px 34px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ alignSelf: 'center', width: '40px', height: '5px', borderRadius: '3px', background: '#D9D1C4' }} />
        <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 id="ng-title" style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600' }}>
            New goal
          </h1>
          <A
            href="Goals.dc.html"
            aria-label="Close"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#F1EADF',
              color: '#1F1B2D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </A>
        </div>
        <div style={{ marginTop: '20px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
          Measure
        </div>
        <div role="radiogroup" aria-label="Metric" style={{ marginTop: '8px', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}>
          {(v.metrics ?? []).map((m: any, m_i: number) => (
            <Fragment key={m_i}>
              <button
                type="button"
                role="radio"
                aria-checked={m?.sel}
                onClick={m?.pick}
                style={{
                  flex: '1',
                  height: '40px',
                  border: '0',
                  borderRadius: '11px',
                  background: m?.bg,
                  boxShadow: m?.shadow,
                  color: m?.color,
                  fontFamily: 'inherit',
                  fontSize: '15px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                {txt(m?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        <div style={{ marginTop: '20px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
          Period
        </div>
        <div role="radiogroup" aria-label="Period" style={{ marginTop: '8px', display: 'flex', gap: '6px' }}>
          {(v.periods ?? []).map((p: any, p_i: number) => (
            <Fragment key={p_i}>
              <button
                type="button"
                role="radio"
                aria-checked={p?.sel}
                onClick={p?.pick}
                style={{
                  flex: '1',
                  height: '40px',
                  borderRadius: '20px',
                  border: `1px solid ${txt(p?.border)}`,
                  background: p?.bg,
                  color: p?.color,
                  fontFamily: 'inherit',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                {txt(p?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        <div style={{ marginTop: '20px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
          Target
        </div>
        <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={v.dec}
            aria-label="Lower target"
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              border: '1px solid #E2D9CB',
              background: '#FFFFFF',
              fontSize: '24px',
              color: '#1F1B2D',
              cursor: 'pointer',
            }}
          >
            −
          </button>
          <div
            style={{
              flex: '1',
              height: '60px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '2px solid #E8692F',
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'center',
              gap: '8px',
              paddingTop: '10px',
              boxSizing: 'border-box',
            }}
          >
            <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '32px', fontWeight: '600', lineHeight: '1' }}>{txt(v.target)}</span>
            <span style={{ fontSize: '16px', color: '#5E5868' }}>{txt(v.unit)}</span>
          </div>
          <button
            type="button"
            onClick={v.inc}
            aria-label="Raise target"
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              border: '1px solid #E2D9CB',
              background: '#FFFFFF',
              fontSize: '24px',
              color: '#1F1B2D',
              cursor: 'pointer',
            }}
          >
            +
          </button>
        </div>
        <p
          style={{
            margin: '18px 0 0',
            padding: '12px 14px',
            borderRadius: '14px',
            background: '#EFE8FC',
            color: '#2E2160',
            fontSize: '15px',
            fontWeight: '600',
            textAlign: 'center',
          }}
        >
          {txt(v.summary)}
        </p>
        <div style={{ flex: '1' }} />
        <A
          href="Goals.dc.html"
          onClick={v.save}
          style={{
            height: '60px',
            borderRadius: '30px',
            background: '#C24A1A',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            fontWeight: '700',
            textDecoration: 'none',
          }}
        >
          Add goal
        </A>
      </section>
    </div>
  );
}
