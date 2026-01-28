import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export function BackButton() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-lg font-medium text-foreground transition-colors hover:border-accent hover:text-accent lg:px-5 lg:py-3 lg:text-xl"
    >
      <ChevronLeft className="h-5 w-5 lg:h-6 lg:w-6" />
      <span>Volver</span>
    </Link>
  )
}
