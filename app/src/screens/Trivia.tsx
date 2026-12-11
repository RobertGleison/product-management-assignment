import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import TabBar from '../components/TabBar';
import TopBar from '../components/TopBar';

// Converted from mockup/Trivia.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { pick: 0 };
  }
  renderVals() {
    const list = [
      { t: 'The Salt Orchard', a: 'Leonor Vaz', bg: '#2F4A3A', fg: '#F3E6C8', ac: '#E8B04B', m: 'sun' },
      { t: 'Summer at Casa Azul', a: 'Clara Monteiro', bg: '#F2C46D', fg: '#5A2A10', ac: '#2C6FB0', m: 'wave' },
      { t: 'Pride and Prejudice', a: 'Jane Austen', bg: '#F4E4D0', fg: '#6B2A3A', ac: '#6B2A3A', m: 'lines' },
    ];
    const books = list.map((b, idx) => {
      const on = idx === this.state.pick;
      return { ...b, sel: on ? 'true' : 'false', ring: on ? '#E8692F' : 'transparent', pick: () => this.setState({ pick: idx }) };
    });
    return { books };
  }
}

export default function TriviaScreen() {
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
        <A
          role="tab"
          aria-selected="false"
          href="Compete.dc.html"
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
          Challenges
        </A>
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
          Trivia
        </span>
      </div>
      <div style={{ flex: '1', padding: '18px 20px 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px', borderRadius: '20px', background: '#EFE8FC', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Cover t="Orbitfall" a="Kenji Arata" bg="#0F3B4A" fg="#A8E6E2" ac="#A8E6E2" m="arch" w="44" />
          <div style={{ flex: '1' }}>
            <div style={{ fontWeight: '700', fontSize: '15px', color: '#2E2160' }}>João is waiting for you</div>
            <div style={{ marginTop: '2px', fontSize: '13px', color: '#4B3790' }}>Orbitfall trivia · 3 in the lobby</div>
          </div>
          <A
            href="TriviaLobby.dc.html"
            style={{
              height: '40px',
              padding: '0 16px',
              borderRadius: '20px',
              background: '#1F1B2D',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              fontSize: '14px',
              fontWeight: '700',
              textDecoration: 'none',
            }}
          >
            Join
          </A>
        </div>
        <h2 style={{ margin: '28px 0 0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: '600' }}>Start a round</h2>
        <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#5E5868' }}>Pick a book you've read. Ten questions, fifteen seconds each.</p>
        <div role="radiogroup" aria-label="Book" style={{ marginTop: '16px', display: 'flex', gap: '14px' }}>
          {(v.books ?? []).map((b: any, b_i: number) => (
            <Fragment key={b_i}>
              <button
                type="button"
                role="radio"
                aria-checked={b?.sel}
                aria-label={b?.t}
                onClick={b?.pick}
                style={{
                  padding: '4px',
                  borderRadius: '12px',
                  border: `3px solid ${txt(b?.ring)}`,
                  background: 'transparent',
                  cursor: 'pointer',
                  position: 'relative',
                }}
              >
                <Cover t={b?.t} a={b?.a} bg={b?.bg} fg={b?.fg} ac={b?.ac} m={b?.m} w="86" />
              </button>
            </Fragment>
          ))}
        </div>
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
          <span style={{ color: '#5E5868' }}>Play with</span>
          <span
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '16px',
              background: '#FFFFFF',
              border: '1px solid #E2D9CB',
              display: 'inline-flex',
              alignItems: 'center',
              fontWeight: '700',
            }}
          >
            Winter Sprint · 7
          </span>
        </div>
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
          Start live round
        </A>
        <div style={{ height: '18px' }} />
      </div>
      <TabBar active="compete" />
    </div>
  );
}
