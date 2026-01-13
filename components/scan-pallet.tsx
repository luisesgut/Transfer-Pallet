"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ScanBarcode, Search, Loader2 } from "lucide-react"
import type { PalletData } from "@/app/page"

interface ScanPalletProps {
  onScanComplete: (data: PalletData) => void
  onBack: () => void
}

const PALLET_CODE_PATTERN = /^\d{13}$/

export function ScanPallet({ onScanComplete, onBack }: ScanPalletProps) {
  const [palletCode, setPalletCode] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = async () => {
    const trimmedCode = palletCode.trim()
    if (!trimmedCode) {
      setError("Ingresa un código de tarima")
      return
    }
    if (!PALLET_CODE_PATTERN.test(trimmedCode)) {
      setError("El código debe tener 13 dígitos numéricos")
      return
    }

    setIsSearching(true)
    setError("")

    const paddedCode = `000${trimmedCode}`

    try {
      const response = await fetch(`http://172.16.10.31/api/Socket/${paddedCode}`, {
        method: "GET",
        headers: {
          accept: "text/plain",
        },
      })

      if (!response.ok) {
        throw new Error("Tarima no encontrada. Verifica el código.")
      }

      const data = (await response.json()) as {
        claveProducto?: string
        nombreProducto?: string
        trazabilidad?: string
        status?: number
        claveUnidad?: string
        ubicacion?: string | null
      }

      if (!data?.trazabilidad || !data?.claveProducto || !data?.nombreProducto) {
        throw new Error("La respuesta del servidor no es válida.")
      }

      const pallet: PalletData = {
        id: data.trazabilidad,
        claveProducto: data.claveProducto,
        nombreProducto: data.nombreProducto,
        trazabilidad: data.trazabilidad,
        status: data.status ?? 0,
        claveUnidad: data.claveUnidad ?? "",
        ubicacion: data.ubicacion ?? null,
      }

      onScanComplete(pallet)
    } catch (err) {
      const message = err instanceof Error ? err.message : "No se pudo consultar la tarima."
      setError(message)
    }

    setIsSearching(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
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
            <h1 className="text-lg font-semibold text-foreground">Escanear Tarima</h1>
            <p className="text-sm text-muted-foreground">Paso 1 de 3</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 p-4 max-w-2xl mx-auto w-full">
        <Card className="border-2 border-dashed border-primary/30 bg-primary/5">
          <CardHeader className="text-center pb-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <ScanBarcode className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-xl">Escanea o ingresa el código</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Ej: 2202025019002"
                value={palletCode}
                onChange={(e) => {
                  setPalletCode(e.target.value.replace(/\D/g, ""))
                  setError("")
                }}
                onKeyDown={handleKeyDown}
                className="h-14 text-lg font-mono text-center uppercase bg-background"
                autoFocus
              />
            </div>

            {error && <p className="text-destructive text-sm text-center font-medium">{error}</p>}

            <Button
              onClick={handleSearch}
              disabled={isSearching || !palletCode.trim()}
              className="w-full h-14 text-lg font-semibold"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Buscando...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Buscar Tarima
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <div className="mt-6 p-4 rounded-xl bg-muted/50">
          <p className="text-sm font-medium text-foreground mb-2">Formato esperado:</p>
          <p className="text-sm text-muted-foreground font-mono text-center">2202025019002</p>
        </div>
      </div>
    </div>
  )
}
