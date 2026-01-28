"use client"

import { useEffect, useState } from "react"
import { TVResultsTable } from "@/components/tv-results-table"

// Sample data - in production this would come from an API
const regionsData = [
  {
    region: "Buenos Aires",
    numbers: [
      { position: 1, number: "7842" },
      { position: 2, number: "3156" },
      { position: 3, number: "9087" },
      { position: 4, number: "4523" },
      { position: 5, number: "6789" },
      { position: 6, number: "1234" },
      { position: 7, number: "8901" },
      { position: 8, number: "5678" },
      { position: 9, number: "2345" },
      { position: 10, number: "9012" },
      { position: 11, number: "3478" },
      { position: 12, number: "6012" },
      { position: 13, number: "8945" },
      { position: 14, number: "1567" },
      { position: 15, number: "4290" },
      { position: 16, number: "7823" },
      { position: 17, number: "0156" },
      { position: 18, number: "3489" },
      { position: 19, number: "6712" },
      { position: 20, number: "9045" },
    ],
  },
  {
    region: "Santa Fe",
    numbers: [
      { position: 1, number: "2156" },
      { position: 2, number: "8734" },
      { position: 3, number: "4501" },
      { position: 4, number: "9823" },
      { position: 5, number: "3167" },
      { position: 6, number: "7490" },
      { position: 7, number: "0823" },
      { position: 8, number: "5156" },
      { position: 9, number: "2489" },
      { position: 10, number: "6712" },
      { position: 11, number: "1045" },
      { position: 12, number: "4378" },
      { position: 13, number: "7601" },
      { position: 14, number: "0934" },
      { position: 15, number: "3267" },
      { position: 16, number: "5590" },
      { position: 17, number: "8823" },
      { position: 18, number: "1156" },
      { position: 19, number: "4489" },
      { position: 20, number: "7712" },
    ],
  },
  {
    region: "Córdoba",
    numbers: [
      { position: 1, number: "5623" },
      { position: 2, number: "1890" },
      { position: 3, number: "7234" },
      { position: 4, number: "3567" },
      { position: 5, number: "9801" },
      { position: 6, number: "4134" },
      { position: 7, number: "6467" },
      { position: 8, number: "2790" },
      { position: 9, number: "8023" },
      { position: 10, number: "0356" },
      { position: 11, number: "5689" },
      { position: 12, number: "1912" },
      { position: 13, number: "7245" },
      { position: 14, number: "3578" },
      { position: 15, number: "9801" },
      { position: 16, number: "4134" },
      { position: 17, number: "6467" },
      { position: 18, number: "2790" },
      { position: 19, number: "8023" },
      { position: 20, number: "0356" },
    ],
  },
  {
    region: "Entre Ríos",
    numbers: [
      { position: 1, number: "4189" },
      { position: 2, number: "7523" },
      { position: 3, number: "0856" },
      { position: 4, number: "2190" },
      { position: 5, number: "5423" },
      { position: 6, number: "8756" },
      { position: 7, number: "1089" },
      { position: 8, number: "3412" },
      { position: 9, number: "6745" },
      { position: 10, number: "9078" },
      { position: 11, number: "2301" },
      { position: 12, number: "5634" },
      { position: 13, number: "8967" },
      { position: 14, number: "1290" },
      { position: 15, number: "4523" },
      { position: 16, number: "7856" },
      { position: 17, number: "0189" },
      { position: 18, number: "3412" },
      { position: 19, number: "6745" },
      { position: 20, number: "9078" },
    ],
  },
  {
    region: "Mendoza",
    numbers: [
      { position: 1, number: "8345" },
      { position: 2, number: "1678" },
      { position: 3, number: "4901" },
      { position: 4, number: "7234" },
      { position: 5, number: "0567" },
      { position: 6, number: "2890" },
      { position: 7, number: "5123" },
      { position: 8, number: "8456" },
      { position: 9, number: "1789" },
      { position: 10, number: "4012" },
      { position: 11, number: "6345" },
      { position: 12, number: "9678" },
      { position: 13, number: "2901" },
      { position: 14, number: "5234" },
      { position: 15, number: "7567" },
      { position: 16, number: "0890" },
      { position: 17, number: "3123" },
      { position: 18, number: "5456" },
      { position: 19, number: "8789" },
      { position: 20, number: "1012" },
    ],
  },
  {
    region: "Montevideo",
    numbers: [
      { position: 1, number: "6712" },
      { position: 2, number: "9045" },
      { position: 3, number: "2378" },
      { position: 4, number: "5601" },
      { position: 5, number: "8934" },
      { position: 6, number: "1267" },
      { position: 7, number: "3590" },
      { position: 8, number: "6823" },
      { position: 9, number: "0156" },
      { position: 10, number: "3489" },
      { position: 11, number: "5712" },
      { position: 12, number: "8045" },
      { position: 13, number: "1378" },
      { position: 14, number: "4601" },
      { position: 15, number: "6934" },
      { position: 16, number: "9267" },
      { position: 17, number: "2590" },
      { position: 18, number: "4823" },
      { position: 19, number: "7156" },
      { position: 20, number: "0489" },
    ],
  },
]

