import { useState, type FormEvent } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { Navigate, useNavigate } from 'react-router-dom'
import { authApi, errorMessage } from '../api'
import { useAppDispatch, useAppSelector } from '../store'
import { setAuthError, setAuthLoading, setUser, type FloorLoadUser } from '../store/userSlice'
import { mockOnly } from '../config'

export function Login() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const { current, loading, error } = useAppSelector(state => state.user)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  if (current) return <Navigate to="/" replace />
  async function login(event: FormEvent) {
    event.preventDefault()
    if (mockOnly) return
    dispatch(setAuthLoading(true)); dispatch(setAuthError(null))
    try {
      // Авторизация — обычный Axios, без генерации и thunk, по методичке.
      const { data } = await authApi.post<{ user: FloorLoadUser }>('/login', { name, password })
      dispatch(setUser(data.user)); navigate('/', { replace: true })
    } catch (error) { dispatch(setAuthError(errorMessage(error))) }
    finally { dispatch(setAuthLoading(false)) }
  }
  return <section className="form-page">
    <h1>Вход</h1>
    {mockOnly && <Alert variant="info">В демонстрации доступны каталог и лента. Для входа откройте приложение в локальной сети ноутбука.</Alert>}
    {error && <Alert variant="danger">{error}</Alert>}
    <Form onSubmit={login}><fieldset disabled={mockOnly} className="login-fields">
      <Form.Group controlId="user-name"><Form.Label>Имя пользователя</Form.Label>
        <Form.Control required autoComplete="username" value={name} onChange={e => setName(e.target.value)} /></Form.Group>
      <Form.Group controlId="user-password"><Form.Label>Пароль</Form.Label>
        <Form.Control required type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} /></Form.Group>
      <Button type="submit" disabled={loading}>Войти</Button>
      </fieldset>
    </Form>
  </section>
}
