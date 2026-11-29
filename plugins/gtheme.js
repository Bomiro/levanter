// plugins/gtheme.js — Group Theme & Wallpaper (.gtheme)
// ============================================================
// Levanter port of Silana-V2's .grouptheme (v2 — the REAL shared
// group theme protocol). Shortened command: .gtheme (group -> g).
// Feedback is emoji reactions only — no text replies.
//   .gtheme pink | #ff69b4 | وردي   colour preset or hex
//   .gtheme            (reply to a photo) -> wallpaper
//   .gtheme <image URL>           -> wallpaper from URL
//   .gtheme reset                 -> back to default
//   .gtheme check                 -> probe panel support
//
// How it works (no conn helper needed):
//   1. Build a ChatThemeSetting payload by hand with
//      protobufjs Writer (Baileys WAProto has no
//      ChatThemeSetting type — verified; if a future
//      Baileys adds it, that encoder is preferred instead).
//   2. Wrap it in the theme protocol message (outer field 12,
//      type 34, payload at field 30).
//   3. Encrypt it as a sender-key group message through
//      conn.signalRepository.encryptGroupMessage and send the
//      raw node with mediatype 'chat_theme' via conn.sendNode.
// Wallpaper images are encrypted with the dedicated
// 'WhatsApp Chat Wallpaper Keys' HKDF (AES-256-CBC + HMAC)
// and uploaded to WhatsApp's own MMS hosts.
//
// HONEST STATUS: the payload/encryption path is a faithful
// port of the published gist implementation and is locally
// byte-verified, but whether WhatsApp delivers a shared theme
// from a bot account depends on the beta rollout — the live
// panel test is the verdict.
// ============================================================

const fs = require('fs')
const os = require('os')
const path = require('path')
const crypto = require('crypto')
const { bot, isAdmin, lang } = require('../lib/')

const COLOR_PRESETS = {
  pink: { hex: 'ff69b4', scheme: 'Pink@Tonal' },
  blue: { hex: '1e90ff', scheme: 'Royal-Blue@Tonal' },
  purple: { hex: '9b59b6', scheme: 'Amethyst@Tonal' },
  black: { hex: '121212', scheme: 'Dark@Tonal' },
  green: { hex: '2ecc71', scheme: 'Emerald@Tonal' },
  red: { hex: 'e74c3c', scheme: 'Crimson@Tonal' },
  yellow: { hex: 'f1c40f', scheme: 'Amber@Tonal' },
  orange: { hex: 'e67e22', scheme: 'Amber@Tonal' },
  white: { hex: 'f5f6fa', scheme: 'Light@Tonal' },
  biru: { hex: '1e90ff', scheme: 'Royal-Blue@Tonal' },
  ungu: { hex: '9b59b6', scheme: 'Amethyst@Tonal' },
  hitam: { hex: '121212', scheme: 'Dark@Tonal' },
  hijau: { hex: '2ecc71', scheme: 'Emerald@Tonal' },
  merah: { hex: 'e74c3c', scheme: 'Crimson@Tonal' },
  kuning: { hex: 'f1c40f', scheme: 'Amber@Tonal' },
  oren: { hex: 'e67e22', scheme: 'Amber@Tonal' },
  putih: { hex: 'f5f6fa', scheme: 'Light@Tonal' },
}

const AR_PRESETS = {
  'وردي': 'pink', 'ازرق': 'blue', 'أزرق': 'blue', 'بنفسجي': 'purple',
  'اسود': 'black', 'أسود': 'black', 'اخضر': 'green', 'أخضر': 'green',
  'احمر': 'red', 'أحمر': 'red', 'اصفر': 'yellow', 'أصفر': 'yellow',
  'برتقالي': 'orange', 'ابيض': 'white', 'أبيض': 'white',
}

function normId(jid) {
  return String(jid || '').split('@')[0].split(':')[0]
}

