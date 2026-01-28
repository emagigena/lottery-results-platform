interface ResultNumber {
  position: number
  number: string
}

interface TVResultsTableProps {
  region: string
  numbers: ResultNumber[]
}

export function TVResultsTable({ region, numbers }: TVResultsTableProps) {
  const leftColumn = numbers.slice(0, 10)
  const rightColumn = numbers.slice(10, 20)

  return (
    <div className="flex h-full flex-col rounded-lg border-2 border-border bg-card">
      {/* Region Header */}
      <div className="border-b-2 border-border bg-secondary px-6 py-4">
        <h3 className="text-center text-3xl font-bold tracking-tight text-foreground 2xl:text-4xl">
          {region}
        </h3>
      </div>

      {/* Numbers Grid */}
      <div className="flex flex-1 divide-x-2 divide-border">
        {/* Left Column */}
        <div className="flex-1 px-4 py-3">
          {leftColumn.map((item) => (
            <div
              key={item.position}
              className="flex items-center justify-between border-b border-border/40 py-1.5 last:border-0"
            >
              <span className="text-xl font-semibold text-muted-foreground 2xl:text-2xl">
                {item.position}°
              </span>
              <span className="font-mono text-3xl font-bold tabular-nums text-foreground 2xl:text-4xl">
                {item.number}
              </span>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="flex-1 px-4 py-3">
          {rightColumn.map((item) => (
            <div
              key={item.position}
              className="flex items-center justify-between border-b border-border/40 py-1.5 last:border-0"
            >
              <span className="text-xl font-semibold text-muted-foreground 2xl:text-2xl">
                {item.position}°
              </span>
              <span className="font-mono text-3xl font-bold tabular-nums text-foreground 2xl:text-4xl">
                {item.number}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
