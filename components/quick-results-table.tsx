import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface QuickResult {
  game: string
  numbers: string
  time: string
}

interface QuickResultsTableProps {
  title: string
  results: QuickResult[]
}

export function QuickResultsTable({ title, results }: QuickResultsTableProps) {
  return (
    <Card className="border-2 border-border bg-card">
      <CardHeader className="pb-3 pt-4 lg:pb-4 lg:pt-6">
        <CardTitle className="text-xl font-bold text-foreground lg:text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pb-4 lg:pb-6">
        <div className="space-y-2">
          {results.map((result, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg bg-background px-4 py-3 lg:px-5 lg:py-4"
            >
              <div className="flex items-center gap-4">
                <span className="text-base font-medium text-muted-foreground lg:text-lg">{result.time}</span>
                <span className="text-lg font-semibold text-foreground lg:text-xl">{result.game}</span>
              </div>
              <span className="font-mono text-xl font-bold tabular-nums text-foreground lg:text-2xl">
                {result.numbers}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
