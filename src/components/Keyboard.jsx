import { useState } from 'react'

// Datos del teclado completo.
// span indica cuántas columnas ocupa una tecla especial.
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

// Distribución WASD para móvil y tablet.
// Los controles tienen un tamaño táctil de 44 px.
const mobileRows = [
  [
    { label: 'W', column: 'col-start-2', accent: true },
  ],
  [
    { label: 'A', accent: true },
    { label: 'S', accent: true },
    { label: 'D', accent: true },
  ],
]

function Keyboard() {
  // Guardar la tecla que ha pulsado el visitante
  const [pressedKey, setPressedKey] = useState('')

  function selectKey(keyId) {
    setPressedKey(keyId)
  }

  return (
    <section
      id="teclado"
      className="relative mx-auto w-full max-w-3xl scroll-mt-28"
      aria-label="Teclado interactivo NOVAKEY N5 Pro"
    >

      {/* Iluminación RGB animada */}
      <div className="pointer-events-none absolute -bottom-3 left-10 right-10 h-8 rounded-full bg-gradient-to-r from-brand via-accent to-brand opacity-60 blur-xl motion-safe:animate-rgb-flow" />

      {/* Carcasa */}
      <div className="relative rounded-card border border-border bg-surface-raised p-3 shadow-card transition duration-300 hover:border-brand sm:p-card dark:border-brand/30 dark:bg-surface-raised dark:shadow-glow">

        {/* Identificación del producto */}
        <div className="mb-5 flex items-center justify-between gap-2">
          <span className="font-display text-xs font-bold tracking-widest text-brand">
            NOVAKEY / N5 PRO
          </span>

          <span className="text-xs font-semibold tracking-widest text-muted">
            MECHANICAL SERIES
          </span>
        </div>

        {/* TECLADO COMPLETO: escritorio de 1280 px o superior */}
        <div className="hidden flex-col gap-2 xl:flex">

          {keyRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-15 items-stretch gap-1.5"
            >

              {row.map((key, keyIndex) => {
                const keyId = `${rowIndex}-${keyIndex}`
                const isPressed = pressedKey === keyId

                return (
                  <button
                    key={keyId}
                    type="button"
                    aria-label={`Pulsar tecla ${key.label}`}
                    aria-pressed={isPressed}
                    onClick={() => selectKey(keyId)}
                    className={`
                      ${key.span || ''}
                      flex h-10 min-w-0 items-center justify-center
                      overflow-hidden whitespace-nowrap rounded-key border
                      px-0.5 font-bold text-key shadow-key
                      transition duration-150
                      hover:-translate-y-0.5 hover:ring-1 hover:ring-accent
                      active:translate-y-1 active:shadow-none
                      focus-visible:outline-2 focus-visible:outline-offset-2
                      focus-visible:outline-brand
                      2xl:h-11
                      ${
                        key.accent
                          ? 'border-brand bg-brand text-on-brand hover:bg-brand-strong dark:border-brand dark:bg-brand-strong dark:text-on-brand'
                          : 'border-border bg-key text-text hover:border-brand hover:bg-brand/15 dark:border-border dark:bg-key dark:text-text dark:hover:bg-brand/20'
                      }
                      ${isPressed ? 'ring-2 ring-accent shadow-glow' : ''}
                    `}
                  >
                    {key.label}
                  </button>
                )
              })}

            </div>
          ))}

        </div>

        {/* TECLADO WASD: móvil y tablet */}
        <div className="flex flex-col items-center gap-3 xl:hidden">

          <p className="text-xs font-semibold tracking-widest text-muted">
            GAMING CONTROL LAYOUT
          </p>

          {/* Distribución de las teclas */}
          <div className="flex flex-col items-center gap-2">

            {mobileRows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-3 gap-2"
              >
                {row.map((key) => (
                  <button
                    key={key.label}
                    type="button"
                    aria-label={`Pulsar tecla ${key.label}`}
                    aria-pressed={pressedKey === key.label}
                    onClick={() => selectKey(key.label)}
                    className={`
                      ${key.column || ''}
                      flex size-11 items-center justify-center
                      rounded-key border
                      font-display text-sm font-bold shadow-key
                      transition active:translate-y-1 active:shadow-none
                      focus-visible:outline-2 focus-visible:outline-offset-2
                      focus-visible:outline-brand
                      ${
                        pressedKey === key.label
                          ? 'border-accent bg-accent text-on-accent shadow-glow'
                          : 'border-brand bg-brand text-on-brand hover:bg-brand-strong dark:border-brand dark:bg-brand-strong dark:text-on-brand'
                      }
                    `}
                  >
                    {key.label}
                  </button>
                ))}
              </div>
            ))}

          </div>

          {/* Teclas auxiliares */}
          <div className="flex items-center justify-center gap-2">

            <button
              type="button"
              aria-label="Pulsar tecla Control"
              aria-pressed={pressedKey === 'CTRL'}
              onClick={() => selectKey('CTRL')}
              className={`
                flex h-11 items-center justify-center
                rounded-key border px-3 text-xs font-bold
                transition active:translate-y-1
                focus-visible:outline-2 focus-visible:outline-brand
                ${
                  pressedKey === 'CTRL'
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-border bg-key text-text dark:border-border dark:bg-key dark:text-text'
                }
              `}
            >
              CTRL
            </button>

            <button
              type="button"
              aria-label="Pulsar barra espaciadora"
              aria-pressed={pressedKey === 'SPACE'}
              onClick={() => selectKey('SPACE')}
              className={`
                flex h-11 w-36 items-center justify-center
                rounded-key border text-xs font-bold tracking-widest
                transition active:translate-y-1
                focus-visible:outline-2 focus-visible:outline-brand
                ${
                  pressedKey === 'SPACE'
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-brand bg-brand text-on-brand dark:border-brand dark:bg-brand-strong dark:text-on-brand'
                }
              `}
            >
              SPACE
            </button>

            <button
              type="button"
              aria-label="Pulsar tecla Shift"
              aria-pressed={pressedKey === 'SHIFT'}
              onClick={() => selectKey('SHIFT')}
              className={`
                flex h-11 items-center justify-center
                rounded-key border px-3 text-xs font-bold
                transition active:translate-y-1
                focus-visible:outline-2 focus-visible:outline-brand
                ${
                  pressedKey === 'SHIFT'
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-border bg-key text-text dark:border-border dark:bg-key dark:text-text'
                }
              `}
            >
              SHIFT
            </button>

          </div>
        </div>

        {/* Mensaje de interacción */}
        <p
          className="mt-4 min-h-5 text-center text-xs text-muted"
          aria-live="polite"
        >
          {pressedKey
            ? `Tecla seleccionada: ${
                pressedKey.includes('-')
                  ? keyRows[
                      Number(pressedKey.split('-')[0])
                    ][
                      Number(pressedKey.split('-')[1])
                    ].label
                  : pressedKey
              }`
            : 'Pulsa una tecla para probar el teclado'}
        </p>

        {/* Indicadores RGB */}
        <div className="mt-3 flex items-center justify-between">

          <div className="flex gap-2" aria-label="Indicadores RGB">
            <span className="size-2 rounded-full bg-brand" />
            <span className="size-2 rounded-full bg-accent" />
            <span className="size-2 rounded-full bg-brand/40" />
          </div>

          <span className="font-display text-xs font-semibold tracking-widest text-muted">
            RGB CHROMA SYSTEM
          </span>

        </div>
      </div>
    </section>
  )
}

export default Keyboard