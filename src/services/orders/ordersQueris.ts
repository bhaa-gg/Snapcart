import axios from "axios"

export const getOrders = async () => {
  try {
    const res = await axios.get(`/api/user/my-orders`)
    return res.data.orders
  } catch (error) {
    console.error('Error fetching orders:', error)
    return []
  }
}
