import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import user from './userSlice'
import floorLoads from './floorLoadsSlice'
import feed from './feedSlice'
import draft from './draftSlice'

export const store = configureStore({ reducer: { user, floorLoads, feed, draft } })
export interface RootState {
  user: import('./userSlice').UserState
  floorLoads: import('./floorLoadsSlice').FloorLoadsState
  feed: import('./feedSlice').FeedState
  draft: import('./draftSlice').DraftState
}
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
