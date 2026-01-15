import axios from 'axios'

export const getMe = async () => {
  try {
    const res = await axios.get('/api/me')
    return res.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || 'Something went wrong'

      const status = error.response?.status

      console.error('API Error:', status, message)

      throw {
        message,
        status,
      }
    }

    // error مش معروف
    throw {
      message: 'Unexpected error',
      status: 500,
    }
  }
}
