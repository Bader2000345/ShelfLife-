"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/types"
import { deleteProduct, getDaysUntilExpiry, getExpiryStatus } from "@/lib/storage"
import { Trash2, Calendar, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  onProductsChange: () => void
}

export function ProductCard({ product, onProductsChange }: ProductCardProps) {
  const { toast } = useToast()
  const daysUntilExpiry = getDaysUntilExpiry(product.expiryDate)
  const status = getExpiryStatus(daysUntilExpiry)

  const handleDelete = () => {
    deleteProduct(product.id)
    onProductsChange()
    toast({
      title: "تم الحذف",
      description: `تم حذف ${product.name} من قائمتك`,
    })
  }

  const categoryEmojis = {
    food: "🍎",
    medicine: "💊",
    cosmetics: "💄",
    cleaning: "🧹",
  }

  const statusStyles = {
    expired: "bg-destructive/10 text-destructive border-destructive/20",
    expiringSoon: "bg-warning/10 text-warning border-warning/20",
    good: "bg-accent/10 text-accent border-accent/20",
  }

  const statusLabels = {
    expired: "منتهي الصلاحية",
    expiringSoon: "ينتهي قريباً",
    good: "صالح",
  }

  return (
    <Card className={cn("p-5 hover:shadow-lg transition-all", statusStyles[status])}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{categoryEmojis[product.category]}</div>
          <div>
            <h3 className="font-semibold text-lg leading-tight">{product.name}</h3>
            {product.barcode && <p className="text-xs text-muted-foreground mt-1">{product.barcode}</p>}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">
            {new Date(product.expiryDate).toLocaleDateString("ar-SA", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <Badge variant="outline" className={cn("font-medium", statusStyles[status])}>
            {daysUntilExpiry < 0
              ? `منتهي منذ ${Math.abs(daysUntilExpiry)} يوم`
              : daysUntilExpiry === 0
                ? "ينتهي اليوم"
                : `${daysUntilExpiry} يوم متبقي`}
          </Badge>
        </div>

        <Badge variant="secondary" className="w-fit">
          {statusLabels[status]}
        </Badge>
      </div>
    </Card>
  )
}
