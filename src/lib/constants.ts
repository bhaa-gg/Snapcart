export enum Roles {
  USER = 'user',
  DELIVERYBOY = 'deliveryBoy',
  ADMIN = 'admin',
}

export enum Categories {
  FRUITS_VEGETABLES = 'Fruits & Vegetables',
  DAIRY_EGGS = 'Dairy & Eggs',
  RICE_ATTA_GRAINS = 'Rice, Atta & Grains',
  SNACKS_BISCUITS = 'Snacks & Biscuits',
  SPICES_MASALAS = 'Spices & Masalas',
  BEVERAGES_DRINKS = 'Beverages & Drinks',
  PERSONAL_CARE = 'Personal Care',
  HOUSEHOLD_ESSENTIALS = 'Household Essentials',
  INSTANT_PACKAGED_FOOD = 'Instant & Packaged Food',
  BABY_PET_CARE = 'Baby & Pet Care',
  OTHERS="Others"
}

export enum PaymentMethods {
  COD = 'cod',
  ONLINE = 'online',
}

export enum OrderStatus {
  PENDING = 'pending',
  DELIVERED = 'delivered',
  OUTFORDELIVERY = 'out of delivery',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
  ASSIGNED = 'assigned',
  BROADCAST = 'broadcast',
}

export enum Units {
  KG = 'kg',
  LITRE = 'litre',
  PIECE = 'piece',
  G = 'g',
  ML = 'ml',
  PACK = 'pack',
}
export enum LocationTypes {
  POINT = 'Point',
}

export type ILocation = {
  type: LocationTypes
  coordinates: [number, number]
}
export type LocationType = {
  lat: number
  lng: number
}

export const OTP_TEMPLATE = (otp: string): string => `
  <div style="background-color: #f2f2f2; padding: 20px; text-align: center;">
    <h1 style="color: #333;">SnapCart OTP</h1>
    <p style="font-size: 18px; color: #666;">Your OTP is: <strong>${otp}</strong></p>
  </div>`

export const cardOrderStatus = [
  OrderStatus.PENDING,
  OrderStatus.DELIVERED,
  OrderStatus.OUTFORDELIVERY,
]

export type AdminStatus = {
  title: string
  value: number
  icon?: React.ReactNode
}

export type CharData = {
  day: string
  orders: number
}
