// GitHub Pages — самостоятельная демонстрация без попыток обращения к localhost/API.
export const mockOnly = import.meta.env.VITE_MOCK_ONLY === 'true'
export const publicAsset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
