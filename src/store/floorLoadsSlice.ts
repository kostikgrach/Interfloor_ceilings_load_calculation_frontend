import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { api, errorMessage, isBackendUnavailable, mediaUrl } from '../api'
import type { LoadResponseDto } from '../api/Api'
import { mockLoads, type Load } from '../data'
import { filterLoads, loadLimits, type LoadRange } from '../filter'
import { createFloorLoadThunk } from './createFloorLoadThunk'
import { resetUser, setUser } from './userSlice'
import { mockOnly } from '../config'

export const toLoad = (load: LoadResponseDto): Load => ({
  ...load, image: mediaUrl(load.image_url), video: mediaUrl(load.video_url),
})
const initialState = {
  range: { min: loadLimits.min, max: loadLimits.max },
  appliedRange: { min: loadLimits.min, max: loadLimits.max },
  items: [] as Load[], loading: false, mutating: false, mock: false, error: null as string | null,
  requestId: null as string | null,
}
export const getFloorLoads = createFloorLoadThunk('floorLoads/getFloorLoads', async (_, { getState, rejectWithValue }) => {
  const { floorLoads, user } = getState()
  if (mockOnly) return { items: filterLoads(mockLoads, floorLoads.appliedRange), mock: true }
  try {
    const response = await api.floorLoads.listFloorLoads(floorLoads.appliedRange)
    return { items: response.data.map(toLoad), mock: false }
  } catch (error) {
    if (!user.current && isBackendUnavailable(error)) {
      return { items: filterLoads(mockLoads, floorLoads.appliedRange), mock: true }
    }
    return rejectWithValue(errorMessage(error))
  }
}, { condition: (_, { getState }) => !getState().floorLoads.loading })
export const deleteFloorLoad = createFloorLoadThunk('floorLoads/deleteFloorLoad', async (id: number, { dispatch, rejectWithValue }) => {
  try {
    await api.floorLoads.deleteFloorLoad(String(id))
    await dispatch(getFloorLoads()).unwrap()
    return id
  } catch (error) { return rejectWithValue(errorMessage(error)) }
})
const floorLoadsSlice = createSlice({
  name: 'floorLoads', initialState,
  reducers: {
    setLoadRange(state, action: PayloadAction<LoadRange>) { state.range = action.payload },
    applyLoadRange(state) { state.appliedRange = { ...state.range } },
  },
  extraReducers: builder => builder
    .addCase(resetUser, () => initialState)
    .addCase(setUser, state => { state.items = []; state.mock = false; state.error = null; state.requestId = null; state.loading = false })
    .addCase(getFloorLoads.pending, (state, action) => { state.loading = true; state.error = null; state.requestId = action.meta.requestId })
    .addCase(getFloorLoads.fulfilled, (state, action) => {
      if (state.requestId !== action.meta.requestId) return
      state.items = action.payload.items; state.mock = action.payload.mock; state.loading = false
    })
    .addCase(getFloorLoads.rejected, (state, action) => {
      if (state.requestId !== action.meta.requestId) return
      state.loading = false; state.items = []; state.error = action.payload ?? 'Не удалось загрузить нагрузки.'
    })
    .addCase(deleteFloorLoad.pending, state => { state.error = null; state.mutating = true })
    .addCase(deleteFloorLoad.fulfilled, state => { state.mutating = false })
    .addCase(deleteFloorLoad.rejected, (state, action) => { state.mutating = false; state.error = action.payload ?? 'Не удалось удалить нагрузку.' }),
})
export const { setLoadRange, applyLoadRange } = floorLoadsSlice.actions
export default floorLoadsSlice.reducer

export type FloorLoadsState = typeof initialState
