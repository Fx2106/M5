import Keyboard from './Keyboard'
import heroImage from '../assets/hero.png'

function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-page py-16 md:grid-cols-2 md:gap-10 md:py-24 lg:py-32"
    >
      {/* Texto principal */}
      <div className="flex flex-col items-start gap-6 motion-safe:animate-enter">

        <span className="rounded-pill border border-brand/30 bg-brand/10 px-4 py-2 text-xs font-bold tracking-widest text-brand">
          NEW GENERATION · 2026
        </span>

        <h1 className="font-display text-display text-4xl font-bold leading-none tracking-tight text-text sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
          Domina cada
          <span className="block text-brand">
            milisegundo.
          </span>
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
          Precisión absoluta. Velocidad sin límites.
          Descubre NOVAKEY N5 Pro, el teclado mecánico
          diseñado para quienes no aceptan perder.
        </p>

        {/* Estadísticas */}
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
            className="flex min-h-12 flex-1 items-center justify-center rounded-pill bg-brand px-7 font-bold text-on-brand shadow-glow transition hover:bg-brand-strong active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex-none"
          >
            Comprar ahora →
          </a>

          <a
            href="#caracteristicas"
            className="flex min-h-12 flex-1 items-center justify-center rounded-pill border border-border px-7 font-bold text-text transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-brand sm:flex-none"
          >
            Descubrir más
          </a>
        </div>

        {/* Valoración */}
        <p className="text-xs text-muted">
          ★★★★★
          <span className="ml-2">
            Diseñado para competir. Construido para durar.
          </span>
        </p>
      </div>

      {/* Imagen y teclado del producto */}
      <div className="relative isolate motion-safe:animate-enter [animation-delay:150ms]">

        {/* Imagen decorativa del producto */}
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-3/4 max-w-md -translate-x-1/2 -translate-y-1/2 object-contain opacity-25 mix-blend-screen"
        />

        <div className="relative z-10">
          <Keyboard />
        </div>

      </div>
    </section>
  )
}

export default Hero