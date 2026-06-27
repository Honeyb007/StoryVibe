import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
})

export async function extractSceneMood(text) {
  const snippet = text.slice(0, 800).trim()

  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      {
        role: 'user',
        content: `Read this novel passage and return exactly two lines:
SCENE: [2-4 words describing the setting, e.g. "college campus autumn evening"]
MOOD: [one word from: romantic, tense, melancholic, adventurous, dark, peaceful, euphoric, mysterious, heartbreak, intense]

Passage: ${snippet}

Respond with only the two lines, nothing else.`
      }
    ],
    max_tokens: 30,
    temperature: 0.3
  })

  const result = response.choices[0].message.content.trim()
  const sceneMatch = result.match(/SCENE:\s*(.+)/i)
  const moodMatch = result.match(/MOOD:\s*(\w+)/i)

  return {
    scene: sceneMatch ? sceneMatch[1].trim() : 'atmospheric moody landscape',
    mood: moodMatch ? moodMatch[1].trim().toLowerCase() : 'peaceful'
  }
}

export async function fetchBackgroundImage(keywords) {
  const tryFetch = async (query) => {
    const res = await fetch(
      `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&orientation=landscape&content_filter=high`,
      {
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`
        }
      }
    )
    if (!res.ok) throw new Error('failed')
    const data = await res.json()
    return data.urls.full
  }

  try {
    return await tryFetch(keywords)
  } catch {
    try {
      const fallback = keywords.split(' ').slice(0, 2).join(' ')
      return await tryFetch(fallback)
    } catch {
      return await tryFetch('atmospheric moody landscape')
    }
  }
}