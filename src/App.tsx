import { Alert, Container, Spinner } from 'react-bootstrap'
import { CirclePlus, LayoutGrid, LogIn, LogOut, SquarePlay } from 'lucide-react'
import { NavLink, Outlet, useMatch, useNavigate } from 'react-router-dom'
import { authApi, errorMessage } from './api'
import { useAppDispatch, useAppSelector } from './store'
import { resetUser, setAuthError, setAuthLoading } from './store/userSlice'

function BottomNavigation() {
  const detail = useMatch('/loads/:id')
  const { current, loading } = useAppSelector(state => state.user)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  async function logout() {
    dispatch(setAuthLoading(true)); dispatch(setAuthError(null))
    try {
      await authApi.post('/logout')
      dispatch(resetUser()); navigate('/')
    } catch (error) { dispatch(setAuthError(errorMessage(error))) }
    finally { dispatch(setAuthLoading(false)) }
  }
  return <nav className="tabbar" aria-label="Разделы приложения"><div className="tab-grid">
    <NavLink className={detail ? 'tab active' : 'tab'} to="/feed" aria-label="Лента" title="Лента"><SquarePlay aria-hidden="true" /></NavLink>
    {current ? <NavLink className="tab" to="/add" aria-label="Добавление" title="Добавление"><CirclePlus aria-hidden="true" /></NavLink>
      : <button className="tab" disabled aria-label="Добавление" title="Добавление"><CirclePlus aria-hidden="true" /></button>}
    <NavLink className="tab" to="/" end aria-label="Плитка" title="Плитка"><LayoutGrid aria-hidden="true" /></NavLink>
    {current ? <button className="tab" onClick={logout} disabled={loading} aria-label="Выход" title="Выход"><LogOut aria-hidden="true" /></button>
      : <NavLink className="tab" to="/login" aria-label="Вход" title="Вход"><LogIn aria-hidden="true" /></NavLink>}
  </div></nav>
}

export default function App() {
  const busy = useAppSelector(state => state.user.loading || state.floorLoads.loading || state.floorLoads.mutating || state.feed.loading || state.draft.loading)
  const { current, error } = useAppSelector(state => state.user)
  return <Container className="canvas">
    <div className="app-interactive" inert={busy} aria-busy={busy}>
      <main className="canvas-content">
        {current && error && <Alert variant="danger">{error}</Alert>}
        <Outlet />
      </main>
      <BottomNavigation />
    </div>
    {busy && <div className="loading-overlay" role="status"><Spinner animation="border" /><span>Загрузка…</span></div>}
  </Container>
}
