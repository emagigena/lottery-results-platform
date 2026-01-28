"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { useLogos } from "@/components/logo-provider"

export function Header() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null)
  const { companyLogo } = useLogos()

  useEffect(() => {
    setCurrentTime(new Date())
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-AR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-AR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  return (
    <header className="border-b border-border bg-card px-6 py-4 lg:px-12 lg:py-6">
      <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
        <div className="flex items-center gap-4">
          {/* Logo - Dynamic from context */}
          <div className="flex h-12 w-24 items-center justify-center rounded-lg border border-border bg-secondary lg:h-14 lg:w-28">
            {companyLogo ? (
              <Image
                src={companyLogo || "/placeholder.svg"}
                alt="Logo"
                width={100}
                height={48}
                className="h-auto max-h-10 w-auto max-w-20 object-contain lg:max-h-12 lg:max-w-24"
                unoptimized
              />
            ) : (
              <span className="text-xl font-bold text-accent lg:text-2xl">L</span>
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
              Resultados Oficiales
            </h1>
            <p className="text-base text-muted-foreground lg:text-lg">Lotería y Quiniela</p>
          </div>
        </div>
        <div className="flex items-center gap-4 lg:gap-6">
          <ThemeToggle />
          <div className="text-center lg:text-right">
            {currentTime && (
              <>
                <p className="text-base font-medium capitalize text-foreground lg:text-lg">
                  {formatDate(currentTime)}
                </p>
                <p className="font-mono text-xl font-bold tabular-nums text-accent lg:text-3xl">
                  {formatTime(currentTime)}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
