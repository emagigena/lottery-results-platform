"use client"

import React from "react"

import { useRef } from "react"
import Image from "next/image"
import { useLogos } from "@/components/logo-provider"

const gameNames = [
  "Quiniela",
  "Quini 6",
  "Loto Plus",
  "Poceada Federal",
  "Tómbola",
  "Brinco",
  "Telekino",
  "Lotería Santa Fe",
  "Lotería Córdoba",
]

export function GameLogosManager() {
  const { gameLogos, setGameLogo, clearGameLogo } = useLogos()
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  const handleLogoUpload = (gameName: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setGameLogo(gameName, base64)
      }
      reader.readAsDataURL(file)
    }
    // Reset input to allow re-uploading the same file
    e.target.value = ""
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6 lg:p-8">
      <h3 className="mb-6 text-lg font-bold text-foreground lg:text-xl">
        Logos de Juegos
      </h3>
      <p className="mb-6 text-sm text-muted-foreground lg:text-base">
        Haga clic en un juego para asignar o cambiar su logo. Los logos se mostrarán en los resultados.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gameNames.map((gameName) => {
          const logoSrc = gameLogos[gameName] || ""
          return (
            <div key={gameName} className="group relative">
              <input
                ref={(el) => { fileInputRefs.current[gameName] = el }}
                type="file"
                accept="image/*"
                onChange={(e) => handleLogoUpload(gameName, e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRefs.current[gameName]?.click()}
                className="flex w-full items-center gap-4 rounded-lg border border-border bg-secondary p-4 transition-colors hover:border-accent hover:bg-secondary/80"
              >
                <div className="flex h-12 w-16 flex-shrink-0 items-center justify-center rounded border border-border bg-background">
                  {logoSrc ? (
                    <Image
                      src={logoSrc || "/placeholder.svg"}
                      alt={gameName}
                      width={56}
                      height={40}
                      className="h-auto max-h-10 w-auto max-w-14 object-contain"
                      unoptimized
                    />
                  ) : (
                    <span className="text-xs text-muted-foreground">Logo</span>
                  )}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-foreground">{gameName}</p>
                  <p className="text-xs text-muted-foreground">
                    {logoSrc ? "Clic para cambiar" : "Clic para agregar logo"}
                  </p>
                </div>
              </button>
              {logoSrc && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    clearGameLogo(gameName)
                  }}
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-destructive-foreground text-sm font-bold opacity-0 transition-opacity group-hover:opacity-100"
                  title="Eliminar logo"
                >
                  x
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
