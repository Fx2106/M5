const keyRows = [
  // Fila 1: teclas de función
  [
    { label: 'ESC', span: 'col-span-1', accent: true },
    { label: 'F1', span: 'col-span-1' },
    { label: 'F2', span: 'col-span-1' },
    { label: 'F3', span: 'col-span-1' },
    { label: 'F4', span: 'col-span-1' },
    { label: 'F5', span: 'col-span-1' },
    { label: 'F6', span: 'col-span-1' },
    { label: 'F7', span: 'col-span-1' },
    { label: 'F8', span: 'col-span-1' },
    { label: 'F9', span: 'col-span-1' },
    { label: 'F10', span: 'col-span-1' },
    { label: 'F11', span: 'col-span-1' },
    { label: 'F12', span: 'col-span-1' },
    { label: 'PRT', span: 'col-span-1' },
    { label: 'DEL', span: 'col-span-1' },
  ],

  // Fila 2: números
  [
    { label: '1', span: 'col-span-1' },
    { label: '2', span: 'col-span-1' },
    { label: '3', span: 'col-span-1' },
    { label: '4', span: 'col-span-1' },
    { label: '5', span: 'col-span-1' },
    { label: '6', span: 'col-span-1' },
    { label: '7', span: 'col-span-1' },
    { label: '8', span: 'col-span-1' },
    { label: '9', span: 'col-span-1' },
    { label: '0', span: 'col-span-1' },
    { label: '-', span: 'col-span-1' },
    { label: '+', span: 'col-span-1' },
    { label: 'BACKSPACE', span: 'col-span-3', accent: true },
  ],

  // Fila 3: primera fila alfabética
  [
    { label: 'TAB', span: 'col-span-2', accent: true },
    { label: 'Q', span: 'col-span-1' },
    { label: 'W', span: 'col-span-1' },
    { label: 'E', span: 'col-span-1' },
    { label: 'R', span: 'col-span-1' },
    { label: 'T', span: 'col-span-1' },
    { label: 'Y', span: 'col-span-1' },
    { label: 'U', span: 'col-span-1' },
    { label: 'I', span: 'col-span-1' },
    { label: 'O', span: 'col-span-1' },
    { label: 'P', span: 'col-span-1' },
    { label: '[', span: 'col-span-1' },
    { label: ']', span: 'col-span-1' },
    { label: '\\', span: 'col-span-1' },
  ],

  // Fila 4: segunda fila alfabética
  [
    { label: 'CAPS', span: 'col-span-2', accent: true },
    { label: 'A', span: 'col-span-1' },
    { label: 'S', span: 'col-span-1' },
    { label: 'D', span: 'col-span-1' },
    { label: 'F', span: 'col-span-1' },
    { label: 'G', span: 'col-span-1' },
    { label: 'H', span: 'col-span-1' },
    { label: 'J', span: 'col-span-1' },
    { label: 'K', span: 'col-span-1' },
    { label: 'L', span: 'col-span-1' },
    { label: ';', span: 'col-span-1' },
    { label: "'", span: 'col-span-1' },
    { label: 'ENTER', span: 'col-span-2', accent: true },
  ],

  // Fila 5: tercera fila alfabética
  [
    { label: 'SHIFT', span: 'col-span-2', accent: true },
    { label: 'Z', span: 'col-span-1' },
    { label: 'X', span: 'col-span-1' },
    { label: 'C', span: 'col-span-1' },
    { label: 'V', span: 'col-span-1' },
    { label: 'B', span: 'col-span-1' },
    { label: 'N', span: 'col-span-1' },
    { label: 'M', span: 'col-span-1' },
    { label: ',', span: 'col-span-1' },
    { label: '.', span: 'col-span-1' },
    { label: '/', span: 'col-span-1' },
    { label: 'SHIFT', span: 'col-span-3', accent: true },
  ],

  // Fila 6: teclas inferiores
  [
    { label: 'CTRL', span: 'col-span-1' },
    { label: 'FN', span: 'col-span-1' },
    { label: 'WIN', span: 'col-span-1' },
    { label: 'ALT', span: 'col-span-1' },
    { label: 'SPACE', span: 'col-span-7', accent: true },
    { label: 'ALT', span: 'col-span-1' },
    { label: 'FN', span: 'col-span-1' },
    { label: 'CTRL', span: 'col-span-2' },
  ],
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
      <div className="relative rotate-[-2deg] rounded-card border border-border bg-surface-raised p-3 shadow-card transition duration-500 hover:rotate-0 sm:p-5">

        {/* Barra superior */}
        <div className="mb-4 flex items-center justify-between">
          <span className="font-display text-xs font-bold tracking-widest text-brand">
            NOVAKEY / N5 PRO
          </span>

          <span className="text-[9px] font-semibold tracking-widest text-muted">
            MECHANICAL SERIES
          </span>
        </div>

        {/* Filas de teclas */}
        <div className="flex flex-col gap-1.5 sm:gap-2">

          {keyRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-15 gap-1 sm:gap-1.5"
            >
              {row.map((key, keyIndex) => (
                <kbd
                  key={`${rowIndex}-${keyIndex}`}
                  className={`
                    ${key.span}
                    flex h-6 min-w-0 items-center justify-center
                    overflow-hidden whitespace-nowrap rounded-key
                    border border-border px-0.5
                    text-[5px] font-bold
                    shadow-key transition duration-200
                    hover:-translate-y-0.5
                    sm:h-10 sm:text-[9px]
                    ${
                      key.accent
                        ? 'border-brand bg-brand text-white'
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

        {/* Iluminación inferior */}
        <div className="mt-4 flex items-center justify-between">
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