"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useLogos } from "@/components/logo-provider"

export interface LotteryResult {
  id: string
  gameType: string
  date: string
  drawType: string
  region: string
  position: number
  resultNumber: string
}

interface ResultFormProps {
  onSubmit: (result: Omit<LotteryResult, "id">) => void
  editingResult?: LotteryResult | null
  onCancelEdit?: () => void
}

// Game types with optional logo paths - logos are easy to replace
const gameTypesData = [
  { name: "Quiniela", logo: "/images/games/quiniela.png" },
  { name: "Quini 6", logo: "/images/games/quini6.png" },
  { name: "Loto Plus", logo: "/images/games/lotoplus.png" },
  { name: "Poceada Federal", logo: "/images/games/poceada.png" },
  { name: "Tómbola", logo: "/images/games/tombola.png" },
  { name: "Brinco", logo: "/images/games/brinco.png" },
  { name: "Telekino", logo: "/images/games/telekino.png" },
  { name: "Lotería Santa Fe", logo: "/images/games/santafe.png" },
  { name: "Lotería Córdoba", logo: "/images/games/cordoba.png" },
]

const gameTypes = gameTypesData.map((g) => g.name)

const drawTypes = ["Matutina", "Vespertina", "Nocturna"]

const regions = [
  "Nacional",
  "Buenos Aires",
  "Santa Fe",
  "Córdoba",
  "Entre Ríos",
  "Mendoza",
  "Corrientes",
  "Montevideo",
]

const positions = Array.from({ length: 20 }, (_, i) => i + 1)

export function ResultForm({ onSubmit, editingResult, onCancelEdit }: ResultFormProps) {
  const [gameType, setGameType] = useState(editingResult?.gameType || "")
  const [date, setDate] = useState(editingResult?.date || new Date().toISOString().split("T")[0])
  const [drawType, setDrawType] = useState(editingResult?.drawType || "")
  const [region, setRegion] = useState(editingResult?.region || "")
  const [position, setPosition] = useState(editingResult?.position?.toString() || "")
  const [resultNumber, setResultNumber] = useState(editingResult?.resultNumber || "")
  
  const resultInputRef = useRef<HTMLInputElement>(null)
  const { gameLogos } = useLogos()

  // Update form when editing result changes
  useEffect(() => {
    if (editingResult) {
      setGameType(editingResult.gameType)
      setDate(editingResult.date)
      setDrawType(editingResult.drawType)
      setRegion(editingResult.region)
      setPosition(editingResult.position.toString())
      setResultNumber(editingResult.resultNumber)
    }
  }, [editingResult])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!gameType || !date || !drawType || !region || !position || !resultNumber) {
      return
    }

    onSubmit({
      gameType,
      date,
      drawType,
      region,
      position: parseInt(position),
      resultNumber,
    })

    // Reset only position and result for fast repetitive entry
    setPosition("")
    setResultNumber("")
    
    // Focus back to position for next entry
    setTimeout(() => {
      resultInputRef.current?.focus()
    }, 100)
  }

  const handleClear = () => {
    setGameType("")
    setDate(new Date().toISOString().split("T")[0])
    setDrawType("")
    setRegion("")
    setPosition("")
    setResultNumber("")
    onCancelEdit?.()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Game Type */}
        <div className="space-y-2">
          <Label htmlFor="gameType" className="text-base lg:text-lg">
            Juego
          </Label>
          <Select value={gameType} onValueChange={setGameType}>
            <SelectTrigger className="h-12 w-full text-base lg:h-14 lg:text-lg">
              <SelectValue placeholder="Seleccionar juego" />
            </SelectTrigger>
            <SelectContent>
              {gameTypesData.map((game) => {
                const logoSrc = gameLogos[game.name] || ""
                return (
                  <SelectItem key={game.name} value={game.name} className="text-base lg:text-lg">
                    <span className="flex items-center gap-3">
                      <span className="flex h-6 w-8 flex-shrink-0 items-center justify-center rounded border border-border bg-secondary">
                        {logoSrc ? (
                          <Image
                            src={logoSrc || "/placeholder.svg"}
                            alt={game.name}
                            width={28}
                            height={20}
                            className="h-4 w-auto object-contain"
                            unoptimized
                          />
                        ) : (
                          <span className="text-xs text-muted-foreground">{game.name.charAt(0)}</span>
                        )}
                      </span>
                      <span>{game.name}</span>
                    </span>
                  </SelectItem>
                )
              })}
            </SelectContent>
          </Select>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <Label htmlFor="date" className="text-base lg:text-lg">
            Fecha
          </Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-12 text-base lg:h-14 lg:text-lg"
          />
        </div>

        {/* Draw Type */}
        <div className="space-y-2">
          <Label htmlFor="drawType" className="text-base lg:text-lg">
            Sorteo
          </Label>
          <Select value={drawType} onValueChange={setDrawType}>
            <SelectTrigger className="h-12 w-full text-base lg:h-14 lg:text-lg">
              <SelectValue placeholder="Seleccionar sorteo" />
            </SelectTrigger>
            <SelectContent>
              {drawTypes.map((type) => (
                <SelectItem key={type} value={type} className="text-base lg:text-lg">
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Region */}
        <div className="space-y-2">
          <Label htmlFor="region" className="text-base lg:text-lg">
            Provincia / Región
          </Label>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="h-12 w-full text-base lg:h-14 lg:text-lg">
              <SelectValue placeholder="Seleccionar región" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((reg) => (
                <SelectItem key={reg} value={reg} className="text-base lg:text-lg">
                  {reg}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Position */}
        <div className="space-y-2">
          <Label htmlFor="position" className="text-base lg:text-lg">
            Posición (1-20)
          </Label>
          <Select value={position} onValueChange={setPosition}>
            <SelectTrigger className="h-12 w-full text-base lg:h-14 lg:text-lg">
              <SelectValue placeholder="Seleccionar posición" />
            </SelectTrigger>
            <SelectContent>
              {positions.map((pos) => (
                <SelectItem key={pos} value={pos.toString()} className="text-base lg:text-lg">
                  {pos}º
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Result Number */}
        <div className="space-y-2">
          <Label htmlFor="resultNumber" className="text-base lg:text-lg">
            Número Resultado
          </Label>
          <Input
            ref={resultInputRef}
            id="resultNumber"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={5}
            value={resultNumber}
            onChange={(e) => setResultNumber(e.target.value.replace(/\D/g, ""))}
            placeholder="Ej: 1234"
            className="h-12 font-mono text-xl lg:h-14 lg:text-2xl"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4">
        <Button 
          type="submit" 
          size="lg" 
          className="h-12 px-8 text-base lg:h-14 lg:px-12 lg:text-lg"
        >
          {editingResult ? "Actualizar Resultado" : "Guardar Resultado"}
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          size="lg"
          onClick={handleClear}
          className="h-12 px-8 text-base lg:h-14 lg:px-12 lg:text-lg bg-transparent"
        >
          {editingResult ? "Cancelar Edición" : "Limpiar Formulario"}
        </Button>
      </div>
    </form>
  )
}
