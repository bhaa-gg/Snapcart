import mongoose from 'mongoose'

const DB_URL = process.env.MONGODB_URL || ''

if (!DB_URL) throw new Error('MONGODB_URL is not defined in environment variables')

let cached = global.mongoose

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null }
}

const DbConnect = async () => {
  if (cached.conn) return cached.conn
  if (!cached.promise)
    cached.promise = mongoose.connect(DB_URL).then((mongoose) => mongoose.connection)

  try {
    const conn = await cached.promise
    cached.conn = conn
    return conn
  } catch (error) {
    cached.promise = null
    throw error
  }
}

export default DbConnect
