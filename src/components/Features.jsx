// Datos de las características del teclado
const features = [
  {
    number: '01',
    icon: 'speed',
    title: 'Velocidad extrema',
    description:
      'Una frecuencia de sondeo de 8000 Hz para registrar cada pulsación con precisión.',
    tag: '8000 Hz',
  },
  {
    number: '02',
    icon: 'target',
    title: 'Precisión total',
    description:
      'Interruptores mecánicos de respuesta rápida para ejecutar cada movimiento.',
    tag: '0.1 ms',
  },
  {
    number: '03',
    icon: 'light',
    title: 'RGB inteligente',
    description:
      'Personaliza la iluminación de tu teclado y crea tu propio entorno gaming.',
    tag: '16.8M colores',
  },
  {
    number: '04',
    icon: 'tools',
    title: 'Construcción premium',
    description:
      'Materiales resistentes y una estructura preparada para sesiones intensivas.',
    tag: 'Aluminio',
  },
  {
    number: '05',
    icon: 'game',
    title: 'Diseñado para jugar',
    description:
      'Distribución optimizada para mantener el control en los momentos importantes.',
    tag: 'Gaming',
  },
  {
    number: '06',
    icon: 'sound',
    title: 'Sonido mecánico',
    description:
      'Una experiencia de escritura definida, cómoda y con una respuesta consistente.',
    tag: 'Mechanical',
  },
]

// Especificaciones técnicas
const specifications = [
  { label: 'Modelo', value: 'NOVAKEY N5 Pro' },
  { label: 'Tipo', value: 'Mecánico' },
  { label: 'Conexión', value: 'USB-C' },
  { label: 'Frecuencia', value: '8000 Hz' },
  { label: 'Latencia', value: '0.1 ms' },
  { label: 'Iluminación', value: 'RGB personalizable' },
  { label: 'Compatibilidad', value: 'Windows / macOS' },
]

// Iconos SVG propios
function FeatureIcon({ name }) {
  const icons = {
    speed: (
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
    ),

    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),

    light: (
      <>
        <path d="M9 18h6M10 22h4" />
        <path d="M8.5 14.5A7 7 0 1 1 15.5 14.5c-.8.6-1.2 1.5-1.3 2.5H9.8c-.1-1-.5-1.9-1.3-2.5Z" />
        <path d="M12 2v2" />
      </>
    ),

    tools: (
      <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4l-5.8 5.8a2 2 0 0 0 2.8 2.8l5.8-5.8a5 5 0 0 0 6.4-6.4L14 12l-2-2 2.7-3.7Z" />
    ),

    game: (
      <>
        <path d="M7 8h10a4 4 0 0 1 3.9 3.1l1 5a2 2 0 0 1-3.1 2.1l-2.2-1.6H7.4l-2.2 1.6A2 2 0 0 1 2.1 16l1-5A4 4 0 0 1 7 8Z" />
        <path d="M8 11v4M6 13h4M15 12h.01M18 14h.01" />
      </>
    ),

    sound: (
      <>
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  )
}

function Features() {
  return (
    <>
      {/* SECCIÓN DE CARACTERÍSTICAS */}
      <section
        id="caracteristicas"
        className="scroll-mt-28 bg-surface-raised px-page py-section dark:bg-surface-raised"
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
          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => (
              <article
                key={feature.number}
                className="group flex h-full flex-col rounded-card border border-border bg-surface p-card shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-glow dark:border-brand/20 dark:bg-surface dark:hover:border-brand"
              >

                <div className="flex items-center justify-between">

                  {/* Icono SVG */}
                  <div className="flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-on-brand dark:bg-brand/15 dark:group-hover:bg-brand-strong dark:group-hover:text-on-brand">
                    <FeatureIcon name={feature.icon} />
                  </div>

                  {/* Número de característica */}
                  <span className="font-display text-sm font-bold text-muted">
                    {feature.number}
                  </span>

                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-text transition group-hover:text-brand">
                  {feature.title}
                </h3>

                <p className="mt-3 flex-1 leading-relaxed text-muted">
                  {feature.description}
                </p>

                <div className="mt-5 inline-flex self-start rounded-pill bg-brand/10 px-3 py-1 text-xs font-bold text-brand dark:bg-brand/20">
                  {feature.tag}
                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* SECCIÓN DE ESPECIFICACIONES */}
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

          <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card dark:border-brand/20 dark:bg-surface">

            {specifications.map((specification, index) => (
              <div
                key={specification.label}
                className={`flex items-center justify-between gap-4 px-card py-4 ${
                  index < specifications.length - 1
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