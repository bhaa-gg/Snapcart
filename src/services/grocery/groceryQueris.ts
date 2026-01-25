"use server"
import DbConnect from '@/lib/db'
import groceryModel, { IGrocery } from '@/models/grocery.model'

export const getGroceries = async () => {
  console.log('getGroceries')
  
  await DbConnect()
  const groceries: IGrocery[] | null = await groceryModel.find({}).lean()
  return groceries
}
