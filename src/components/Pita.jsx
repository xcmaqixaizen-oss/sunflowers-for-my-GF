import { pita } from "../data/content.js";
import { BintangBunga } from "./Icons.jsx";

// Satu jalur diulang dua kali, animasi menggeser setengah lebar supaya sambungnya halus.
export default function Pita() {
  const isi = (
    <div className="pita-isi" aria-hidden="true">
      {pita.map((teks, i) => (
        <span className="pita-butir" key={i}>
          <BintangBunga className="pita-ikon" />
          {teks}
        </span>
      ))}
    </div>
  );

  return (
    <div className="pita" data-overflow-ok>
      <div className="pita-jalur">
        {isi}
        {isi}
      </div>
      <span className="pita-tersembunyi">Untuk Aksara · Bunga matahari</span>
    </div>
  );
}