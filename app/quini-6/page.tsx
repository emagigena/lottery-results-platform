import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackButton } from "@/components/back-button"
import { LotteryResultCard } from "@/components/lottery-result-card"
import { ResultsSection } from "@/components/results-section"

export default function Quini6Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1 px-4 py-6 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-[1800px] space-y-6 lg:space-y-10">
          {/* Navigation */}
          <div className="flex items-center justify-between">
            <BackButton />
            <h1 className="text-2xl font-bold text-foreground lg:text-4xl">Quini 6</h1>
            <div className="w-24 lg:w-32" />
          </div>

          {/* Latest Draw */}
          <ResultsSection title="Último Sorteo">
            <div className="grid gap-6 lg:grid-cols-2">
              <LotteryResultCard
                title="Tradicional"
                date="Miércoles 28 Enero 2026"
                mainNumbers={[12, 23, 34, 41, 5, 19]}
                bonusNumber={38}
                prize="$850.000.000"
                isLatest={true}
              />
              <LotteryResultCard
                title="Segunda Vuelta"
                date="Miércoles 28 Enero 2026"
                mainNumbers={[8, 15, 27, 33, 40, 45]}
                prize="$120.000.000"
                isLatest={true}
              />
            </div>
          </ResultsSection>

          {/* Revancha and Siempre Sale */}
          <ResultsSection title="Revancha y Siempre Sale">
            <div className="grid gap-6 lg:grid-cols-2">
              <LotteryResultCard
                title="Revancha"
                date="Miércoles 28 Enero 2026"
                mainNumbers={[3, 18, 22, 29, 36, 42]}
                prize="$95.000.000"
                isLatest={false}
              />
              <LotteryResultCard
                title="Siempre Sale"
                date="Miércoles 28 Enero 2026"
                mainNumbers={[7, 14, 21, 28, 35, 43]}
                prize="$25.000.000"
                isLatest={false}
              />
            </div>
          </ResultsSection>

          {/* Previous Draw */}
          <ResultsSection title="Sorteo Anterior">
            <div className="grid gap-6 lg:grid-cols-2">
              <LotteryResultCard
                title="Tradicional"
                date="Domingo 25 Enero 2026"
                mainNumbers={[4, 17, 28, 32, 39, 44]}
                bonusNumber={11}
                prize="$720.000.000"
                isLatest={false}
              />
              <LotteryResultCard
                title="Segunda Vuelta"
                date="Domingo 25 Enero 2026"
                mainNumbers={[2, 9, 16, 25, 38, 41]}
                prize="$85.000.000"
                isLatest={false}
              />
            </div>
          </ResultsSection>
        </div>
      </main>

      <Footer />
    </div>
  )
}
