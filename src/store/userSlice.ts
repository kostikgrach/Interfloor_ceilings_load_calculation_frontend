import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface FloorLoadUser { id: number; name: string }
// Намеренно не восстанавливаем пользователя из cookie/localStorage после F5.
const initialState: { current: FloorLoadUser | null; loading: boolean; error: string | null } = {
  current: null, loading: false, error: null,
}
const userSlice = createSlice({
  name: 'user', initialState,
  reducers: {
    setUser(state, action: PayloadAction<FloorLoadUser>) { state.current = action.payload; state.error = null },
    resetUser: () => initialState,
    setAuthLoading(state, action: PayloadAction<boolean>) { state.loading = action.payload },
    setAuthError(state, action: PayloadAction<string | null>) { state.error = action.payload },
  },
})
export const { setUser, resetUser, setAuthLoading, setAuthError } = userSlice.actions
export default userSlice.reducer

export type UserState = typeof initialState
