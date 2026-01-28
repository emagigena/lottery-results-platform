"use client"

import React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { ResultForm, type LotteryResult } from "@/components/admin/result-form"
import { ResultsList } from "@/components/admin/results-list"
import { AdminLogin } from "@/components/admin/admin-login"
import { GameLogosManager } from "@/components/admin/game-logos-manager"
import { ThemeToggle } from "@/components/theme-toggle"
import { useLogos } from "@/components/logo-provider"

// Sample initial data for demonstration
const initialResults: LotteryResult[] = [
  {
    id: "1",
    gameType: "Quiniela",
    date: "2026-01-28",
    drawType: "Matutina",
    region: "Nacional",
    position: 1,
    resultNumber: "4523",
  },
  {
    id: "2",
    gameType: "Quiniela",
    date: "2026-01-28",
    drawType: "Matutina",
    region: "Nacional",
    position: 2,
    resultNumber: "8901",
  },
  {
    id: "3",
    gameType: "Quini 6",
    date: "2026-01-28",
    drawType: "Nocturna",
    region: "Nacional",
    position: 1,
    resultNumber: "7234",
  },
]

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [results, setResults] = useState<LotteryResult[]>(initialResults)
  const [editingResult, setEditingResult] = useState<LotteryResult | null>(null)
  const { companyLogo, setCompanyLogo, clearCompanyLogo } = useLogos()
  const logoInputRef = useRef<HTMLInputElement>(null)

  // Check login state on mount
  useEffect(() => {
    const loggedIn = sessionStorage.getItem("adminLoggedIn") === "true"
    setIsLoggedIn(loggedIn)
    setIsLoading(false)
  }, [])

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    sessionStorage.removeItem("adminLoggedIn")
    setIsLoggedIn(false)
  }

  const handleSubmit = (newResult: Omit<LotteryResult, "id">) => {
    if (editingResult) {
      setResults((prev) =>
        prev.map((r) =>
          r.id === editingResult.id ? { ...newResult, id: editingResult.id } : r
        )
      )
      setEditingResult(null)
    } else {
      const result: LotteryResult = {
        ...newResult,
        id: Date.now().toString(),
      }
      setResults((prev) => [result, ...prev])
    }
  }

  const handleEdit = (result: LotteryResult) => {
    setEditingResult(result)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleDelete = (id: string) => {
    setResults((prev) => prev.filter((r) => r.id !== id))
  }

  const handleCancelEdit = () => {
    setEditingResult(null)
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setCompanyLogo(base64)
      }
      reader.readAsDataURL(file)
    }
  }

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-lg text-muted-foreground">Cargando...</div>
      </div>
    )
  }

  // Show login if not authenticated
  if (!isLoggedIn) {
    return <AdminLogin onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Logo */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-[1800px] px-6 py-4 lg:px-12">
          {/* Top row: Logo, title, actions */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-4">
              {/* Logo - Clickable to upload */}
              <div className="group relative">
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="flex h-14 w-28 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-secondary transition-colors hover:border-accent hover:bg-secondary/80 lg:h-16 lg:w-32"
                  title="Haga clic para cambiar el logo"
                >
                  {companyLogo ? (
                    <Image
                      src={companyLogo || "/placeholder.svg"}
                      alt="Logo Empresa"
                      width={120}
                      height={56}
                      className="h-auto max-h-12 w-auto max-w-24 object-contain lg:max-h-14 lg:max-w-28"
                      unoptimized
                    />
                  ) : (
                    <span className="text-xs text-muted-foreground text-center">
                      Subir Logo
                    </span>
                  )}
                </button>
                {companyLogo && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      clearCompanyLogo()
                    }}
                    className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-destructive-foreground text-sm font-bold opacity-0 transition-opacity group-hover:opacity-100"
                    title="Eliminar logo"
                  >
                    x
                  </button>
                )}
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground lg:text-2xl xl:text-3xl">
                  Panel de Administración
                </h1>
                <p className="text-sm text-muted-foreground lg:text-base">
                  Carga manual de resultados
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link
                href="/"
                className="flex h-10 items-center rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary lg:h-12 lg:px-6 lg:text-base"
              >
                Inicio
              </Link>
              <button
                onClick={handleLogout}
                className="flex h-10 items-center rounded-lg bg-destructive px-4 text-sm font-medium text-destructive-foreground transition-colors hover:bg-destructive/90 lg:h-12 lg:px-6 lg:text-base"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1800px] px-6 py-8 lg:px-12 lg:py-12">
        {/* Form Section */}
        <section className="mb-12">
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-xl font-bold text-foreground lg:text-2xl">
              {editingResult ? "Editar Resultado" : "Nuevo Resultado"}
            </h2>
            {editingResult && (
              <span className="rounded bg-accent/20 px-3 py-1 text-sm font-medium text-accent">
                Editando ID: {editingResult.id}
              </span>
            )}
          </div>
          <div className="rounded-lg border border-border bg-card p-6 lg:p-8">
            <ResultForm
              onSubmit={handleSubmit}
              editingResult={editingResult}
              onCancelEdit={handleCancelEdit}
            />
          </div>
        </section>

        {/* Results List Section */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground lg:text-2xl">
              Resultados Cargados
            </h2>
            <span className="text-lg text-muted-foreground">
              {results.length} {results.length === 1 ? "resultado" : "resultados"}
            </span>
          </div>
          <ResultsList
            results={results}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  )
}
