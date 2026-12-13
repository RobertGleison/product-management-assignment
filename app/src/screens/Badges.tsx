import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Medal from '../components/Medal';

// Converted from mockup/Badges.dc.html
class Logic extends DCLogic {
  renderVals() {
    const tierInk = { bronze: '#7A4A26', silver: '#4A5060', gold: '#6B4A0A' };
    const mk = (b) => {
      const locked = !!b.hint;
      return {
        ...b,
        locked: locked ? 'true' : 'false',
        href: locked ? '#' : 'BadgeDetail.dc.html',
        card: locked ? '#F6F1E9' : '#FFFFFF',
        ink: locked ? '#5E5868' : '#1F1B2D',
        cap: locked ? b.hint : b.tier.charAt(0).toUpperCase() + b.tier.slice(1),
        capInk: locked ? '#5E5868' : tierInk[b.tier],
      };
    };
    return {
      sections: [
        {
          title: 'Genres',
          items: [
            { n: 'Romance Champion', icon: 'heart', tier: 'bronze', tint: '#FBE1E4' },
            { n: 'Mystery Detective', icon: 'search', tier: 'silver', tint: '#E7E0F6' },
            { n: 'Sci-Fi Voyager', icon: 'planet', tier: 'bronze', tint: '#D7EEF0' },
            { n: 'Fantasy Explorer', icon: 'star', tier: 'none', hint: '2/5 fantasy books' },
            { n: 'Thriller Hunter', icon: 'bolt', tier: 'none', hint: '3/5 thriller books' },
            { n: 'Classics Collector', icon: 'book', tier: 'gold', tint: '#F6EAD0' },
          ].map(mk),
        },
        {
          title: 'Habits',
          items: [
            { n: '30-day Streak', icon: 'flame', tier: 'gold', tint: '#FCE7DA' },
            { n: 'Early Bird', icon: 'sunrise', tier: 'bronze', tint: '#FDF0CF' },
            { n: 'Night Owl', icon: 'moon', tier: 'none', hint: '4/10 late sessions' },
          ].map(mk),
        },
        {
          title: 'Friends and languages',
          items: [
            { n: 'Club Regular', icon: 'people', tier: 'silver', tint: '#E3F1E6' },
            { n: 'Trivia Champ', icon: 'trophy', tier: 'none', hint: '2/5 wins' },
            { n: 'Polyglot Starter', icon: 'globe', tier: 'bronze', tint: '#DCE6F5' },
            { n: 'Bonjour Reader', icon: 'book', tier: 'silver', tint: '#E3ECFA' },
            { n: 'Bilingual Bookworm', icon: 'globe', tier: 'none', hint: '1/2 languages' },
          ].map(mk),
        },
      ],
    };
  }
}

export default function BadgesScreen({ embedded = false }: { embedded?: boolean }) {
  const v: any = useDC(Logic);
  const body = (
    <div style={{ flex: '1', overflow: 'auto', padding: '8px 20px 30px' }}>
      {(v.sections ?? []).map((s: any, s_i: number) => (
        <Fragment key={s_i}>
          <section style={{ marginTop: '14px' }}>
            <h2 style={{ margin: '0 0 12px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
              {txt(s?.title)}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px' }}>
              {(s?.items ?? []).map((b: any, b_i: number) => (
                <Fragment key={b_i}>
                  <A
                    href={b?.href}
                    aria-disabled={b?.locked}
                    style={{
                      padding: '14px 6px 12px',
                      borderRadius: '18px',
                      background: b?.card,
                      border: '1px solid #ECE5DA',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      textAlign: 'center',
                      color: '#1F1B2D',
                      textDecoration: 'none',
                    }}
                  >
                    <Medal icon={b?.icon} tier={b?.tier} tint={b?.tint} locked={b?.locked} size="64" />
                    <span style={{ fontSize: '13px', fontWeight: '700', lineHeight: '1.25', color: b?.ink }}>{txt(b?.n)}</span>
                    <span style={{ fontSize: '11px', fontWeight: '700', color: b?.capInk }}>{txt(b?.cap)}</span>
                  </A>
                </Fragment>
              ))}
            </div>
          </section>
        </Fragment>
      ))}
    </div>
  );
  if (embedded) return body;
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
        paddingTop: '54px',
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div style={{ height: '56px', padding: '0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <A
          href="Profile.dc.html"
          aria-label="Back to profile"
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
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </A>
        <div style={{ flex: '1' }}>
          <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>Badges</h1>
          <div style={{ fontSize: '13px', color: '#5E5868' }}>11 of 24 unlocked · tiers at 5, 15 and 30 books</div>
        </div>
      </div>
      {body}
    </div>
  );
}
