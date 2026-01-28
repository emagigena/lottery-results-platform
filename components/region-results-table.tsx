import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ResultNumber {
  position: number
  number: string
}

interface RegionResultsTableProps {
  region: string
  numbers: ResultNumber[]
  isLatest?: boolean
}

export function RegionResultsTable({ region, numbers, isLatest = false }: RegionResultsTableProps) {
  // Split numbers into two columns for better readability
  const leftColumn = numbers.slice(0, 10)
  const rightColumn = numbers.slice(10, 20)

  return (
    <Card className={`border-2 ${isLatest ? "border-accent" : "border-border"} bg-card`}>
      <CardHeader className="pb-2 pt-4 lg:pb-4 lg:pt-6">
        <div className="flex items-center gap-3">
          <CardTitle className="text-2xl font-bold tracking-tight text-foreground lg:text-3xl xl:text-4xl">
            {region}
          </CardTitle>
          {isLatest && (
            <span className="rounded bg-accent px-2 py-1 text-sm font-semibold text-accent-foreground lg:text-base">
              ÚLTIMO
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="pb-4 lg:pb-6">
        <div className="flex gap-4 lg:gap-6">
          {/* Left Column (1-10) */}
          <div className="flex-1">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="pb-2 text-left text-base font-semibold text-muted-foreground lg:pb-3 lg:text-lg xl:text-xl">
                    Pos
                  </th>
                  <th className="pb-2 text-right text-base font-semibold text-muted-foreground lg:pb-3 lg:text-lg xl:text-xl">
                    Número
                  </th>
                </tr>
              </thead>
              <tbody>
                {leftColumn.map((item) => (
                  <tr key={item.position} className="border-b border-border/50">
                    <td className="py-2 text-xl font-medium text-muted-foreground lg:py-3 lg:text-2xl xl:text-3xl">
                      {item.position}°
                    </td>
                    <td className="py-2 text-right font-mono text-2xl font-bold tabular-nums text-foreground lg:py-3 lg:text-4xl xl:text-5xl">
                      {item.number}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Vertical Divider */}
          <div className="w-px bg-border" />

          {/* Right Column (11-20) */}
          <div className="flex-1">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="pb-2 text-left text-base font-semibold text-muted-foreground lg:pb-3 lg:text-lg xl:text-xl">
                    Pos
                  </th>
                  <th className="pb-2 text-right text-base font-semibold text-muted-foreground lg:pb-3 lg:text-lg xl:text-xl">
                    Número
                  </th>
                </tr>
              </thead>
              <tbody>
                {rightColumn.map((item) => (
                  <tr key={item.position} className="border-b border-border/50">
                    <td className="py-2 text-xl font-medium text-muted-foreground lg:py-3 lg:text-2xl xl:text-3xl">
                      {item.position}°
                    </td>
                    <td className="py-2 text-right font-mono text-2xl font-bold tabular-nums text-foreground lg:py-3 lg:text-4xl xl:text-5xl">
                      {item.number}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
