"use client"

import { Button } from "@/components/ui/button"
import { Package, ArrowRightLeft, Warehouse } from "lucide-react"

interface StartScreenProps {
  onStart: () => void
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Logo/Icon */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Warehouse className="w-12 h-12 text-primary" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <ArrowRightLeft className="w-5 h-5 text-accent-foreground" />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Reubicación de Tarimas</h1>
          <p className="text-muted-foreground text-lg">Sistema de gestión de movimientos en almacén</p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 py-6">
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary">
            <Package className="w-6 h-6 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">Escanear</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary">
            <ArrowRightLeft className="w-6 h-6 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">Reubicar</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary">
            <Warehouse className="w-6 h-6 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">Confirmar</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button onClick={onStart} size="lg" className="w-full h-16 text-xl font-semibold rounded-xl shadow-lg">
          Iniciar Reubicación
        </Button>

        {/* Footer */}
        <p className="text-xs text-muted-foreground pt-4">v1.0.0 • Sistema WMS</p>
      </div>
    </div>
  )
}
