import axios from 'axios'

export const getMessages = async (roomId: string) => {
  return await axios
    .post('/api/chat/message', { roomId })
    .then((res) => res.data.messages)
    .catch((err) => {
      console.log(err.response.data)
      throw err
    })
}
