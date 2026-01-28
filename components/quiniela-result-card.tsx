import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface QuinielaNumber {
  position: number
  number: string
}

interface QuinielaResultCardProps {
  title: string
  time: string
  numbers: QuinielaNumber[]
  isLatest?: boolean
}

export function QuinielaResultCard({ title, time, numbers, isLatest = false }: QuinielaResultCardProps) {
  return (
    <Card className={`border-2 ${isLatest ? "border-accent bg-surface-elevated" : "border-border bg-card"}`}>
      <CardHeader className="pb-3 pt-4 lg:pb-4 lg:pt-6">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-foreground lg:text-2xl">{title}</CardTitle>
          <span className="rounded-md bg-muted px-3 py-1.5 text-base font-medium text-muted-foreground lg:text-lg">
            {time}
          </span>
        </div>
        {isLatest && (
          <div className="mt-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-sm font-medium text-accent lg:text-base">Último sorteo</span>
          </div>
        )}
      </CardHeader>
      <CardContent className="pb-4 lg:pb-6">
        <div className="grid grid-cols-2 gap-2 lg:gap-3">
          {numbers.map((item) => (
            <div
              key={item.position}
              className="flex items-center justify-between rounded-lg bg-background px-3 py-2 lg:px-4 lg:py-3"
            >
              <span className="text-base font-medium text-muted-foreground lg:text-lg">
                {item.position}°
              </span>
              <span className="font-mono text-2xl font-bold tabular-nums text-foreground lg:text-3xl">
                {item.number}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
