import Link from "next/link"
import { cn } from "@/lib/utils"

interface GameCardProps {
  name: string
  href: string
  description?: string
  variant?: "default" | "featured"
}

export function GameCard({ name, href, description, variant = "default" }: GameCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col items-center justify-center rounded-lg border border-border bg-card p-6 text-center transition-colors hover:border-accent hover:bg-surface-elevated lg:p-8 xl:p-10",
        variant === "featured" && "border-accent/50 bg-surface-elevated"
      )}
    >
      <h2
        className={cn(
          "text-2xl font-bold tracking-tight text-foreground lg:text-3xl xl:text-4xl",
          "group-hover:text-accent"
        )}
      >
        {name}
      </h2>
      {description && (
        <p className="mt-2 text-base text-muted-foreground lg:text-lg">{description}</p>
      )}
    </Link>
  )
}
