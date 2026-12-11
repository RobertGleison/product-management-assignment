import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';

// Converted from mockup/ClubVote.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    // A locked-in vote is saved, so it is still there when you come back.
    const saved = props.app.state.clubVote;
    this.state = { pick: saved, revealed: !!saved };
  }
  renderVals() {
    const list = [
      { id: 'winter', t: 'The Winter Bookshop', a: 'Hana Okafor', cbg: '#C9D8E6', fg: '#233047', ac: '#FFFFFF', m: 'sun', by: 'Marta', base: 4 },
      { id: 'tide', t: 'The Long Tide', a: 'Noah Whitlock', cbg: '#DCE6F0', fg: '#1F3E73', ac: '#5A86C2', m: 'wave', by: 'Ana', base: 2 },
      { id: 'ember', t: 'Ember and Ash', a: 'Sera Quinn', cbg: '#7A2E1F', fg: '#F7D9B0', ac: '#F08A4B', m: 'sun', by: 'Tiago', base: 2 },
      { id: 'glass', t: 'The Glass Detective', a: 'R. M. Hale', cbg: '#3B2B4F', fg: '#EDE2FA', ac: '#B99CF0', m: 'lines', by: 'You', base: 1 },
    ];
    const st = this.state;
    const books = list.map((b) => {
      const on = st.pick === b.id;
      const votes = b.base + (st.revealed && on ? 1 : 0);
      return {
        ...b,
        sel: on ? 'true' : 'false',
        ring: on ? '#E8692F' : '#ECE5DA',
        bg: on ? '#FFF6F0' : '#FFFFFF',
        check: on,
        votes: votes + (votes === 1 ? ' vote' : ' votes'),
        pct: Math.round((votes / 10) * 100),
        barColor: b.id === 'winter' ? '#E8692F' : '#B9A6E8',
        pick: () => {
          if (!this.state.revealed) this.setState({ pick: b.id });
        },
      };
    });
    return {
      books,
      revealed: st.revealed,
      canVote: !st.revealed,
      noPick: st.pick === null,
      voteBg: st.pick === null ? '#D9B7A6' : '#C24A1A',
      voteLabel: st.pick === null ? 'Tap a cover to vote' : 'Lock in my vote',
      intro: st.revealed ? 'Everyone has voted. Here is how it landed.' : 'Tap a cover to vote. Counts stay hidden until all 10 members have voted (9 so far).',
      vote: () => {
        if (!this.state.pick) return;
        this.setState({ revealed: true });
        this.props.app.set((s) => ({ ...s, clubVote: this.state.pick }));
      },
    };
  }
}

export default function ClubVoteScreen() {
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
        <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>Round 8 vote</h1>
      </div>
      <p style={{ margin: '6px 0 0', fontSize: '15px', lineHeight: '1.45', color: '#5E5868' }}>{txt(v.intro)}</p>
      <div
        role="radiogroup"
        aria-label="Submitted books"
        style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}
      >
        {(v.books ?? []).map((b: any, b_i: number) => (
          <Fragment key={b_i}>
            <button
              type="button"
              role="radio"
              aria-checked={b?.sel}
              onClick={b?.pick}
              style={{
                position: 'relative',
                padding: '12px',
                borderRadius: '20px',
                border: `2px solid ${txt(b?.ring)}`,
                background: b?.bg,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'inherit',
                color: '#1F1B2D',
                cursor: 'pointer',
              }}
            >
              <Cover t={b?.t} a={b?.a} bg={b?.cbg} fg={b?.fg} ac={b?.ac} m={b?.m} w="96" />
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#5E5868' }}>Picked by {txt(b?.by)}</span>
              {truthy(v.revealed) && (
                <>
                  <span style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ flex: '1', height: '6px', borderRadius: '3px', background: '#F1EADF' }}>
                      <span style={{ display: 'block', height: '6px', borderRadius: '3px', background: b?.barColor, width: `${txt(b?.pct)}%` }} />
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: '800' }}>{txt(b?.votes)}</span>
                  </span>
                </>
              )}
              {truthy(b?.check) && (
                <>
                  <span
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '10px',
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: '#C24A1A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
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
                  </span>
                </>
              )}
            </button>
          </Fragment>
        ))}
      </div>
      <div style={{ flex: '1' }} />
      {truthy(v.canVote) && (
        <>
          <button
            type="button"
            onClick={v.vote}
            disabled={truthy(v.noPick)}
            style={{
              height: '60px',
              borderRadius: '30px',
              border: '0',
              background: v.voteBg,
              color: '#FFFFFF',
              fontFamily: 'inherit',
              fontSize: '18px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            {txt(v.voteLabel)}
          </button>
        </>
      )}
      {truthy(v.revealed) && (
        <>
          <A
            href="ClubWinner.dc.html"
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
            See this round's book
          </A>
        </>
      )}
    </div>
  );
}
