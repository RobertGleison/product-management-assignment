import ClubVoucher from '../components/ClubVoucher';
import { Fragment } from 'react';
import { DCLogic, useDC, s as txt } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';
import QrCode from '../components/QrCode';

// Converted from mockup/ClubDetail.dc.html
const inviteCode = (name: string) => {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(36).toUpperCase().slice(0, 4).padEnd(4, 'X');
};

class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { copied: false };
  }
  renderVals() {
    return { ...this.vals(), copyLabel: this.state.copied ? 'Copied' : 'Copy link', copy: () => this.setState({ copied: true }) };
  }
  vals() {
    const list = [
      { n: 'Marta', ini: 'M', bg: '#F6DCE4', fg: '#7A2442', ch: 11 },
      { n: 'João', ini: 'J', bg: '#DCE6F5', fg: '#1F3E73', ch: 9 },
      { n: 'You', ini: 'I', bg: '#EFE8FC', fg: '#4B3790', ch: 6, me: true },
      { n: 'Ana', ini: 'A', bg: '#DCEBDF', fg: '#24563A', ch: 5 },
      { n: 'Tiago', ini: 'T', bg: '#FBEBC7', fg: '#6B4A0A', ch: 3 },
    ];
    const club = this.props.app.state.openClub;
    if (club) {
      return {
        title: club.name,
        code: inviteCode(club.name),
        seed: club.name.length,
        sub: `${club.members} member${club.members === 1 ? '' : 's'} · ${club.mine ? 'hosted by you' : 'public club'}`,
        book: club.book,
        round: 'Round 1 · just started',
        chapters: `${club.book.a} · 12 chapters`,
        members: [{ n: 'You', ini: 'I', bg: '#EFE8FC', fg: '#4B3790', ch: 0, me: true }].map((m) => ({
          ...m,
          pct: 0,
          bar: '#E8692F',
          ring: '#C24A1A',
          weight: 800,
        })),
      };
    }
    return {
      title: "Marta's Book Club",
      code: 'M4RT',
      seed: 3,
      sub: '10 members · hosted by Marta',
      book: { t: 'A Map of Small Hours', a: 'Tomás Reis', bg: '#1F2A44', fg: '#F2C46D', ac: '#F2C46D', m: 'arch' },
      round: 'Round 7 · ends 20 Dec',
      chapters: 'Tomás Reis · 12 chapters',
      members: list.map((m) => ({
        ...m,
        pct: Math.round((m.ch / 12) * 100),
        bar: m.me ? '#E8692F' : '#B9A6E8',
        ring: m.me ? '#C24A1A' : 'transparent',
        weight: m.me ? 800 : 600,
      })),
    };
  }
}

export default function ClubDetailScreen() {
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
          href="Clubs.dc.html"
          aria-label="Back to Clubs"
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
          <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>{txt(v.title)}</h1>
          <div style={{ fontSize: '13px', color: '#5E5868' }}>{txt(v.sub)}</div>
        </div>
      </div>
      <div
        style={{
          marginTop: '16px',
          padding: '16px',
          borderRadius: '22px',
          background: '#FFFFFF',
          border: '1px solid #ECE5DA',
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
        }}
      >
        <Cover {...v.book} w="80" />
        <div style={{ flex: '1' }}>
          <div style={{ fontSize: '12px', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8A3412' }}>{txt(v.round)}</div>
          <div style={{ marginTop: '4px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '21px', fontWeight: '600', lineHeight: '1.2' }}>
            {txt(v.book?.t)}
          </div>
          <div style={{ marginTop: '4px', fontSize: '14px', color: '#5E5868' }}>{txt(v.chapters)}</div>
        </div>
      </div>
      <ClubVoucher />
      <h2 style={{ margin: '24px 0 10px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
        Everyone's progress
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {(v.members ?? []).map((m: any, m_i: number) => (
          <Fragment key={m_i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: m?.bg,
                  color: m?.fg,
                  border: `2px solid ${txt(m?.ring)}`,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                  fontSize: '13px',
                  flex: 'none',
                }}
              >
                {txt(m?.ini)}
              </span>
              <span style={{ width: '54px', fontSize: '14px', fontWeight: m?.weight }}>{txt(m?.n)}</span>
              <span style={{ flex: '1', height: '8px', borderRadius: '4px', background: '#F1EADF' }}>
                <span style={{ display: 'block', height: '8px', borderRadius: '4px', background: m?.bar, width: `${txt(m?.pct)}%` }} />
              </span>
              <span style={{ width: '44px', textAlign: 'right', fontSize: '13px', fontWeight: '700', color: '#5E5868' }}>Ch. {txt(m?.ch)}</span>
            </div>
          </Fragment>
        ))}
        <div style={{ fontSize: '13px', color: '#5E5868', paddingLeft: '46px' }}>and 5 more</div>
      </div>
      <h2 style={{ margin: '24px 0 10px', fontSize: '13px', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#5E5868' }}>
        Invite readers
      </h2>
      <div
        style={{
          padding: '16px',
          borderRadius: '20px',
          background: '#FFFFFF',
          border: '1px solid #ECE5DA',
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
        }}
      >
        <QrCode seed={v.seed} size={96} label="QR code to join the club" />
        <div style={{ flex: '1', minWidth: '0' }}>
          <div style={{ fontSize: '14px', color: '#5E5868' }}>Scan the code or share the link</div>
          <div style={{ marginTop: '4px', fontWeight: '700', fontSize: '15px' }}>readchamp.app/c/{txt(v.code)}</div>
          <button
            type="button"
            onClick={v.copy}
            style={{
              marginTop: '10px',
              height: '40px',
              padding: '0 14px',
              borderRadius: '20px',
              border: '1px solid #E2D9CB',
              background: '#FBF7F0',
              color: '#1F1B2D',
              fontFamily: 'inherit',
              fontSize: '14px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            {txt(v.copyLabel)}
          </button>
        </div>
      </div>
      <A
        href="ClubVote.dc.html"
        style={{
          marginTop: '22px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 16px',
          borderRadius: '18px',
          background: '#EFE8FC',
          color: '#2E2160',
          textDecoration: 'none',
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 19V5a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13" />
        </svg>
        <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: '700', fontSize: '15px' }}>Round 8: vote for the next book</span>
          <span style={{ fontSize: '13px', color: '#4B3790' }}>4 picks submitted · 9 of 10 voted</span>
        </span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
      </A>
      <div style={{ flex: '1' }} />
      <A
        href="ClubChat.dc.html"
        style={{
          height: '60px',
          borderRadius: '30px',
          background: '#C24A1A',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          fontSize: '18px',
          fontWeight: '700',
          textDecoration: 'none',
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
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
        </svg>
        Spoiler-safe chat
      </A>
    </div>
  );
}
