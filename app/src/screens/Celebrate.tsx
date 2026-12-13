import { DCLogic, useDC } from '../dc/runtime';
import { A } from '../dc/A';
import Pet from '../components/Pet';

// Converted from mockup/Celebrate.dc.html
class Logic extends DCLogic {
  renderVals() {
    const st = this.props.app.state;
    const sess = st.lastSession ?? { minutes: 0, streakUp: false, goalJustMet: false };
    const met = st.minutesToday >= st.goalMinutes;
    const pct = Math.min(1, st.minutesToday / st.goalMinutes);
    return {
      minutes: sess.minutes,
      met,
      mood: met ? 'happy' : 'sleepy',
      line: met
        ? sess.goalJustMet
          ? "Pip is wide awake. Today's goal is done."
          : 'Goal already done. Pip is thrilled.'
        : `${st.goalMinutes - st.minutesToday} min to go. Pip is stirring.`,
      today: st.minutesToday,
      goal: st.goalMinutes,
      dash: `${(119.4 * pct).toFixed(1)} 119.4`,
      streak: st.streak,
      streakLine: sess.streakUp ? 'Streak +1' : 'Streak',
      next: st.badgeSeen ? 'Main.dc.html' : 'BadgeUnlocked.dc.html',
    };
  }
}

export default function CelebrateScreen() {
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
          'a{color:#C24A1A}a:hover{color:#9A3A14}\n@keyframes bc-hop{0%,100%{transform:translateY(0)}40%{transform:translateY(-14px)}60%{transform:translateY(-14px)}}\n@media (prefers-reduced-motion: reduce){*{animation:none !important}}'
        }
      </style>
      {/* Confetti circle and Pip share one box, so Pip stays centred on the circle (cy=210) at any width. */}
      <div style={{ position: 'relative', width: 'calc(100% + 48px)', height: '390px', margin: '24px -24px 0', flexShrink: 0 }}>
      <svg width="100%" height="420" viewBox="0 0 390 420" aria-hidden="true" style={{ position: 'absolute', left: '0', top: '0' }}>
        <circle cx="195" cy="210" r="140" fill="#EFE8FC" />
        <rect x="58" y="70" width="10" height="16" rx="3" fill="#E8692F" transform="rotate(-20 63 78)" />
        <circle cx="318" cy="96" r="6" fill="#A88FE6" />
        <rect x="330" y="230" width="9" height="14" rx="3" fill="#E2B33C" transform="rotate(25 334 237)" />
        <circle cx="44" cy="250" r="5" fill="#E2B33C" />
        <rect x="96" y="30" width="8" height="12" rx="2" fill="#A88FE6" transform="rotate(30 100 36)" />
        <circle cx="280" cy="40" r="4" fill="#E8692F" />
        <rect x="300" y="330" width="8" height="12" rx="2" fill="#E8692F" transform="rotate(-30 304 336)" />
        <circle cx="70" cy="350" r="6" fill="#A88FE6" />
      </svg>
      <div style={{ position: 'absolute', left: '50%', top: '105px', transform: 'translateX(-50%)' }}>
        <Pet mood={v.mood} size="210" />
      </div>
      </div>
      <h1
        style={{
          position: 'relative',
          margin: '0',
          fontFamily: 'Fraunces, Georgia, serif',
          fontSize: '48px',
          fontWeight: '600',
          letterSpacing: '-0.02em',
        }}
      >
        +{v.minutes} {v.minutes === 1 ? 'minute' : 'minutes'}
      </h1>
      <p style={{ position: 'relative', margin: '6px 0 0', fontSize: '17px', color: '#5E5868' }}>{v.line}</p>
      <div style={{ marginTop: '28px', width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
        <div
          style={{
            padding: '16px',
            borderRadius: '20px',
            background: '#FFFFFF',
            border: '1px solid #ECE5DA',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="19" fill="none" stroke="#EFE6DA" strokeWidth="6" />
            <circle cx="24" cy="24" r="19" fill="none" stroke="#E8692F" strokeWidth="6" strokeDasharray={v.dash} transform="rotate(-90 24 24)" />
            {v.met && <path d="M17 24.5l4.5 4.5L31 19" fill="none" stroke="#C24A1A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
          <div>
            <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: '600' }}>
              {v.today}
              <span style={{ fontSize: '15px', color: '#5E5868' }}> / {v.goal}</span>
            </div>
            <div style={{ fontSize: '13px', color: '#5E5868' }}>Daily goal</div>
          </div>
        </div>
        <A
          href="Stats.dc.html"
          style={{
            padding: '16px',
            borderRadius: '20px',
            background: '#FFFFFF',
            border: '1px solid #ECE5DA',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: '#1F1B2D',
            textDecoration: 'none',
          }}
        >
          <span
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#FCE7DA',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 21c-3.9 0-7-2.8-7-6.6 0-3.1 2-5.2 3.6-7 .4 1.8 1.4 3 2.6 3.6C11 7.6 12.4 5 15 3c-.3 3 1 4.6 2.4 6.3 1 1.3 1.6 2.7 1.6 4.6 0 4-3.1 7.1-7 7.1z"
                fill="#E8692F"
              />
            </svg>
          </span>
          <span>
            <span style={{ display: 'block', fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: '600' }}>{v.streak} days</span>
            <span style={{ display: 'block', fontSize: '13px', color: '#5E5868' }}>{v.streakLine}</span>
          </span>
        </A>
      </div>
      <div style={{ flex: '1' }} />
      <A
        href={v.next}
        style={{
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
        Continue
      </A>
    </div>
  );
}
