import { Card } from 'react-bootstrap'
import { ThumbsUp, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store'
import { deleteFloorLoad } from '../store/floorLoadsSlice'
import type { Load } from '../data'
import { LoadImage } from './LoadMedia'

export function LoadCard({ load }: { load: Load }) {
  const dispatch = useAppDispatch()
  const user = useAppSelector(state => state.user.current)
  return (
    <Card as="article" className="load-card">
      <LoadImage src={load.image} title={load.title} />
      <Card.Title as="h2">{load.title}</Card.Title>
      <p>Нормативная нагрузка: {load.standard_load ?? '—'} кг/м<sup>2</sup></p>
      <p>Коэффициент надежности: {load.reliability_coefficient ?? '—'}</p>
      <Card.Footer className="load-card-footer">
        <span className="card-likes" aria-label={'Лайков: ' + load.likes.length}><ThumbsUp size={22} aria-hidden="true" />{load.likes.length}</span>
        {user && !!load.is_owner && (
          <button type="button" className="card-delete-btn" aria-label="Удалить нагрузку"
            title="Удалить нагрузку" onClick={() => dispatch(deleteFloorLoad(load.id))}>
            <Trash2 size={20} aria-hidden="true" />
          </button>
        )}
        <Link className="card-btn" to={'/loads/' + load.id}>Подробнее</Link>
      </Card.Footer>
    </Card>
  )
}
