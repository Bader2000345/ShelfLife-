export type Category = "food" | "medicine" | "cosmetics" | "cleaning"

export interface Product {
  id: string
  name: string
  category: Category
  expiryDate: string
  barcode?: string
  createdAt: string
}

export interface Stats {
  total: number
  expiringSoon: number
  expired: number
  saved: number
}
