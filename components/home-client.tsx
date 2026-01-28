'use client'

import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { GameCard } from "@/components/game-card"

const games = [
  {
    name: "Quiniela",
    href: "/quiniela",
    description: "Nacional, Provincia, Santa Fe, Córdoba",
    variant: "featured" as const,
  },
  {
    name: "Quini 6",
    href: "/quini-6",
    description: "Sorteos Miércoles y Domingo",
    variant: "featured" as const,
  },
  {
    name: "Loto Plus",
    href: "/loto-plus",
    description: "Sorteos Miércoles y Sábado",
  },
  {
    name: "Poceada Federal",
    href: "/poceada-federal",
    description: "Lotería Federal Argentina",
  },
  {
    name: "Tómbola",
    href: "/tombola",
    description: "Sorteos diarios",
  },
  {
    name: "Brinco",
    href: "/brinco",
    description: "Sorteos Martes y Viernes",
  },
  {
    name: "Telekino",
    href: "/telekino",
    description: "Sorteos Domingo",
  },
  {
    name: "Lotería Santa Fe",
    href: "/loteria-santa-fe",
    description: "Lotería Provincial",
  },
  {
    name: "Lotería Córdoba",
    href: "/loteria-cordoba",
    description: "Lotería Provincial",
  },
]

export default function HomeClient() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1 px-4 py-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[1800px]">

          {/* Quick Access */}
          <div className="mb-8 grid gap-4 md:grid-cols-2 lg:mb-10">
            <Link href="/pantalla" className="flex items-center justify-between rounded-lg border-2 border-accent/50 bg-accent/10 px-6 py-4 hover:bg-accent/20">
              <div>
                <h2 className="text-xl font-bold">Modo Pantalla</h2>
                <p className="text-muted-foreground">Vista optimizada para TV</p>
              </div>
              <span className="text-3xl text-accent">→</span>
            </Link>

            <Link href="/admin" className="flex items-center justify-between rounded-lg border bg-card px-6 py-4 hover:bg-secondary">
              <div>
                <h2 className="text-xl font-bold">Administración</h2>
                <p className="text-muted-foreground">Cargar resultados</p>
              </div>
              <span className="text-3xl text-muted-foreground">→</span>
            </Link>
          </div>

          {/* Title */}
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-bold">Seleccione un Juego</h1>
            <p className="mt-2 text-muted-foreground">Consulte los resultados oficiales</p>
          </div>

          {/* Featured */}
          <div className="mb-8 grid gap-4 md:grid-cols-2">
            {games.filter(g => g.variant === "featured").map(game => (
              <GameCard key={game.name} {...game} />
            ))}
          </div>

          {/* Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {games.filter(g => g.variant !== "featured").map(game => (
              <GameCard key={game.name} {...game} />
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}
