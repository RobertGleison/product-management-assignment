import { Fragment, useState } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import IsbnScanner from '../components/IsbnScanner';

// Converted from mockup/Search.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { seg: 'books', qBooks: 'harbour', qReaders: 'ana', requested: {} };
  }
  renderVals() {
    const st = this.state;
    const isBooks = st.seg === 'books';
    const segs = [
      { id: 'books', label: 'Books' },
      { id: 'readers', label: 'Readers' },
    ].map((s) => {
      const on = s.id === st.seg;
      return {
        ...s,
        sel: on ? 'true' : 'false',
        bg: on ? '#FFFFFF' : 'transparent',
        shadow: on ? '0 1px 3px rgba(31,27,45,0.1)' : 'none',
        color: on ? '#1F1B2D' : '#5E5868',
        pick: () => this.setState({ seg: s.id }),
      };
    });
    const readersRaw = [
      { id: 'ana', n: 'Ana Ribeiro', ini: 'AR', bg: '#DCEBDF', fg: '#24563A', meta: 'Friend · 21-day streak', friend: true },
      { id: 'anas', n: 'Ana Sousa', ini: 'AS', bg: '#FBEBC7', fg: '#6B4A0A', meta: '3 mutual friends · Porto' },
      { id: 'anab', n: 'Anabela Costa', ini: 'AC', bg: '#E3F1F1', fg: '#1F5656', meta: "In Marta's Book Club" },
      { id: 'mariana', n: 'Mariana Lopes', ini: 'ML', bg: '#F6DCE4', fg: '#7A2442', meta: 'Reads sci-fi · 52 books in 2026' },
    ];
    const readers = readersRaw.map((r) => {
      const req = !!st.requested[r.id];
      let label = 'Add friend',
        line = '#C24A1A',
        bg2 = '#C24A1A',
        ink = '#FFFFFF';
      if (r.friend) {
        label = 'Friends';
        line = '#ECE5DA';
        bg2 = '#F1EADF';
        ink = '#5E5868';
      } else if (req) {
        label = 'Requested';
        line = '#1F1B2D';
        bg2 = '#FFFFFF';
        ink = '#1F1B2D';
      }
      return {
        ...r,
        label,
        line,
        bg2,
        ink,
        isFriend: !!r.friend,
        toggle: () => this.setState({ requested: { ...this.state.requested, [r.id]: !this.state.requested[r.id] } }),
      };
    });
    return {
      segs,
      isBooks,
      isReaders: !isBooks,
      query: isBooks ? st.qBooks : st.qReaders,
      setQuery: (e) => this.setState(isBooks ? { qBooks: e.target.value } : { qReaders: e.target.value }),
      books: [
        {
          t: 'Letters to a Quiet Harbour',
          a: 'Maya Ellison',
          bg: '#EBC1B0',
          fg: '#4A1E22',
          ac: '#C24A1A',
          m: 'wave',
          meta: 'In your library · 3 friends read it',
        },
        { t: 'Harbour Lights', a: 'E. Moreno', bg: '#F6CFC4', fg: '#5A1E2A', ac: '#C24A1A', m: 'sun', meta: 'Romance · 288 pages' },
        { t: "The Harbourmaster's Wife", a: 'Ruth Adeyemi', bg: '#D5E3E0', fg: '#1F3D3A', ac: '#3F7F76', m: 'arch', meta: 'Historical · 412 pages' },
      ],
      readers,
    };
  }
}

