// Simple site server for the Levanter bot: status + QR code + pairing code.
// Runs on the AlwaysData Site (PORT from env). No dependencies (built-in http only).
// Reads QR.png / PAIRING_CODE.txt written by the bot; triggers bot restarts via PM2.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const HOME = "/home/aminex/neo";
const PORT = Number(process.env.PORT || 8100);
const QR_PNG = path.join(HOME, "QR.png");
const PAIRING_CODE = path.join(HOME, "PAIRING_CODE.txt");
const PAIRING_REQ = path.join(HOME, "PAIRING_REQUEST.txt");
const PM2 = path.join(HOME, "node_modules/.bin/pm2");

function botOnline() {
  try {
    const out = require("child_process").execSync(PM2 + " jlist", { encoding: "utf8", timeout: 5000 });
    const list = JSON.parse(out);
    const app = list.find(a => a.name === "levanter");
    return !!(app && app.pm2_env && app.pm2_env.status === "online");
  } catch (e) {
    return false;
  }
}

function fileExists(p) {
  try { fs.accessSync(p); return true; } catch (e) { return false; }
}

function readPairing() {
  try { return fs.readFileSync(PAIRING_CODE, "utf8").trim() || null; } catch (e) { return null; }
}

const PAGE = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بوت واتساب — Levanter</title>
<meta http-equiv="refresh" content="20">
<style>
body{font-family:sans-serif;text-align:center;margin:0;padding:24px;background:#111;color:#eee}
.card{max-width:480px;margin:0 auto;background:#1c1c1c;border-radius:14px;padding:20px}
img{width:min(90vw,380px);height:auto;background:#fff;padding:12px;border-radius:12px}
button,input{font-size:16px;padding:10px 14px;border-radius:10px;border:1px solid #444;background:#222;color:#eee}
button{cursor:pointer;background:#25D366;color:#fff;border:none;font-weight:bold}
code{font-size:22px;letter-spacing:4px;background:#000;padding:8px 14px;border-radius:8px}
.muted{color:#aaa;font-size:14px}
.ok{color:#25D366}.bad{color:#ff5c5c}
</style>
</head>
<body>
<div class="card">
<h1>بوت واتساب</h1>
<p id="status">…</p>
<div id="qrbox" style="display:none">
<p>امسح الكود بالواتساب (الأجهزة المرتبطة ← ربط جهاز)</p>
<img id="qr" src="/qr.png" alt="QR">
<p class="muted">الكود كيتبدل — الصفحة كتحدّث راسها كل 20 ثانية</p>
</div>
<div id="noqr" style="display:none">
<p>البوت خدام ومتصل — ما كاين حتى كود دابا.</p>
<p class="muted">إلا بغيتي جلسة جديدة، حيد الجلسة وعاود شغّل البوت.</p>
</div>
<hr>
<h2>كود الربط (Pairing)</h2>
<p class="muted">دخّل رقم الواتساب (بلا +)، وغادي يطلع لك الكود — دخّلو فالواتساب: الأجهزة المرتبطة ← ربط برقم الهاتف.</p>
<form id="pairform">
<input id="num" type="tel" placeholder="2126xxxxxxxx" required style="width:200px" dir="ltr">
<button type="submit">طلب الكود</button>
</form>
<p id="pairmsg"></p>
<p id="paircode"></p>
</div>
<script>
fetch("/api/status").then(r=>r.json()).then(d=>{
  document.getElementById("status").innerHTML = d.online
    ? '<span class="ok">● البوت أونلاين</span>'
    : '<span class="bad">● البوت واقف</span>';
  document.getElementById("qrbox").style.display = d.hasQR ? "block" : "none";
  document.getElementById("noqr").style.display = d.hasQR ? "none" : "block";
  var img = document.getElementById("qr");
  if (d.hasQR) img.src = "/qr.png?t=" + Date.now();
  if (d.pairingCode) document.getElementById("paircode").innerHTML = "الكود ديالك: <code>" + d.pairingCode + "</code>";
});
document.getElementById("pairform").addEventListener("submit", function(e){
  e.preventDefault();
  var n = document.getElementById("num").value.replace(/[^0-9]/g,"");
  document.getElementById("pairmsg").textContent = "كايطلب الكود… عاود حمّل الصفحة من بعد 20 ثانية.";
  fetch("/api/pair", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({number:n})});
});
</script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  if (req.method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(PAGE);
    return;
  }
  if (req.method === "GET" && url === "/qr.png") {
    if (!fileExists(QR_PNG)) { res.writeHead(404); res.end("no qr"); return; }
    res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "no-store" });
    fs.createReadStream(QR_PNG).pipe(res);
    return;
  }
  if (req.method === "GET" && url === "/api/status") {
    const body = JSON.stringify({
      online: botOnline(),
      hasQR: fileExists(QR_PNG),
      pairingCode: readPairing()
    });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(body);
    return;
  }
  if (req.method === "POST" && url === "/api/pair") {
    let data = "";
    req.on("data", c => { data += c; });
    req.on("end", () => {
      try {
        const num = (JSON.parse(data).number || "").replace(/[^0-9]/g, "");
        if (!num) { res.writeHead(400); res.end("bad number"); return; }
        fs.writeFileSync(PAIRING_REQ, num);
        // Clear any old pairing code; restart bot so it picks up the request.
        try { fs.unlinkSync(PAIRING_CODE); } catch (e) {}
        try { fs.unlinkSync(QR_PNG); } catch (e) {}
        exec(PM2 + " restart levanter", { cwd: HOME }, () => {});
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
      } catch (e) {
        res.writeHead(500); res.end("error");
      }
    });
    return;
  }
  res.writeHead(404); res.end("not found");
});

// RAM batch / autonomy (2026-12-01): watchdog — every 60 s, if the levanter
// PM2 process is not online, run `pm2 resurrect` so the bot revives itself
// with no manual intervention. Only effective once this file runs as the
// AlwaysData Site (PORT from env); until the Site is live, PM2 stays supervisor.
setInterval(() => {
  if (!botOnline()) {
    console.log("watchdog: bot not online, running pm2 resurrect");
    exec(PM2 + " resurrect", { cwd: HOME }, err => {
      if (err) console.log("watchdog: resurrect failed: " + err.message);
      else console.log("watchdog: resurrect done");
    });
  }
}, 60000);

server.listen(PORT, "::", () => {
  console.log("site listening on " + PORT);
});
