import { useEffect, useState } from "react";
import { penghitung, profil } from "../data/content.js";
import { BintangBunga } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";

// "2025-01-14" dipecah manual supaya tidak bergeser karena zona waktu UTC.
function keTanggal(teks) {
  const [t, b, h] = teks.split("-").map(Number);
  return new Date(t, b - 1, h, 0, 0, 0, 0);
}

function hitung(mulai) {
  const total = Math.max(0, Date.now() - mulai.getTime());
  const hari = Math.floor(total / 86400000);
  const jam = Math.floor(total / 3600000) % 24;
  const menit = Math.floor(total / 60000) % 60;
  const detik = Math.floor(total / 1000) % 60;

  const sekarang = new Date();
  let bulan =
    (sekarang.getFullYear() - mulai.getFullYear()) * 12 +
    (sekarang.getMonth() - mulai.getMonth());
  if (sekarang.getDate() < mulai.getDate()) bulan -= 1;

  return {
    hari,
    jam,
    menit,
    detik,
    minggu: Math.floor(hari / 7),
    bulan: Math.max(0, bulan),
  };
}

const dua = (n) => String(n).padStart(2, "0");

export default function Penghitung() {
  const mulai = keTanggal(profil.tanggalJadian);
  const [waktu, setWaktu] = useState(() => hitung(mulai));

  useEffect(() => {
    const timer = setInterval(() => setWaktu(hitung(mulai)), 1000);
    return () => clearInterval(timer);
  }, []);

  const sel = penghitung.satuan;

  return (
    <section className="hari" id="hari">
      <div className="wrap">
        <Reveal className="hari-kepala">
          <p className="label">{penghitung.label}</p>
          <h2 className="judul-bagian">
            {penghitung.judul1}
            <br />
            {penghitung.judul2}
          </h2>
        </Reveal>

        <div className="hari-grid">
          <Reveal className="hari-besar">
            <span className="hari-angka">{waktu.hari.toLocaleString("id-ID")}</span>
            <span className="hari-kaki">
              <span className="hari-satuan">{sel.hari}</span>
              <BintangBunga className="hari-bintang" />
            </span>
          </Reveal>

          <div className="hari-samping">
            <Reveal className="kisi" delay={60}>
              <span className="kisi-nilai">{dua(waktu.jam)}</span>
              <span className="kisi-satuan">{sel.jam}</span>
            </Reveal>
            <Reveal className="kisi" delay={120}>
              <span className="kisi-nilai">{dua(waktu.menit)}</span>
              <span className="kisi-satuan">{sel.menit}</span>
            </Reveal>
            <Reveal className="kisi" delay={180}>
              <span className="kisi-nilai">{dua(waktu.detik)}</span>
              <span className="kisi-satuan">{sel.detik}</span>
            </Reveal>
          </div>
        </div>

        <Reveal className="hari-extra" delay={80}>
          <div className="extra">
            <span className="extra-nilai">{waktu.minggu.toLocaleString("id-ID")}</span>
            <span className="extra-label">{penghitung.extra[0]}</span>
          </div>
          <div className="extra">
            <span className="extra-nilai">{waktu.bulan}</span>
            <span className="extra-label">{penghitung.extra[1]}</span>
          </div>
          <div className="extra">
            <span className="extra-nilai">
              {(waktu.hari * 24 + waktu.jam).toLocaleString("id-ID")}
            </span>
            <span className="extra-label">{penghitung.extra[2]}</span>
          </div>
          <p className="hari-catatan">{penghitung.ket}</p>
        </Reveal>
      </div>
    </section>
  );
}