function Footer() {
  return (
    <>
      {/* CTA FINAL */}
      <section
        id="comprar"
        className="scroll-mt-28 px-page py-section"
      >
        <div className="mx-auto max-w-7xl overflow-hidden rounded-card bg-brand p-card text-on-brand shadow-glow sm:p-card-large lg:p-card-xl dark:bg-brand-strong dark:text-on-brand">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-bold tracking-widest text-on-brand">
              YOUR GAME. YOUR RULES.
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold sm:text-5xl">
              Tu siguiente nivel empieza aquí.
            </h2>

            <p className="mt-5 leading-relaxed text-on-brand">
              Descubre una nueva forma de jugar con NOVAKEY N5 Pro.
              Precisión, velocidad y personalidad en un solo teclado.
            </p>

            {/* BOTONES */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">

              <a
                href="#especificaciones"
                className="flex min-h-12 items-center justify-center rounded-pill bg-accent px-7 font-bold text-on-accent transition hover:brightness-95 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-brand dark:bg-accent dark:text-on-accent"
              >
                Ver especificaciones →
              </a>

              <a
                href="#inicio"
                className="flex min-h-12 items-center justify-center rounded-pill border border-on-brand/40 px-7 font-bold text-on-brand transition hover:bg-on-brand/10 focus-visible:outline-2 focus-visible:outline-on-brand"
              >
                Volver arriba
              </a>

            </div>

            <p className="mt-6 text-xs text-on-brand">
              Producto conceptual creado para la Misión 5.
            </p>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-surface px-page py-8 dark:border-brand/20 dark:bg-surface">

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
            Volver arriba ↑
          </a>

        </div>
      </footer>
    </>
  )
}

export default Footer