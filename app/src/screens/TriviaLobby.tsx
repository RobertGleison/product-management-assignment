import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';

// Converted from mockup/TriviaLobby.dc.html
class Logic extends DCLogic {
  renderVals() {
    const base = { op: 1, anim: 'none', line: 'solid', ring: '#FFFFFF', tagColor: '#5E5868' };
    return {
      players: [
        { ...base, n: 'João', ini: 'J', bg: '#DCE6F5', fg: '#1F3E73', tag: 'Host', tagColor: '#1F3E73' },
        { ...base, n: 'Ana', ini: 'A', bg: '#DCEBDF', fg: '#24563A', tag: 'Ready', tagColor: '#1E5A34' },
        { ...base, n: 'Tiago', ini: 'T', bg: '#FBEBC7', fg: '#6B4A0A', tag: 'Ready', tagColor: '#1E5A34' },
        { ...base, n: 'You', ini: 'I', bg: '#EFE8FC', fg: '#4B3790', ring: '#C24A1A', tag: 'Joined' },
        {
          ...base,
          n: 'Marta',
          ini: 'M',
          bg: '#FBF7F0',
          fg: '#7A2442',
          line: 'dashed',
          ring: '#CFC7BA',
          tag: 'Invited',
          anim: 'bc-wait 1.6s ease-in-out infinite',
        },
      ],
    };
  }
}

export default function TriviaLobbyScreen() {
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
      <style>
        {
          'a{color:#C24A1A}a:hover{color:#9A3A14}\n@keyframes bc-wait{0%,100%{opacity:.45}50%{opacity:1}}\n@media (prefers-reduced-motion: reduce){*{animation:none !important}}'
        }
      </style>
      <div style={{ height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <A
          href="Trivia.dc.html"
          aria-label="Leave lobby"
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
        <span
          style={{
            height: '32px',
            padding: '0 12px',
            borderRadius: '16px',
            background: '#F1EADF',
            display: 'inline-flex',
            alignItems: 'center',
            fontSize: '13px',
            fontWeight: '800',
            letterSpacing: '0.04em',
          }}
        >
          ROOM 4821
        </span>
      </div>
      <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Cover t="Orbitfall" a="Kenji Arata" bg="#0F3B4A" fg="#A8E6E2" ac="#A8E6E2" m="arch" w="112" />
        <h1 style={{ margin: '18px 0 0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '30px', fontWeight: '600', letterSpacing: '-0.01em' }}>
          Orbitfall trivia
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: '15px', color: '#5E5868' }}>Hosted by João · 10 questions · 15 s each</p>
      </div>
      <h2 style={{ margin: '30px 0 12px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
        In the lobby · 4 of 5
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '8px' }}>
        {(v.players ?? []).map((p: any, p_i: number) => (
          <Fragment key={p_i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: p?.op, animation: p?.anim }}>
              <span
                style={{
                  width: '56px',
                  height: '56px',
                  boxSizing: 'border-box',
                  borderRadius: '50%',
                  background: p?.bg,
                  color: p?.fg,
                  border: `2px ${txt(p?.line)} ${txt(p?.ring)}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '18px',
                }}
              >
                {txt(p?.ini)}
              </span>
              <span style={{ fontSize: '13px', fontWeight: '700' }}>{txt(p?.n)}</span>
              <span style={{ fontSize: '11px', fontWeight: '700', color: p?.tagColor }}>{txt(p?.tag)}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <div style={{ flex: '1' }} />
      <A
        href="TriviaQuestion.dc.html"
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
        I'm ready
      </A>
      <p style={{ margin: '12px 0 0', textAlign: 'center', fontSize: '13px', color: '#5E5868' }}>The round starts when João taps Go</p>
    </div>
  );
}
