import { useEffect, useId } from 'react'
import { CircleArrowDown, ThumbsUp } from 'lucide-react'
import { Alert, Button } from 'react-bootstrap'
import { useAppDispatch, useAppSelector } from '../store'
import { getFloorLoad, toggleFloorLoadLike } from '../store/feedSlice'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import type { Load } from '../data'
import { LoadVideo } from '../components/LoadMedia'
import { mockOnly } from '../config'

function VideoCard({ load }: { load: Load }) {
  const dispatch = useAppDispatch()
  const user = useAppSelector(state => state.user.current)
  const descriptionId = useId()

  useEffect(() => {
    const previousTitle = document.title
    document.title = load.title + ' — Перекрытия'
    return () => { document.title = previousTitle }
  }, [load.title])

  return (
    <article className="video-wrap">
      <LoadVideo key={load.id} load={load} />
      <div className="video-overlay">
        <div className="video-caption" key={load.id}>
          <h1 className="caption-title">{load.title}</h1>
          {load.description && <>
            <input type="checkbox" id={descriptionId} className="desc-toggle visually-hidden" aria-label="Развернуть описание" />
            <p className="caption-text">{load.description}</p>
            <label htmlFor={descriptionId} className="desc-more" aria-hidden="true" />
          </>}
        </div>

        <button type="button" className="video-likes" disabled={!user} aria-pressed={!!user && !!load.is_liked}
          aria-label={'Лайков: ' + load.likes.length} title={user ? 'Поставить или убрать лайк' : 'Войдите, чтобы поставить лайк'}
          onClick={() => dispatch(toggleFloorLoadLike())}>
          <ThumbsUp size={43} aria-hidden="true" />{load.likes.length}
        </button>
        <Link className="corner-link" to={'/feed/' + load.id + '?next=true'} aria-label="Следующая карточка" title="Следующая карточка">
          <CircleArrowDown size={48} aria-hidden="true" />
        </Link>
        <span className="video-metric video-metric--load" aria-label={'Нормативная нагрузка, кг/м²: ' + (load.standard_load ?? '—')}>
          {load.standard_load ?? '—'}
        </span>
        <span className="video-metric video-metric--coefficient" aria-label={'Коэффициент надежности: ' + (load.reliability_coefficient ?? '—')}>
          {load.reliability_coefficient ?? '—'}
        </span>
      </div>
    </article>
  )
}

export function Feed() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const next = params.get('next') === 'true'
  const dispatch = useAppDispatch()
  const user = useAppSelector(state => state.user.current)
  const { current, loading, mock, error } = useAppSelector(state => state.feed)
  const query = { id: id === undefined ? undefined : Number(id), next }
  useEffect(() => { void dispatch(getFloorLoad({ id: id === undefined ? undefined : Number(id), next })) }, [dispatch, id, next, user])
  return <>
    {mock && <Alert variant="info" className="notice">{mockOnly ? 'Демонстрационная лента' : 'Сервер недоступен. Демонстрационная лента.'}</Alert>}
    {error && <Alert variant="danger">{error} <Button onClick={() => dispatch(getFloorLoad(query))}>Повторить</Button></Alert>}
    {current && <VideoCard load={current} />}
    {!current && !loading && !error && <p className="empty-state">Карточка не найдена. <Link to="/">К каталогу</Link></p>}
  </>
}

export const LoadDetail = Feed
