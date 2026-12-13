import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Medal from '../components/Medal';

// Converted from mockup/Profile.dc.html
class Logic extends DCLogic {
  renderVals() {
    const app = this.props.app;
    return {
      streak: app.state.streak,
      reset: () => {
        if (confirm('Reset the demo? Your sessions, messages, challenges, clubs, votes and goals go back to the original fake data.')) {
          app.reset();
          this.props.nav('Main.dc.html');
        }
      },
      badges: [
        { n: 'Romance Champion', icon: 'heart', tier: 'bronze', tint: '#FBE1E4' },
        { n: 'Mystery Detective', icon: 'search', tier: 'silver', tint: '#E7E0F6' },
        { n: '30-day Streak', icon: 'flame', tier: 'gold', tint: '#FCE7DA' },
        { n: 'Polyglot Starter', icon: 'globe', tier: 'bronze', tint: '#DCE6F5' },
      ],
      friends: [
        { n: 'Ana Ribeiro', ini: 'A', bg: '#DCEBDF', fg: '#24563A', meta: '21-day streak · reading Orbitfall' },
        { n: 'João Matos', ini: 'J', bg: '#DCE6F5', fg: '#1F3E73', meta: '8-day streak · reading The Glass Detective' },
        { n: 'Marta Sousa', ini: 'M', bg: '#F6DCE4', fg: '#7A2442', meta: '34-day streak · hosts your book club' },
        { n: 'Tiago Lopes', ini: 'T', bg: '#FBEBC7', fg: '#6B4A0A', meta: '3-day streak · reading Ember and Ash' },
      ],
    };
  }
}

