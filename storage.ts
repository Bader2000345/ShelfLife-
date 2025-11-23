import type { Product, Stats } from "./types"

const STORAGE_KEY = "shelflife_products"

export function getProducts(): Product[] {
  if (typeof window === "undefined") return []

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function addProduct(product: Omit<Product, "id" | "createdAt">): void {
  const products = getProducts()
  const newProduct: Product = {
    ...product,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  products.push(newProduct)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function deleteProduct(id: string): void {
  const products = getProducts().filter((p) => p.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function getDaysUntilExpiry(expiryDate: string): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const expiry = new Date(expiryDate)
  expiry.setHours(0, 0, 0, 0)
  const diff = expiry.getTime() - today.getTime()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function getExpiryStatus(daysUntilExpiry: number): "expired" | "expiringSoon" | "good" {
  if (daysUntilExpiry < 0) return "expired"
  if (daysUntilExpiry <= 7) return "expiringSoon"
  return "good"
}

export function calculateStats(products: Product[]): Stats {
  const expired = products.filter((p) => getDaysUntilExpiry(p.expiryDate) < 0).length
  const expiringSoon = products.filter((p) => {
    const days = getDaysUntilExpiry(p.expiryDate)
    return days >= 0 && days <= 7
  }).length

  // حساب نسبة التوفير بناءً على المنتجات التي لم تنته صلاحيتها
  const notExpired = products.length - expired
  const saved = products.length > 0 ? Math.round((notExpired / products.length) * 100) : 0

  return {
    total: products.length,
    expiringSoon,
    expired,
    saved,
  }
}
