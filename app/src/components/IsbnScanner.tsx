import { useEffect, useState } from 'react';
import { A } from '../dc/A';
import Cover from './Cover';

/** Mocked ISBN barcode scanner: fake viewfinder, "detects" a book after a short delay. No real camera. */
const FOUND = {
  t: 'Letters to a Quiet Harbour',
  a: 'Maya Ellison',
  isbn: '978-1-4028-9462-6',
  bg: '#EBC1B0',
  fg: '#4A1E22',
  ac: '#C24A1A',
  m: 'wave',
  meta: 'Literary fiction · 336 pages',
};

export default function IsbnScanner({ onClose }: { onClose: () => void }) {
  const [found, setFound] = useState(false);

  useEffect(() => {
    if (found) return;
    const id = setTimeout(() => setFound(true), 2200);
    return () => clearTimeout(id);
  }, [found]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Scan ISBN barcode"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: '#16131F',
        color: '#FFFFFF',
        fontFamily: 'Figtree, system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: 'calc(var(--safe-area-inset-top, 0px) + 16px)',
        paddingBottom: 'calc(var(--safe-area-inset-bottom, 0px) + 20px)',
      }}
    >
      <style>{'@keyframes isbnScan{0%{top:8%}50%{top:88%}100%{top:8%}}'}</style>
      <div style={{ padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '17px', fontWeight: '700' }}>Scan ISBN</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close scanner"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '0',
            background: 'rgba(255,255,255,0.14)',
            color: '#FFFFFF',
            fontSize: '22px',
            cursor: 'pointer',
          }}
        >
          ×
        </button>
      </div>

      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '22px', padding: '0 28px' }}>
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '320px',
            aspectRatio: '1.6',
            borderRadius: '20px',
            border: `3px solid ${found ? '#5BBE7E' : '#E8692F'}`,
            background: 'radial-gradient(circle at 50% 45%, #3A3346 0%, #1E1A28 75%)',
            overflow: 'hidden',
            transition: 'border-color 200ms',
          }}
        >
          {/* fake barcode on the "book" */}
          <div style={{ position: 'absolute', inset: '24% 18%', display: 'flex', gap: '3px', alignItems: 'stretch', opacity: 0.85 }}>
            {[3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 4, 1].map((w, i) => (
              <span key={i} style={{ width: `${w}px`, background: '#F4EFE6' }} />
            ))}
          </div>
          {!found && (
            <span
              style={{
                position: 'absolute',
                left: '6%',
                right: '6%',
                height: '2px',
                background: '#FF5A2A',
                boxShadow: '0 0 12px #FF5A2A',
                animation: 'isbnScan 1.8s ease-in-out infinite',
              }}
            />
          )}
        </div>
        <p role="status" style={{ margin: 0, fontSize: '15px', color: 'rgba(255,255,255,0.8)', textAlign: 'center' }}>
          {found ? `ISBN ${FOUND.isbn} detected` : 'Point the camera at the barcode on the back cover'}
        </p>
      </div>

      {found && (
        <div
          style={{
            margin: '0 16px',
            padding: '14px',
            borderRadius: '20px',
            background: '#FBF7F0',
            color: '#1F1B2D',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Cover t={FOUND.t} a={FOUND.a} bg={FOUND.bg} fg={FOUND.fg} ac={FOUND.ac} m={FOUND.m} w="60" />
            <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '18px', fontWeight: '600' }}>{FOUND.t}</span>
              <span style={{ fontSize: '14px', color: '#5E5868' }}>{FOUND.a}</span>
              <span style={{ fontSize: '13px', color: '#5E5868' }}>{FOUND.meta}</span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setFound(false)}
              style={{
                flex: '1',
                height: '48px',
                borderRadius: '24px',
                border: '1.5px solid #1F1B2D',
                background: '#FFFFFF',
                color: '#1F1B2D',
                fontFamily: 'inherit',
                fontSize: '15px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Scan again
            </button>
            <A
              href="BookDetail.dc.html"
              style={{
                flex: '1',
                height: '48px',
                borderRadius: '24px',
                background: '#C24A1A',
                color: '#FFFFFF',
                fontSize: '15px',
                fontWeight: '700',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              View book
            </A>
          </div>
        </div>
      )}
    </div>
  );
}
