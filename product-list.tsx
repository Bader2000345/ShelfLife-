"use client"

import { useState } from "react"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search } from "lucide-react"

interface ProductListProps {
  products: Product[]
  onProductsChange: () => void
}

export function ProductList({ products, onProductsChange }: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "food" | "medicine" | "cosmetics" | "cleaning">("all")

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === "all" || product.category === filter
    return matchesSearch && matchesFilter
  })

  const categoryLabels = {
    all: "الكل",
    food: "غذاء",
    medicine: "أدوية",
    cosmetics: "تجميل",
    cleaning: "منظفات",
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
          <span className="text-5xl">📦</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">لا توجد منتجات بعد</h3>
        <p className="text-muted-foreground max-w-md">
          ابدأ بإضافة منتجاتك لتتبع تواريخ صلاحيتها والحصول على تنبيهات قبل انتهائها
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="ابحث عن منتج..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>

        <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
          <TabsList className="w-full grid grid-cols-5">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <TabsTrigger key={key} value={key}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">لا توجد نتائج مطابقة للبحث</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onProductsChange={onProductsChange} />
          ))}
        </div>
      )}
    </div>
  )
}