function formatDate(date: Date) {
  const days = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
  const dayName = days[date.getDay()]
  const day = date.getDate().toString().padStart(2, "0")
  const month = (date.getMonth() + 1).toString().padStart(2, "0")
  const year = date.getFullYear()
  return `${dayName} ${day}/${month}/${year}`
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
}

export default function ScreenModePage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const currentHour = currentTime.getHours()
  let drawType = "Nocturna"
  if (currentHour < 14) {
    drawType = "Matutina"
  } else if (currentHour < 18) {
    drawType = "Vespertina"
  }

  return (
    <div className="flex min-h-screen flex-col bg-background p-6 2xl:p-8">
      {/* Header - Fixed at top */}
      <header className="mb-6 flex items-center justify-between border-b-2 border-border pb-6 2xl:mb-8 2xl:pb-8">
        {/* Left: Title and Draw Type */}
        <div className="flex items-center gap-6 2xl:gap-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground 2xl:text-5xl">
            QUINIELA
          </h1>
          <div className="flex items-center gap-3">
            <span
              className={`rounded-md px-4 py-2 text-2xl font-bold 2xl:px-5 2xl:py-2.5 2xl:text-3xl ${
                drawType === "Matutina"
                  ? "bg-amber-500/20 text-amber-400"
                  : drawType === "Vespertina"
                    ? "bg-orange-500/20 text-orange-400"
                    : "bg-indigo-500/20 text-indigo-400"
              }`}
            >
              {drawType.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Center: Date */}
        <div className="text-center">
          <p className="text-3xl font-semibold text-foreground 2xl:text-4xl">
            {formatDate(currentTime)}
          </p>
        </div>

        {/* Right: Clock */}
        <div className="text-right">
          <p className="font-mono text-5xl font-bold tabular-nums text-accent 2xl:text-6xl">
            {formatTime(currentTime)}
          </p>
        </div>
      </header>

      {/* Results Grid - Takes remaining space */}
      <main className="grid flex-1 grid-cols-2 gap-4 lg:grid-cols-3 2xl:gap-6">
        {regionsData.map((regionData) => (
          <TVResultsTable
            key={regionData.region}
            region={regionData.region}
            numbers={regionData.numbers}
          />
        ))}
      </main>

      {/* Footer Status Bar */}
      <footer className="mt-6 flex items-center justify-between border-t-2 border-border pt-4 2xl:mt-8 2xl:pt-6">
        <p className="text-lg text-muted-foreground 2xl:text-xl">
          Resultados oficiales - Actualización automática
        </p>
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 rounded-full bg-green-500 2xl:h-4 2xl:w-4" />
          <span className="text-lg font-medium text-green-500 2xl:text-xl">EN VIVO</span>
        </div>
      </footer>
    </div>
  )
}
