
import { useState } from 'react'

const teclas = [
  'ESC', '1', '2', '3', '4',
  'TAB', 'Q', 'W', 'E', 'R',
  'CAPS', 'A', 'S', 'D', 'F',
]

const caracteristicas = [
  {
    numero: '01',
    titulo: 'Respuesta instantánea',
    descripcion: 'Cada pulsación se registra con precisión para que nada se interponga entre tú y la partida.',
  },
  {
    numero: '02',
    titulo: 'Cada tecla cuenta',
    descripcion: 'Un diseño mecánico pensado para ofrecer una experiencia cómoda y una respuesta consistente.',
  },
  {
    numero: '03',
    titulo: 'Diseñado para durar',
    descripcion: 'Materiales resistentes y una construcción preparada para acompañarte durante muchas partidas.',
  },
]

function TarjetaCaracteristica({ numero, titulo, descripcion }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg dark:border-white/10 dark:bg-panel">
      <p className="text-sm font-bold text-marca">{numero}</p>

      <h3 className="mt-4 text-xl font-bold">
        {titulo}
      </h3>

      <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
        {descripcion}
      </p>
    </article>
  )
}

function App() {
  const [modoOscuro, setModoOscuro] = useState(true)

  return (
    <div className={modoOscuro ? 'dark' : ''}>
      <div className="min-h-screen bg-stone-50 text-slate-950 transition-colors dark:bg-fondo dark:text-white">

        {/* CABECERA */}
        <header className="border-b border-slate-200 bg-white dark:border-white/10 dark:bg-panel">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

            <a href="#" className="text-2xl font-black tracking-wider">
              NOVA<span className="text-marca">KEY.</span>
            </a>

            <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
              <a href="#producto" className="hover:text-marca">Producto</a>
              <a href="#caracteristicas" className="hover:text-marca">Características</a>
              <a href="#comprar" className="hover:text-marca">Comprar</a>
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setModoOscuro(!modoOscuro)}
                aria-label="Cambiar tema"
                className="min-h-11 min-w-11 rounded-lg border border-slate-300 hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
              >
                {modoOscuro ? '☀️' : '🌙'}
              </button>

              <a
                href="#comprar"
                className="hidden rounded-lg bg-marca px-5 py-3 font-semibold text-white hover:opacity-90 sm:inline-block"
              >
                Comprar
              </a>
            </div>

          </div>
        </header>

        <main>

          {/* PRESENTACIÓN */}
          <section id="producto" className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 md:grid-cols-2 lg:py-24">

            <div>
              <p className="font-bold uppercase tracking-[0.2em] text-marca">
                NOVEDAD · GAMING SERIES
              </p>

              <h1 className="mt-5 font-display text-5xl font-black leading-tight sm:text-6xl">
                Juega con otra <span className="text-marca">precisión.</span>
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                Descubre NOVAKEY V1. Un teclado mecánico diseñado para quienes buscan rendimiento,
                comodidad y una experiencia gaming diferente.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#comprar"
                  className="rounded-lg bg-marca px-7 py-4 font-bold text-white hover:opacity-90"
                >
                  Descubrir NOVAKEY
                </a>

                <a
                  href="#caracteristicas"
                  className="rounded-lg border border-slate-300 px-7 py-4 font-bold hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
                >
                  Saber más
                </a>
              </div>

              <div className="mt-10 flex gap-8">
                <div>
                  <p className="text-2xl font-black">100%</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Mecánico</p>
                </div>

                <div>
                  <p className="text-2xl font-black">RGB</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Iluminación</p>
                </div>

                <div>
                  <p className="text-2xl font-black">V1</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Nueva generación</p>
                </div>
              </div>
            </div>

            {/* REPRESENTACIÓN VISUAL DEL TECLADO */}
            <div className="rounded-3xl bg-slate-900 p-6 shadow-2xl sm:p-10">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-bold tracking-widest text-white">
                  NOVAKEY V1
                </span>
                <span className="rounded-full bg-acento px-3 py-1 text-xs font-bold text-slate-900">
                  NEW
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {teclas.map((tecla, indice) => (
                  <div
                    key={tecla}
                    className={`flex aspect-square items-center justify-center rounded-lg text-sm font-bold shadow-md ${
                      indice === 7 || indice === 8 || indice === 12
                        ? 'bg-marca text-white'
                        : 'bg-slate-700 text-slate-200'
                    }`}
                  >
                    {tecla}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between text-xs tracking-widest text-slate-400">
                <span>MECHANICAL KEYBOARD</span>
                <span>RGB SYSTEM</span>
              </div>
            </div>

          </section>

          {/* CARACTERÍSTICAS */}
          <section id="caracteristicas" className="bg-white py-20 dark:bg-panel">
            <div className="mx-auto max-w-7xl px-5">

              <div className="mb-12 text-center">
                <p className="font-bold uppercase tracking-widest text-marca">
                  ¿POR QUÉ NOVAKEY?
                </p>

                <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                  Creado para destacar.
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-300">
                  Cada detalle tiene una razón de ser. Descubre qué hace diferente a NOVAKEY V1.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {caracteristicas.map((caracteristica) => (
                  <TarjetaCaracteristica
                    key={caracteristica.numero}
                    numero={caracteristica.numero}
                    titulo={caracteristica.titulo}
                    descripcion={caracteristica.descripcion}
                  />
                ))}
              </div>

            </div>
          </section>

          {/* LLAMADA A LA ACCIÓN */}
          <section id="comprar" className="px-5 py-20">
            <div className="mx-auto max-w-5xl rounded-3xl bg-marca px-6 py-16 text-center text-white sm:px-12">

              <p className="font-bold tracking-widest text-violet-200">
                TU SIGUIENTE NIVEL EMPIEZA AQUÍ
              </p>

              <h2 className="mt-4 text-3xl font-black sm:text-5xl">
                ¿Preparado para jugar diferente?
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-violet-100">
                NOVAKEY V1. Precisión, diseño y personalidad en un solo teclado.
              </p>

              <button
                className="mt-8 rounded-lg bg-white px-8 py-4 font-bold text-marca hover:bg-violet-100"
                onClick={() => alert('¡Gracias por tu interés en NOVAKEY!')}
              >
                Quiero NOVAKEY
              </button>

            </div>
          </section>

        </main>

        {/* PIE DE PÁGINA */}
        <footer className="border-t border-slate-200 px-5 py-8 dark:border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row">
            <p className="font-black tracking-wider">
              NOVA<span className="text-marca">KEY.</span>
            </p>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Proyecto académico · Misión 5 · 2026
            </p>
          </div>
        </footer>

      </div>
    </div>
  )
}

export default App
