import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LotteryBall } from "@/components/lottery-ball"

interface LotteryResultCardProps {
  title: string
  date: string
  mainNumbers: number[]
  bonusNumber?: number
  prize?: string
  isLatest?: boolean
}

export function LotteryResultCard({
  title,
  date,
  mainNumbers,
  bonusNumber,
  prize,
  isLatest = false,
}: LotteryResultCardProps) {
  return (
    <Card className={`border-2 ${isLatest ? "border-accent bg-surface-elevated" : "border-border bg-card"}`}>
      <CardHeader className="pb-4 pt-5 lg:pb-6 lg:pt-8">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">{title}</CardTitle>
          <span className="rounded-md bg-muted px-3 py-1.5 text-base font-medium text-muted-foreground lg:text-lg">
            {date}
          </span>
        </div>
        {isLatest && (
          <div className="mt-2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="text-base font-medium text-accent lg:text-lg">Último sorteo</span>
          </div>
        )}
      </CardHeader>
      <CardContent className="pb-6 lg:pb-8">
        <div className="flex flex-col items-center gap-6 lg:gap-8">
          <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-5">
            {mainNumbers.map((num, index) => (
              <LotteryBall key={index} number={num} size="xl" variant={isLatest ? "accent" : "primary"} />
            ))}
            {bonusNumber !== undefined && (
              <>
                <div className="mx-2 h-16 w-px bg-border lg:mx-4 lg:h-20" />
                <LotteryBall number={bonusNumber} size="xl" variant="muted" />
              </>
            )}
          </div>
          {prize && (
            <div className="text-center">
              <p className="mb-1 text-base text-muted-foreground lg:text-lg">Pozo estimado</p>
              <p className="text-3xl font-bold text-accent lg:text-4xl">{prize}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
