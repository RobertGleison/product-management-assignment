import { Fragment } from 'react';
import { DCLogic, useDC } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import Medal from '../components/Medal';

// Converted from mockup/Friend.dc.html
class Logic extends DCLogic {
  renderVals() {
    return {
      books: [
        { t: 'Orbitfall', a: 'Kenji Arata', bg: '#0F3B4A', fg: '#A8E6E2', ac: '#A8E6E2', m: 'arch' },
        { t: 'Letters to a Quiet Harbour', a: 'Maya Ellison', bg: '#EBC1B0', fg: '#4A1E22', ac: '#C24A1A', m: 'wave' },
        { t: 'The Glass Detective', a: 'R. M. Hale', bg: '#3B2B4F', fg: '#EDE2FA', ac: '#B99CF0', m: 'lines' },
        { t: 'The Long Tide', a: 'Noah Whitlock', bg: '#DCE6F0', fg: '#1F3E73', ac: '#5A86C2', m: 'wave' },
        { t: 'Ember and Ash', a: 'Sera Quinn', bg: '#7A2E1F', fg: '#F7D9B0', ac: '#F08A4B', m: 'sun' },
        { t: 'The Salt Orchard', a: 'Leonor Vaz', bg: '#2F4A3A', fg: '#F3E6C8', ac: '#E8B04B', m: 'sun' },
        { t: 'Harbour Lights', a: 'E. Moreno', bg: '#F6CFC4', fg: '#5A1E2A', ac: '#C24A1A', m: 'sun' },
        { t: 'A Map of Small Hours', a: 'Tomás Reis', bg: '#1F2A44', fg: '#F2C46D', ac: '#F2C46D', m: 'arch' },
      ],
    };
  }
}

export default function FriendScreen() {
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
      <div style={{ height: '52px', padding: '0 10px', display: 'flex', alignItems: 'center' }}>
        <A
          href="Profile.dc.html"
          aria-label="Back to your profile"
          style={{ width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1F1B2D' }}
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
      </div>
      <div style={{ flex: '1', overflow: 'auto', padding: '0 20px 30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: '#DCEBDF',
              color: '#24563A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: '30px',
              fontWeight: '700',
              flex: 'none',
            }}
          >
            AR
          </span>
          <div>
            <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '28px', fontWeight: '600', letterSpacing: '-0.01em' }}>Ana Ribeiro</h1>
            <div style={{ marginTop: '2px', fontSize: '14px', color: '#5E5868' }}>Level 17 · friends since March</div>
          </div>
        </div>
        <div style={{ marginTop: '18px', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
          <div style={{ padding: '12px 8px', borderRadius: '16px', background: '#FFFFFF', border: '1px solid #ECE5DA', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: '700' }}>21</div>
            <div style={{ fontSize: '12px', color: '#5E5868' }}>day streak</div>
          </div>
          <div style={{ padding: '12px 8px', borderRadius: '16px', background: '#FFFFFF', border: '1px solid #ECE5DA', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: '700' }}>11,320</div>
            <div style={{ fontSize: '12px', color: '#5E5868' }}>min in 2026</div>
          </div>
          <div style={{ padding: '12px 8px', borderRadius: '16px', background: '#FFFFFF', border: '1px solid #ECE5DA', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: '700' }}>44</div>
            <div style={{ fontSize: '12px', color: '#5E5868' }}>books in 2026</div>
          </div>
        </div>
        <div style={{ marginTop: '14px', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
          <A
            href="CreateGroup.dc.html"
            style={{
              height: '52px',
              borderRadius: '26px',
              background: '#C24A1A',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '16px',
              fontWeight: '700',
              textDecoration: 'none',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8" />
            </svg>
            Challenge
          </A>
          <A
            href="ReadMode.dc.html"
            style={{
              height: '52px',
              boxSizing: 'border-box',
              borderRadius: '26px',
              border: '1.5px solid #1F1B2D',
              color: '#1F1B2D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '16px',
              fontWeight: '700',
              textDecoration: 'none',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 6c3-1 6-1 10 1 4-2 7-2 10-1v13c-3-1-6-1-10 1-4-2-7-2-10-1zM12 7v13" />
            </svg>
            Read together
          </A>
        </div>
        <h2 style={{ margin: '24px 0 12px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Badges</h2>
        <div style={{ display: 'flex', gap: '14px' }}>
          <Medal icon="planet" tier="gold" tint="#D7EEF0" size="56" />
          <Medal icon="heart" tier="silver" tint="#FBE1E4" size="56" />
          <Medal icon="flame" tier="silver" tint="#FCE7DA" size="56" />
          <Medal icon="trophy" tier="bronze" tint="#FDF0CF" size="56" />
        </div>
        <h2 style={{ margin: '24px 0 12px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Read in 2026</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '10px' }}>
          {(v.books ?? []).map((b: any, b_i: number) => (
            <Fragment key={b_i}>
              <Cover t={b?.t} a={b?.a} bg={b?.bg} fg={b?.fg} ac={b?.ac} m={b?.m} w="76" />
            </Fragment>
          ))}
        </div>
        <h2 style={{ margin: '24px 0 12px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Reviews</h2>
        <div style={{ padding: '14px', borderRadius: '16px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
          <div style={{ fontWeight: '700', fontSize: '14px' }}>Letters to a Quiet Harbour · 5 of 5</div>
          <p style={{ margin: '4px 0 0', fontSize: '14px', lineHeight: '1.45', color: '#3A3546' }}>I cried on the 28 tram. No regrets.</p>
        </div>
      </div>
    </div>
  );
}
