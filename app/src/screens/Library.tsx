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
    const app = this.props.app;
    const custom = app.state.shelves;
    const all = [...shelves.reading, ...shelves.want, ...shelves.read];
    const st = this.state;
    const seg = st.seg === 'reading' || st.seg === 'want' || st.seg === 'read' || custom.some((c) => c.id === st.seg) ? st.seg : 'reading';
    const icons = {
      reading: 'M4 19V5a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13',
      want: 'M6 3h12v18l-6-4-6 4z',
      read: 'M5 12l4 4 10-10',
      folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    };
    const chip = (id: string, label: string, n: number, icon: string) => ({
      id,
      label,
      n,
      icon,
      sel: id === seg ? 'true' : 'false',
      pick: () => this.setState({ seg: id, menu: false }),
    });
    const segs = [
      chip('reading', 'Reading', shelves.reading.length, icons.reading),
      chip('want', 'Want to read', shelves.want.length, icons.want),
      chip('read', 'Read', 38, icons.read),
      ...custom.map((c) => ({ ...chip(c.id, c.name, c.books.length, icons.folder), custom: true })),
    ];
    const shelf = custom.find((c) => c.id === seg);
    const list = shelf ? all.filter((b) => shelf.books.includes(b.t)) : shelves[seg];
    const books = list.map((b) => ({ ...b, bar: typeof b.pct === 'number', hasMeta: !!b.meta }));
    const counts = { reading: '4 books in progress', want: '6 books saved', read: '38 books read in 2026' };
    const n = shelf?.books.length ?? 0;
    const draftName = st.draftName ?? '';
    const picked: string[] = st.picked ?? [];
    return {
      segs,
      shelfName: segs.find((x) => x.id === seg)?.label,
      menu: !!st.menu,
      openMenu: () => this.setState({ menu: true }),
      closeMenu: () => this.setState({ menu: false }),
      books,
      count: shelf ? `${n} book${n === 1 ? '' : 's'} on this shelf` : counts[seg],
      isCustom: !!shelf,
      empty: !!shelf && n === 0,
      deleteShelf: () => {
        app.set((s) => ({ ...s, shelves: s.shelves.filter((c) => c.id !== seg) }));
        this.setState({ seg: 'reading' });
      },
      editShelf: () => this.setState({ sheet: true, editing: seg, draftName: shelf?.name, picked: shelf?.books ?? [] }),
      openSheet: () => this.setState({ menu: false, sheet: true, editing: null, draftName: '', picked: [] }),
      closeSheet: () => this.setState({ sheet: false }),
      sheet: !!st.sheet,
      sheetTitle: st.editing ? 'Edit shelf' : 'New shelf',
      saveLabel: st.editing ? 'Save shelf' : 'Create shelf',
      draftName,
      setDraft: (e) => this.setState({ draftName: e.target.value }),
      canSave: draftName.trim().length > 0,
      pickCount: `${picked.length} selected`,
      options: all.map((b) => {
        const on = picked.includes(b.t);
        return {
          ...b,
          on,
          toggle: () => this.setState({ picked: on ? picked.filter((t) => t !== b.t) : [...picked, b.t] }),
        };
      }),
      save: () => {
        const name = draftName.trim();
        if (!name) return;
        const id = st.editing ?? 'shelf-' + Date.now();
        app.set((s) => ({
          ...s,
          shelves: st.editing ? s.shelves.map((c) => (c.id === id ? { ...c, name, books: picked } : c)) : [...s.shelves, { id, name, books: picked }],
        }));
        this.setState({ sheet: false, seg: id });
      },
    };
  }
}

