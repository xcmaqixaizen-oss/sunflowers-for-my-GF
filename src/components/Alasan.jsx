import { alasan } from "../data/content.js";
import Reveal from "./Reveal.jsx";

export default function Alasan() {
  return (
    <section className="alasan" id="alasan">
      <div className="wrap">
        <Reveal className="alasan-kepala">
          <div>
            <p className="label">{alasan.label}</p>
            <h2 className="judul-bagian">
              {alasan.judul1}
              <br />
              {alasan.judul2}
            </h2>
          </div>
          <p className="alasan-catatan">{alasan.catatan}</p>
        </Reveal>

        <div className="alasan-daftar">
          {alasan.daftar.map((a, i) => (
            <Reveal className="alasan-baris" key={a.nomor} delay={i * 40}>
              <span className="alasan-nomor">{a.nomor}</span>
              <h3 className="alasan-judul">{a.judul}</h3>
              <p className="alasan-isi">{a.isi}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}