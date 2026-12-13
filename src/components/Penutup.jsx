import { penutup, profil } from "../data/content.js";
import { BungaMatahari } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

export default function Penutup() {
  return (
    <footer className="penutup" id="penutup">
      <div className="wrap">
        <Reveal className="penutup-kepala">
          <p className="label">{penutup.label}</p>
          <h2 className="penutup-judul">
            {penutup.judul1}
            <br />
            {penutup.judul2}
            <br />
            {penutup.judul3}
          </h2>
          <p className="penutup-teks">{penutup.isi}</p>
        </Reveal>

        <Reveal className="penutup-bawah" delay={120}>
          <BungaMatahari className="penutup-bunga" />
          <p className="penutup-akhir">{penutup.akhir}</p>
          <p className="penutup-tahun">Sejak {profil.tanggalJadianTeks}</p>
        </Reveal>
      </div>
    </footer>
  );
}