'use client'

import { ThemeProvider } from '@/components/theme-provider'
import { LogoProvider } from '@/components/logo-provider'

export default function Providers({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <LogoProvider>
        {children}
      </LogoProvider>
    </ThemeProvider>
  )
}
