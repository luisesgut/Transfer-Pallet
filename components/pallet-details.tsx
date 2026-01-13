"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Package, MapPin, Hash, Layers, ArrowRight, Loader2 } from "lucide-react"
import type { PalletData } from "@/app/page"

interface PalletDetailsProps {
  pallet: PalletData
  onComplete: (nuevaUbicacion: string) => void
  onBack: () => void
}

export function PalletDetails({ pallet, onComplete, onBack }: PalletDetailsProps) {
  const [nuevaUbicacion, setNuevaUbicacion] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const ubicacionActual = pallet.ubicacion ?? "SIN UBICACION"
  const statusLabel =
    {
      1: "Etiqueta Creada",
      2: "Tarima en almacen",
      3: "En proceso de alta a SAP",
      4: "Tarima en Almacen y dada de alta en SAP",
    }[pallet.status] ?? "Status desconocido"

  const handleSubmit = async () => {
    if (!nuevaUbicacion.trim()) {
      setError("Ingresa la nueva ubicación")
      return
    }

    if (nuevaUbicacion.toUpperCase() === ubicacionActual) {
      setError("La nueva ubicación debe ser diferente a la actual")
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    onComplete(nuevaUbicacion.toUpperCase())
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit()
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-4 max-w-2xl mx-auto">
          <Button variant="ghost" size="icon" onClick={onBack} className="shrink-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Detalles de Tarima</h1>
            <p className="text-sm text-muted-foreground">Paso 2 de 3</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 p-4 max-w-2xl mx-auto w-full space-y-4">
        {/* Pallet ID Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-mono font-semibold">
            <Package className="w-4 h-4" />
            {pallet.trazabilidad}
          </div>
        </div>

        {/* Pallet Info Card */}
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <Package className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Producto</p>
                <p className="font-medium text-foreground truncate">{pallet.nombreProducto}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Clave Producto</p>
                  <p className="font-medium text-foreground">{pallet.claveProducto}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <Hash className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Status</p>
                  <p className="font-medium text-foreground text-sm">{statusLabel}</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Clave Unidad</p>
                <p className="font-medium text-foreground">{pallet.claveUnidad || "N/D"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location Change Card */}
        <Card className="border-2 border-primary/30">
          <CardContent className="p-4 space-y-4">
            {/* Current Location */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
              <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Ubicación Actual</p>
                <p className="font-mono font-bold text-lg text-foreground">{ubicacionActual}</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex justify-center">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <ArrowRight className="w-5 h-5 text-primary rotate-90" />
              </div>
            </div>

            {/* New Location Input */}
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wide mb-2 block">
                Nueva Ubicación
              </label>
              <Input
                type="text"
                placeholder="Ej: D-04-01-03"
                value={nuevaUbicacion}
                onChange={(e) => {
                  setNuevaUbicacion(e.target.value.toUpperCase())
                  setError("")
                }}
                onKeyDown={handleKeyDown}
                className="h-14 text-lg font-mono text-center uppercase"
                autoFocus
              />
              {error && <p className="text-destructive text-sm text-center mt-2 font-medium">{error}</p>}
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting || !nuevaUbicacion.trim()}
          className="w-full h-14 text-lg font-semibold"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Procesando...
            </>
          ) : (
            "Confirmar Reubicación"
          )}
        </Button>
      </div>
    </div>
  )
}
