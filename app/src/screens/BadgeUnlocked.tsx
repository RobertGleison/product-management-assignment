import { DCLogic, useDC } from '../dc/runtime';
import { A } from '../dc/A';
import Medal from '../components/Medal';
import Pet from '../components/Pet';

// Converted from mockup/BadgeUnlocked.dc.html
class Logic extends DCLogic {
  componentDidMount() {
    if (!this.props.app.state.badgeSeen) this.props.app.set((st) => ({ ...st, badgeSeen: true }));
  }
}

export default function BadgeUnlockedScreen() {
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
        padding: 'calc(var(--sat) + 8px) 24px 40px',
      }}
    >
      <style>
        {
          'a{color:#5B45A0}a:hover{color:#3E2D7A}\n@keyframes bc-pop{0%{transform:scale(.4) rotate(-12deg);opacity:0}60%{transform:scale(1.08) rotate(3deg);opacity:1}100%{transform:scale(1) rotate(0)}}\n@keyframes bc-cheer{0%,100%{transform:rotate(0)}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}\n@keyframes bc-glow{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.06);opacity:1}}\n@media (prefers-reduced-motion: reduce){*{animation:none !important}}'
        }
      </style>
      <div style={{ marginTop: '70px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5B45A0' }}>
        Badge unlocked
      </div>
      <div
        style={{ position: 'relative', marginTop: '28px', width: '240px', height: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '0',
            top: '0',
            width: '240px',
            height: '240px',
            borderRadius: '50%',
            background: '#E2D6FA',
            animation: 'bc-glow 2.4s ease-in-out infinite',
          }}
        />
        <div style={{ position: 'relative', animation: 'bc-pop 900ms cubic-bezier(.2,1.2,.4,1) both' }}>
          <Medal icon="heart" tier="bronze" tint="#FBE1E4" size="172" />
        </div>
        <div style={{ position: 'absolute', right: '-24px', bottom: '-14px' }}>
          <Pet mood="happy" size="104" />
        </div>
      </div>
      <h1
        style={{
          margin: '36px 0 0',
          fontFamily: 'Fraunces, Georgia, serif',
          fontSize: '38px',
          fontWeight: '600',
          letterSpacing: '-0.02em',
          textAlign: 'center',
        }}
      >
        Romance Champion
      </h1>
      <p style={{ margin: '8px 0 0', fontSize: '17px', color: '#4A4458', textAlign: 'center' }}>You read 5 romance books!</p>
      <div style={{ marginTop: '26px', width: '100%', boxSizing: 'border-box', padding: '16px 18px', borderRadius: '20px', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
          <span style={{ fontWeight: '700' }}>Next: Silver</span>
          <span style={{ color: '#5E5868' }}>5 / 15 books</span>
        </div>
        <div style={{ marginTop: '10px', height: '8px', borderRadius: '4px', background: '#EDE7F8' }}>
          <div style={{ width: '33%', height: '8px', borderRadius: '4px', background: '#A9B0BC' }} />
        </div>
      </div>
      <div style={{ flex: '1' }} />
      <button
        type="button"
        style={{
          width: '100%',
          height: '60px',
          borderRadius: '30px',
          border: '0',
          background: '#C24A1A',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          fontFamily: 'inherit',
          fontSize: '18px',
          fontWeight: '700',
          cursor: 'pointer',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
        </svg>
        Share
      </button>
      <A
        href="Main.dc.html"
        style={{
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
        Done
      </A>
    </div>
  );
}