export default function SearchScreen() {
  const v: any = useDC(Logic);
  const [scanning, setScanning] = useState(false);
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
        paddingTop: '62px',
      }}
    >
      {scanning && <IsbnScanner onClose={() => setScanning(false)} />}
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <h1 style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', margin: '0' }}>Search</h1>
      <div style={{ padding: '0 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <label
          style={{
            flex: '1',
            height: '48px',
            boxSizing: 'border-box',
            padding: '0 14px',
            borderRadius: '16px',
            background: '#FFFFFF',
            border: '2px solid #E8692F',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5E5868" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Search books and readers</span>
          <input
            type="search"
            value={v.query}
            onChange={v.setQuery}
            placeholder="Books, authors, readers"
            style={{
              flex: '1',
              minWidth: '0',
              border: '0',
              outline: 'none',
              background: 'transparent',
              fontFamily: 'inherit',
              fontSize: '16px',
              color: '#1F1B2D',
            }}
          />
          {truthy(v.isBooks) && (
            <button
              type="button"
              onClick={() => setScanning(true)}
              aria-label="Scan ISBN barcode"
              style={{ width: '36px', height: '36px', margin: '0 -6px 0 0', border: '0', borderRadius: '10px', background: '#F1EADF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flex: 'none' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F1B2D" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M8 9v6M11 9v6M14 9v6M17 9v6" />
              </svg>
            </button>
          )}
        </label>
        <A href="Main.dc.html" style={{ fontSize: '16px', fontWeight: '700', textDecoration: 'none' }}>
          Cancel
        </A>
      </div>
      <div
        role="tablist"
        aria-label="Search in"
        style={{ margin: '14px 20px 0', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}
      >
        {(v.segs ?? []).map((s: any, s_i: number) => (
          <Fragment key={s_i}>
            <button
              type="button"
              role="tab"
              aria-selected={s?.sel}
              onClick={s?.pick}
              style={{
                flex: '1',
                height: '40px',
                border: '0',
                borderRadius: '11px',
                background: s?.bg,
                boxShadow: s?.shadow,
                color: s?.color,
                fontFamily: 'inherit',
                fontSize: '15px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              {txt(s?.label)}
            </button>
          </Fragment>
        ))}
      </div>
      <div style={{ flex: '1', overflow: 'auto', padding: '16px 20px 30px' }}>
        {truthy(v.isBooks) && (
          <>
            <div style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>3 books</div>
            <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {(v.books ?? []).map((b: any, b_i: number) => (
                <Fragment key={b_i}>
                  <A
                    href="BookDetail.dc.html"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '12px',
                      borderRadius: '18px',
                      background: '#FFFFFF',
                      border: '1px solid #ECE5DA',
                      color: '#1F1B2D',
                      textDecoration: 'none',
                    }}
                  >
                    <Cover t={b?.t} a={b?.a} bg={b?.bg} fg={b?.fg} ac={b?.ac} m={b?.m} w="60" />
                    <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '18px', fontWeight: '600' }}>{txt(b?.t)}</span>
                      <span style={{ fontSize: '14px', color: '#5E5868' }}>{txt(b?.a)}</span>
                      <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(b?.meta)}</span>
                    </span>
                  </A>
                </Fragment>
              ))}
            </div>
          </>
        )}
        {truthy(v.isReaders) && (
          <>
            <div style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>4 readers</div>
            <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {(v.readers ?? []).map((r: any, r_i: number) => (
                <Fragment key={r_i}>
                  <div
                    style={{
                      height: '68px',
                      boxSizing: 'border-box',
                      padding: '0 12px 0 14px',
                      borderRadius: '18px',
                      background: '#FFFFFF',
                      border: '1px solid #ECE5DA',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <span
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        background: r?.bg,
                        color: r?.fg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '700',
                        flex: 'none',
                      }}
                    >
                      {txt(r?.ini)}
                    </span>
                    <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px' }}>{txt(r?.n)}</span>
                      <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(r?.meta)}</span>
                    </span>
                    <button
                      type="button"
                      onClick={r?.toggle}
                      disabled={truthy(r?.isFriend)}
                      style={{
                        height: '38px',
                        padding: '0 14px',
                        borderRadius: '19px',
                        border: `1.5px solid ${txt(r?.line)}`,
                        background: r?.bg2,
                        color: r?.ink,
                        fontFamily: 'inherit',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {txt(r?.label)}
                    </button>
                  </div>
                </Fragment>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
