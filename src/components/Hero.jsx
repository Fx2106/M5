import Keyboard from './Keyboard'

function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-page py-16 md:grid-cols-2 md:gap-10 md:py-24 lg:py-32"
    >
      {/* Presentación principal */}
      <div className="flex flex-col items-start gap-6 motion-safe:animate-enter">

        <span className="rounded-pill border border-brand/30 bg-brand/10 px-4 py-2 text-xs font-bold tracking-widest text-brand dark:border-brand/50 dark:bg-brand/15">
          NEW GENERATION · 2026
        </span>

        <h1 className="font-display text-display font-bold tracking-tight text-text">
          Domina cada
          <span className="block text-brand dark:text-brand">
            milisegundo.
          </span>
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
          Precisión absoluta. Velocidad sin límites.
          Descubre NOVAKEY N5 Pro, el teclado mecánico
          diseñado para quienes no aceptan perder.
        </p>

        {/* Datos destacados */}
        <div className="flex flex-wrap gap-6 py-2">

          <div>
            <p className="font-display text-2xl font-bold text-text">
              8000 Hz
            </p>
            <p className="text-xs text-muted">
              Polling rate
            </p>
          </div>

          <div>
            <p className="font-display text-2xl font-bold text-text">
              0.1 ms
            </p>
            <p className="text-xs text-muted">
              Latencia
            </p>
          </div>

          <div>
            <p className="font-display text-2xl font-bold text-text">
              RGB
            </p>
            <p className="text-xs text-muted">
              Iluminación
            </p>
          </div>

        </div>

        {/* Botones */}
        <div className="flex w-full flex-wrap gap-3 sm:w-auto">

          <a
            href="#comprar"
            className="flex min-h-12 flex-1 items-center justify-center rounded-pill bg-brand px-7 font-bold text-on-brand shadow-glow transition hover:bg-brand-strong active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex-none dark:bg-brand-strong dark:hover:bg-brand"
          >
            Comprar ahora →
          </a>

          <a
            href="#caracteristicas"
            className="flex min-h-12 flex-1 items-center justify-center rounded-pill border border-border px-7 font-bold text-text transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-brand sm:flex-none dark:border-brand/30 dark:hover:border-brand"
          >
            Descubrir más
          </a>

        </div>

        {/* Valoración */}
        <p className="text-xs text-muted">
          <span className="text-accent" aria-label="Cinco estrellas">
            ★★★★★
          </span>

          <span className="ml-2">
            Diseñado para competir. Construido para durar.
          </span>
        </p>
      </div>

      {/* Teclado interactivo */}
      <div className="motion-safe:animate-enter motion-safe:delay-150">
        <Keyboard />
      </div>
    </section>
  )
}

export default Hero