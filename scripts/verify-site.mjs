// Verifikasi halaman pakai headless Chrome lewat CDP.
// Tidak butuh paket tambahan: Node 22+ sudah punya fetch dan WebSocket.
//
//   node scripts/verify-site.mjs http://127.0.0.1:5173 --out shots
//
// Hasil: satu PNG per bagian per lebar layar, daftar error konsol,
// dan daftar elemen yang bikin halaman melebar ke samping.

import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const url = process.argv[2] || "http://127.0.0.1:5173";
const outIdx = process.argv.indexOf("--out");
const outDir = outIdx > -1 ? process.argv[outIdx + 1] : "shots";
const PORT = 9223;

const KANDIDAT_CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
];

const chromePath = KANDIDAT_CHROME.find((p) => existsSync(p));
if (!chromePath) {
  console.error("Chrome atau Edge tidak ditemukan.");
  process.exit(1);
}

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

async function tungguJson(port, jalur, coba = 40) {
  for (let i = 0; i < coba; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}${jalur}`);
      if (res.ok) return await res.json();
    } catch {
      // chrome belum siap
    }
    await tidur(250);
  }
  throw new Error("Chrome tidak merespons di port " + port);
}

class Sesi {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.tunggu = new Map();
    this.pesan = [];
    ws.addEventListener("message", (ev) => {
      const data = JSON.parse(ev.data);
      if (data.id && this.tunggu.has(data.id)) {
        const { resolve, reject } = this.tunggu.get(data.id);
        this.tunggu.delete(data.id);
        if (data.error) reject(new Error(JSON.stringify(data.error)));
        else resolve(data.result);
      } else if (data.method) {
        this.pesan.push(data);
      }
    });
  }

  kirim(method, params = {}) {
    const id = (this.id += 1);
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.tunggu.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.tunggu.has(id)) {
          this.tunggu.delete(id);
          reject(new Error("Timeout: " + method));
        }
      }, 30000);
    });
  }

  async eval(expr) {
    const res = await this.kirim("Runtime.evaluate", {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error("Eval gagal: " + res.exceptionDetails.text);
    }
    return res.result.value;
  }

  async shot(file) {
    const { data } = await this.kirim("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    });
    await writeFile(file, Buffer.from(data, "base64"));
    return file;
  }
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const profil = path.join(process.env.TEMP || ".", "cdp-profile-bunga");
  const chrome = spawn(
    chromePath,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profil}`,
      "--window-size=1440,1000",
      "about:blank",
    ],
    { stdio: "ignore", detached: false }
  );

  let keluar = false;
  const tutup = () => {
    if (keluar) return;
    keluar = true;
    try {
      chrome.kill();
    } catch {
      // sudah mati
    }
  };
  process.on("exit", tutup);

  await tungguJson(PORT, "/json/version");
  const target = await tungguJson(PORT, "/json/list").then(
    (list) => list.find((t) => t.type === "page") || list[0]
  );

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res, { once: true });
    ws.addEventListener("error", rej, { once: true });
  });
  const sesi = new Sesi(ws);

  await sesi.kirim("Page.enable");
  await sesi.kirim("Runtime.enable");
  await sesi.kirim("Log.enable");

  await sesi.kirim("Page.navigate", { url });
  await tidur(600);

  const layar = [
    { nama: "desktop", w: 1440, h: 950, mobile: false },
    { nama: "tablet", w: 820, h: 1000, mobile: false },
    { nama: "mobile", w: 390, h: 844, mobile: true },
  ];

  const bagian = ["#atas", "#hari", "#surat", "#alasan", "#kenangan", "#penutup"];
  const laporan = [];

  for (const l of layar) {
    await sesi.kirim("Emulation.setDeviceMetricsOverride", {
      width: l.w,
      height: l.h,
      deviceScaleFactor: 1,
      mobile: l.mobile,
    });
    await sesi.kirim("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
    });

    sesi.pesan.length = 0;
    await sesi.kirim("Page.navigate", { url });
    await tungguJson(PORT, "/json/version"); // jeda kecil
    await tidur(1200);

    // scroll-behavior: smooth membuat scrollTo berturut-turut saling memotong,
    // jadi posisi sebenarnya tertinggal jauh. Paksa instan saat mengukur.
    await sesi.eval(
      `document.documentElement.style.scrollBehavior = 'auto'; true`
    );

    // gulir pelan sampai bawah supaya animasi muncul semua, lalu balik ke atas
    await sesi.eval(`(async () => {
      const tinggi = document.documentElement.scrollHeight;
      for (let y = 0; y < tinggi; y += 300) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise(r => setTimeout(r, 110));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      await new Promise(r => setTimeout(r, 400));
      return true;
    })()`);

    const ukur = await sesi.eval(`(() => {
      const de = document.documentElement;
      const offenders = [...document.querySelectorAll('body *')]
        .filter(el => {
          if (el.closest('[aria-hidden="true"]')) return false;
          if (el.closest('[data-overflow-ok]')) return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1);
        })
        .slice(0, 8)
        .map(el => el.tagName.toLowerCase() + '.' + (el.className || '').toString().split(' ')[0]);
      return {
        lebarDokumen: de.scrollWidth,
        lebarJendela: window.innerWidth,
        tinggi: de.scrollHeight,
        bagian: document.querySelectorAll('main section').length,
        revealTampil: document.querySelectorAll('.reveal.tampil').length,
        revealTotal: document.querySelectorAll('.reveal').length,
        fotoKosong: document.querySelectorAll('.foto-kosong').length,
        judul: document.title,
        offenders
      };
    })()`);

    const error = sesi.pesan
      .filter(
        (p) =>
          p.method === "Runtime.exceptionThrown" ||
          (p.method === "Runtime.consoleAPICalled" &&
            ["error", "warning"].includes(p.params.type)) ||
          (p.method === "Log.entryAdded" && p.params.entry.level === "error")
      )
      .map((p) => {
        if (p.method === "Runtime.exceptionThrown")
          return p.params.exceptionDetails.text + " " +
            (p.params.exceptionDetails.exception?.description || "");
        if (p.method === "Runtime.consoleAPICalled")
          return p.params.args.map((a) => a.value || a.description).join(" ");
        return p.params.entry.text;
      });

    for (const sel of bagian) {
      await sesi.eval(
        `document.querySelector('${sel}').scrollIntoView({block:'start', behavior:'instant'}); true`
      );
      await tidur(500);
      await sesi.shot(path.join(outDir, `${l.nama}${sel.replace("#", "-")}.png`));
    }

    laporan.push({ layar: l.nama, lebar: l.w, ...ukur, error });
  }

  console.log(JSON.stringify({ laporan, outDir }, null, 2));

  ws.close();
  tutup();
}

main().catch((e) => {
  console.error("GAGAL:", e.message);
  process.exit(1);
});
