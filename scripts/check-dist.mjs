// Cek hasil build (dist/) yang disajikan dari subfolder, meniru GitHub Pages.
//   node scripts/check-dist.mjs http://127.0.0.1:5199/untuk-aksara/
import { spawn } from "node:child_process";
const url = process.argv[2];
if (!url) {
  console.error("pakai: node scripts/check-dist.mjs <url>");
  process.exit(2);
}
const PORT = 9225;
const chrome = spawn(
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${process.env.TEMP}/cdp-dist`,
    "--window-size=1440,950",
    "about:blank",
  ],
  { stdio: "ignore" }
);
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
async function json(p) {
  for (let i = 0; i < 40; i += 1) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}${p}`);
      if (r.ok) return r.json();
    } catch {
      // belum siap
    }
    await tidur(250);
  }
  throw new Error("chrome tidak merespons");
}
await json("/json/version");
const list = await json("/json/list");
const ws = new WebSocket(list.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const tunggu = new Map();
const gagal = [];
const consoleErr = [];
ws.addEventListener("message", (e) => {
  const d = JSON.parse(e.data);
  if (d.id && tunggu.has(d.id)) {
    tunggu.get(d.id)(d.result);
    tunggu.delete(d.id);
  }
  if (d.method === "Network.responseReceived" && d.params.response.status >= 400) {
    gagal.push(d.params.response.status + " " + d.params.response.url);
  }
  if (d.method === "Network.loadingFailed") {
    gagal.push("FAILED " + d.params.errorText + " " + (d.params.requestId || ""));
  }
  if (d.method === "Runtime.exceptionThrown") {
    consoleErr.push(d.params.exceptionDetails.text);
  }
  if (
    d.method === "Runtime.consoleAPICalled" &&
    ["error", "warning"].includes(d.params.type)
  ) {
    consoleErr.push(d.params.args.map((a) => a.value || a.description).join(" "));
  }
});
const kirim = (m, p = {}) =>
  new Promise((res) => {
    const i = ++id;
    tunggu.set(i, res);
    ws.send(JSON.stringify({ id: i, method: m, params: p }));
  });
const ev = async (e) =>
  (await kirim("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result.value;

await kirim("Page.enable");
await kirim("Runtime.enable");
await kirim("Network.enable");
await kirim("Emulation.setDeviceMetricsOverride", {
  width: 1440,
  height: 950,
  deviceScaleFactor: 1,
  mobile: false,
});
await kirim("Page.navigate", { url });
await tidur(1800);
await ev(`document.documentElement.style.scrollBehavior='auto'; true`);
await ev(`(async () => {
  const h = document.documentElement.scrollHeight;
  for (let y = 0; y < h; y += 300) {
    window.scrollTo({top: y, behavior: 'instant'});
    await new Promise(r => setTimeout(r, 110));
  }
  window.scrollTo({top: 0, behavior: 'instant'});
  await new Promise(r => setTimeout(r, 300));
  return true;
})()`);

console.log(
  JSON.stringify(
    {
      judul: await ev(`document.title`),
      bagian: await ev(`document.querySelectorAll('main section').length`),
      isiRoot: await ev(`document.getElementById('root').innerHTML.length`),
      revealTampil: await ev(`document.querySelectorAll('.reveal.tampil').length`),
      revealTotal: await ev(`document.querySelectorAll('.reveal').length`),
      fotoKosong: await ev(`document.querySelectorAll('.foto-kosong').length`),
      lebar: await ev(`document.documentElement.scrollWidth + '/' + innerWidth`),
      aset: await ev(
        `[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e => e.src || e.href)`
      ),
      gagal: [...new Set(gagal)],
      consoleErr,
    },
    null,
    2
  )
);
ws.close();
chrome.kill();
