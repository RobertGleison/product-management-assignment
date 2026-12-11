import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Pet from '../components/Pet';

// Converted from mockup/TriviaResults.dc.html
class Logic extends DCLogic {
  renderVals() {
    const medals = [
      ['#F6E2A8', '#6B4A0A'],
      ['#E6E8EE', '#4A5060'],
      ['#F1D9C6', '#7A4A26'],
      ['#F1EADF', '#5E5868'],
    ];
    const list = [
      { n: 'Ana', ini: 'A', bg: '#DCEBDF', fg: '#24563A', pts: 920, right: 9 },
      { n: 'You', ini: 'I', bg: '#EFE8FC', fg: '#4B3790', pts: 860, right: 8, me: true },
      { n: 'João', ini: 'J', bg: '#DCE6F5', fg: '#1F3E73', pts: 740, right: 7 },
      { n: 'Tiago', ini: 'T', bg: '#FBEBC7', fg: '#6B4A0A', pts: 510, right: 5 },
    ];
    return {
      rows: list.map((r, idx) => ({
        ...r,
        rank: idx + 1,
        medal: medals[idx][0],
        medalInk: medals[idx][1],
        rowBg: r.me ? '#FCE7DA' : '#FFFFFF',
        rowLine: r.me ? '#F1C3A6' : '#ECE5DA',
      })),
    };
  }
}

export default function TriviaResultsScreen() {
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
      <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Pet mood="happy" size="120" />
        <div style={{ marginTop: '8px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5B45A0' }}>
          Round over
        </div>
        <h1 style={{ margin: '6px 0 0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '34px', fontWeight: '600', letterSpacing: '-0.02em' }}>
          You came 2nd
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: '15px', color: '#5E5868' }}>8 of 10 correct · Orbitfall</p>
      </div>
      <ol style={{ listStyle: 'none', margin: '28px 0 0', padding: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {(v.rows ?? []).map((r: any, r_i: number) => (
          <Fragment key={r_i}>
            <li
              style={{
                height: '64px',
                boxSizing: 'border-box',
                padding: '0 16px',
                borderRadius: '18px',
                background: r?.rowBg,
                border: `1px solid ${txt(r?.rowLine)}`,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: r?.medal,
                  color: r?.medalInk,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '14px',
                }}
              >
                {txt(r?.rank)}
              </span>
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: r?.bg,
                  color: r?.fg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                }}
              >
                {txt(r?.ini)}
              </span>
              <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: '700', fontSize: '16px' }}>{txt(r?.n)}</span>
                <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(r?.right)} correct</span>
              </span>
              <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: '700', fontVariantNumeric: 'tabular-nums' }}>
                {txt(r?.pts)}
              </span>
            </li>
          </Fragment>
        ))}
      </ol>
      <div style={{ flex: '1' }} />
      <A
        href="TriviaLobby.dc.html"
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
        Rematch
      </A>
      <A
        href="Trivia.dc.html"
        style={{
          marginTop: '10px',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '16px',
          fontWeight: '700',
          color: '#5E5868',
          textDecoration: 'none',
        }}
      >
        Back to Compete
      </A>
    </div>
  );
}
