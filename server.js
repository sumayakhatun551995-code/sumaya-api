// Sumaya API — her own small API for captions, hooks, hashtags and post ideas.
// No dependencies. Run: node server.js  (PORT env, default 3000)
// Optional auth: set SUMAYA_API_KEY env, then send header x-api-key.
const http = require("http");
const crypto = require("crypto");

const captions = [
  "আজকের এই ছবিটা কেমন লাগলো? 💛",
  "সকালের এই ছবিগুলো কেমন লাগলো? 💛 কমেন্টে জানাও ✨",
  "প্রিয়রা, আজকের দিনটা কেমন কাটলো? 💞",
  "তোমাদের ভালোবাসাই আমার শক্তি 💛 পাশে থেকো সবসময়",
  "শুভ সকাল প্রিয় 💛 কেমন আছো সবাই? কমেন্টে জানাও!",
];
const hooks = [
  "এই ছবিটা দেখে থামলে কেন? 💛",
  "শেষ পর্যন্ত দেখো, চমক আছে ✨",
  "তোমার মতামতটাই সবচেয়ে দামি 💞 কমেন্ট করো",
  "আজকের লুকটা কেমন হলো বলো তো?",
  "ভালো লাগলে একটা 💛 দিয়ে যাও",
];
const hashtags = ["#SumayaVlog", "#DhakaLife", "#PhotoPrompt", "#BanglaCreator", "#DailyPost"];
const ideas = [
  "সকালের রোমান্টিক শুভেচ্ছা পোস্ট (লাল ব্যাকগ্রাউন্ড)",
  "১০ ছবির অ্যালবাম + প্রম্পট কমেন্ট",
  "বিকেলের মেইন ছবি + ক্যাপশন",
  "রাতের আড্ডা পোস্ট — ঘুম নাকি আড্ডা?",
  "ফলোয়ারদের প্রশ্নের উত্তর পোস্ট",
];
const pick = (arr) => arr[crypto.randomInt(arr.length)];

function send(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const key = process.env.SUMAYA_API_KEY;
  if (key && url.pathname !== "/" && req.headers["x-api-key"] !== key) {
    return send(res, 401, { success: false, message: "Invalid API key" });
  }
  switch (url.pathname) {
    case "/":
      return send(res, 200, { name: "Sumaya API", version: "1.0.0",
        endpoints: ["/caption", "/hook", "/hashtags", "/idea", "/health"] });
    case "/health":
      return send(res, 200, { success: true, status: "ok" });
    case "/caption":
      return send(res, 200, { success: true, caption: pick(captions) });
    case "/hook":
      return send(res, 200, { success: true, hook: pick(hooks) });
    case "/hashtags":
      return send(res, 200, { success: true, hashtags });
    case "/idea":
      return send(res, 200, { success: true, idea: pick(ideas) });
    default:
      return send(res, 404, { success: false, message: "Not found" });
  }
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log("Sumaya API listening on " + port));
