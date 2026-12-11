import pip from '../assets/pip-cat.png';

type Props = { mood?: 'happy' | 'sleepy' | 'sad' | string; size?: number | string };

/** Pip, the reading cat. */
export default function Pet({ mood = 'happy', size = 180 }: Props) {
  const px = Number(size);
  const sad = mood === 'sad';
  return (
    <div style={{ position: 'relative', width: px, height: px, fontFamily: 'Fraunces, Georgia, serif' }}>
      <img
        src={pip}
        alt={'Pip the reading cat, ' + mood}
        style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', filter: sad ? 'grayscale(0.6) brightness(0.95)' : 'none' }}
      />
      {mood === 'sleepy' && (
        <svg viewBox="0 0 200 200" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
          <text x="150" y="44" fontSize="26" fontWeight="600" fill="#5B45A0">
            z
          </text>
          <text x="170" y="24" fontSize="18" fontWeight="600" fill="#5B45A0">
            z
          </text>
        </svg>
      )}
      {sad && (
        <svg viewBox="0 0 200 200" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
          <path d="M58 78 C53 87 55 92 59 92 C63 92 64 87 58 78 Z" fill="#7FB3E8" />
        </svg>
      )}
    </div>
  );
}
