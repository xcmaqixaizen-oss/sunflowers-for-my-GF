// Semua ikon digambar sendiri sebagai SVG, tanpa library.
// Warna memakai variabel CSS (--petal, --biji-warna, dst) supaya satu bentuk
// bisa dipakai di latar kuning maupun hijau tanpa menduplikasi gambar.

export function BungaMatahari({ className = "", ...rest }) {
  const luar = Array.from({ length: 16 });
  const dalam = Array.from({ length: 16 });
  const titik = [];
  for (let i = 0; i < 9; i += 1) {
    for (let j = 0; j < 9; j += 1) {
      const x = 83 + i * 4.1;
      const y = 83 + j * 4.1;
      const dx = x - 100;
      const dy = y - 100;
      if (dx * dx + dy * dy < 16 * 16) titik.push({ x, y });
    }
  }

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Bunga matahari"
      {...rest}
    >
      <g className="bm-putar">
        {luar.map((_, i) => (
          <path
            key={`l-${i}`}
            className="bm-kelopak"
            d="M100 100 C 87 76, 83 34, 100 8 C 117 34, 113 76, 100 100 Z"
            transform={`rotate(${i * 22.5} 100 100)`}
          />
        ))}
        {dalam.map((_, i) => (
          <path
            key={`d-${i}`}
            className="bm-kelopak-dalam"
            d="M100 100 C 91 82, 89 56, 100 34 C 111 56, 109 82, 100 100 Z"
            transform={`rotate(${i * 22.5 + 11.25} 100 100)`}
          />
        ))}
      </g>
      <circle className="bm-tengah" cx="100" cy="100" r="34" />
      <circle className="bm-cincin" cx="100" cy="100" r="26" />
      <g className="bm-biji">
        {titik.map((t, i) => (
          <circle key={i} cx={t.x} cy={t.y} r="1.35" />
        ))}
      </g>
    </svg>
  );
}

export function BintangBunga({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2c1.2 5 3.8 7.6 8.8 8.8-5 1.2-7.6 3.8-8.8 8.8-1.2-5-3.8-7.6-8.8-8.8C8.2 9.6 10.8 7 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PanahBawah({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 3v17m0 0-6.5-6.5M12 20l6.5-6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Daun({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M3 21C3 10.5 10.5 3 21 3c0 10.5-7.5 18-18 18Z"
        fill="currentColor"
      />
    </svg>
  );
}