"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, ArrowRight, RotateCcw, Home, MapPin } from "lucide-react"
import type { PalletData } from "@/app/page"

interface SuccessScreenProps {
  pallet: PalletData
  nuevaUbicacion: string
  onNewRelocation: () => void
  onFinish: () => void
}

export function SuccessScreen({ pallet, nuevaUbicacion, onNewRelocation, onFinish }: SuccessScreenProps) {
  const ubicacionActual = pallet.ubicacion ?? "SIN UBICACION"
  const statusLabel =
    {
      1: "Etiqueta Creada",
      2: "Tarima en almacen",
      3: "En proceso de alta a SAP",
      4: "Tarima en Almacen y dada de alta en SAP",
    }[pallet.status] ?? "Status desconocido"

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-accent px-4 py-4">
        <div className="flex items-center justify-center gap-2 max-w-2xl mx-auto">
          <CheckCircle2 className="w-5 h-5 text-accent-foreground" />
          <h1 className="text-lg font-semibold text-accent-foreground">Reubicación Exitosa</h1>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 p-4 max-w-2xl mx-auto w-full flex flex-col">
        {/* Success Icon */}
        <div className="flex justify-center py-8">
          <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-accent" />
          </div>
        </div>

        {/* Summary Card */}
        <Card className="flex-1">
          <CardContent className="p-4 space-y-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Trazabilidad</p>
              <p className="text-2xl font-mono font-bold text-foreground">{pallet.trazabilidad}</p>
            </div>

            <div className="flex items-center justify-center gap-4">
              {/* From */}
              <div className="flex-1 text-center p-4 rounded-xl bg-muted">
                <MapPin className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Desde</p>
                <p className="font-mono font-semibold text-foreground">{ubicacionActual}</p>
              </div>

              {/* Arrow */}
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <ArrowRight className="w-5 h-5 text-accent" />
              </div>

              {/* To */}
              <div className="flex-1 text-center p-4 rounded-xl bg-accent/10 border-2 border-accent">
                <MapPin className="w-5 h-5 text-accent mx-auto mb-2" />
                <p className="text-xs text-accent uppercase tracking-wide font-medium">Hacia</p>
                <p className="font-mono font-bold text-foreground">{nuevaUbicacion}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Clave Producto</span>
                <span className="font-medium text-foreground truncate ml-4">{pallet.claveProducto}</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-muted-foreground">Producto</span>
                <span className="font-medium text-foreground truncate ml-4">{pallet.nombreProducto}</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-foreground">{statusLabel}</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-muted-foreground">Clave Unidad</span>
                <span className="font-medium text-foreground">{pallet.claveUnidad || "N/D"}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pt-6">
          <Button onClick={onNewRelocation} className="w-full h-14 text-lg font-semibold">
            <RotateCcw className="w-5 h-5 mr-2" />
            Nueva Reubicación
          </Button>
          <Button onClick={onFinish} variant="secondary" className="w-full h-14 text-lg font-semibold">
            <Home className="w-5 h-5 mr-2" />
            Volver al Inicio
          </Button>
        </div>
      </div>
    </div>
  )
}