const linkBtn = {
  border: 0,
  background: 'transparent',
  color: '#C24A1A',
  fontFamily: 'inherit',
  fontSize: '14px',
  fontWeight: 700,
  cursor: 'pointer',
  padding: '6px 0',
} as const;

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
      {/* Shelf picker: the hamburger opens the list of shelves (folders). */}
      <div style={{ margin: '8px 20px 0', display: 'flex', alignItems: 'center', gap: '10px', flex: 'none' }}>
        <button
          type="button"
          onClick={v.openMenu}
          aria-label="Choose shelf"
          aria-expanded={v.menu}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            border: '1px solid #E2D9CB',
            background: '#FFFFFF',
            color: '#1F1B2D',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flex: 'none',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <button
          type="button"
          onClick={v.openMenu}
          style={{
            flex: 1,
            minWidth: 0,
            border: 0,
            background: 'transparent',
            padding: 0,
            textAlign: 'left',
            fontFamily: 'inherit',
            color: '#1F1B2D',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              display: 'block',
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: '22px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {txt(v.shelfName)}
          </span>
        </button>
      </div>
      {v.menu && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shelves"
          onClick={v.closeMenu}
          style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(31,27,45,0.45)', display: 'flex' }}
        >
          <nav
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '78%',
              maxWidth: '320px',
              height: '100%',
              boxSizing: 'border-box',
              padding: 'calc(var(--sat) + 20px) 14px calc(var(--sab) + 20px)',
              background: '#FBF7F0',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              overflowY: 'auto',
              boxShadow: '4px 0 24px rgba(31,27,45,0.18)',
              animation: 'shelf-in .22s ease-out',
            }}
          >
            <style>{'@keyframes shelf-in{from{transform:translateX(-100%)}to{transform:none}}'}</style>
            <h2 style={{ margin: '0 6px 12px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '24px', fontWeight: 600 }}>Shelves</h2>
            {(v.segs ?? []).map((s: any) => (
              <button
                key={s.id}
                type="button"
                aria-current={s.sel === 'true' ? 'page' : undefined}
                onClick={s.pick}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  height: '50px',
                  padding: '0 12px',
                  borderRadius: '14px',
                  border: 0,
                  background: s.sel === 'true' ? '#FCE7DA' : 'transparent',
                  color: s.sel === 'true' ? '#C24A1A' : '#1F1B2D',
                  fontFamily: 'inherit',
                  fontSize: '16px',
                  fontWeight: 700,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={s.icon} />
                </svg>
                <span style={{ flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{txt(s.label)}</span>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#5E5868' }}>{s.n}</span>
              </button>
            ))}
            <div style={{ height: '1px', background: '#ECE5DA', margin: '8px 6px' }} />
            <button
              type="button"
              onClick={v.openSheet}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                height: '50px',
                padding: '0 12px',
                borderRadius: '14px',
                border: 0,
                background: 'transparent',
                color: '#C24A1A',
                fontFamily: 'inherit',
                fontSize: '16px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
              New shelf
            </button>
          </nav>
        </div>
      )}
      <div style={{ flex: '1', overflow: 'auto', padding: '6px 20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: '1', fontSize: '13px', fontWeight: '700', color: '#5E5868' }}>{txt(v.count)}</div>
          {v.isCustom && (
            <>
              <button type="button" onClick={v.editShelf} style={linkBtn}>
                Edit
              </button>
              <button type="button" onClick={v.deleteShelf} style={linkBtn}>
                Delete
              </button>
            </>
          )}
        </div>
        {v.empty && (
          <div style={{ padding: '32px 8px', textAlign: 'center', color: '#5E5868', fontSize: '14px' }}>This shelf is empty. Tap Edit to add books.</div>
        )}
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
      {v.sheet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={v.sheetTitle}
          onClick={v.closeSheet}
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(31,27,45,0.45)', display: 'flex', alignItems: 'flex-end' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxHeight: '85%',
              boxSizing: 'border-box',
              padding: '20px 20px calc(var(--sab) + 20px)',
              borderRadius: '24px 24px 0 0',
              background: '#FBF7F0',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <h2 style={{ flex: 1, margin: 0, fontFamily: 'Fraunces, Georgia, serif', fontSize: '22px', fontWeight: 600 }}>{txt(v.sheetTitle)}</h2>
              <button type="button" onClick={v.closeSheet} style={linkBtn}>
                Cancel
              </button>
            </div>
            <input
              value={v.draftName}
              onChange={v.setDraft}
              placeholder="Shelf name, e.g. Beach reads"
              aria-label="Shelf name"
              autoFocus
              style={{
                height: '50px',
                padding: '0 16px',
                borderRadius: '14px',
                border: '1px solid #E2D9CB',
                background: '#FFFFFF',
                fontFamily: 'inherit',
                fontSize: '16px',
                color: '#1F1B2D',
              }}
            />
            <div style={{ display: 'flex', fontSize: '13px', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
              <span style={{ flex: 1 }}>Add books</span>
              <span style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 700 }}>{txt(v.pickCount)}</span>
            </div>
            <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', minHeight: 0 }}>
              {(v.options ?? []).map((b: any) => (
                <button
                  key={b.t}
                  type="button"
                  role="checkbox"
                  aria-checked={b.on}
                  onClick={b.toggle}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 12px',
                    borderRadius: '14px',
                    border: `1px solid ${b.on ? '#C24A1A' : '#ECE5DA'}`,
                    background: b.on ? '#FCE7DA' : '#FFFFFF',
                    fontFamily: 'inherit',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <Cover t={b.t} a={b.a} bg={b.bg} fg={b.fg} ac={b.ac} m={b.m} w="36" />
                  <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '15px', fontWeight: 700, color: '#1F1B2D' }}>{b.t}</span>
                    <span style={{ fontSize: '13px', color: '#5E5868' }}>{b.a}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '6px',
                      border: `2px solid ${b.on ? '#C24A1A' : '#CFC7BA'}`,
                      background: b.on ? '#C24A1A' : 'transparent',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      fontWeight: 800,
                    }}
                  >
                    {b.on ? '✓' : ''}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={v.save}
              disabled={!v.canSave}
              style={{
                height: '56px',
                borderRadius: '28px',
                border: 0,
                background: v.canSave ? '#C24A1A' : '#E2D9CB',
                color: v.canSave ? '#FFFFFF' : '#5E5868',
                fontFamily: 'inherit',
                fontSize: '17px',
                fontWeight: 700,
                cursor: v.canSave ? 'pointer' : 'default',
              }}
            >
              {txt(v.saveLabel)}
            </button>
          </div>
        </div>
      )}
      <NowPill />
      <TabBar active="library" />
    </div>
  );
}
