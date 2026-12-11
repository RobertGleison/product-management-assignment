import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/CreateGroup.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { name: 'January Kick-off', metric: 'minutes', dur: '1m', copied: false };
  }
  renderVals() {
    const st = this.state;
    const metrics = [
      { id: 'minutes', label: 'Minutes' },
      { id: 'pages', label: 'Pages' },
      { id: 'books', label: 'Books' },
    ].map((m) => {
      const on = m.id === st.metric;
      return {
        ...m,
        sel: on ? 'true' : 'false',
        bg: on ? '#FFFFFF' : 'transparent',
        shadow: on ? '0 1px 3px rgba(31,27,45,0.1)' : 'none',
        color: on ? '#1F1B2D' : '#5E5868',
        pick: () => this.setState({ metric: m.id }),
      };
    });
    const durations = [
      { id: '1w', label: '1 week' },
      { id: '2w', label: '2 weeks' },
      { id: '1m', label: '1 month' },
      { id: 'c', label: 'Custom' },
    ].map((d) => {
      const on = d.id === st.dur;
      return {
        ...d,
        sel: on ? 'true' : 'false',
        bg: on ? '#1F1B2D' : '#FFFFFF',
        color: on ? '#FFFFFF' : '#1F1B2D',
        border: on ? '#1F1B2D' : '#E2D9CB',
        pick: () => this.setState({ dur: d.id }),
      };
    });
    const qr = [];
    const finder = (x, y) => {
      const spots = [
        [0, 0],
        [14, 0],
        [0, 14],
      ];
      for (const [ox, oy] of spots) {
        const fx = x - ox;
        const fy = y - oy;
        if (fx >= -1 && fx <= 7 && fy >= -1 && fy <= 7) {
          if (fx < 0 || fy < 0 || fx > 6 || fy > 6) return 0;
          return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4) ? 1 : 0;
        }
      }
      return -1;
    };
    for (let y = 0; y < 21; y++) {
      for (let x = 0; x < 21; x++) {
        const f = finder(x, y);
        const on = f === -1 ? (x * 7 + y * 13 + x * y * 3) % 5 < 2 : f === 1;
        qr.push(on ? '#1F1B2D' : 'transparent');
      }
    }
    return {
      name: st.name,
      setName: (e) => this.setState({ name: e.target.value }),
      metrics,
      durations,
      qr,
      copyLabel: st.copied ? 'Copied' : 'Copy link',
      copy: () => this.setState({ copied: true }),
      create: () => {
        const name = st.name.trim() || 'New challenge';
        const days = { '1w': 7, '2w': 14, '1m': 30, c: 21 }[st.dur];
        const metric = { minutes: 'Minutes', pages: 'Pages', books: 'Books' }[st.metric];
        this.props.app.set((s) => ({ ...s, groups: [{ name, metric, days, members: ['Inês'] }, ...s.groups] }));
      },
    };
  }
}

export default function CreateGroupScreen() {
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
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div style={{ height: '56px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <A
          href="Compete.dc.html"
          aria-label="Cancel"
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
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </A>
        <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>
          New challenge
        </h1>
      </div>
      <label
        htmlFor="gname"
        style={{ marginTop: '18px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}
      >
        Name
      </label>
      <input
        id="gname"
        type="text"
        value={v.name}
        onChange={v.setName}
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
      <div style={{ marginTop: '20px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
        Compete on (one metric, fixed for the whole challenge)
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
        Duration
      </div>
      <div role="radiogroup" aria-label="Duration" style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {(v.durations ?? []).map((d: any, d_i: number) => (
          <Fragment key={d_i}>
            <button
              type="button"
              role="radio"
              aria-checked={d?.sel}
              onClick={d?.pick}
              style={{
                height: '40px',
                padding: '0 16px',
                borderRadius: '20px',
                border: `1px solid ${txt(d?.border)}`,
                background: d?.bg,
                color: d?.color,
                fontFamily: 'inherit',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              {txt(d?.label)}
            </button>
          </Fragment>
        ))}
      </div>
      <div style={{ marginTop: '22px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
        Invite friends
      </div>
      <div
        style={{
          marginTop: '8px',
          padding: '16px',
          borderRadius: '20px',
          background: '#FFFFFF',
          border: '1px solid #ECE5DA',
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
        }}
      >
        <div
          role="img"
          aria-label="QR code to join the challenge"
          style={{
            width: '112px',
            height: '112px',
            flex: 'none',
            padding: '6px',
            boxSizing: 'border-box',
            borderRadius: '12px',
            background: '#FFFFFF',
            border: '1px solid #ECE5DA',
            display: 'grid',
            gridTemplateColumns: 'repeat(21, minmax(0, 1fr))',
          }}
        >
          {(v.qr ?? []).map((c: any, c_i: number) => (
            <Fragment key={c_i}>
              <span style={{ background: c }} />
            </Fragment>
          ))}
        </div>
        <div style={{ flex: '1', minWidth: '0' }}>
          <div style={{ fontSize: '14px', color: '#5E5868' }}>Scan the code or share the link</div>
          <div style={{ marginTop: '4px', fontWeight: '700', fontSize: '15px' }}>readchamp.app/j/7KQ2</div>
          <button
            type="button"
            onClick={v.copy}
            style={{
              marginTop: '10px',
              height: '40px',
              padding: '0 14px',
              borderRadius: '20px',
              border: '1px solid #E2D9CB',
              background: '#FBF7F0',
              color: '#1F1B2D',
              fontFamily: 'inherit',
              fontSize: '14px',
              fontWeight: '700',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
            </svg>
            {txt(v.copyLabel)}
          </button>
        </div>
      </div>
      <div style={{ flex: '1' }} />
      <A
        href="Compete.dc.html"
        onClick={v.create}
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
        Create challenge
      </A>
    </div>
  );
}
