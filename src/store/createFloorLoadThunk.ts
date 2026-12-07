import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from './index'
export const createFloorLoadThunk = createAsyncThunk.withTypes<{
  state: RootState; rejectValue: string
}>()
