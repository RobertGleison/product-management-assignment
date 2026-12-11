import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import { clock, elapsedMs } from '../store/AppStore';

// Converted from mockup/Timer.dc.html
// The clock lives in the app store (start time, not ticks), so it stays right in the background.
class Logic extends DCLogic {
  componentDidMount() {
    this.props.app.startTimer();
    this.tick = setInterval(() => this.__rerender?.(), 1000);
  }
  componentWillUnmount() {
    clearInterval(this.tick);
  }
  renderVals() {
    const app = this.props.app;
    const st = app.state;
    const ms = elapsedMs(st.timer);
    const paused = !!st.timer && !st.timer.startedAt;
    const today = st.minutesToday + Math.floor(ms / 60000);
    return {
      time: clock(ms),
      today,
      goal: st.goalMinutes,
      fromPage: st.page,
      pct: Math.min(100, Math.round((today / st.goalMinutes) * 100)),
      running: !paused,
      paused,
      status: paused ? 'Paused' : 'Reading',
      btnLabel: paused ? 'Resume' : 'Pause',
      toggle: () => app.togglePause(),
    };
  }
}

export default function TimerScreen() {
  const v: any = useDC(Logic);
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        background: '#1F1B2D',
        color: '#F5F0E8',
        fontFamily: 'Figtree, system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflowX: 'hidden',
        overflowY: 'auto',
        padding: 'calc(var(--sat) + 8px) 24px 40px',
      }}
    >
      <style>{'a{color:#F08A4B}a:hover{color:#F7B184}'}</style>
      <div style={{ width: '100%', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <A
          href="Library.dc.html"
          aria-label="Minimise timer, it keeps running"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            background: '#2C2740',
            color: '#F5F0E8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </A>
        <h1 style={{ margin: '0', fontSize: '15px', fontWeight: '600', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#CFC8DA' }}>
          {txt(v.status)}
        </h1>
        <div style={{ width: '44px' }} />
      </div>
      <div style={{ marginTop: '28px' }}>
        <Cover t="Letters to a Quiet Harbour" a="Maya Ellison" bg="#EBC1B0" fg="#4A1E22" ac="#C24A1A" m="wave" w="156" />
      </div>
      <div style={{ marginTop: '22px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: '600' }}>Letters to a Quiet Harbour</div>
        <div style={{ marginTop: '4px', fontSize: '15px', color: '#CFC8DA' }}>Maya Ellison · from page {v.fromPage}</div>
      </div>
      <div
        aria-live="polite"
        style={{
          marginTop: '26px',
          fontFamily: 'Fraunces, Georgia, serif',
          fontSize: '80px',
          fontWeight: '400',
          letterSpacing: '-0.02em',
          fontVariantNumeric: 'tabular-nums',
          lineHeight: '1',
        }}
      >
        {txt(v.time)}
      </div>
      <div style={{ marginTop: '22px', width: '240px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#CFC8DA' }}>
          <span>Today</span>
          <span>
            {txt(v.today)} / {v.goal} min
          </span>
        </div>
        <div style={{ marginTop: '8px', height: '8px', borderRadius: '4px', background: '#342E47', overflow: 'hidden' }}>
          <div style={{ height: '8px', borderRadius: '4px', background: '#F08A4B', width: `${txt(v.pct)}%` }} />
        </div>
      </div>
      <div style={{ flex: '1' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
        <button
          type="button"
          onClick={v.toggle}
          aria-label={v.btnLabel}
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            border: '1.5px solid #4A4260',
            background: '#2C2740',
            color: '#F5F0E8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {truthy(v.running) && (
            <>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1.5" fill="#F5F0E8" />
                <rect x="14" y="5" width="4" height="14" rx="1.5" fill="#F5F0E8" />
              </svg>
            </>
          )}
          {truthy(v.paused) && (
            <>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4.8v14.4L19 12z" fill="#F5F0E8" />
              </svg>
            </>
          )}
        </button>
        <A
          href="TimerStop.dc.html"
          style={{
            height: '72px',
            padding: '0 34px',
            borderRadius: '36px',
            background: '#E8692F',
            color: '#1F1B2D',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '18px',
            fontWeight: '800',
            textDecoration: 'none',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="5" width="14" height="14" rx="3" fill="#1F1B2D" />
          </svg>
          Stop
        </A>
      </div>
      <p style={{ margin: '18px 0 0', fontSize: '13px', color: '#ADA5BB', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" />
        </svg>
        Keeps counting when you lock your phone
      </p>
    </div>
  );
}
