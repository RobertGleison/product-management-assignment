/** Mock 21×21 QR code: real finder squares, pseudo-random data seeded by `seed`. */
export default function QrCode({ seed = 0, size = 112, label = 'QR code' }: { seed?: number; size?: number; label?: string }) {
  const finder = (x: number, y: number) => {
    for (const [ox, oy] of [
      [0, 0],
      [14, 0],
      [0, 14],
    ]) {
      const fx = x - ox;
      const fy = y - oy;
      if (fx >= -1 && fx <= 7 && fy >= -1 && fy <= 7) {
        if (fx < 0 || fy < 0 || fx > 6 || fy > 6) return 0;
        return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4) ? 1 : 0;
      }
    }
    return -1;
  };
  const cells: boolean[] = [];
  for (let y = 0; y < 21; y++)
    for (let x = 0; x < 21; x++) {
      const f = finder(x, y);
      cells.push(f === -1 ? (x * 7 + y * 13 + x * y * 3 + seed) % 5 < 2 : f === 1);
    }
  return (
    <div
      role="img"
      aria-label={label}
      style={{
        width: size,
        height: size,
        flex: 'none',
        padding: 6,
        boxSizing: 'border-box',
        borderRadius: 12,
        background: '#FFFFFF',
        border: '1px solid #ECE5DA',
        display: 'grid',
        gridTemplateColumns: 'repeat(21, minmax(0, 1fr))',
      }}
    >
      {cells.map((on, i) => (
        <span key={i} style={{ background: on ? '#1F1B2D' : 'transparent' }} />
      ))}
    </div>
  );
}