export default function ProfileScreen() {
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
        paddingTop: '54px',
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div style={{ height: '52px', padding: '0 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <A
          href="Main.dc.html"
          aria-label="Close profile"
          style={{ width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1F1B2D' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </A>
        <button
          type="button"
          onClick={v.reset}
          aria-label="Settings"
          style={{
            width: '44px',
            height: '44px',
            border: '0',
            borderRadius: '50%',
            background: 'transparent',
            color: '#1F1B2D',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
          </svg>
        </button>
      </div>
      <div style={{ flex: '1', overflow: 'auto', padding: '0 20px 30px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <span
            style={{
              width: '88px',
              height: '88px',
              borderRadius: '50%',
              background: '#EFE8FC',
              color: '#4B3790',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: '32px',
              fontWeight: '700',
            }}
          >
            IN
          </span>
          <h1 style={{ margin: '12px 0 0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '28px', fontWeight: '600', letterSpacing: '-0.01em' }}>
            Inês Carvalho
          </h1>
          <div style={{ marginTop: '2px', fontSize: '15px', color: '#5E5868' }}>Level 14 · Page Turner</div>
          <div style={{ marginTop: '10px', width: '200px' }}>
            <div style={{ height: '6px', borderRadius: '3px', background: '#F1EADF' }}>
              <div style={{ width: '78%', height: '6px', borderRadius: '3px', background: '#A88FE6' }} />
            </div>
            <div style={{ marginTop: '4px', fontSize: '12px', color: '#5E5868' }}>2,340 / 3,000 XP to level 15</div>
          </div>
        </div>
        <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
          <A
            href="Stats.dc.html"
            style={{
              padding: '14px 8px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '1px solid #ECE5DA',
              textAlign: 'center',
              color: '#1F1B2D',
              textDecoration: 'none',
            }}
          >
            <span style={{ display: 'block', fontFamily: 'Fraunces, Georgia, serif', fontSize: '24px', fontWeight: '700' }}>{v.streak}</span>
            <span style={{ display: 'block', fontSize: '12px', color: '#5E5868' }}>day streak</span>
          </A>
          <A
            href="Stats.dc.html"
            style={{
              padding: '14px 8px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '1px solid #ECE5DA',
              textAlign: 'center',
              color: '#1F1B2D',
              textDecoration: 'none',
            }}
          >
            <span style={{ display: 'block', fontFamily: 'Fraunces, Georgia, serif', fontSize: '24px', fontWeight: '700' }}>38</span>
            <span style={{ display: 'block', fontSize: '12px', color: '#5E5868' }}>books in 2026</span>
          </A>
          <A
            href="Stats.dc.html"
            style={{
              padding: '14px 8px',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '1px solid #ECE5DA',
              textAlign: 'center',
              color: '#1F1B2D',
              textDecoration: 'none',
            }}
          >
            <span style={{ display: 'block', fontFamily: 'Fraunces, Georgia, serif', fontSize: '24px', fontWeight: '700' }}>9,840</span>
            <span style={{ display: 'block', fontSize: '12px', color: '#5E5868' }}>minutes</span>
          </A>
        </div>
        <div style={{ marginTop: '12px', borderRadius: '18px', background: '#FFFFFF', border: '1px solid #ECE5DA', overflow: 'hidden' }}>
          <A
            href="Goals.dc.html"
            style={{
              height: '56px',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#1F1B2D',
              textDecoration: 'none',
              borderBottom: '1px solid #F1EADF',
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C24A1A"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="12" cy="12" r="1.5" fill="#C24A1A" />
            </svg>
            <span style={{ flex: '1', fontWeight: '700', fontSize: '15px' }}>Goals</span>
            <span style={{ fontSize: '14px', color: '#5E5868' }}>4 active</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5E5868"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </A>
          <A
            href="Stats.dc.html"
            style={{ height: '56px', padding: '0 16px', display: 'flex', alignItems: 'center', gap: '12px', color: '#1F1B2D', textDecoration: 'none' }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C24A1A"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 20V10M12 20V4M19 20v-7" />
            </svg>
            <span style={{ flex: '1', fontWeight: '700', fontSize: '15px' }}>Stats and streak</span>
            <span style={{ fontSize: '14px', color: '#5E5868' }}>Best 31 days</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5E5868"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </A>
        </div>
        <div style={{ marginTop: '26px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h2 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Badges</h2>
          <A href="Badges.dc.html" style={{ fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
            See all 11
          </A>
        </div>
        <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '8px' }}>
          {(v.badges ?? []).map((b: any, b_i: number) => (
            <Fragment key={b_i}>
              <A
                href="BadgeDetail.dc.html"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#1F1B2D',
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                <Medal icon={b?.icon} tier={b?.tier} tint={b?.tint} size="64" />
                <span style={{ fontSize: '12px', fontWeight: '700', lineHeight: '1.25' }}>{txt(b?.n)}</span>
              </A>
            </Fragment>
          ))}
        </div>
        <h2 style={{ margin: '26px 0 0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Your prizes</h2>
        <div style={{ marginTop: '12px', display: 'flex', gap: '10px', overflowX: 'auto' }}>
          {[
            { t: '€5 voucher', s: 'Harbour Books · code HB-5Q2K', bg: '#DCE6F5', fg: '#1F3E73' },
            { t: 'Free ebook', s: 'Lantern Press · redeem by 31 Dec', bg: '#FBEBC7', fg: '#6B4A0A' },
          ].map((p) => (
            <div key={p.t} style={{ flex: 'none', width: '200px', padding: '14px', borderRadius: '18px', background: p.bg, color: p.fg }}>
              <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: 700 }}>{p.t}</div>
              <div style={{ marginTop: '4px', fontSize: '13px', fontWeight: 600 }}>{p.s}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '26px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h2 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Friends</h2>
          <A href="Search.dc.html" style={{ fontSize: '14px', fontWeight: '700', textDecoration: 'none' }}>
            Add friends
          </A>
        </div>
        <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {(v.friends ?? []).map((f: any, f_i: number) => (
            <Fragment key={f_i}>
              <A
                href="Friend.dc.html"
                style={{
                  height: '60px',
                  boxSizing: 'border-box',
                  padding: '0 14px',
                  borderRadius: '16px',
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
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: f?.bg,
                    color: f?.fg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                  }}
                >
                  {txt(f?.ini)}
                </span>
                <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: '700', fontSize: '15px' }}>{txt(f?.n)}</span>
                  <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(f?.meta)}</span>
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5E5868"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </A>
            </Fragment>
          ))}
        </div>
        <button
          type="button"
          onClick={v.reset}
          style={{
            marginTop: '24px',
            width: '100%',
            height: '52px',
            borderRadius: '26px',
            border: '1px solid #E2D9CB',
            background: '#FFFFFF',
            color: '#8A3412',
            fontFamily: 'inherit',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Reset demo
        </button>
      </div>
    </div>
  );
}
