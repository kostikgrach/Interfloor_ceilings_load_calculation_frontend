import axios from 'axios'
import { Api } from './Api'

export const api = new Api({ baseURL: '', withCredentials: true, timeout: 10000 })
export const authApi = axios.create({ baseURL: '/api/users', withCredentials: true, timeout: 10000 })

export function isBackendUnavailable(error: unknown) {
  if (!axios.isAxiosError(error) || error.code === 'ERR_CANCELED') return false
  return !error.response || ([500, 502, 503, 504].includes(error.response.status) && !error.response.data)
}

export function errorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message
    if (Array.isArray(message)) return message.join('. ')
    if (typeof message === 'string') return message
    if (isBackendUnavailable(error)) return 'Сервер недоступен. Повторите попытку позже.'
  }
  return 'Не удалось выполнить запрос.'
}

// Сохраняем путь, имя объекта и подпись без изменения query string.
export function mediaUrl(value?: string) {
  if (!value) return ''
  try {
    const url = new URL(value, window.location.origin)
    if (url.origin === window.location.origin) return url.pathname + url.search
    return '/s3' + url.pathname + url.search
  } catch { return '' }
}
