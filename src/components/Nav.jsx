import { useEffect, useRef, useState } from "react";
import { navigasi, profil } from "../data/content.js";
import { BintangBunga } from "./Icons.jsx";

export default function Nav() {
  const [progres, setProgres] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const hitung = () => {
      rafRef.current = null;
      const sisa = document.documentElement.scrollHeight - window.innerHeight || 1;
      setProgres(Math.min(1, Math.max(0, window.scrollY / sisa)));
    };
    const jadwal = () => {
      if (rafRef.current === null) rafRef.current = requestAnimationFrame(hitung);
    };
    hitung();
    window.addEventListener("scroll", jadwal, { passive: true });
    window.addEventListener("resize", jadwal);
    return () => {
      window.removeEventListener("scroll", jadwal);
      window.removeEventListener("resize", jadwal);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <header className="nav">
      <div className="nav-dalam">
        <a className="merek" href="#atas">
          <BintangBunga className="merek-ikon" />
          <span>
            Untuk {profil.nama}
          </span>
        </a>
        <nav className="nav-tautan" aria-label="Bagian halaman">
          {navigasi.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="nav-progres" aria-hidden="true">
        <span style={{ transform: `scaleX(${progres})` }} />
      </div>
    </header>
  );
}