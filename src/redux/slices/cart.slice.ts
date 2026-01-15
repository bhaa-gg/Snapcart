import { IGrocery } from '@/models/grocery.model'
import { createSlice } from '@reduxjs/toolkit'

export interface ICart extends IGrocery {
  quantity: number
}

export interface ICartState {
  cartData: ICart[]
  subTotal: number
  finalTotal: number
  deliveryFee: number
}

const initialState: ICartState = {
  cartData: [],
  subTotal: 0,
  finalTotal: 40,
  deliveryFee: 40,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    AddToCart: (state, action) => {
      action.payload.quantity = 1
      state.cartData.push(action.payload)
      cartSlice.caseReducers.CalculateTotals(state)
    },
    UpdateQuantity: (state, action) => {
      state.cartData.map((item) => {
        if (item._id === action.payload.id) {
          item.quantity = action.payload.num
        }
      })
      cartSlice.caseReducers.CalculateTotals(state)
    },
    RemoveFromCart: (state, action) => {
      state.cartData = state.cartData.filter((item) => item._id !== action.payload)
      cartSlice.caseReducers.CalculateTotals(state)
    },
    CalculateTotals: (state) => {
      state.subTotal = state.cartData.reduce((acc, curr) => acc + +curr.price * curr.quantity, 0)
      state.deliveryFee = state.subTotal > 100 ? 0 : 40
      state.finalTotal = state.subTotal + state.deliveryFee
    },
  },
})

export const { AddToCart, UpdateQuantity, RemoveFromCart, CalculateTotals } = cartSlice.actions
export default cartSlice.reducer
