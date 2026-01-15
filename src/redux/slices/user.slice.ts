import { createSlice } from '@reduxjs/toolkit'
import { IUser } from './../../models/user.model'

interface UserState {
  userData: IUser | null
}
const initialState: UserState = {
  userData: null,
}
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state, { payload }) => {
      state.userData = payload
    },
  },
})

export const { setUserData } = userSlice.actions
export default userSlice.reducer
