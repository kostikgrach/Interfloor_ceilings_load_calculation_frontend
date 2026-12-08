import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'
import App from './App'
import { Provider } from 'react-redux'
import { store } from './store'
import { Login } from './pages/Login'
import { Draft } from './pages/Draft'
import { Catalog } from './pages/Catalog'
import { Feed, LoadDetail } from './pages/Feed'
import { registerSW } from 'virtual:pwa-register'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Catalog /> },
      { path: 'feed/:id?', element: <Feed /> },
      { path: 'loads/:id', element: <LoadDetail /> },
      { path: 'login', element: <Login /> },
      { path: 'add', element: <Draft /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
], { basename: import.meta.env.BASE_URL })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}><RouterProvider router={router} /></Provider>
  </StrictMode>,
)

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  registerSW({ immediate: true })
}
