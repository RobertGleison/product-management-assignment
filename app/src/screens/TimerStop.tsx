import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import { clock, elapsedMs } from '../store/AppStore';

// Converted from mockup/TimerStop.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    const st = props.app.state;
    // Suggest a plausible page: about one page per two minutes read.
    const guess = st.page + Math.max(1, Math.round(elapsedMs(st.timer) / 120000));
    this.state = { page: Math.min(st.bookPages, guess) };
  }
  renderVals() {
    const { app } = this.props;
    const { page: from, bookPages } = app.state;
    const clamp = (n) => Math.max(from, Math.min(bookPages, isNaN(n) ? from : n));
    const page = this.state.page;
    return {
      page,
      bookPages,
      timer: app.state.timer,
      minutes: Math.max(1, Math.round(elapsedMs(app.state.timer) / 60000)),
      pages: page - from,
      finished: page === bookPages,
      save: () => app.finishSession(page),
      dec: () => this.setState({ page: clamp(this.state.page - 1) }),
      inc: () => this.setState({ page: clamp(this.state.page + 1) }),
      setPage: (e) => this.setState({ page: clamp(parseInt(e.target.value, 10)) }),
    };
  }
}

export default function TimerStopScreen() {
  const v: any = useDC(Logic);
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        background: '#15121F',
        color: '#1F1B2D',
        fontFamily: 'Figtree, system-ui, sans-serif',
        position: 'relative',
        overflowX: 'hidden',
        overflowY: 'auto',
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          top: '150px',
          textAlign: 'center',
          fontFamily: 'Fraunces, Georgia, serif',
          fontSize: '80px',
          color: '#4A4260',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {clock(elapsedMs(v.timer))}
      </div>
      <section
        aria-labelledby="stop-title"
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          bottom: '0',
          height: '560px',
          boxSizing: 'border-box',
          background: '#FBF7F0',
          borderRadius: '28px 28px 0 0',
          padding: '12px 24px 36px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ alignSelf: 'center', width: '40px', height: '5px', borderRadius: '3px', background: '#D9D1C4' }} />
        <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Cover t="Letters to a Quiet Harbour" a="Maya Ellison" bg="#EBC1B0" fg="#4A1E22" ac="#C24A1A" m="wave" w="44" />
          <div>
            <h1 id="stop-title" style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600' }}>
              {v.minutes} {v.minutes === 1 ? 'minute' : 'minutes'}. Lovely.
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: '15px', color: '#5E5868' }}>Where did you stop?</p>
          </div>
        </div>
        <label
          htmlFor="page"
          style={{ marginTop: '28px', fontSize: '13px', fontWeight: '700', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}
        >
          Current page
        </label>
        <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={v.dec}
            aria-label="One page back"
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              border: '1px solid #E2D9CB',
              background: '#FFFFFF',
              fontSize: '26px',
              color: '#1F1B2D',
              cursor: 'pointer',
            }}
          >
            −
          </button>
          <div
            style={{
              flex: '1',
              height: '64px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '2px solid #E8692F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <input
              id="page"
              type="number"
              value={v.page}
              onChange={v.setPage}
              style={{
                width: '90px',
                border: '0',
                outline: 'none',
                background: 'transparent',
                textAlign: 'right',
                fontFamily: 'Fraunces, Georgia, serif',
                fontSize: '34px',
                fontWeight: '600',
                color: '#1F1B2D',
              }}
            />
            <span style={{ fontSize: '17px', color: '#5E5868' }}>of {v.bookPages}</span>
          </div>
          <button
            type="button"
            onClick={v.inc}
            aria-label="One page forward"
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              border: '1px solid #E2D9CB',
              background: '#FFFFFF',
              fontSize: '26px',
              color: '#1F1B2D',
              cursor: 'pointer',
            }}
          >
            +
          </button>
        </div>
        <p style={{ margin: '10px 0 0', fontSize: '14px', color: '#5E5868', textAlign: 'center' }}>+{txt(v.pages)} pages this session</p>
        {truthy(v.finished) && (
          <>
            <div
              style={{
                marginTop: '22px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '14px 16px',
                borderRadius: '18px',
                background: '#EFE8FC',
              }}
            >
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#5B45A0',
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
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontWeight: '700', fontSize: '15px', color: '#3E2D7A' }}>That's the last page</span>
                <span style={{ fontSize: '13px', color: '#4B3790' }}>We'll mark the book as finished</span>
              </span>
            </div>
          </>
        )}
        <div style={{ flex: '1' }} />
        <A
          href="Celebrate.dc.html"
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
          Save session
        </A>
        <A
          href="Timer.dc.html"
          style={{
            marginTop: '10px',
            height: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            fontWeight: '600',
            textDecoration: 'none',
            color: '#5E5868',
          }}
        >
          Keep reading
        </A>
      </section>
    </div>
  );
}
