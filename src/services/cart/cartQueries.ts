import axios from 'axios'

export const getCart = async () => {
  return await axios
    .get(`/api/cart/get-cart`)
    .then((res) => res.data.cart)
    .catch((err) => err.response.data)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const updateCart = async (cartData: any) => {
  const res = await axios.post('/api/cart/update-cart', { cartData })
  console.log({ cartupdate: res.data })
  return res.data
}
