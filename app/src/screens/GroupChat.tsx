import { Fragment } from 'react';
import { DCLogic, useDC, truthy, s as txt } from '../dc/runtime';
import { A } from '../dc/A';

// Converted from mockup/GroupChat.dc.html
/** Messages you send are saved in the app store under this id. */
const CHAT = 'winter-sprint';

class Logic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      draft: '',
      msgs: [
        { kind: 'them', who: 'Ana', ini: 'A', bg: '#DCEBDF', fg: '#24563A', text: 'Read 40 min of Orbitfall on the train. Catch me if you can.' },
        { kind: 'them', who: 'João', ini: 'J', bg: '#DCE6F5', fg: '#1F3E73', text: 'Tiago, I can see you in third. I am coming for you.' },
        { kind: 'event', text: 'Inês moved up to #1 · 24 min session' },
        { kind: 'mine', text: 'Pip finally woke up. Romance Champion unlocked too!' },
        { kind: 'them', who: 'Ana', ini: 'A', bg: '#DCEBDF', fg: '#24563A', text: 'Ok. Double session tomorrow, you have been warned.' },
      ],
    };
  }
  renderVals() {
    const all = [...this.state.msgs, ...(this.props.app.state.chats[CHAT] ?? [])];
    const msgs = all.map((m) => ({ ...m, event: m.kind === 'event', them: m.kind === 'them', mine: m.kind === 'mine' }));
    return {
      title: this.props.app.state.openChallenge ?? 'Winter Sprint',
      msgs,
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

export default function GroupChatScreen() {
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
            href="Compete.dc.html"
            aria-label="Back to Compete"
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
            <h1 style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>
              {v.title}
            </h1>
            <div style={{ fontSize: '13px', color: '#5E5868' }}>4 readers online</div>
          </div>
        </div>
        <div role="tablist" aria-label="Challenge view" style={{ marginTop: '14px', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex' }}>
          <A
            role="tab"
            aria-selected="false"
            href="GroupDetail.dc.html"
            style={{
              flex: '1',
              height: '40px',
              borderRadius: '11px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '600',
              fontSize: '15px',
              color: '#5E5868',
              textDecoration: 'none',
            }}
          >
            Leaderboard
          </A>
          <span
            role="tab"
            aria-selected="true"
            style={{
              flex: '1',
              height: '40px',
              borderRadius: '11px',
              background: '#FFFFFF',
              boxShadow: '0 1px 3px rgba(31,27,45,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              fontSize: '15px',
            }}
          >
            Chat
          </span>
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
            {truthy(m?.event) && (
              <>
                <div
                  style={{
                    alignSelf: 'center',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: '#E3F1E6',
                    color: '#1E5A34',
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
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 19V5M6 11l6-6 6 6" />
                  </svg>
                  {txt(m?.text)}
                </div>
              </>
            )}
            {truthy(m?.them) && (
              <>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', maxWidth: '290px' }}>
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
                    <div style={{ fontSize: '12px', fontWeight: '700', color: m?.fg }}>{txt(m?.who)}</div>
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
        <label htmlFor="msg" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
          Message
        </label>
        <input
          id="msg"
          type="text"
          value={v.draft}
          onChange={v.type}
          placeholder={`Message ${v.title}`}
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
