import axios from "axios"

export const getAdminOrders = async () => {
  try {
    const res = await axios.get(`/api/admin/get-orders`)
    return res.data.orders
  } catch (error) {
    console.error('Error fetching orders:', error)
    return []
  }
}
