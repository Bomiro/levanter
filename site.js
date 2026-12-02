// Single HTTP server for the Levanter single-process entry point (`node index.js`).
//
// ONE process, ONE listener: this module owns PORT (env, default 8100) and binds
// "::" (AlwaysData). It serves BOTH:
//   - our QR / pairing status page at the root (/ /qr.png /api/status /api/pair)
//   - the built-in Levanter website (lib/bing.js controlServer) under /panel/*
// The built-in server NEVER calls .listen() itself (see bing.patch) — requests
// under /panel/* are dispatched to it here with the prefix stripped.
//
// No dependencies (built-in http only). No PM2, no child_process, no watchdog,
// no setInterval on the server. The AlwaysData Site (platform) is the sole
// supervisor: if this process exits, the platform restarts it.
//
// Usage (wired by index.js / Jax):
//   const { start } = require("./site");
//   const server = await start({
//     getOnline:    () => botIsConnected,          // () => boolean
//     getStartedAt: () => processStartTime,        // () => Date | number | null
//     requestRestart: () => gracefulShutdownAndExit(), // () => void
//     panelServer:  undefined, // optional: explicit controlServer handle.
//                               // Otherwise resolved lazily per request from
//                               // require("./lib/config").server (set by bing.js).
//   });
//
// File layout: this file lives at the repo root (/home/aminex/neo/site.js), so
// HOME is __dirname (override with BOT_HOME for local tests). QR.png,
// QR.txt, PAIRING_CODE.txt and PAIRING_REQUEST.txt all live in HOME, written
// by the bot (lib/client.js) and read/written here.
const http = require("http");
const fs = require("fs");
const path = require("path");

const HOME = process.env.BOT_HOME || path.resolve(__dirname);
const QR_PNG = path.join(HOME, "QR.png");
const PAIRING_CODE = path.join(HOME, "PAIRING_CODE.txt");
const PAIRING_REQ = path.join(HOME, "PAIRING_REQUEST.txt");

const PANEL_PREFIX = "/panel";
// The dashboard bundle (temp/d.js, fetched from a remote gist — NOT our code)
// calls these paths ABSOLUTE ("/login", "/ss", "/new", "/update"), so they
// must also reach the panel server at root. All four are password-gated by
// bing.js itself (Authorization header must equal PASSWORD). See APPLY.md.
const PANEL_ROOT_ALIASES = new Set(["/login", "/ss", "/update", "/new", "/d.js", "/d.css"]);

const MAX_PAIR_BODY = 4096;

