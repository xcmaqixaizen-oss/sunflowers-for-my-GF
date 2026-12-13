import { useEffect } from "react";
import Alasan from "./components/Alasan.jsx";
import Galeri from "./components/Galeri.jsx";
import Hero from "./components/Hero.jsx";
import Nav from "./components/Nav.jsx";
import Penghitung from "./components/Penghitung.jsx";
import Penutup from "./components/Penutup.jsx";
import Pita from "./components/Pita.jsx";
import Surat from "./components/Surat.jsx";
import { profil } from "./data/content.js";

export default function App() {
  useEffect(() => {
    document.title = profil.judulHalaman;
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pita />
        <Penghitung />
        <Surat />
        <Alasan />
        <Galeri />
      </main>
      <Penutup />
    </>
  );
}