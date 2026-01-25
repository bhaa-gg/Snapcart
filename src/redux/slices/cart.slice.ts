import { ICart } from '@/models/cart.model'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { RootState } from '../store'
import { updateCart } from '@/services/cart/cartQueries'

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
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const syncCartUpdate: any = createAsyncThunk('cart/syncCart', async (_, { getState }) => {
  const state = getState() as RootState
  return await updateCart(state.cart)
})

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    InitCart: (state, action) => {
      const transformedCart = action.payload.cartData.map((item: ICart) => ({
        ...item._id, // بيانات المنتج
        quantity: item.quantity || 1,
      }))

      state.cartData = transformedCart
      state.subTotal = action.payload.subTotal
      state.finalTotal = action.payload.finalTotal
      state.deliveryFee = action.payload.deliveryFee
    },
    AddToCart: (state, action) => {
      action.payload.quantity = 1
      state.cartData.push(action.payload)
      cartSlice.caseReducers.CalculateTotals(state)
      //!Update
    },
    UpdateQuantity: (state, action) => {
      state.cartData.map((item) => {
        if (item._id === action.payload.id) {
          item.quantity = action.payload.num
        }
      })
      cartSlice.caseReducers.CalculateTotals(state)
      //!Update
    },
    RemoveFromCart: (state, action) => {
      state.cartData = state.cartData.filter((item) => item._id !== action.payload)
      cartSlice.caseReducers.CalculateTotals(state)
      //!Update
    },
    CalculateTotals: (state) => {
      state.subTotal = state.cartData.reduce((acc, curr) => acc + +curr.price * curr.quantity, 0)
      state.deliveryFee = state.subTotal > 100 ? 0 : 40
      state.finalTotal = state.subTotal + state.deliveryFee
    },
    ResetCart: (state) => {
      state.cartData = []
      state.subTotal = 0
      state.finalTotal = 40
      state.deliveryFee = 40
    },
  },
})

export const { InitCart, ResetCart, AddToCart, UpdateQuantity, RemoveFromCart } = cartSlice.actions
export default cartSlice.reducer
