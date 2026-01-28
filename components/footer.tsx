export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-6 py-4 lg:px-12 lg:py-6">
      <div className="flex flex-col items-center justify-between gap-3 text-center lg:flex-row lg:text-left">
        <p className="text-base text-muted-foreground lg:text-lg">
          Resultados no oficiales. Consulte siempre en el organismo oficial.
        </p>
        <p className="text-base text-muted-foreground lg:text-lg">
          Actualización automática cada 5 minutos
        </p>
      </div>
    </footer>
  )
}
