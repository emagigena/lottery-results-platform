interface DrawTypeHeaderProps {
  date: string
  dayName: string
  drawType: "Matutina" | "Vespertina" | "Nocturna"
  drawTime: string
}

export function DrawTypeHeader({ date, dayName, drawType, drawTime }: DrawTypeHeaderProps) {
  const getDrawTypeColor = (type: string) => {
    switch (type) {
      case "Matutina":
        return "bg-amber-600/20 text-amber-400 border-amber-500/50"
      case "Vespertina":
        return "bg-orange-600/20 text-orange-400 border-orange-500/50"
      case "Nocturna":
        return "bg-indigo-600/20 text-indigo-400 border-indigo-500/50"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <div className="flex flex-col gap-4 rounded-lg border-2 border-border bg-card p-4 lg:flex-row lg:items-center lg:justify-between lg:p-6">
      {/* Date */}
      <div className="flex flex-col gap-1">
        <span className="text-lg font-medium text-muted-foreground lg:text-xl">Fecha del Sorteo</span>
        <span className="text-2xl font-bold tracking-tight text-foreground lg:text-4xl xl:text-5xl">
          {dayName} {date}
        </span>
      </div>

      {/* Draw Type */}
      <div className="flex items-center gap-4 lg:gap-6">
        <div
          className={`rounded-lg border-2 px-4 py-2 lg:px-6 lg:py-3 ${getDrawTypeColor(drawType)}`}
        >
          <span className="text-xl font-bold tracking-wide lg:text-3xl xl:text-4xl">{drawType}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-base font-medium text-muted-foreground lg:text-lg">Hora</span>
          <span className="font-mono text-2xl font-bold tabular-nums text-foreground lg:text-4xl">
            {drawTime}
          </span>
        </div>
      </div>
    </div>
  )
}
