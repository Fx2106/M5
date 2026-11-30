// Teclas del teclado completo.
// Las teclas normales ocupan una columna.
// Las especiales indican cuántas columnas necesitan.

const keyRows = [
  [
    { label: 'ESC', accent: true },
    { label: 'F1' },
    { label: 'F2' },
    { label: 'F3' },
    { label: 'F4' },
    { label: 'F5' },
    { label: 'F6' },
    { label: 'F7' },
    { label: 'F8' },
    { label: 'F9' },
    { label: 'F10' },
    { label: 'F11' },
    { label: 'F12' },
    { label: 'PRT' },
    { label: 'DEL' },
  ],

  [
    { label: '1' },
    { label: '2' },
    { label: '3' },
    { label: '4' },
    { label: '5' },
    { label: '6' },
    { label: '7' },
    { label: '8' },
    { label: '9' },
    { label: '0' },
    { label: '-' },
    { label: '+' },
    { label: 'BKSP', span: 'col-span-3', accent: true },
  ],

  [
    { label: 'TAB', span: 'col-span-2', accent: true },
    { label: 'Q' },
    { label: 'W' },
    { label: 'E' },
    { label: 'R' },
    { label: 'T' },
    { label: 'Y' },
    { label: 'U' },
    { label: 'I' },
    { label: 'O' },
    { label: 'P' },
    { label: '[' },
    { label: ']' },
    { label: '\\' },
  ],

  [
    { label: 'CAPS', span: 'col-span-2', accent: true },
    { label: 'A' },
    { label: 'S' },
    { label: 'D' },
    { label: 'F' },
    { label: 'G' },
    { label: 'H' },
    { label: 'J' },
    { label: 'K' },
    { label: 'L' },
    { label: ';' },
    { label: "'" },
    { label: 'ENTER', span: 'col-span-2', accent: true },
  ],

  [
    { label: 'SHIFT', span: 'col-span-2', accent: true },
    { label: 'Z' },
    { label: 'X' },
    { label: 'C' },
    { label: 'V' },
    { label: 'B' },
    { label: 'N' },
    { label: 'M' },
    { label: ',' },
    { label: '.' },
    { label: '/' },
    { label: 'SHIFT', span: 'col-span-3', accent: true },
  ],

  [
    { label: 'CTRL' },
    { label: 'FN' },
    { label: 'WIN' },
    { label: 'ALT' },
    { label: 'SPACE', span: 'col-span-7', accent: true },
    { label: 'ALT' },
    { label: 'FN' },
    { label: 'CTRL', span: 'col-span-2' },
  ],
]

// Versión simplificada para móvil
const mobileRows = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
]

function Keyboard() {
  return (
    <section
      id="teclado"
      className="relative mx-auto w-full max-w-3xl scroll-mt-28"
      aria-label="Diseño del teclado NOVAKEY N5 Pro"
    >
      {/* Brillo decorativo */}
      <div className="absolute inset-10 rounded-full bg-brand/20 blur-3xl" />

      {/* Cuerpo del teclado */}
      <div className="relative rounded-card border border-border bg-surface-raised p-3 shadow-card transition duration-500 hover:rotate-0 sm:rotate-[-1deg] sm:p-5">

        {/* Cabecera del teclado */}
        <div className="mb-5 flex items-center justify-between">
          <span className="font-display text-xs font-bold tracking-widest text-brand">
            NOVAKEY / N5 PRO
          </span>

          <span className="text-[9px] font-semibold tracking-widest text-muted">
            MECHANICAL SERIES
          </span>
        </div>

        {/* TECLADO COMPLETO: tablet y escritorio */}
        <div className="hidden flex-col gap-2 sm:flex">

          {keyRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-15 gap-1.5"
            >
              {row.map((key, keyIndex) => (
                <kbd
                  key={`${rowIndex}-${keyIndex}`}
                  className={`
                    ${key.span || ''}
                    flex h-9 min-w-0 items-center justify-center
                    overflow-hidden rounded-key border border-border
                    px-0.5 text-[8px] font-bold
                    shadow-key transition duration-200
                    hover:-translate-y-0.5
                    hover:shadow-glow hover:ring-1 hover:ring-accent
                    sm:h-10 sm:text-[9px]
                    lg:h-11 lg:text-[10px]
                    ${
                      key.accent
                        ? 'border-brand bg-brand text-on-brand'
                        : 'bg-key text-text'
                    }
                  `}
                >
                  {key.label}
                </kbd>
              ))}
            </div>
          ))}

        </div>

        {/* TECLADO SIMPLIFICADO: móvil */}
        <div className="flex flex-col gap-2 sm:hidden">

          {mobileRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex justify-center gap-1"
            >
              {row.map((letter) => (
                <kbd
                  key={letter}
                  className={`
                    flex h-8 w-6 shrink-0 items-center justify-center
                    rounded-key border border-border
                    bg-key font-display text-[10px] font-bold text-text
                    shadow-key transition
                    hover:border-brand hover:bg-brand
                    hover:text-on-brand
                  `}
                >
                  {letter}
                </kbd>
              ))}
            </div>
          ))}

          {/* Barra espaciadora */}
          <div className="flex justify-center pt-1">
            <kbd
              className="flex h-8 w-40 items-center justify-center rounded-key border border-brand bg-brand text-[9px] font-bold tracking-widest text-on-brand shadow-key"
            >
              SPACE
            </kbd>
          </div>

        </div>

        {/* Indicadores RGB */}
        <div className="mt-5 flex items-center justify-between">

          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-brand" />
            <span className="size-2 rounded-full bg-accent" />
            <span className="size-2 rounded-full bg-brand/40" />
          </div>

          <span className="font-display text-[9px] font-semibold tracking-widest text-muted">
            RGB CHROMA SYSTEM
          </span>
        </div>

      </div>
    </section>
  )
}

export default Keyboard