import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import NowPill from '../components/NowPill';
import TabBar from '../components/TabBar';
import TopBar from '../components/TopBar';

// Converted from mockup/Library.dc.html
class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { seg: 'reading' };
  }
  renderVals() {
    const { page, bookPages } = this.props.app.state;
    const shelves = {
      reading: [
        {
          t: 'Letters to a Quiet Harbour',
          a: 'Maya Ellison',
          bg: '#EBC1B0',
          fg: '#4A1E22',
          ac: '#C24A1A',
          m: 'wave',
          pct: Math.round((page / bookPages) * 100),
        },
        { t: 'A Map of Small Hours', a: 'Tomás Reis', bg: '#1F2A44', fg: '#F2C46D', ac: '#F2C46D', m: 'arch', pct: 48 },
        { t: 'La Casa de las Palabras', a: 'Lucía Ferrer', bg: '#C94F3D', fg: '#FFF1DD', ac: '#FFD08A', m: 'lines', pct: 20 },
        { t: 'Orbitfall', a: 'Kenji Arata', bg: '#0F3B4A', fg: '#A8E6E2', ac: '#A8E6E2', m: 'arch', pct: 12 },
      ],
      want: [
        { t: 'The Glass Detective', a: 'R. M. Hale', bg: '#3B2B4F', fg: '#EDE2FA', ac: '#B99CF0', m: 'lines', meta: 'Mystery' },
        { t: 'Ember and Ash', a: 'Sera Quinn', bg: '#7A2E1F', fg: '#F7D9B0', ac: '#F08A4B', m: 'sun', meta: 'Fantasy' },
        { t: 'Le Jardin des Heures', a: 'Margaux Lefèvre', bg: '#D8E3D0', fg: '#23402E', ac: '#6F9E6B', m: 'arch', meta: 'French · Beginner' },
        { t: 'The Winter Bookshop', a: 'Hana Okafor', bg: '#C9D8E6', fg: '#233047', ac: '#FFFFFF', m: 'sun', meta: 'Club pick' },
        { t: 'The Long Tide', a: 'Noah Whitlock', bg: '#DCE6F0', fg: '#1F3E73', ac: '#5A86C2', m: 'wave', meta: 'Literary' },
        { t: "The Harbourmaster's Wife", a: 'Ruth Adeyemi', bg: '#D5E3E0', fg: '#1F3D3A', ac: '#3F7F76', m: 'arch', meta: 'Historical' },
      ],
      read: [
        { t: 'The Salt Orchard', a: 'Leonor Vaz', bg: '#2F4A3A', fg: '#F3E6C8', ac: '#E8B04B', m: 'sun', meta: 'Rated 4 of 5' },
        { t: 'Summer at Casa Azul', a: 'Clara Monteiro', bg: '#F2C46D', fg: '#5A2A10', ac: '#2C6FB0', m: 'wave', meta: 'Rated 5 of 5' },
        { t: 'Pride and Prejudice', a: 'Jane Austen', bg: '#F4E4D0', fg: '#6B2A3A', ac: '#6B2A3A', m: 'lines', meta: 'Rated 4 of 5' },
        { t: 'Harbour Lights', a: 'E. Moreno', bg: '#F6CFC4', fg: '#5A1E2A', ac: '#C24A1A', m: 'sun', meta: 'Rated 4 of 5' },
        { t: 'Second Spring in Porto', a: 'Rita Almeida', bg: '#E9D9F2', fg: '#3E2D7A', ac: '#A88FE6', m: 'arch', meta: 'Rated 3 of 5' },
      ],
    };
    const seg = this.state.seg;
    const segs = [
      { id: 'reading', label: 'Reading' },
      { id: 'want', label: 'Want to read' },
      { id: 'read', label: 'Read' },
    ].map((s) => {
      const on = s.id === seg;
      return {
        ...s,
        sel: on ? 'true' : 'false',
        bg: on ? '#FFFFFF' : 'transparent',
        shadow: on ? '0 1px 3px rgba(31,27,45,0.1)' : 'none',
        color: on ? '#1F1B2D' : '#5E5868',
        weight: on ? 700 : 600,
        pick: () => this.setState({ seg: s.id }),
      };
    });
    const books = shelves[seg].map((b) => ({ ...b, bar: typeof b.pct === 'number', hasMeta: !!b.meta }));
    const counts = { reading: '4 books in progress', want: '6 books saved', read: '38 books read in 2026' };
    return { segs, books, count: counts[seg] };
  }
}

export default function LibraryScreen() {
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
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div style={{ height: 'calc(var(--sat) + 4px)', flex: 'none' }} />
      <TopBar heading="Library" />
      <div role="tablist" aria-label="Shelves" style={{ margin: '12px 20px 0', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}>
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
                fontWeight: s?.weight,
                cursor: 'pointer',
              }}
            >
              {txt(s?.label)}
            </button>
          </Fragment>
        ))}
      </div>
      <div style={{ flex: '1', overflow: 'auto', padding: '18px 20px 16px' }}>
        <div style={{ fontSize: '13px', fontWeight: '700', color: '#5E5868' }}>{txt(v.count)}</div>
        <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', columnGap: '14px', rowGap: '20px' }}>
          {(v.books ?? []).map((b: any, b_i: number) => (
            <Fragment key={b_i}>
              <A
                href="BookDetail.dc.html"
                style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: '#1F1B2D', textDecoration: 'none', minWidth: '0' }}
              >
                <Cover t={b?.t} a={b?.a} bg={b?.bg} fg={b?.fg} ac={b?.ac} m={b?.m} w="104" />
                <span
                  style={{
                    marginTop: '6px',
                    fontSize: '14px',
                    fontWeight: '700',
                    lineHeight: '1.25',
                    display: '-webkit-box',
                    WebkitLineClamp: '2',
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {txt(b?.t)}
                </span>
                <span style={{ fontSize: '12px', color: '#5E5868', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{txt(b?.a)}</span>
                {truthy(b?.bar) && (
                  <>
                    <span style={{ marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ flex: '1', height: '5px', borderRadius: '3px', background: '#F1EADF' }}>
                        <span style={{ display: 'block', height: '5px', borderRadius: '3px', background: '#E8692F', width: `${txt(b?.pct)}%` }} />
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#5E5868' }}>{txt(b?.pct)}%</span>
                    </span>
                  </>
                )}
                {truthy(b?.hasMeta) && (
                  <>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#5E5868' }}>{txt(b?.meta)}</span>
                  </>
                )}
              </A>
            </Fragment>
          ))}
        </div>
      </div>
      <NowPill />
      <TabBar active="library" />
    </div>
  );
}
