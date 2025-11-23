"use client"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

interface HeaderProps {
  onAddClick: () => void
}

export function Header({ onAddClick }: HeaderProps) {
  return (
    <header className="border-b border-border bg-card sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-2xl">🥬</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">ShelfLife</h1>
              <p className="text-sm text-muted-foreground">منبه الصلاحية الذكي</p>
            </div>
          </div>

          <Button onClick={onAddClick} className="gap-2">
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">إضافة منتج</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
