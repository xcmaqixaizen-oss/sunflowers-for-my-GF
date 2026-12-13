import { useEffect, useRef } from "react";

// Satu pendengar scroll untuk semua elemen, di-throttle pakai requestAnimationFrame,
// supaya 20 blok animasi tidak berarti 20 event listener.
const daftar = new Set();
let raf = null;
let terpasang = false;

function cek() {
  raf = null;
  const batas = window.innerHeight * 0.94;
  daftar.forEach((node) => {
    if (!node.isConnected) {
      daftar.delete(node);
      return;
    }
    if (node.getBoundingClientRect().top < batas) {
      node.classList.add("tampil");
      daftar.delete(node);
    }
  });
  if (daftar.size === 0) lepas();
}

function jadwalkan() {
  if (raf === null) raf = requestAnimationFrame(cek);
}

function pasang() {
  if (terpasang) return;
  terpasang = true;
  window.addEventListener("scroll", jadwalkan, { passive: true });
  window.addEventListener("resize", jadwalkan);
}

function lepas() {
  if (!terpasang) return;
  terpasang = false;
  window.removeEventListener("scroll", jadwalkan);
  window.removeEventListener("resize", jadwalkan);
}

export default function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    daftar.add(node);
    pasang();
    jadwalkan();
    return () => {
      daftar.delete(node);
      if (daftar.size === 0) lepas();
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ "--delay": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}