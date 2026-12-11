import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/ClubChat.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { myCh: 6 };
  }
  renderVals() {
    const titles = [
      "The Clockmaker's Map",
      'Night Tram to Graça',
      'A Ledger of Lost Minutes',
      'Alfama at Four',
      'The Lighthouse Ledger',
      'Borrowed Hours',
      'The Ferry Clock',
      'Salt and Brass',
      'Under the Aqueduct',
      'Small Hours',
      'The Last Bell',
      'Morning',
    ];
    const counts = [41, 36, 52, 29, 24, 8, 3, 0, 0, 0, 0, 0];
    const myCh = this.state.myCh;
    const chapters = titles.map((title, idx) => {
      const n = idx + 1;
      const open = n <= myCh;
      const here = n === myCh;
      return {
        n,
        title,
        open,
        locked: !open,
        here,
        meta: counts[idx] + ' messages' + (n === 5 ? ' · 3 new' : ''),
        line: here ? '#F1C3A6' : '#ECE5DA',
        numBg: here ? '#C24A1A' : '#F1EADF',
        numInk: here ? '#FFFFFF' : '#1F1B2D',
      };
    });
    return {
      myCh,
      chapters,
      advance: () => this.setState({ myCh: Math.min(12, this.state.myCh + 1) }),
    };
  }
}

export default function ClubChatScreen() {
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
      <div style={{ padding: '0 20px' }}>
        <div style={{ height: '56px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <A
            href="ClubDetail.dc.html"
            aria-label="Back to club"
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
          <div>
            <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '24px', fontWeight: '600', letterSpacing: '-0.01em' }}>
              Chapter chats
            </h1>
            <div style={{ fontSize: '13px', color: '#5E5868' }}>A Map of Small Hours · Marta's Book Club</div>
          </div>
        </div>
        <div style={{ marginTop: '14px', padding: '16px', borderRadius: '20px', background: '#E3F1E6', color: '#173F26' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: '#2F7A4A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <div style={{ flex: '1' }}>
              <div style={{ fontWeight: '800', fontSize: '15px' }}>Spoiler-safe</div>
              <div style={{ marginTop: '2px', fontSize: '14px', lineHeight: '1.4' }}>
                You only see chats for chapters you've reached. You're on chapter {txt(v.myCh)}.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={v.advance}
            style={{
              marginTop: '12px',
              width: '100%',
              height: '40px',
              borderRadius: '20px',
              border: '1.5px solid #2F7A4A',
              background: '#FFFFFF',
              color: '#173F26',
              fontFamily: 'inherit',
              fontSize: '14px',
              fontWeight: '800',
              cursor: 'pointer',
            }}
          >
            I've finished chapter {txt(v.myCh)}
          </button>
        </div>
      </div>
      <ol
        aria-label="Chapters"
        style={{ listStyle: 'none', margin: '0', padding: '16px 20px 30px', flex: '1', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}
      >
        {(v.chapters ?? []).map((c: any, c_i: number) => (
          <Fragment key={c_i}>
            <li>
              {truthy(c?.open) && (
                <>
                  <A
                    href="ChapterChat.dc.html"
                    style={{
                      height: '64px',
                      boxSizing: 'border-box',
                      padding: '0 14px',
                      borderRadius: '18px',
                      background: '#FFFFFF',
                      border: `1px solid ${txt(c?.line)}`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      color: '#1F1B2D',
                      textDecoration: 'none',
                    }}
                  >
                    <span
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: c?.numBg,
                        color: c?.numInk,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'Fraunces, Georgia, serif',
                        fontWeight: '700',
                        fontSize: '16px',
                        flex: 'none',
                      }}
                    >
                      {txt(c?.n)}
                    </span>
                    <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {txt(c?.title)}
                      </span>
                      <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(c?.meta)}</span>
                    </span>
                    {truthy(c?.here) && (
                      <>
                        <span
                          style={{ padding: '4px 8px', borderRadius: '999px', background: '#FCE7DA', color: '#8A3412', fontSize: '11px', fontWeight: '800' }}
                        >
                          You're here
                        </span>
                      </>
                    )}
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
                </>
              )}
              {truthy(c?.locked) && (
                <>
                  <div
                    aria-disabled="true"
                    style={{
                      height: '64px',
                      boxSizing: 'border-box',
                      padding: '0 14px',
                      borderRadius: '18px',
                      background: '#F3EEE6',
                      border: '1px dashed #D9D1C4',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      color: '#5E5868',
                    }}
                  >
                    <span
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: '#E8E1D6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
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
                        <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" />
                      </svg>
                    </span>
                    <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px' }}>Chapter {txt(c?.n)}</span>
                      <span style={{ fontSize: '13px' }}>Reach chapter {txt(c?.n)} to unlock</span>
                    </span>
                  </div>
                </>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
