"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { LotteryResult } from "./result-form"
import { useLogos } from "@/components/logo-provider"

interface ResultsListProps {
  results: LotteryResult[]
  onEdit: (result: LotteryResult) => void
  onDelete: (id: string) => void
}

function formatDate(dateString: string): string {
  const date = new Date(dateString + "T00:00:00")
  return date.toLocaleDateString("es-AR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

export function ResultsList({ results, onEdit, onDelete }: ResultsListProps) {
  const { gameLogos } = useLogos(); // Declare the gameLogos variable

  if (results.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-12 text-center">
        <p className="text-xl text-muted-foreground">
          No hay resultados cargados
        </p>
        <p className="mt-2 text-muted-foreground">
          Use el formulario para agregar nuevos resultados
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-base lg:text-lg">Juego</TableHead>
            <TableHead className="text-base lg:text-lg">Fecha</TableHead>
            <TableHead className="text-base lg:text-lg">Sorteo</TableHead>
            <TableHead className="text-base lg:text-lg">Región</TableHead>
            <TableHead className="text-center text-base lg:text-lg">Pos.</TableHead>
            <TableHead className="text-center text-base lg:text-lg">Número</TableHead>
            <TableHead className="text-right text-base lg:text-lg">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {results.map((result) => (
            <TableRow key={result.id}>
              <TableCell className="text-base font-medium lg:text-lg">
                <span className="flex items-center gap-3">
                  <span className="flex h-8 w-10 flex-shrink-0 items-center justify-center rounded border border-border bg-secondary">
                    {gameLogos[result.gameType] ? (
                      <Image
                        src={gameLogos[result.gameType] || "/placeholder.svg"}
                        alt={result.gameType}
                        width={32}
                        height={24}
                        className="h-5 w-auto object-contain"
                        unoptimized
                      />
                    ) : (
                      <span className="text-xs font-bold text-muted-foreground">
                        {result.gameType.charAt(0)}
                      </span>
                    )}
                  </span>
                  <span>{result.gameType}</span>
                </span>
              </TableCell>
              <TableCell className="text-base lg:text-lg">
                {formatDate(result.date)}
              </TableCell>
              <TableCell className="text-base lg:text-lg">
                <span
                  className={`inline-block rounded px-2 py-1 text-sm font-medium ${
                    result.drawType === "Matutina"
                      ? "bg-amber-500/20 text-amber-400"
                      : result.drawType === "Vespertina"
                        ? "bg-orange-500/20 text-orange-400"
                        : "bg-indigo-500/20 text-indigo-400"
                  }`}
                >
                  {result.drawType}
                </span>
              </TableCell>
              <TableCell className="text-base lg:text-lg">
                {result.region}
              </TableCell>
              <TableCell className="text-center font-mono text-lg font-bold lg:text-xl">
                {result.position}º
              </TableCell>
              <TableCell className="text-center font-mono text-xl font-bold text-accent lg:text-2xl">
                {result.resultNumber}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(result)}
                    className="h-10 px-4 text-sm lg:h-11 lg:px-5 lg:text-base"
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(result.id)}
                    className="h-10 px-4 text-sm lg:h-11 lg:px-5 lg:text-base"
                  >
                    Eliminar
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
