import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/ChapterChat.dc.html
/** Messages you send are saved in the app store under this id. */
const CHAT = 'harbour-ch5';

class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      draft: '',
      msgs: [
        { kind: 'them', who: 'Marta', ini: 'M', bg: '#F6DCE4', fg: '#7A2442', page: 118, text: 'The ledger entry in his handwriting. I gasped on the bus.' },
        { kind: 'them', who: 'João', ini: 'J', bg: '#DCE6F5', fg: '#1F3E73', page: 121, text: 'So the keeper knew about the missing hour all along?' },
        { kind: 'them', who: 'Ana', ini: 'A', bg: '#DCEBDF', fg: '#24563A', page: 124, text: 'Or he wrote it after. Look at the ink colour change on 124.' },
        { kind: 'mine', text: 'Ana, yes! I reread it twice. The tide times do not match either.' },
        { kind: 'them', who: 'Marta', ini: 'M', bg: '#F6DCE4', fg: '#7A2442', page: 130, text: 'Saving my theory for chapter 7 chat. No spoilers here.' },
      ],
    };
  }
  renderVals() {
    const all = [...this.state.msgs, ...(this.props.app.state.chats[CHAT] ?? [])];
    return {
      msgs: all.map((m) => ({ ...m, them: m.kind === 'them', mine: m.kind === 'mine' })),
      draft: this.state.draft,
      type: (e) => this.setState({ draft: e.target.value }),
      send: (e) => {
        e.preventDefault();
        const text = this.state.draft.trim();
        if (!text) return;
        this.setState({ draft: '' });
        this.props.app.sendChat(CHAT, text);
        setTimeout(() => document.getElementById('chat-log')?.scrollTo({ top: 1e6, behavior: 'smooth' }), 50);
      },
    };
  }
}

export default function ChapterChatScreen() {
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
      <div style={{ padding: '0 20px', borderBottom: '1px solid #ECE5DA' }}>
        <div style={{ height: '56px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <A
            href="ClubChat.dc.html"
            aria-label="Back to chapter list"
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
          <div style={{ flex: '1' }}>
            <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '24px', fontWeight: '600', letterSpacing: '-0.01em' }}>Chapter 5</h1>
            <div style={{ fontSize: '13px', color: '#5E5868' }}>The Lighthouse Ledger · 7 readers here</div>
          </div>
        </div>
        <div
          style={{
            margin: '6px 0 12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: '#E3F1E6',
            color: '#173F26',
            fontSize: '13px',
            fontWeight: '700',
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
          </svg>
          Only readers past chapter 5 see this chat
        </div>
      </div>
      <div
        aria-live="polite"
        id="chat-log"
        style={{ flex: '1', overflow: 'auto', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <div style={{ flex: '1 0 0' }} />
        {(v.msgs ?? []).map((m: any, m_i: number) => (
          <Fragment key={m_i}>
            {truthy(m?.them) && (
              <>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', maxWidth: '300px' }}>
                  <span
                    style={{
                      flex: 'none',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: m?.bg,
                      color: m?.fg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      fontSize: '13px',
                    }}
                  >
                    {txt(m?.ini)}
                  </span>
                  <div style={{ padding: '10px 14px', borderRadius: '18px 18px 18px 6px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: m?.fg }}>{txt(m?.who)}</span>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: '#5E5868' }}>p. {txt(m?.page)}</span>
                    </div>
                    <div style={{ marginTop: '2px', fontSize: '15px', lineHeight: '1.4' }}>{txt(m?.text)}</div>
                  </div>
                </div>
              </>
            )}
            {truthy(m?.mine) && (
              <>
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '270px',
                    padding: '10px 14px',
                    borderRadius: '18px 18px 6px 18px',
                    background: '#1F1B2D',
                    color: '#F5F0E8',
                    fontSize: '15px',
                    lineHeight: '1.4',
                  }}
                >
                  {txt(m?.text)}
                </div>
              </>
            )}
          </Fragment>
        ))}
      </div>
      <form
        onSubmit={v.send}
        style={{ padding: '10px 16px 30px', display: 'flex', gap: '10px', alignItems: 'center', borderTop: '1px solid #ECE5DA', background: '#FFFDF9' }}
      >
        <label htmlFor="cmsg" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
          Message chapter 5
        </label>
        <input
          id="cmsg"
          type="text"
          value={v.draft}
          onChange={v.type}
          placeholder="Talk about chapter 5"
          style={{
            flex: '1',
            height: '48px',
            boxSizing: 'border-box',
            padding: '0 18px',
            borderRadius: '24px',
            border: '1px solid #E2D9CB',
            background: '#FFFFFF',
            fontFamily: 'inherit',
            fontSize: '15px',
            color: '#1F1B2D',
            outlineColor: '#E8692F',
          }}
        />
        <button
          type="submit"
          aria-label="Send"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            border: '0',
            background: '#C24A1A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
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
            <path d="M4 12l16-8-6 16-2.5-6.5z" />
          </svg>
        </button>
      </form>
    </div>
  );
}
