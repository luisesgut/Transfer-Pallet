"use client"

import { useState } from "react"
import { StartScreen } from "@/components/start-screen"
import { ScanPallet } from "@/components/scan-pallet"
import { PalletDetails } from "@/components/pallet-details"
import { SuccessScreen } from "@/components/success-screen"

export type PalletData = {
  id: string
  claveProducto: string
  nombreProducto: string
  trazabilidad: string
  status: number
  claveUnidad: string
  ubicacion: string | null
}

export type AppStep = "start" | "scan" | "details" | "success"

export default function Home() {
  const [step, setStep] = useState<AppStep>("start")
  const [palletData, setPalletData] = useState<PalletData | null>(null)
  const [nuevaUbicacion, setNuevaUbicacion] = useState("")

  const handleScanComplete = (data: PalletData) => {
    setPalletData(data)
    setStep("details")
  }

  const handleRelocationComplete = (ubicacion: string) => {
    setNuevaUbicacion(ubicacion)
    setStep("success")
  }

  const handleReset = () => {
    setStep("start")
    setPalletData(null)
    setNuevaUbicacion("")
  }

  const handleNewRelocation = () => {
    setStep("scan")
    setPalletData(null)
    setNuevaUbicacion("")
  }

  return (
    <main className="min-h-screen bg-background">
      {step === "start" && <StartScreen onStart={() => setStep("scan")} />}
      {step === "scan" && <ScanPallet onScanComplete={handleScanComplete} onBack={() => setStep("start")} />}
      {step === "details" && palletData && (
        <PalletDetails pallet={palletData} onComplete={handleRelocationComplete} onBack={() => setStep("scan")} />
      )}
      {step === "success" && palletData && (
        <SuccessScreen
          pallet={palletData}
          nuevaUbicacion={nuevaUbicacion}
          onNewRelocation={handleNewRelocation}
          onFinish={handleReset}
        />
      )}
    </main>
  )
}
