const features = [
  {
    number: '01',
    icon: '⚡',
    title: 'Velocidad extrema',
    description:
      'Una frecuencia de sondeo de 8000 Hz para registrar cada pulsación con precisión.',
    tag: '8000 Hz',
  },
  {
    number: '02',
    icon: '🎯',
    title: 'Precisión total',
    description:
      'Interruptores mecánicos de respuesta rápida para ejecutar cada movimiento.',
    tag: '0.1 ms',
  },
  {
    number: '03',
    icon: '💡',
    title: 'RGB inteligente',
    description:
      'Personaliza la iluminación de tu teclado y crea tu propio entorno gaming.',
    tag: '16.8M colores',
  },
  {
    number: '04',
    icon: '🔧',
    title: 'Construcción premium',
    description:
      'Materiales resistentes y una estructura preparada para sesiones intensivas.',
    tag: 'Aluminio',
  },
  {
    number: '05',
    icon: '🎮',
    title: 'Diseñado para jugar',
    description:
      'Distribución optimizada para mantener el control en los momentos importantes.',
    tag: 'Gaming',
  },
  {
    number: '06',
    icon: '🔊',
    title: 'Sonido mecánico',
    description:
      'Una experiencia de escritura definida, cómoda y con una respuesta consistente.',
    tag: 'Mechanical',
  },
]

const specifications = [
  { label: 'Modelo', value: 'NOVAKEY N5 Pro' },
  { label: 'Tipo', value: 'Mecánico' },
  { label: 'Conexión', value: 'USB-C' },
  { label: 'Frecuencia', value: '8000 Hz' },
  { label: 'Iluminación', value: 'RGB personalizable' },
  { label: 'Compatibilidad', value: 'Windows / macOS' },
]

function Features() {
  return (
    <>
      {/* Características */}
      <section
        id="caracteristicas"
        className="scroll-mt-28 bg-surface-raised px-page py-section"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-brand">
              DISEÑADO PARA DESTACAR
            </span>

            <h2 className="mt-4 font-display text-heading font-bold text-text">
              La diferencia está en cada detalle.
            </h2>

            <p className="mt-4 leading-relaxed text-muted">
              Cada elemento del N5 Pro está pensado para
              ofrecer una experiencia de juego rápida,
              precisa y personalizada.
            </p>
          </div>

          {/* Grid de tarjetas */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-card border border-border bg-surface p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl" aria-hidden="true">
                    {feature.icon}
                  </span>

                  <span className="font-display text-sm font-bold text-muted">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-xl font-bold text-text transition group-hover:text-brand">
                  {feature.title}
                </h3>

                <p className="mt-3 min-h-16 leading-relaxed text-muted">
                  {feature.description}
                </p>

                <div className="mt-5 inline-flex rounded-pill bg-brand/10 px-3 py-1 text-xs font-bold text-brand">
                  {feature.tag}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Especificaciones */}
      <section
        id="especificaciones"
        className="scroll-mt-28 px-page py-section"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">

          <div>
            <span className="text-xs font-bold tracking-widest text-brand">
              FICHA TÉCNICA
            </span>

            <h2 className="mt-4 font-display text-heading font-bold text-text">
              Tecnología que responde.
            </h2>

            <p className="mt-4 leading-relaxed text-muted">
              Un teclado desarrollado para ofrecer rendimiento,
              comodidad y control en cada sesión.
            </p>
          </div>

          <div className="overflow-hidden rounded-card border border-border bg-surface">
            {specifications.map((specification, index) => (
              <div
                key={specification.label}
                className={`flex items-center justify-between gap-4 px-5 py-5 ${
                  index !== specifications.length - 1
                    ? 'border-b border-border'
                    : ''
                }`}
              >
                <span className="text-sm text-muted">
                  {specification.label}
                </span>

                <span className="text-right text-sm font-bold text-text">
                  {specification.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Features