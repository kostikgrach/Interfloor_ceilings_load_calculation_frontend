import { useEffect, useState, type FormEvent } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store'
import { createFloorLoadDraft, getFloorLoadDraft, publishFloorLoadDraft, setDraftFields } from '../store/draftSlice'
import { LoadImage, LoadVideo } from '../components/LoadMedia'

export function Draft() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector(state => state.user.current)
  const { current, fields, loading, ready, error } = useAppSelector(state => state.draft)
  const [title, setTitle] = useState('')
  const [image, setImage] = useState<File>()
  const [video, setVideo] = useState<File>()
  useEffect(() => { if (user) void dispatch(getFloorLoadDraft()) }, [dispatch, user])
  if (!user) return <Navigate to="/login" replace />
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (current) {
      const result = await dispatch(publishFloorLoadDraft())
      if (publishFloorLoadDraft.fulfilled.match(result)) navigate('/')
    } else if (image && video) {
      void dispatch(createFloorLoadDraft({ title, image, video }))
    }
  }
  return <section className="form-page">
    <h1>Добавление нагрузки</h1>
    {error && <Alert variant="danger">{error} <Button onClick={() => dispatch(getFloorLoadDraft())}>Обновить черновик</Button></Alert>}
    {ready && <Form onSubmit={submit}>
      {current ? <>
        <h2>{current.title}</h2>
        <div className="draft-media"><LoadImage src={current.image} title={current.title} />
          <LoadVideo load={{ ...current, description: '', standard_load: null, reliability_coefficient: null, likes: [] }} /></div>
        <Form.Group controlId="load-description"><Form.Label>Описание</Form.Label>
          <Form.Control as="textarea" rows={4} required value={fields.description} onChange={e => dispatch(setDraftFields({ description: e.target.value }))} /></Form.Group>
        <Form.Group controlId="standard-load"><Form.Label>Нормативная нагрузка, кг/м²</Form.Label>
          <Form.Control type="number" min="0" step="any" required value={fields.standard_load} onChange={e => dispatch(setDraftFields({ standard_load: e.target.value }))} /></Form.Group>
        <Form.Group controlId="reliability-coefficient"><Form.Label>Коэффициент надёжности</Form.Label>
          <Form.Control type="number" min="0.01" step="0.01" required value={fields.reliability_coefficient} onChange={e => dispatch(setDraftFields({ reliability_coefficient: e.target.value }))} /></Form.Group>
      </> : <>
        <Form.Group controlId="load-title"><Form.Label>Название нагрузки</Form.Label>
          <Form.Control required value={title} onChange={e => setTitle(e.target.value)} /></Form.Group>
        <Form.Group controlId="load-image"><Form.Label>Изображение</Form.Label>
          <Form.Control type="file" accept="image/*" required onChange={e => setImage((e.target as HTMLInputElement).files?.[0])} /></Form.Group>
        <Form.Group controlId="load-video"><Form.Label>Видео</Form.Label>
          <Form.Control type="file" accept="video/*" required onChange={e => setVideo((e.target as HTMLInputElement).files?.[0])} /></Form.Group>
      </>}
      <Button type="submit" disabled={loading}>{current ? 'Опубликовать' : 'Далее'}</Button>
    </Form>}
  </section>
}
