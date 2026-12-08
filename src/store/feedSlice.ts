import { createSlice } from '@reduxjs/toolkit'
import { api, errorMessage, isBackendUnavailable } from '../api'
import { mockLoads, type Load } from '../data'
import { createFloorLoadThunk } from './createFloorLoadThunk'
import { toLoad } from './floorLoadsSlice'
import { resetUser, setUser } from './userSlice'
import { mockOnly } from '../config'

function mockFeed(query: { id?: number; next?: boolean }) {
  const index = query.id === undefined ? 0 : mockLoads.findIndex(load => load.id === query.id)
  return { current: index < 0 ? null : mockLoads[query.next ? (index + 1) % mockLoads.length : index], mock: true }
}

const initialState = { current: null as Load | null, loading: false, mock: false, error: null as string | null, requestId: null as string | null }
export const getFloorLoad = createFloorLoadThunk('feed/getFloorLoad', async (query: { id?: number; next?: boolean }, { getState, rejectWithValue }) => {
  if (mockOnly) return mockFeed(query)
  try {
    const { data } = await api.floorLoads.getFloorLoad(query)
    return { current: data ? toLoad(data) : null, mock: false }
  } catch (error) {
    if (!getState().user.current && isBackendUnavailable(error)) {
      return mockFeed(query)
    }
    return rejectWithValue(errorMessage(error))
  }
})
export const toggleFloorLoadLike = createFloorLoadThunk('feed/toggleFloorLoadLike', async (_, { getState, rejectWithValue }) => {
  const load = getState().feed.current
  if (!load || !getState().user.current) return rejectWithValue('Войдите, чтобы поставить лайк.')
  try {
    await api.floorLoads.toggleFloorLoadLike({ load_id: load.id, like: load.is_liked ? 0 : 1 })
    const { data } = await api.floorLoads.getFloorLoad({ id: load.id })
    return data ? toLoad(data) : null
  } catch (error) { return rejectWithValue(errorMessage(error)) }
})
const feedSlice = createSlice({
  name: 'feed', initialState, reducers: {},
  extraReducers: builder => builder
    .addCase(resetUser, () => initialState)
    .addCase(setUser, () => initialState)
    .addCase(getFloorLoad.pending, (state, action) => { state.loading = true; state.current = null; state.error = null; state.requestId = action.meta.requestId })
    .addCase(getFloorLoad.fulfilled, (state, action) => {
      if (state.requestId !== action.meta.requestId) return
      state.current = action.payload.current; state.mock = action.payload.mock; state.loading = false
    })
    .addCase(getFloorLoad.rejected, (state, action) => {
      if (state.requestId !== action.meta.requestId) return
      state.loading = false; state.error = action.payload ?? 'Не удалось загрузить нагрузку.'
    })
    .addCase(toggleFloorLoadLike.pending, state => { state.loading = true; state.error = null })
    .addCase(toggleFloorLoadLike.fulfilled, (state, action) => { state.current = action.payload; state.loading = false })
    .addCase(toggleFloorLoadLike.rejected, (state, action) => { state.loading = false; state.error = action.payload ?? 'Не удалось обновить лайк.' }),
})
export default feedSlice.reducer

export type FeedState = typeof initialState
