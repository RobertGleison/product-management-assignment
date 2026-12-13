import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import TabBar from '../components/TabBar';
import CompeteTabs from '../components/CompeteTabs';
import TopBar from '../components/TopBar';

// Converted from mockup/Clubs.dc.html
class Logic extends DCLogic {
  renderVals() {
    const st = this.props.app.state;
    const mine = st.clubs.map((c) => ({
      href: 'ClubDetail.dc.html',
      open: () => this.props.app.set((s) => ({ ...s, openClub: c })),
      name: c.name,
      meta: `${c.members} member${c.members === 1 ? '' : 's'} · Round 1`,
      ...c.book,
      tag: c.mine ? (c.isPublic ? 'You host · public' : 'You host · private') : 'Just joined · start reading',
      tagBg: '#FCE7DA',
      tagInk: '#8A3412',
    }));
    const seeded = () => this.props.app.set((s) => ({ ...s, openClub: null }));
    return {
      clubs: [
        ...mine,
        {
          href: 'ClubDetail.dc.html',
          open: seeded,
          name: "Marta's Book Club",
          meta: '10 members · Round 7',
          t: 'A Map of Small Hours',
          a: 'Tomás Reis',
          bg: '#1F2A44',
          fg: '#F2C46D',
          ac: '#F2C46D',
          m: 'arch',
          tag: "You're on chapter 6 of 12",
          tagBg: '#FCE7DA',
          tagInk: '#8A3412',
        },
        {
          href: 'ClubVote.dc.html',
          name: 'Lisbon Sci-Fi Circle',
          meta: '24 members · Round 12',
          t: 'Orbitfall',
          a: 'Kenji Arata',
          bg: '#0F3B4A',
          fg: '#A8E6E2',
          ac: '#A8E6E2',
          m: 'arch',
          tag: 'Voting open · 2 days left',
          tagBg: '#EFE8FC',
          tagInk: '#3E2D7A',
        },
        {
          href: 'ClubDetail.dc.html',
          open: seeded,
          name: 'Lunch Break Readers',
          meta: '6 members · Round 3',
          t: 'The Salt Orchard',
          a: 'Leonor Vaz',
          bg: '#2F4A3A',
          fg: '#F3E6C8',
          ac: '#E8B04B',
          m: 'sun',
          tag: 'Finished · meet-up Thursday',
          tagBg: '#E3F1E6',
          tagInk: '#1E5A34',
        },
      ],
    };
  }
}

export default function ClubsScreen() {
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
      <TopBar heading="Groups" />
      <CompeteTabs active="clubs" />
      <div style={{ flex: '1', padding: '16px 20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {(v.clubs ?? []).map((c: any, c_i: number) => (
          <Fragment key={c_i}>
            <A
              href={c?.href}
              onClick={c?.open}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '16px',
                borderRadius: '20px',
                background: '#FFFFFF',
                border: '1px solid #ECE5DA',
                color: '#1F1B2D',
                textDecoration: 'none',
              }}
            >
              <Cover t={c?.t} a={c?.a} bg={c?.bg} fg={c?.fg} ac={c?.ac} m={c?.m} w="56" />
              <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '19px', fontWeight: '600' }}>{txt(c?.name)}</span>
                <span style={{ fontSize: '13px', color: '#5E5868' }}>{txt(c?.meta)}</span>
                <span
                  style={{
                    marginTop: '6px',
                    alignSelf: 'flex-start',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: c?.tagBg,
                    color: c?.tagInk,
                    fontSize: '12px',
                    fontWeight: '800',
                  }}
                >
                  {txt(c?.tag)}
                </span>
              </span>
              <svg
                width="20"
                height="20"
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
      <div style={{ padding: '16px 20px 18px' }}>
        <A
          href="FindClub.dc.html"
          style={{
            width: '100%',
            height: '52px',
            borderRadius: '26px',
            border: '1.5px solid #1F1B2D',
            background: 'transparent',
            color: '#1F1B2D',
            fontFamily: 'inherit',
            fontSize: '16px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            textDecoration: 'none',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Start or join a club
        </A>
      </div>
      <TabBar active="compete" />
    </div>
  );
}
