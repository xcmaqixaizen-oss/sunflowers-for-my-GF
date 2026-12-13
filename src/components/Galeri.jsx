import { useState } from "react";
import { galeri } from "../data/content.js";
import { BungaMatahari } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

function Foto({ item, indeks }) {
  const [gagal, setGagal] = useState(false);
  const src = `${import.meta.env.BASE_URL}foto/${item.file}`;
  const nomor = String(indeks + 1).padStart(2, "0");

  return (
    <Reveal className="foto" delay={(indeks % 3) * 70}>
      <figure className="foto-bingkai">
        {gagal ? (
          <div className="foto-kosong">
            <BungaMatahari className="foto-bunga bunga-kuning" />
            <span className="foto-angka">{nomor}</span>
            <span className="foto-berkas">{item.file}</span>
          </div>
        ) : (
          <img
            src={src}
            alt={item.judul}
            loading="lazy"
            onError={() => setGagal(true)}
          />
        )}
      </figure>
      <figcaption className="foto-ket">
        <span className="foto-judul">{item.judul}</span>
        <span className="foto-tanggal">{item.tanggal || "tanpa tanggal"}</span>
      </figcaption>
    </Reveal>
  );
}

export default function Galeri() {
  return (
    <section className="galeri" id="kenangan">
      <div className="wrap">
        <Reveal className="galeri-kepala">
          <div>
            <p className="label">{galeri.label}</p>
            <h2 className="judul-bagian">{galeri.judul}</h2>
          </div>
          <p className="galeri-catatan">{galeri.catatan}</p>
        </Reveal>

        <div className="galeri-grid">
          {galeri.foto.map((f, i) => (
            <Foto item={f} indeks={i} key={f.file} />
          ))}
        </div>
      </div>
    </section>
  );
}