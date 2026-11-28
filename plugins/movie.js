const { getJson, bot, lang } = require('../lib/')

bot(
  {
    pattern: 'movie ?(.*)',
    desc: lang.plugins.movie.desc,
    type: 'search',
  },
  async (message, match) => {
    if (!match) return await message.send(lang.plugins.movie.usage)
    if (!process.env.OMDB_API_KEY) return await message.send('[CLEAN-P2] Movie lookup is disabled: set OMDB_API_KEY to your own OMDb key.')
    const movie = await getJson(`https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&t=${match}&plot=full`)

    if (movie.Response !== 'True') {
      return await message.send(lang.plugins.movie.not_found, {
        quoted: message.data,
      })
    }

    let msg = ''
    const url = movie.Poster
    delete movie.Poster
    delete movie.Response
    delete movie.Ratings

    for (const data in movie) {
      if (movie[data] !== 'N/A') {
        msg += `*${data} :* ${movie[data]}\n`
      }
    }

    if (url === 'N/A') {
      return await message.send(msg.trim())
    }

    return await message.sendFromUrl(url, { caption: msg.trim() })
  }
)
