import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackButton } from "@/components/back-button"
import { DrawTypeHeader } from "@/components/draw-type-header"
import { RegionResultsTable } from "@/components/region-results-table"

// Sample data - positions 1 to 20 for each region
const generateNumbers = (seed: number) => {
  return Array.from({ length: 20 }, (_, i) => ({
    position: i + 1,
    number: String(((seed * (i + 1) * 1234) % 10000)).padStart(4, "0"),
  }))
}

const regionsData = {
  buenosAires: {
    region: "Buenos Aires",
    numbers: generateNumbers(1),
  },
  nacional: {
    region: "Nacional",
    numbers: generateNumbers(2),
  },
  santaFe: {
    region: "Santa Fe",
    numbers: generateNumbers(3),
  },
  cordoba: {
    region: "Córdoba",
    numbers: generateNumbers(4),
  },
  entreRios: {
    region: "Entre Ríos",
    numbers: generateNumbers(5),
  },
  mendoza: {
    region: "Mendoza",
    numbers: generateNumbers(6),
  },
  corrientes: {
    region: "Corrientes",
    numbers: generateNumbers(7),
  },
  montevideo: {
    region: "Montevideo",
    numbers: generateNumbers(8),
  },
}

export default function QuinielaResultsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8 xl:px-12">
        <div className="mx-auto max-w-[2000px] space-y-6 lg:space-y-8">
          {/* Navigation and Title */}
          <div className="flex items-center gap-4">
            <BackButton />
            <h1 className="text-3xl font-bold tracking-tight text-foreground lg:text-5xl xl:text-6xl">
              Quiniela
            </h1>
          </div>

          {/* Draw Info Header */}
          <DrawTypeHeader
            date="28/01/2026"
            dayName="Miércoles"
            drawType="Nocturna"
            drawTime="21:00"
          />

          {/* Results Grid - 2 columns on large screens, 1 on smaller */}
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <RegionResultsTable
              region={regionsData.buenosAires.region}
              numbers={regionsData.buenosAires.numbers}
              isLatest={true}
            />
            <RegionResultsTable
              region={regionsData.nacional.region}
              numbers={regionsData.nacional.numbers}
              isLatest={true}
            />
            <RegionResultsTable
              region={regionsData.santaFe.region}
              numbers={regionsData.santaFe.numbers}
            />
            <RegionResultsTable
              region={regionsData.cordoba.region}
              numbers={regionsData.cordoba.numbers}
            />
            <RegionResultsTable
              region={regionsData.entreRios.region}
              numbers={regionsData.entreRios.numbers}
            />
            <RegionResultsTable
              region={regionsData.mendoza.region}
              numbers={regionsData.mendoza.numbers}
            />
            <RegionResultsTable
              region={regionsData.corrientes.region}
              numbers={regionsData.corrientes.numbers}
            />
            <RegionResultsTable
              region={regionsData.montevideo.region}
              numbers={regionsData.montevideo.numbers}
            />
          </div>

          {/* Previous Draws Section */}
          <div className="mt-8 space-y-6 lg:mt-12 lg:space-y-8">
            <div className="border-t-2 border-border pt-6 lg:pt-8">
              <h2 className="mb-6 text-2xl font-bold text-muted-foreground lg:mb-8 lg:text-3xl">
                Sorteos Anteriores
              </h2>

              {/* Vespertina */}
              <div className="space-y-6 lg:space-y-8">
                <DrawTypeHeader
                  date="28/01/2026"
                  dayName="Miércoles"
                  drawType="Vespertina"
                  drawTime="17:30"
                />

                <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                  <RegionResultsTable
                    region="Buenos Aires"
                    numbers={generateNumbers(11)}
                  />
                  <RegionResultsTable
                    region="Nacional"
                    numbers={generateNumbers(12)}
                  />
                  <RegionResultsTable
                    region="Santa Fe"
                    numbers={generateNumbers(13)}
                  />
                  <RegionResultsTable
                    region="Córdoba"
                    numbers={generateNumbers(14)}
                  />
                </div>
              </div>

              {/* Matutina */}
              <div className="mt-8 space-y-6 lg:mt-12 lg:space-y-8">
                <DrawTypeHeader
                  date="28/01/2026"
                  dayName="Miércoles"
                  drawType="Matutina"
                  drawTime="12:00"
                />

                <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                  <RegionResultsTable
                    region="Buenos Aires"
                    numbers={generateNumbers(21)}
                  />
                  <RegionResultsTable
                    region="Nacional"
                    numbers={generateNumbers(22)}
                  />
                  <RegionResultsTable
                    region="Santa Fe"
                    numbers={generateNumbers(23)}
                  />
                  <RegionResultsTable
                    region="Córdoba"
                    numbers={generateNumbers(24)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
