import { Fragment } from 'react';
import { DCLogic, useDC } from '../dc/runtime';
import { A } from '../dc/A';
import Cover from '../components/Cover';

// Converted from mockup/BookDetail.dc.html
class Logic extends DCLogic {
  renderVals() {
    return { stars: [1, 2, 3, 4, 5].map((n) => ({ fill: n <= 4 ? '#E2B33C' : 'none' })) };
  }
}

export default function BookDetailScreen() {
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
        position: 'relative',
      }}
    >
      <style>{'a{color:#C24A1A}a:hover{color:#9A3A14}'}</style>
      <div style={{ height: 'calc(var(--sat) + 4px)', flex: 'none' }} />
      <div style={{ height: '52px', padding: '0 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <A
          href="Library.dc.html"
          aria-label="Back to Library"
          style={{ width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1F1B2D' }}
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
        <button
          type="button"
          aria-label="More options"
          style={{
            width: '44px',
            height: '44px',
            border: '0',
            borderRadius: '50%',
            background: 'transparent',
            color: '#1F1B2D',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="5" cy="12" r="2" fill="currentColor" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <circle cx="19" cy="12" r="2" fill="currentColor" />
          </svg>
        </button>
      </div>
      <div style={{ flex: '1', overflow: 'auto', padding: '4px 20px 120px' }}>
        <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-end' }}>
          <Cover t="Letters to a Quiet Harbour" a="Maya Ellison" bg="#EBC1B0" fg="#4A1E22" ac="#C24A1A" m="wave" w="112" />
          <div style={{ flex: '1' }}>
            <h1
              style={{ margin: '0', fontFamily: 'Fraunces, Georgia, serif', fontSize: '26px', fontWeight: '600', lineHeight: '1.15', letterSpacing: '-0.01em' }}
            >
              Letters to a Quiet Harbour
            </h1>
            <div style={{ marginTop: '6px', fontSize: '15px', color: '#5E5868' }}>Maya Ellison</div>
            <div style={{ marginTop: '10px', display: 'flex', gap: '6px' }}>
              <span style={{ padding: '4px 10px', borderRadius: '999px', background: '#FBE1E4', color: '#7A2442', fontSize: '12px', fontWeight: '700' }}>
                Romance
              </span>
              <span style={{ padding: '4px 10px', borderRadius: '999px', background: '#F1EADF', color: '#5E5868', fontSize: '12px', fontWeight: '700' }}>
                304 pages
              </span>
            </div>
          </div>
        </div>
        <div style={{ marginTop: '22px', padding: '16px', borderRadius: '18px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
            <span style={{ fontWeight: '700' }}>Page 280 of 304</span>
            <span style={{ color: '#5E5868' }}>92% · about 25 min left</span>
          </div>
          <div style={{ marginTop: '10px', height: '8px', borderRadius: '4px', background: '#F1EADF' }}>
            <div style={{ width: '92%', height: '8px', borderRadius: '4px', background: '#E8692F' }} />
          </div>
        </div>
        <h2 style={{ margin: '26px 0 10px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>My rating and review</h2>
        <div style={{ display: 'flex', gap: '4px' }} role="img" aria-label="Rated 4 out of 5">
          {(v.stars ?? []).map((s: any, s_i: number) => (
            <Fragment key={s_i}>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"
                  fill={s?.fill}
                  stroke="#E2B33C"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </Fragment>
          ))}
        </div>
        <p style={{ margin: '10px 0 0', fontSize: '15px', lineHeight: '1.5', color: '#3A3546' }}>
          Slow, salty and tender. The letters between Elin and the ferryman made me miss my own stop twice.
        </p>
        <h2 style={{ margin: '26px 0 10px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>My notes</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', gap: '12px', padding: '14px', borderRadius: '16px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
            <span
              style={{
                flex: 'none',
                height: '24px',
                padding: '0 8px',
                borderRadius: '8px',
                background: '#FCE7DA',
                color: '#8A3412',
                fontSize: '12px',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              p. 112
            </span>
            <span style={{ fontSize: '14px', lineHeight: '1.45' }}>The lighthouse keeper is the narrator? Rereading chapter 3 tonight.</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', padding: '14px', borderRadius: '16px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
            <span
              style={{
                flex: 'none',
                height: '24px',
                padding: '0 8px',
                borderRadius: '8px',
                background: '#FCE7DA',
                color: '#8A3412',
                fontSize: '12px',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              p. 241
            </span>
            <span style={{ fontSize: '14px', lineHeight: '1.45' }}>"Every harbour keeps one light on for someone." Quote for Marta's club.</span>
          </div>
        </div>
        <h2 style={{ margin: '26px 0 10px', fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: '600' }}>Friends' reviews</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <A
            href="Friend.dc.html"
            style={{
              display: 'flex',
              gap: '12px',
              padding: '14px',
              borderRadius: '16px',
              background: '#FFFFFF',
              border: '1px solid #ECE5DA',
              color: '#1F1B2D',
              textDecoration: 'none',
            }}
          >
            <span
              style={{
                flex: 'none',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#DCEBDF',
                color: '#24563A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
              }}
            >
              A
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontWeight: '700', fontSize: '14px' }}>Ana · 5 of 5</span>
              <span style={{ fontSize: '14px', lineHeight: '1.45', color: '#3A3546' }}>I cried on the 28 tram. No regrets.</span>
            </span>
          </A>
          <div style={{ display: 'flex', gap: '12px', padding: '14px', borderRadius: '16px', background: '#FFFFFF', border: '1px solid #ECE5DA' }}>
            <span
              style={{
                flex: 'none',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#F6DCE4',
                color: '#7A2442',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
              }}
            >
              M
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontWeight: '700', fontSize: '14px' }}>Marta · 4 of 5</span>
              <span style={{ fontSize: '14px', lineHeight: '1.45', color: '#3A3546' }}>Lovely, though the middle drifts. Perfect club pick.</span>
            </span>
          </div>
        </div>
      </div>
      <div
        style={{ position: 'absolute', left: '0', right: '0', bottom: '0', padding: '14px 20px 34px', background: '#FBF7F0', borderTop: '1px solid #ECE5DA' }}
      >
        <A
          href="ReadMode.dc.html"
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
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.8v14.4L19 12z" fill="#FFFFFF" />
          </svg>
          Start reading
        </A>
      </div>
    </div>
  );
}
