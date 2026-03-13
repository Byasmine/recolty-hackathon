import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Injecte le token JWT à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('recolty_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Si 401, re-login automatique puis rejeu — une seule tentative par requête
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        await devAutoLogin()
        const token = localStorage.getItem('recolty_token')
        if (token) original.headers.Authorization = `Bearer ${token}`
        return api(original)
      } catch {
        // ignore, l'erreur originale remonte
      }
    }
    return Promise.reject(error)
  }
)

// Singleton : une seule promesse de login à la fois
let _loginPromise: Promise<void> | null = null

/**
 * Authentification silencieuse (compte démo).
 * Plusieurs appels simultanés partagent la même promesse.
 */
export async function devAutoLogin(options?: {
  phoneNumber?: string
  fullName?: string
  role?: string
}): Promise<void> {
  if (_loginPromise) return _loginPromise

  _loginPromise = axios
    .post('/api/auth/dev-login', {
      phoneNumber: options?.phoneNumber ?? '+21698000001',
      fullName: options?.fullName ?? 'Ahmed Demo',
      role: options?.role ?? 'agriculteur',
    })
    .then(({ data }) => {
      if (data.success && data.token) {
        localStorage.setItem('recolty_token', data.token)
        localStorage.setItem('recolty_user', JSON.stringify(data.user))
      }
    })
    .finally(() => {
      _loginPromise = null
    })

  return _loginPromise
}

/** Garantit qu'un token valide est présent avant un appel protégé */
export async function ensureAuth(): Promise<void> {
  if (!localStorage.getItem('recolty_token')) {
    await devAutoLogin()
  }
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatResponse {
  success: boolean
  response: string
  audioBase64?: string
  audioMimeType?: string
  error?: string
}

/**
 * Envoie un message texte à l'assistant IA
 */
export async function sendMessage(
  message: string,
  history: ChatMessage[] = [],
  options: { withVoice?: boolean; projectId?: string } = {}
): Promise<ChatResponse> {
  const { data } = await api.post<ChatResponse>('/ai/chat', {
    message,
    history: history.map((m) => ({ role: m.role, content: m.content })),
    withVoiceResponse: options.withVoice ?? false,
    projectId: options.projectId ?? null,
  })
  return data
}

/**
 * Envoie un fichier audio (voix) à l'assistant IA
 */
export async function sendVoiceMessage(
  audioBlob: Blob,
  history: ChatMessage[] = []
): Promise<ChatResponse & { transcribedText?: string }> {
  const formData = new FormData()
  formData.append('audio', audioBlob, 'recording.webm')
  formData.append('history', JSON.stringify(history))

  const { data } = await api.post('/ai/voice-chat', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

/**
 * Résumé IA du dashboard
 */
export async function getDashboardSummary(): Promise<ChatResponse> {
  const { data } = await api.post<ChatResponse>('/ai/dashboard-summary')
  return data
}

/**
 * Test de santé du backend
 */
export async function healthCheck(): Promise<boolean> {
  try {
    await api.get('/health')
    return true
  } catch {
    return false
  }
}
