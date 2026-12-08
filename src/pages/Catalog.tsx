import { useEffect } from 'react'
import { Alert, Button } from 'react-bootstrap'
import { LoadCard } from '../components/LoadCard'
import { LoadFilter } from '../components/LoadFilter'
import { useAppDispatch, useAppSelector } from '../store'
import { applyLoadRange, getFloorLoads, setLoadRange } from '../store/floorLoadsSlice'
import { mockOnly } from '../config'

export function Catalog() {
  const dispatch = useAppDispatch()
  const { items, range, appliedRange, loading, mock, error } = useAppSelector(state => state.floorLoads)
  const user = useAppSelector(state => state.user.current)
  useEffect(() => { void dispatch(getFloorLoads()) }, [dispatch, user, appliedRange])
  return (
    <section className="catalog-page" aria-label="Каталог нагрузок">
      <LoadFilter range={range} onRangeChange={value => dispatch(setLoadRange(value))} onApply={() => dispatch(applyLoadRange())} />
      {mock && <Alert variant="info" className="notice">{mockOnly ? 'Демонстрационный каталог' : 'Сервер недоступен. Показаны демонстрационные нагрузки.'}</Alert>}
      {error && <Alert variant="danger">{error} <Button onClick={() => dispatch(getFloorLoads())}>Повторить</Button></Alert>}
      {!loading && !error && !items.length && <p className="empty-state" role="status">В этом диапазоне нагрузки не найдены.</p>}
      <div className="card-layout">{items.map(load => <LoadCard key={load.id} load={load} />)}</div>
    </section>
  )
}
