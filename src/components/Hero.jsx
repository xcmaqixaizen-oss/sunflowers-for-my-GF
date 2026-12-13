import { hero, profil } from "../data/content.js";
import { BungaMatahari, PanahBawah } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export default function Hero() {
  return (
    <section className="hero" id="atas">
      <div className="hero-dalam wrap">
        <Reveal className="hero-meta">
          <span className="hero-stiker">
            {hero.label} {profil.tanggalStempel}
          </span>
        </Reveal>

        <h1 className="hero-judul">
          <span>{hero.baris1}</span>
          <span className="berongga">{hero.baris2}</span>
        </h1>

        <div className="hero-bawah">
          <p className="hero-sub">{hero.subjudul}</p>
          <p className="hero-gulir">
            <PanahBawah className="hero-panah" />
            <span>{hero.gulir}</span>
          </p>
        </div>

        <Reveal className="hero-bunga" delay={140}>
          <div className="cakram">
            <BungaMatahari className="bunga-besar" />
          </div>
          <p className="hero-bunga-ket">{hero.metaKiri}</p>
        </Reveal>
      </div>
    </section>
  );
}