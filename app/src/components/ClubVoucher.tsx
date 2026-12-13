import { useState } from 'react';

/** Partner voucher that book club members get for the club's current book. Mocked. */
export default function ClubVoucher() {
  const [got, setGot] = useState(false);
  return (
    <div
      style={{
        marginTop: '18px',
        padding: '14px 16px',
        borderRadius: '18px',
        background: '#FCE7DA',
        color: '#8A3412',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <span aria-hidden="true" style={{ fontSize: '26px' }}>
        🎟️
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontWeight: 800, fontSize: '15px' }}>20% off this book for club members</span>
        <span style={{ display: 'block', fontSize: '13px', fontWeight: 600 }}>
          {got ? 'Code CLUB-HB20 · Harbour Books · valid 30 days' : 'Partner voucher from Harbour Books'}
        </span>
      </span>
      <button
        type="button"
        onClick={() => setGot(true)}
        aria-pressed={got}
        style={{
          border: 0,
          borderRadius: '999px',
          padding: '9px 14px',
          background: got ? '#DCEBDF' : '#C24A1A',
          color: got ? '#24563A' : '#FFFFFF',
          fontFamily: 'inherit',
          fontSize: '14px',
          fontWeight: 700,
          cursor: 'pointer',
          flex: 'none',
        }}
      >
        {got ? 'Got it ✓' : 'Get voucher'}
      </button>
    </div>
  );
}
