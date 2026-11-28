// CLEAN (Phase 2, Slice B — audit F-12): the news list and article
// fetch used to go through https://levanter.onrender.com — a third-party
// server that received every article URL the operator opened. That
// backend is removed. The command is disabled unless the operator sets
// NEWS_API_URL to their OWN backend (same paths: GET <base>/news and
// GET <base>/news?url=<article-url>). With no backend configured it
// replies with a clear message instead of leaking URLs anywhere.
const { bot, generateList, getJson } = require('../lib/')

const newsBase = () => String(process.env.NEWS_API_URL || '').replace(/\/$/, '')

bot(
  {
    pattern: 'news ?(.*)',
    desc: 'malayalam news',
    type: 'misc',
  },
  async (message, match) => {
    const base = newsBase()
    if (!base) {
      return await message.send(
        'News is disabled in this build: it used to call a third-party server (levanter.onrender.com). Set NEWS_API_URL to your own news backend to enable it.'
      )
    }
    if (!match) {
      const { result } = await getJson(`${base}/news`)
      const list = generateList(
        result.map(({ title, url, time }) => ({
          _id: `🆔 &id\n`,
          text: `🗞${title}${time ? `\n🕒${time}` : ''}\n`,
          id: `news ${url}`,
        })),
        'Malayalam News',
        message.jid,
        message.participant,
        message.id
      )

      return await message.send(list.message, {}, list.type)
    }
    if (match.startsWith('http')) {
      const { result } = await getJson(`${base}/news?url=${match}`)
      return await message.send(result, { quoted: message.data })
    }
  }
)
