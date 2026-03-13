// ─── Helpers fetch ────────────────────────────────────────────

const BASE = '/api'

function getToken() {
  return localStorage.getItem('recolty_token')
}

function authHeaders(extra = {}) {
  const token = getToken()
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  }
}

async function parseResponse(res) {
  const text = await res.text()
  try { return JSON.parse(text) } catch { return { success: false, error: text } }
}

// ─── Singleton auto-login ─────────────────────────────────────

let _loginPromise = null

/**
 * Crée / récupère un compte démo et stocke le JWT.
 * Plusieurs appels simultanés partagent la même promesse.
 */
export async function devAutoLogin(options = {}) {
  if (_loginPromise) return _loginPromise

  _loginPromise = fetch(`${BASE}/auth/dev-login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phoneNumber: options.phoneNumber ?? '+21698000001',
      fullName: options.fullName ?? 'Ahmed Demo',
      role: options.role ?? 'agriculteur',
    }),
  })
    .then(parseResponse)
    .then((data) => {
      if (data.success && data.token) {
        localStorage.setItem('recolty_token', data.token)
        localStorage.setItem('recolty_user', JSON.stringify(data.user))
      }
    })
    .finally(() => { _loginPromise = null })

  return _loginPromise
}

/** S'assure qu'un token valide existe avant un appel protégé */
export async function ensureAuth() {
  if (!getToken()) await devAutoLogin()
}

// ─── Appel protégé avec retry 401 ─────────────────────────────

async function apiFetch(path, init = {}) {
  await ensureAuth()

  let res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { ...authHeaders(), ...init.headers },
  })

  if (res.status === 401) {
    // Token expiré → re-login et rejeu
    localStorage.removeItem('recolty_token')
    await devAutoLogin()
    res = await fetch(`${BASE}${path}`, {
      ...init,
      headers: { ...authHeaders(), ...init.headers },
    })
  }

  return parseResponse(res)
}

// ─── API chatbot ──────────────────────────────────────────────

/**
 * Envoie un message texte au chatbot IA
 * @param {string} message
 * @param {Array<{role,content}>} history
 * @param {{ withVoice?: boolean, projectId?: string }} options
 */
export async function sendMessage(message, history = [], options = {}) {
  return apiFetch('/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      history,
      withVoiceResponse: options.withVoice ?? false,
      projectId: options.projectId ?? null,
    }),
  })
}

/**
 * Envoie un enregistrement vocal au chatbot
 * @param {Blob} audioBlob
 * @param {Array<{role,content}>} history
 */
export async function sendVoiceMessage(audioBlob, history = []) {
  await ensureAuth()

  const formData = new FormData()
  formData.append('audio', audioBlob, 'recording.webm')
  formData.append('history', JSON.stringify(history))

  let res = await fetch(`${BASE}/ai/voice-chat`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  })

  if (res.status === 401) {
    localStorage.removeItem('recolty_token')
    await devAutoLogin()
    res = await fetch(`${BASE}/ai/voice-chat`, {
      method: 'POST',
      headers: authHeaders(),
      body: formData,
    })
  }

  return parseResponse(res)
}

/**
 * Vérifie que le backend est en ligne
 */
export async function healthCheck() {
  try {
    const res = await fetch(`${BASE}/health`)
    return res.ok
  } catch {
    return false
  }
}
