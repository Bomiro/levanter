const { bot, groqResponse, lang } = require('../lib')

bot(
  {
    pattern: 'groq ?(.*)',
    desc: lang.plugins.groq.desc,
    type: 'AI',
  },
  async (message, match) => {
    if (!match) {
      return await message.send(lang.plugins.groq.example)
    }
    // CLEAN-P2-GROQ: hardcoded Groq key removed; env-only. Fail with a clear message
    // instead of calling the API with no key (lib throws the same message as backup).
    if (!process.env.GROQ_API_KEY) return await message.send('Groq is disabled: set GROQ_API_KEY in config.env to your own Groq key.')

    const res = await groqResponse(match, message.id)
    await message.send(res, { quoted: message.data })
  }
)
