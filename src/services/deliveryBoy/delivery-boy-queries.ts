import axios from 'axios'

export const getAssignedOrders = async () => {
  return await axios
    .get('/api/delivery/get-assignments')
    .then((res) => res.data.assignments)
    .catch((err) => {
      console.log(err.response.data)
      return []
    })
}
