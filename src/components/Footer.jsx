function Footer() {
  return (
    <>
      {/* CTA final */}
      <section
        id="comprar"
        className="scroll-mt-28 px-page py-section"
      >
        <div className="mx-auto max-w-7xl overflow-hidden rounded-card bg-brand p-8 text-white shadow-glow sm:p-12 lg:p-16">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-bold tracking-widest text-accent">
              YOUR GAME. YOUR RULES.
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold sm:text-5xl">
              Tu siguiente nivel empieza aquí.
            </h2>

            <p className="mt-5 leading-relaxed text-white/80">
              Descubre una nueva forma de jugar con NOVAKEY N5 Pro.
              Precisión, velocidad y personalidad en un solo teclado.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#especificaciones"
                className="flex min-h-12 items-center justify-center rounded-pill bg-accent px-7 font-bold text-gray-950 transition hover:brightness-95 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Ver especificaciones →
              </a>

              <a
                href="#inicio"
                className="flex min-h-12 items-center justify-center rounded-pill border border-white/40 px-7 font-bold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
              >
                Volver arriba
              </a>
            </div>

            <p className="mt-6 text-xs text-white/70">
              Producto conceptual creado para la Misión 5.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface px-page py-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

          <a
            href="#inicio"
            className="font-display text-xl font-bold text-text"
          >
            NOVAKEY<span className="text-brand">.</span>
          </a>

          <p className="text-center text-xs text-muted">
            © 2026 NOVAKEY. Proyecto conceptual.
          </p>

          <a
            href="#inicio"
            className="text-sm font-semibold text-muted transition hover:text-brand"
          >
            Volver al inicio ↑
          </a>

        </div>
      </footer>
    </>
  )
}

export default Footer