async function fetchUrlBuffer(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('HTTP ' + res.status)
  const ctype = res.headers.get('content-type') || ''
  if (!/^image\//i.test(ctype)) throw new Error('not an image URL')
  return Buffer.from(await res.arrayBuffer())
}

function encryptChatWallpaper(imgBuf) {
  const mediaKey = crypto.randomBytes(32)
  const expanded = Buffer.from(crypto.hkdfSync('sha256', mediaKey, Buffer.alloc(32), Buffer.from('WhatsApp Chat Wallpaper Keys'), 112))
  const iv = expanded.subarray(0, 16)
  const cipherKey = expanded.subarray(16, 48)
  const macKey = expanded.subarray(48, 80)
  const cipher = crypto.createCipheriv('aes-256-cbc', cipherKey, iv)
  const enc = Buffer.concat([cipher.update(imgBuf), cipher.final()])
  const mac = crypto.createHmac('sha256', macKey).update(Buffer.concat([iv, enc])).digest().subarray(0, 10)
  const encFile = Buffer.concat([enc, mac])
  return {
    encFile: encFile,
    mediaKey: mediaKey,
    fileSha256: crypto.createHash('sha256').update(imgBuf).digest(),
    fileEncSha256: crypto.createHash('sha256').update(encFile).digest(),
  }
}

async function uploadDirectWallpaperMms(conn, encFile, fileEncSha256) {
  if (typeof conn.refreshMediaConn !== 'function') return null
  let mediaConn = await conn.refreshMediaConn(false).catch(function () { return null })
  if (!mediaConn) mediaConn = await conn.refreshMediaConn(true).catch(function () { return null })
  if (!mediaConn || !mediaConn.auth) return null
  const hosts = (mediaConn.hosts && mediaConn.hosts.length) ? mediaConn.hosts : [{ hostname: 'mmg.whatsapp.net' }]
  const token = fileEncSha256.toString('base64url')
  for (let i = 0; i < hosts.length; i++) {
    const host = hosts[i].hostname || hosts[i]
    const url = 'https://' + host + '/mms/chat-wallpaper-image/' + encodeURIComponent(token) +
      '?auth=' + encodeURIComponent(mediaConn.auth) + '&token=' + encodeURIComponent(token)
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream', Origin: 'https://web.whatsapp.com' },
        body: encFile,
      })
      if (!res.ok) continue
      const json = await res.json().catch(function () { return null })
      const directPath = json ? (json.direct_path || json.directPath) : null
      if (directPath) return directPath
    } catch (e) { /* try next host */ }
  }
  return null
}

async function uploadWallpaper(conn, imgBuf) {
  const enc = encryptChatWallpaper(imgBuf)
  const directMmsPath = await uploadDirectWallpaperMms(conn, enc.encFile, enc.fileEncSha256)
  if (directMmsPath) return { directPath: directMmsPath, mediaKey: enc.mediaKey, fileEncSha256: enc.fileEncSha256, fileSha256: enc.fileSha256 }
  const tmpFile = path.join(os.tmpdir(), 'wp_' + Date.now() + '_' + crypto.randomBytes(4).toString('hex') + '.enc')
  try {
    fs.writeFileSync(tmpFile, enc.encFile)
    const up = await conn.waUploadToServer(tmpFile, { fileEncSha256B64: enc.fileEncSha256.toString('base64'), mediaType: 'image' })
    if (!up || !up.directPath) throw new Error('CDN server did not return directPath')
    return { directPath: up.directPath, mediaKey: enc.mediaKey, fileEncSha256: enc.fileEncSha256, fileSha256: enc.fileSha256 }
  } finally {
    try { if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile) } catch (e) {}
  }
}

function encodeChatThemePayload(Writer, proto, themeObj) {
  const ChatThemeSetting = proto && proto.Message ? proto.Message.ChatThemeSetting : null
  if (ChatThemeSetting && ChatThemeSetting.encode) {
    return ChatThemeSetting.encode(ChatThemeSetting.create(themeObj)).finish()
  }
  const w = Writer.create().uint32(8).int64(themeObj.settingTimestampMs || Date.now())
  if (themeObj.clearTheme) w.uint32(16).bool(true)
  if (themeObj.colorSchemeId) w.uint32(26).string(themeObj.colorSchemeId)
  if (themeObj.solidColor) {
    const sc = themeObj.solidColor
    w.uint32(90).fork()
      .uint32(13).fixed32(sc.backgroundLightArgb)
      .uint32(21).fixed32(sc.backgroundDarkArgb)
      .uint32(24).bool(sc.isDoodleEnabled !== false)
      .ldelim()
  } else if (themeObj.customImage) {
    const ci = themeObj.customImage
    w.uint32(106).fork()
      .uint32(10).string(ci.directPath)
      .uint32(18).bytes(ci.mediaKey)
      .uint32(26).bytes(ci.fileEncSha256)
      .uint32(34).bytes(ci.fileSha256)
      .uint32(45).float(ci.dimLevel || 0)
      .ldelim()
  }
  return w.finish()
}

