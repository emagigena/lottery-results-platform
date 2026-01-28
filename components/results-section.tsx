import React from "react"
interface ResultsSectionProps {
  title: string
  children: React.ReactNode
}

export function ResultsSection({ title, children }: ResultsSectionProps) {
  return (
    <section className="space-y-4 lg:space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-foreground lg:text-2xl">{title}</h2>
        <div className="h-px flex-1 bg-border" />
      </div>
      {children}
    </section>
  )
}
