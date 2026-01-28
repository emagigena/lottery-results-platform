interface LotteryBallProps {
  number: number
  size?: "sm" | "md" | "lg" | "xl"
  variant?: "primary" | "accent" | "muted"
}

export function LotteryBall({ number, size = "md", variant = "primary" }: LotteryBallProps) {
  const sizeClasses = {
    sm: "h-10 w-10 text-lg",
    md: "h-14 w-14 text-2xl",
    lg: "h-20 w-20 text-4xl",
    xl: "h-24 w-24 text-5xl lg:h-28 lg:w-28 lg:text-6xl",
  }

  const variantClasses = {
    primary: "bg-foreground text-background",
    accent: "bg-winning-number text-winning-number-foreground",
    muted: "bg-muted text-muted-foreground",
  }

  return (
    <div
      className={`flex items-center justify-center rounded-full font-mono font-bold tabular-nums ${sizeClasses[size]} ${variantClasses[variant]}`}
    >
      {number.toString().padStart(2, "0")}
    </div>
  )
}
