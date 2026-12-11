import { DCLogic, useDC } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import Pet from '../components/Pet';

// Converted from mockup/ClubWinner.dc.html
class Logic extends DCLogic {
  renderVals() {
    return {};
  }
}

export default function ClubWinnerScreen() {
  useDC(Logic);
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        background: '#EFE8FC',
        color: '#1F1B2D',
        fontFamily: 'Figtree, system-ui, sans-serif',
        position: 'relative',
        overflowX: 'hidden',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 'calc(var(--sat) + 8px) 24px 34px',
      }}
    >
      <style>
        {
          'a{color:#5B45A0}a:hover{color:#3E2D7A}\n@keyframes bc-rise{0%{transform:translateY(24px) scale(.92);opacity:0}100%{transform:none;opacity:1}}\n@media (prefers-reduced-motion: reduce){*{animation:none !important}}'
        }
      </style>
      <svg width="390" height="400" viewBox="0 0 390 400" aria-hidden="true" style={{ position: 'absolute', left: '0', top: '80px' }}>
        <rect x="50" y="60" width="10" height="16" rx="3" fill="#E8692F" transform="rotate(-20 55 68)" />
        <circle cx="330" cy="90" r="6" fill="#A88FE6" />
        <rect x="320" y="250" width="9" height="14" rx="3" fill="#E2B33C" transform="rotate(25 324 257)" />
        <circle cx="40" cy="260" r="5" fill="#E2B33C" />
        <rect x="290" y="20" width="8" height="12" rx="2" fill="#E8692F" transform="rotate(30 294 26)" />
        <circle cx="90" cy="20" r="4" fill="#A88FE6" />
      </svg>
      <div
        style={{
          position: 'relative',
          marginTop: '46px',
          fontSize: '13px',
          fontWeight: '800',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#4B3790',
        }}
      >
        Marta's Book Club · Round 8
      </div>
      <h1
        style={{
          position: 'relative',
          margin: '8px 0 0',
          fontFamily: 'Fraunces, Georgia, serif',
          fontSize: '30px',
          fontWeight: '600',
          letterSpacing: '-0.01em',
          textAlign: 'center',
        }}
      >
        This round's book is
      </h1>
      <div style={{ position: 'relative', marginTop: '26px', animation: 'bc-rise 800ms cubic-bezier(.2,1.1,.4,1) both' }}>
        <Cover t="The Winter Bookshop" a="Hana Okafor" bg="#C9D8E6" fg="#233047" ac="#FFFFFF" m="sun" w="164" />
        <div style={{ position: 'absolute', right: '-58px', bottom: '-22px' }}>
          <Pet mood="happy" size="96" />
        </div>
      </div>
      <div
        style={{ position: 'relative', marginTop: '26px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '28px', fontWeight: '600', textAlign: 'center' }}
      >
        The Winter Bookshop
      </div>
      <p style={{ position: 'relative', margin: '6px 0 0', fontSize: '15px', color: '#4A4458', textAlign: 'center' }}>
        Hana Okafor · picked by Marta · 4 of 10 votes
      </p>
      <div
        style={{
          position: 'relative',
          marginTop: '18px',
          padding: '8px 14px',
          borderRadius: '999px',
          background: '#FFFFFF',
          fontSize: '14px',
          fontWeight: '700',
          color: '#2E2160',
        }}
      >
        Starts 21 Dec · chapter chats open as you read
      </div>
      <div style={{ flex: '1' }} />
      <A
        href="Library.dc.html"
        style={{
          position: 'relative',
          width: '100%',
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
        Add to my library
      </A>
      <A
        href="ClubDetail.dc.html"
        style={{
          position: 'relative',
          marginTop: '10px',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '16px',
          fontWeight: '700',
          textDecoration: 'none',
          color: '#4B3790',
        }}
      >
        Back to club
      </A>
    </div>
  );
}
