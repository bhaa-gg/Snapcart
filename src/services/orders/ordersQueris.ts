import axios from 'axios'

export const getOrders = async () => {
  try {
    const res = await axios.get(`/api/user/my-orders`)
    return res.data.orders
  } catch (error) {
    console.error('Error fetching orders:', error)
    return []
  }
}

export const getOrdersById = async (id: string) => {
  try {
    const res = await axios.get(`/api/user/get-order/${id}`)
    return res.data.order
  } catch (error) {
    console.log({ getOrdersByIdError: error })

    throw error
  }
}
