"use client"

import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react"

// Default game logos - can be overridden by admin
const defaultGameLogos: Record<string, string> = {
  "Quiniela": "",
  "Quini 6": "",
  "Loto Plus": "",
  "Poceada Federal": "",
  "Tómbola": "",
  "Brinco": "",
  "Telekino": "",
  "Lotería Santa Fe": "",
  "Lotería Córdoba": "",
}

interface LogoContextType {
  companyLogo: string
  setCompanyLogo: (logo: string) => void
  gameLogos: Record<string, string>
  setGameLogo: (game: string, logo: string) => void
  clearCompanyLogo: () => void
  clearGameLogo: (game: string) => void
}

const LogoContext = createContext<LogoContextType | undefined>(undefined)

const COMPANY_LOGO_KEY = "lottery-company-logo"
const GAME_LOGOS_KEY = "lottery-game-logos"

export function LogoProvider({ children }: { children: ReactNode }) {
  const [companyLogo, setCompanyLogoState] = useState<string>("")
  const [gameLogos, setGameLogosState] = useState<Record<string, string>>(defaultGameLogos)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedCompanyLogo = localStorage.getItem(COMPANY_LOGO_KEY)
      if (savedCompanyLogo) {
        setCompanyLogoState(savedCompanyLogo)
      }

      const savedGameLogos = localStorage.getItem(GAME_LOGOS_KEY)
      if (savedGameLogos) {
        setGameLogosState({ ...defaultGameLogos, ...JSON.parse(savedGameLogos) })
      }
    } catch (e) {
      console.error("Failed to load logos from localStorage", e)
    }
  }, [])

  const setCompanyLogo = (logo: string) => {
    setCompanyLogoState(logo)
    try {
      localStorage.setItem(COMPANY_LOGO_KEY, logo)
    } catch (e) {
      console.error("Failed to save company logo", e)
    }
  }

  const clearCompanyLogo = () => {
    setCompanyLogoState("")
    try {
      localStorage.removeItem(COMPANY_LOGO_KEY)
    } catch (e) {
      console.error("Failed to clear company logo", e)
    }
  }

  const setGameLogo = (game: string, logo: string) => {
    const newGameLogos = { ...gameLogos, [game]: logo }
    setGameLogosState(newGameLogos)
    try {
      localStorage.setItem(GAME_LOGOS_KEY, JSON.stringify(newGameLogos))
    } catch (e) {
      console.error("Failed to save game logo", e)
    }
  }

  const clearGameLogo = (game: string) => {
    const newGameLogos = { ...gameLogos, [game]: "" }
    setGameLogosState(newGameLogos)
    try {
      localStorage.setItem(GAME_LOGOS_KEY, JSON.stringify(newGameLogos))
    } catch (e) {
      console.error("Failed to clear game logo", e)
    }
  }

  return (
    <LogoContext.Provider
      value={{
        companyLogo,
        setCompanyLogo,
        gameLogos,
        setGameLogo,
        clearCompanyLogo,
        clearGameLogo,
      }}
    >
      {children}
    </LogoContext.Provider>
  )
}

export function useLogos() {
  const context = useContext(LogoContext)
  if (context === undefined) {
    throw new Error("useLogos must be used within a LogoProvider")
  }
  return context
}