// ---------------------------------------------------------------- page (HTML)
// Simplified on the owner's word ("n9so xwya"): badge, one status line, QR,
// uptime, pairing form — nothing else. The badge AND the text both come from
// the SAME /api/status fetch (one render function, one source of truth), so
// they can never contradict each other again. No meta refresh: the page polls
// /api/status every 20 s and re-renders in place.
const PAGE = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بوت واتساب — Levanter</title>
<style>
body{font-family:sans-serif;text-align:center;margin:0;padding:24px;background:#111;color:#eee}
.card{max-width:480px;margin:0 auto;background:#1c1c1c;border-radius:14px;padding:20px}
img{width:min(90vw,380px);height:auto;background:#fff;padding:12px;border-radius:12px}
button,input{font-size:16px;padding:10px 14px;border-radius:10px;border:1px solid #444;background:#222;color:#eee}
button{cursor:pointer;background:#25D366;color:#fff;border:none;font-weight:bold}
code{font-size:22px;letter-spacing:4px;background:#000;padding:8px 14px;border-radius:8px}
.muted{color:#aaa;font-size:14px}
.ok{color:#25D366}.bad{color:#ff5c5c}
a{color:#25D366}
</style>
</head>
<body>
<div class="card">
<h1>بوت واتساب</h1>
<p id="status">…</p>
<p id="sub" class="muted"></p>
<p id="meta" class="muted" style="display:none"></p>
<div id="qrbox" style="display:none">
<img id="qr" src="/qr.png" alt="QR">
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
<p class="muted"><a href="/panel">لوحة التحكم</a></p>
</div>
<script>
function fmtUptime(s){
  if (s == null) return "";
  s = Math.floor(s);
  var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  if (h > 0) return h + "h " + m + "m";
  if (m > 0) return m + "m " + sec + "s";
  return sec + "s";
}
function render(d){
  // ONE source of truth: badge, text, QR box and uptime all come from this
  // single /api/status response — no static text anywhere on the page.
  var badge = document.getElementById("status");
  var sub = document.getElementById("sub");
  var meta = document.getElementById("meta");
  var qrbox = document.getElementById("qrbox");
  if (d.online) {
    badge.innerHTML = '<span class="ok">● البوت خدام</span>';
    if (d.hasQR) {
      sub.textContent = "متصل — امسح الكود بالواتساب (الأجهزة المرتبطة ← ربط جهاز).";
      qrbox.style.display = "block";
      document.getElementById("qr").src = "/qr.png?t=" + Date.now();
    } else {
      sub.textContent = "متصل — ما كاين حتى كود دابا.";
      qrbox.style.display = "none";
    }
    if (d.startedAt) {
      var since = new Date(d.startedAt).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"});
      meta.textContent = "خدام منذ " + since + (d.uptimeSec != null ? " — " + fmtUptime(d.uptimeSec) : "");
      meta.style.display = "block";
    } else {
      meta.style.display = "none";
    }
  } else {
    badge.innerHTML = '<span class="bad">● البوت واقف</span>';
    sub.textContent = d.hasQR
      ? "واقف — هاد الكود قديم، ما غاديش يخدم حتى يرجع البوت."
      : "واقف — تسنّى شوية وعاود حمّل الصفحة.";
    qrbox.style.display = "none";
    meta.style.display = "none";
  }
  document.getElementById("paircode").innerHTML = d.pairingCode
    ? "الكود ديالك: <code>" + d.pairingCode + "</code>"
    : "";
}
function refresh(){
  fetch("/api/status").then(function(r){ return r.json(); }).then(render).catch(function(){});
}
refresh();
setInterval(refresh, 20000);
document.getElementById("pairform").addEventListener("submit", function(e){
  e.preventDefault();
  var n = document.getElementById("num").value.replace(/[^0-9]/g, "");
  document.getElementById("pairmsg").textContent = "تطلب الكود… غادي يبان هنا من بعد شوية.";
  fetch("/api/pair", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({number: n})});
});
</script>
</body>
</html>`;

function fileExists(p) {
  try { fs.accessSync(p); return true; } catch (e) { return false; }
}

// Freshness gate (2026-12-02): a pairing code / QR is only "live" while the
// bot is actively waiting for pairing — it rewrites QR.png every ~20 s and
// a pairing code is valid for minutes. A file older than 10 min is a leftover
// from a dead boot (e.g. the L3VANTER code from the 00:40 boot) and must
// never be shown again. Stale files are ignored, not deleted (the bot
// regenerates them on its next boot if it really needs pairing).
const FRESH_MS = 10 * 60 * 1000;
function fileFresh(p) {
  try {
    const st = fs.statSync(p);
    return (Date.now() - st.mtimeMs) < FRESH_MS;
  } catch (e) { return false; }
}

function readPairing() {
  if (!fileFresh(PAIRING_CODE)) return null;
  try { return fs.readFileSync(PAIRING_CODE, "utf8").trim() || null; } catch (e) { return null; }
}

function normalizeStartedAt(value) {
  if (value == null) return null;
  const t = value instanceof Date ? value : new Date(value);
  return Number.isNaN(t.getTime()) ? null : t;
}

// Resolve the built-in website server lazily per request, so start order
// doesn't matter: index.js may start this server before the bot (and bing.js)
// has run. Explicit opts.panelServer wins; otherwise bing.js sets
// require("./lib/config").server when it is required by lib/client.js.
function getPanelServer(opts) {
  if (opts.panelServer) return opts.panelServer;
  try {
    const botConfig = require("./lib/config");
    return botConfig.server || null;
  } catch (e) {
    return null;
  }
}

function dispatchToPanel(opts, req, res) {
  // PANEL LOCK (coordinator addition, 2026-12-02): the built-in website
  // defaults to password "levanter" (lib/bing.js sets
  // process.env.PASSWORD ||= "levanter" at require time). Until the owner
  // sets a strong PASSWORD in the AlwaysData Site Environment, the panel
  // (and its root aliases) stays locked with 503 — the status page is
  // unaffected. With a strong PASSWORD set, this gate opens.
  if (!process.env.PASSWORD || process.env.PASSWORD === "levanter") {
    res.writeHead(503, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: 503, error: "panel locked — set a strong PASSWORD in the Site Environment" }));
    return;
  }
  const panel = getPanelServer(opts);
  if (!panel) {
    res.writeHead(503, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: 503, error: "panel not ready" }));
    return;
  }
  // Hand the (possibly URL-rewritten) request to bing's controlServer as if
  // it had received it directly. Its handler reads req.url when it runs, so
  // the rewrite below must happen before this emit.
  panel.emit("request", req, res);
}

function start(opts) {
  opts = opts || {};
  const getOnline = typeof opts.getOnline === "function" ? opts.getOnline : () => false;
  const getStartedAt = typeof opts.getStartedAt === "function" ? opts.getStartedAt : () => null;
  const requestRestart = typeof opts.requestRestart === "function"
    ? opts.requestRestart
    : () => { console.log("site: requestRestart not wired — /api/pair wrote the request file but nothing will restart"); };
  const port = Number(process.env.PORT || opts.port || 8100);

  const server = http.createServer((req, res) => {
    const rawUrl = req.url || "/";
    const qIndex = rawUrl.indexOf("?");
    const urlPath = qIndex === -1 ? rawUrl : rawUrl.slice(0, qIndex);
    const query = qIndex === -1 ? "" : rawUrl.slice(qIndex); // includes "?"

    // --- our routes first (they win over everything, including /api/*) ---
    if (req.method === "GET" && urlPath === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGE);
      return;
    }
    if (req.method === "GET" && urlPath === "/qr.png") {
      if (!fileExists(QR_PNG)) { res.writeHead(404); res.end("no qr"); return; }
      res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "no-store" });
      fs.createReadStream(QR_PNG).pipe(res);
      return;
    }
    if (req.method === "GET" && urlPath === "/api/status") {
      const startedAt = normalizeStartedAt(getStartedAt());
      let online = false;
      try { online = !!getOnline(); } catch (e) { online = false; }
      const body = JSON.stringify({
        online,
        hasQR: fileFresh(QR_PNG),
        pairingCode: readPairing(),
        startedAt: startedAt ? startedAt.toISOString() : null,
        uptimeSec: startedAt ? Math.max(0, Math.floor((Date.now() - startedAt.getTime()) / 1000)) : null
      });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(body);
      return;
    }
    if (req.method === "POST" && urlPath === "/api/pair") {
      let data = "";
      req.on("data", c => {
        data += c;
        if (data.length > MAX_PAIR_BODY) { req.destroy(); }
      });
      req.on("end", () => {
        try {
          const num = (JSON.parse(data).number || "").replace(/[^0-9]/g, "");
          if (!num) { res.writeHead(400); res.end("bad number"); return; }
          fs.writeFileSync(PAIRING_REQ, num);
          // Clear any old pairing code / QR; the bot picks the request up on
          // restart (lib/client.js reads PAIRING_REQUEST.txt on connect).
          try { fs.unlinkSync(PAIRING_CODE); } catch (e) {}
          try { fs.unlinkSync(QR_PNG); } catch (e) {}
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ ok: true }));
          // Respond FIRST, then ask for the restart: requestRestart() makes
          // the process exit (Jax: graceful shutdown + process.exit(1)) so
          // the platform restarts it. Calling it before res.end() would kill
          // the process before the client ever sees the 200.
          setImmediate(() => {
            try { requestRestart(); } catch (e) { console.log("site: requestRestart failed: " + e.message); }
          });
        } catch (e) {
          if (!res.writableEnded) { res.writeHead(500); res.end("error"); }
        }
      });
      return;
    }

    // --- built-in website under /panel/* (prefix stripped) ---
    if (urlPath === PANEL_PREFIX || urlPath.startsWith(PANEL_PREFIX + "/")) {
      const stripped = urlPath.slice(PANEL_PREFIX.length) || "/";
      req.url = stripped + query;
      dispatchToPanel(opts, req, res);
      return;
    }
    // --- compat aliases: the remote dashboard bundle calls absolute paths ---
    if (PANEL_ROOT_ALIASES.has(urlPath)) {
      dispatchToPanel(opts, req, res);
      return;
    }

    res.writeHead(404);
    res.end("not found");
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "::", () => {
      console.log("site listening on " + port + " (single server: status page + /panel)");
      resolve(server);
    });
  });
}

module.exports = { start, PANEL_PREFIX };
