/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios'

async function emitEventHandler(event: string, data: any, socketId?: string) {
  await axios
    .post(`${process.env.NEXT_PUBLIC_SOCKET_URL}/notify`, { socketId, event, data })
    .then((res) => {
      console.log(res)
    })
    .catch((err) => {
      console.log(err)
    })
}

export default emitEventHandler
