"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { ProductList } from "@/components/product-list"
import { AddProductDialog } from "@/components/add-product-dialog"
import { StatsCard } from "@/components/stats-card"
import type { Product } from "@/lib/types"
import { getProducts, calculateStats } from "@/lib/storage"
import { Bell, Package, AlertTriangle, TrendingDown } from "lucide-react"

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  useEffect(() => {
    setProducts(getProducts())
  }, [])

  const stats = calculateStats(products)

  const handleProductsChange = () => {
    setProducts(getProducts())
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onAddClick={() => setIsAddDialogOpen(true)} />

      <main className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatsCard
            title="إجمالي المنتجات"
            value={stats.total}
            icon={<Package className="w-5 h-5" />}
            variant="default"
          />
          <StatsCard
            title="تنتهي قريباً"
            value={stats.expiringSoon}
            icon={<AlertTriangle className="w-5 h-5" />}
            variant="warning"
          />
          <StatsCard
            title="منتهية الصلاحية"
            value={stats.expired}
            icon={<Bell className="w-5 h-5" />}
            variant="destructive"
          />
          <StatsCard
            title="تم التوفير"
            value={`${stats.saved}%`}
            icon={<TrendingDown className="w-5 h-5" />}
            variant="success"
          />
        </div>

        {/* Products List */}
        <ProductList products={products} onProductsChange={handleProductsChange} />
      </main>

      <AddProductDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onProductAdded={handleProductsChange}
      />
    </div>
  )
}