bot(
  {
    pattern: 'gtheme ?(.*)',
    desc: 'Change group theme color or wallpaper (bot owner only)',
    type: 'group',
    onlyGroup: true,
  },
  async (message, match) => {
    const key = message.message && message.message.key
    const react = async (emoji) => {
      try {
        await message.send({ text: emoji, key: key }, {}, 'react')
      } catch (e) {}
    }

    if (!message.isGroup) {
      await react('❌')
      return
    }

    const conn = message.client
    const baileys = await import('baileys')
    const proto = baileys.proto || (baileys.default ? baileys.default.proto : null)
    const pb = require('protobufjs/minimal')
    const Writer = pb.Writer || (pb.default ? pb.default.Writer : null)
    if (!Writer) {
      await react('❌')
      return
    }

    const q = String(match || '').trim()

    // check: probe panel support — ✅ supported, ❌ missing something.
    if (q.toLowerCase() === 'check') {
      const ok =
        conn.signalRepository && typeof conn.signalRepository.encryptGroupMessage === 'function' &&
        typeof conn.sendNode === 'function' &&
        typeof baileys.writeRandomPadMax16 === 'function' &&
        typeof baileys.generateMessageIDV2 === 'function'
      await react(ok ? '✅' : '❌')
      return
    }

    // Bot owner only.
    const meta = await message.groupMetadata(message.jid, true).catch(function () { return null })
    if (!meta) {
      await react('❌')
      return
    }
    const participants = meta.participants || []
    const me = (conn.authState && conn.authState.creds ? conn.authState.creds.me : null) || conn.user || {}
    const botIds = {}
    if (normId(me.id)) botIds[normId(me.id)] = true
    if (normId(me.lid)) botIds[normId(me.lid)] = true
    let isBotAdmin = false
    for (let i = 0; i < participants.length; i++) {
      const p = participants[i]
      const admin = p.admin === 'admin' || p.admin === 'superadmin'
      if (!admin) continue
      if (botIds[normId(p.id)] || botIds[normId(p.lid)]) isBotAdmin = true
    }
    const isOwnerSender = message.fromMe || message.sudo
    if (!isOwnerSender) {
      await react('❌')
      return
    }
    if (meta.restrict && !isBotAdmin) {
      await react('❌')
      return
    }

    // Replied image? Levanter downloads it to a temp file.
    let imgBuf = null
    const reply = message.reply_message
    if (reply && reply.mimetype && /^image\//i.test(reply.mimetype)) {
      try {
        const filePath = await reply.downloadAndSaveMediaMessage('gtheme')
        if (filePath && fs.existsSync(filePath)) {
          imgBuf = fs.readFileSync(filePath)
          try { fs.unlinkSync(filePath) } catch (e) {}
        }
      } catch (e) {
        imgBuf = null
      }
    }
    const urlMatch = q.match(/^(https?:\/\/\S+)$/i)

    if (!q && !imgBuf) {
      await react('❌')
      return
    }

    await react('⏳')

    try {
      const themePayload = { settingTimestampMs: Date.now() }
      const presetName = AR_PRESETS[q] || q.toLowerCase()
      const preset = COLOR_PRESETS[presetName]
      const hexInput = preset ? preset.hex : (/^#?[0-9a-f]{6}$/i.test(q) ? q.replace('#', '') : null)

      if (/^(reset|hapus|clear|default|restore|افتراضي)$/i.test(q)) {
        themePayload.clearTheme = true
      } else if (hexInput) {
        const cor = (0xff000000 | parseInt(hexInput, 16)) >>> 0
        themePayload.solidColor = { backgroundLightArgb: cor, backgroundDarkArgb: cor, isDoodleEnabled: true }
        if (preset && preset.scheme) themePayload.colorSchemeId = preset.scheme
      } else if (imgBuf || urlMatch) {
        const buf = imgBuf || await fetchUrlBuffer(urlMatch[1])
        if (!Buffer.isBuffer(buf) || !buf.length) throw new Error('empty image')
        const up = await uploadWallpaper(conn, buf)
        themePayload.customImage = { directPath: up.directPath, mediaKey: up.mediaKey, fileEncSha256: up.fileEncSha256, fileSha256: up.fileSha256, dimLevel: 0 }
      } else {
        await react('❌')
        return
      }

      if (!conn.signalRepository || typeof conn.signalRepository.encryptGroupMessage !== 'function') {
        await react('❌')
        return
      }
      if (typeof conn.sendNode !== 'function') {
        await react('❌')
        return
      }

      const themeBytes = encodeChatThemePayload(Writer, proto, themePayload)
      const msgBytes = Writer.create().uint32(98).fork().uint32(16).int32(34).uint32(242).bytes(themeBytes).ldelim().finish()
      const modo = meta.addressingMode || 'lid'
      const meId = (modo === 'lid' && me.lid) ? me.lid : me.id
      const encResult = await conn.signalRepository.encryptGroupMessage({
        group: message.jid,
        data: baileys.writeRandomPadMax16(msgBytes),
        meId: meId,
      })
      await conn.sendNode({
        tag: 'message',
        attrs: {
          id: baileys.generateMessageIDV2(me.id),
          to: message.jid,
          type: 'media',
          addressing_mode: modo,
        },
        content: [{
          tag: 'enc',
          attrs: { v: '2', type: 'skmsg', mediatype: 'chat_theme' },
          content: encResult.ciphertext,
        }],
      })
      await react('✅')
    } catch (err) {
      console.error('[GTHEME]', err)
      await react('❌')
    }
  }
)
