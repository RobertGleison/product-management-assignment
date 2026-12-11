import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import Medal from '../components/Medal';

// Converted from mockup/BadgeDetail.dc.html
class Logic extends DCLogic {
  renderVals() {
    return {
      tiers: [
        { n: 'Bronze', goal: '5 books', done: true, bg: '#C98A5B', ring: '#C98A5B' },
        { n: 'Silver', goal: '15 books', done: false, bg: '#FFFFFF', ring: '#A9B0BC' },
        { n: 'Gold', goal: '30 books', done: false, bg: '#FFFFFF', ring: '#E2B33C' },
      ],
      books: [
        { t: 'Letters to a Quiet Harbour', a: 'Maya Ellison', bg: '#EBC1B0', fg: '#4A1E22', ac: '#C24A1A', m: 'wave', when: '6 Dec' },
        { t: 'Summer at Casa Azul', a: 'Clara Monteiro', bg: '#F2C46D', fg: '#5A2A10', ac: '#2C6FB0', m: 'wave', when: '14 Nov' },
        { t: 'Pride and Prejudice', a: 'Jane Austen', bg: '#F4E4D0', fg: '#6B2A3A', ac: '#6B2A3A', m: 'lines', when: '2 Nov' },
        { t: 'Harbour Lights', a: 'E. Moreno', bg: '#F6CFC4', fg: '#5A1E2A', ac: '#C24A1A', m: 'sun', when: '9 Sep' },
        { t: 'Second Spring in Porto', a: 'Rita Almeida', bg: '#E9D9F2', fg: '#3E2D7A', ac: '#A88FE6', m: 'arch', when: '21 Jun' },
      ],
    };
  }
}

export default function BadgeDetailScreen() {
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
      <div style={{ height: '56px', display: 'flex', alignItems: 'center' }}>
        <A
          href="Badges.dc.html"
          aria-label="Back to badges"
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
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Medal icon="heart" tier="bronze" tint="#FBE1E4" size="128" />
        <h1 style={{ margin: '16px 0 0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '30px', fontWeight: '600', letterSpacing: '-0.01em' }}>
          Romance Champion
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: '15px', color: '#5E5868' }}>Bronze · unlocked 6 December 2026</p>
        <p style={{ margin: '4px 0 0', fontSize: '15px', fontWeight: '600' }}>You read 5 romance books</p>
      </div>
      <div aria-label="Tiers" style={{ marginTop: '22px', padding: '16px', borderRadius: '20px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between' }}>
          <div
            aria-hidden="true"
            style={{ position: 'absolute', left: '22px', right: '22px', top: '15px', height: '4px', borderRadius: '2px', background: '#F1EADF' }}
          >
            <div style={{ width: '0%', height: '4px', background: '#C98A5B' }} />
          </div>
          {(v.tiers ?? []).map((t: any, t_i: number) => (
            <Fragment key={t_i}>
              <div style={{ position: 'relative', width: '70px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    boxSizing: 'border-box',
                    borderRadius: '50%',
                    background: t?.bg,
                    border: `3px solid ${txt(t?.ring)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {truthy(t?.done) && (
                    <>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                    </>
                  )}
                </span>
                <span style={{ fontSize: '13px', fontWeight: '800' }}>{txt(t?.n)}</span>
                <span style={{ fontSize: '12px', color: '#5E5868' }}>{txt(t?.goal)}</span>
              </div>
            </Fragment>
          ))}
        </div>
        <div style={{ marginTop: '12px', fontSize: '13px', color: '#5E5868', textAlign: 'center' }}>10 more romance books to Silver</div>
      </div>
      <h2 style={{ margin: '22px 0 12px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Books that counted</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '8px' }}>
        {(v.books ?? []).map((b: any, b_i: number) => (
          <Fragment key={b_i}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <Cover t={b?.t} a={b?.a} bg={b?.bg} fg={b?.fg} ac={b?.ac} m={b?.m} w="62" />
              <span style={{ fontSize: '11px', fontWeight: '600', color: '#5E5868' }}>{txt(b?.when)}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <div style={{ flex: '1' }} />
      <button
        type="button"
        style={{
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
        Share badge
      </button>
    </div>
  );
}
