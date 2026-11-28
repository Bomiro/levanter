// CLEAN (Phase 2, Slice B — audit F-12): QR generation used to send
// arbitrary text to https://levanter.onrender.com/gqr — a third-party
// server that received everything the operator encoded. That backend is
// removed. Generation is disabled unless the operator sets QR_API_URL to
// their OWN backend (GET <base>/gqr?text=<text>). QR *decoding* of a
// replied image is local (jimp + qrcode-reader) and still works.
const { bot, lang } = require('../lib/')
const jimp = require('jimp')
const QRReader = require('qrcode-reader')

bot({ pattern: 'qr ?(.*)', desc: lang.plugins.qr.desc, type: 'misc' }, async (message, match) => {
  if (match) {
    const base = String(process.env.QR_API_URL || '').replace(/\/$/, '')
    if (!base) {
      return await message.send(
        'QR generation is disabled in this build: it used to send your text to a third-party server (levanter.onrender.com). Set QR_API_URL to your own QR backend to enable it.'
      )
    }
    return await message.sendFromUrl(`${base}/gqr?text=${encodeURIComponent(match)}`)
  }
  if (!message.reply_message || !message.reply_message.image)
    return await message.send(lang.plugins.qr.usage)

  const { bitmap } = await jimp.read(await message.reply_message.downloadMediaMessage())
  const qr = new QRReader()
  qr.callback = (err, value) => message.send(err ?? value.result, { quoted: message.data })
  qr.decode(bitmap)
})
