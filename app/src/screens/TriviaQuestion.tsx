import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/TriviaQuestion.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { left: 12, picked: null };
  }
  componentDidMount() {
    this.timer = setInterval(() => {
      if (this.state.picked === null && this.state.left > 0) this.setState({ left: this.state.left - 1 });
    }, 1000);
  }
  componentWillUnmount() {
    clearInterval(this.timer);
  }
  renderVals() {
    const correct = 'c';
    const picked = this.state.picked;
    const answered = picked !== null;
    const opts = [
      { k: 'a', text: 'The Orchard' },
      { k: 'b', text: 'Second Earth' },
      { k: 'c', text: 'Little Kew' },
      { k: 'd', text: 'The Greenhouse' },
    ];
    const answers = opts.map((o) => {
      let border = '#ECE5DA',
        bg = '#FFFFFF',
        chip = '#F1EADF',
        chipInk = '#1F1B2D',
        note = '',
        noteInk = '#1F1B2D';
      if (answered && o.k === correct) {
        border = '#2F7A4A';
        bg = '#E3F1E6';
        chip = '#2F7A4A';
        chipInk = '#FFFFFF';
        note = 'Correct';
        noteInk = '#1E5A34';
      } else if (answered && o.k === picked) {
        border = '#C24A1A';
        bg = '#FBE4DA';
        chip = '#C24A1A';
        chipInk = '#FFFFFF';
        note = 'Your answer';
        noteInk = '#8A3412';
      }
      return {
        ...o,
        k: o.k.toUpperCase(),
        border,
        bg,
        chip,
        chipInk,
        note,
        noteInk,
        disabled: answered,
        pick: () => {
          if (this.state.picked === null) this.setState({ picked: o.k });
        },
      };
    });
    const left = this.state.left;
    const gotIt = picked === correct;
    return {
      answers,
      left,
      dash: Math.round((left / 15) * 264),
      ringColor: left <= 5 ? '#C24A1A' : '#E8692F',
      answered,
      waiting: !answered,
      score: answered && gotIt ? 860 : 760,
    };
  }
}

export default function TriviaQuestionScreen() {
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
      <div style={{ height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '14px', fontWeight: '800', color: '#5E5868' }}>Question 10 of 10</span>
        <span
          style={{
            height: '32px',
            padding: '0 12px',
            borderRadius: '16px',
            background: '#EFE8FC',
            color: '#3E2D7A',
            display: 'inline-flex',
            alignItems: 'center',
            fontSize: '13px',
            fontWeight: '800',
          }}
        >
          You · {txt(v.score)} pts
        </span>
      </div>
      <div style={{ height: '6px', borderRadius: '3px', background: '#F1EADF' }}>
        <div style={{ width: '100%', height: '6px', borderRadius: '3px', background: '#1F1B2D' }} />
      </div>
      <div style={{ marginTop: '26px', display: 'flex', justifyContent: 'center' }}>
        <div role="timer" aria-label={`${txt(v.left)} seconds left`} style={{ position: 'relative', width: '96px', height: '96px' }}>
          <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
            <circle cx="48" cy="48" r="42" fill="#FFFFFF" stroke="#EFE6DA" strokeWidth="8" />
            <circle
              cx="48"
              cy="48"
              r="42"
              fill="none"
              stroke={v.ringColor}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${txt(v.dash)} 264`}
              transform="rotate(-90 48 48)"
            />
          </svg>
          <span
            style={{
              position: 'absolute',
              left: '0',
              top: '0',
              width: '96px',
              height: '96px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: '34px',
              fontWeight: '700',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {txt(v.left)}
          </span>
        </div>
      </div>
      <h1
        style={{
          margin: '24px 0 0',
          fontFamily: 'Fraunces, Georgia, serif',
          fontSize: '27px',
          fontWeight: '600',
          lineHeight: '1.25',
          letterSpacing: '-0.01em',
          textAlign: 'center',
        }}
      >
        What does Captain Ilse call the ship's hidden garden?
      </h1>
      <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {(v.answers ?? []).map((o: any, o_i: number) => (
          <Fragment key={o_i}>
            <button
              type="button"
              onClick={o?.pick}
              disabled={truthy(o?.disabled)}
              style={{
                height: '60px',
                boxSizing: 'border-box',
                padding: '0 16px',
                borderRadius: '18px',
                border: `2px solid ${txt(o?.border)}`,
                background: o?.bg,
                color: '#1F1B2D',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                fontFamily: 'inherit',
                fontSize: '17px',
                fontWeight: '600',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  background: o?.chip,
                  color: o?.chipInk,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '14px',
                  flex: 'none',
                }}
              >
                {txt(o?.k)}
              </span>
              <span style={{ flex: '1' }}>{txt(o?.text)}</span>
              <span style={{ fontSize: '13px', fontWeight: '800', color: o?.noteInk }}>{txt(o?.note)}</span>
            </button>
          </Fragment>
        ))}
      </div>
      <div style={{ flex: '1' }} />
      {truthy(v.waiting) && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '14px', color: '#5E5868' }}>
            <span style={{ display: 'flex' }}>
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: '#DCEBDF',
                  color: '#24563A',
                  border: '2px solid #FBF7F0',
                  fontSize: '11px',
                  fontWeight: '800',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                A
              </span>
              <span
                style={{
                  marginLeft: '-8px',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: '#DCE6F5',
                  color: '#1F3E73',
                  border: '2px solid #FBF7F0',
                  fontSize: '11px',
                  fontWeight: '800',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                J
              </span>
            </span>
            2 of 4 have answered
          </div>
        </>
      )}
      {truthy(v.answered) && (
        <>
          <A
            href="TriviaResults.dc.html"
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
            See results
          </A>
        </>
      )}
    </div>
  );
}
