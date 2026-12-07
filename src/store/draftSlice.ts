import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { api, errorMessage, mediaUrl } from '../api'
import type { DraftResponseDto, PublishCurrentDraftDto } from '../api/Api'
import { createFloorLoadThunk } from './createFloorLoadThunk'
import { resetUser, setUser } from './userSlice'

const initialState = {
  current: null as DraftResponseDto | null, ready: false, loading: false, error: null as string | null,
  fields: { description: '', standard_load: '', reliability_coefficient: '' } as PublishCurrentDraftDto,
}
const readDraft = async () => {
  const { data } = await api.floorLoads.getFloorLoadDraft()
  return data ? { ...data, image: mediaUrl(data.image_url), video: mediaUrl(data.video_url) } : null
}
export const getFloorLoadDraft = createFloorLoadThunk('draft/getFloorLoadDraft', async (_, { rejectWithValue }) => {
  try { return await readDraft() } catch (error) { return rejectWithValue(errorMessage(error)) }
}, { condition: (_, { getState }) => !getState().draft.loading })
export const createFloorLoadDraft = createFloorLoadThunk('draft/createFloorLoadDraft', async (data: { title: string; image: File; video: File }, { rejectWithValue }) => {
  try { await api.floorLoads.createFloorLoadDraft(data); return await readDraft() }
  catch (error) { return rejectWithValue(errorMessage(error)) }
})
export const publishFloorLoadDraft = createFloorLoadThunk('draft/publishFloorLoadDraft', async (_, { getState, rejectWithValue }) => {
  try { await api.floorLoads.publishFloorLoadDraft(getState().draft.fields) }
  catch (error) { return rejectWithValue(errorMessage(error)) }
})
const draftSlice = createSlice({
  name: 'draft', initialState,
  reducers: {
    setDraftFields(state, action: PayloadAction<Partial<PublishCurrentDraftDto>>) { Object.assign(state.fields, action.payload) },
  },
  extraReducers: builder => {
    builder.addCase(resetUser, () => initialState).addCase(setUser, () => initialState)
    for (const thunk of [getFloorLoadDraft, createFloorLoadDraft]) {
      builder.addCase(thunk.pending, state => { state.loading = true; state.error = null })
        .addCase(thunk.fulfilled, (state, action) => { state.loading = false; state.ready = true; state.current = action.payload })
        .addCase(thunk.rejected, (state, action) => { state.loading = false; state.error = action.payload ?? 'Не удалось загрузить черновик.' })
    }
    builder.addCase(publishFloorLoadDraft.pending, state => { state.loading = true; state.error = null })
      .addCase(publishFloorLoadDraft.fulfilled, () => initialState)
      .addCase(publishFloorLoadDraft.rejected, (state, action) => { state.loading = false; state.error = action.payload ?? 'Не удалось опубликовать нагрузку.' })
  },
})
export const { setDraftFields } = draftSlice.actions
export default draftSlice.reducer

export type DraftState = typeof initialState
