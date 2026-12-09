import axios from 'axios'

const AI_BASE_URL = (import.meta.env.VITE_AI_API_URL || '/ai').replace(/\/$/, '')

const aiClient = axios.create({
  baseURL: AI_BASE_URL,
  timeout: 30000,
})

/**
 * Mengubah File gambar menjadi string base64 murni tanpa prefix "data:image/...;base64,"
 */
export function fileToPureBase64(file) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(url)
      const maxDim = 800
      let { width, height } = img
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width)
          width = maxDim
        } else {
          width = Math.round((width * maxDim) / height)
          height = maxDim
        }
      }
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      canvas.getContext('2d').drawImage(img, 0, 0, width, height)
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8)
      resolve(dataUrl.slice(dataUrl.indexOf(',') + 1))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Gagal memproses gambar.'))
    }
    img.src = url
  })
}

/**
 * Mengirim percakapan ke endpoint POST /chat
 * @param {Array<{role: 'user'|'assistant', content: string}>} messages
 * @param {string|null} pureBase64Image
 */

/**
 * Mendapatkan rekomendasi desain kue berdasarkan preferensi (POST /recommend)
 */
export async function getCakeRecommendations({
  query = '',
  label = null,
  budget = null,
  budgetStrict = false,
  people = null,
  topK = 5,
} = {}) {
  const payload = {
    query,
    label,
    budget: budget ? Number(budget) : null,
    budget_strict: Boolean(budgetStrict),
    people: people ? Number(people) : null,
    top_k: topK,
  }

  const { data } = await aiClient.post('/recommend', payload)
  return Array.isArray(data) ? data : data?.recommendations || data?.results || []
}

/**
 * Mengklasifikasikan foto referensi kue (POST /classify)
 */
export async function classifyCakeImage(file) {
  const pureBase64 = await fileToPureBase64(file)
  const { data } = await aiClient.post('/classify', { image: pureBase64 })
  return data
}

export async function sendChatToCreemy(messages, pureBase64Image = null) {
  const payload = {
    messages: messages.slice(-20).map((m) => ({
      role: m.role,
      content: m.content,
    })),
    ...(pureBase64Image ? { image: pureBase64Image } : {}),
  }

  try {
    const { data } = await aiClient.post('/chat', payload)
    return data
  } catch (err) {
    const status = err.response?.status
    if (status === 502 || status === 503 || status === 504) {
      await new Promise((r) => setTimeout(r, 1200))
      const { data } = await aiClient.post('/chat', payload)
      return data
    }
    throw err
  }
}