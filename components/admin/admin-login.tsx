"use client"

import React from "react"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Hardcoded credentials - frontend only access gate
const ADMIN_USERNAME = "admin"
const ADMIN_PASSWORD = "loteria2026"

interface AdminLoginProps {
  onLogin: () => void
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      // Store login state in sessionStorage (cleared when browser closes)
      sessionStorage.setItem("adminLoggedIn", "true")
      onLogin()
    } else {
      setError("Usuario o contraseña incorrectos")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="rounded-lg border border-border bg-card p-8">
          {/* Logo Placeholder */}
          <div className="mb-8 flex justify-center">
            <div className="flex h-24 w-48 items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary">
              <Image
                src="/images/company-logo.png"
                alt="Logo Administración"
                width={160}
                height={80}
                className="h-auto max-h-20 w-auto max-w-40 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                  const parent = e.currentTarget.parentElement
                  if (parent && !parent.querySelector("span")) {
                    const span = document.createElement("span")
                    span.className = "text-sm text-muted-foreground"
                    span.textContent = "Logo Empresa"
                    parent.appendChild(span)
                  }
                }}
              />
            </div>
          </div>

          <h1 className="mb-2 text-center text-2xl font-bold text-foreground">
            Panel de Administración
          </h1>
          <p className="mb-8 text-center text-muted-foreground">
            Ingrese sus credenciales para continuar
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-base">
                Usuario
              </Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingrese su usuario"
                className="h-12 text-base"
                autoComplete="username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-base">
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingrese su contraseña"
                className="h-12 text-base"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="rounded-lg bg-destructive/10 px-4 py-3 text-center text-sm font-medium text-destructive">
                {error}
              </div>
            )}

            <Button type="submit" size="lg" className="h-12 w-full text-base">
              Ingresar
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Acceso restringido a operadores autorizados
          </p>
        </div>
      </div>
    </div>
  )
}
