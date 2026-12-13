import { profil, surat } from "../data/content.js";
import { BungaMatahari } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export default function Surat() {
  return (
    <section className="surat" id="surat">
      <div className="wrap surat-grid">
        <Reveal className="surat-kiri">
          <p className="label">{surat.label}</p>
          <h2 className="judul-surat">
            {surat.judul1}
            <br />
            {surat.judul2}
            <br />
            {surat.judul3}
          </h2>
          <BungaMatahari className="surat-bunga" />
        </Reveal>

        <Reveal className="surat-isi" delay={100}>
          <p className="surat-pembuka">{surat.pembuka}</p>

          {surat.paragraf.map((p, i) => (
            <p className="surat-paragraf" key={i}>
              {p}
            </p>
          ))}

          <div className="surat-ttd">
            <p className="surat-ttd-teks">{surat.tandaTangan}</p>
            <p className="surat-ttd-nama">{surat.namaPengirim}</p>
            <p className="surat-ttd-kecil">
              {profil.pengirim} · {profil.tanggalStempel}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}