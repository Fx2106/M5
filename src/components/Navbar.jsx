import { useState, useEffect } from 'react'

function Navbar() {
  // Estado del menú móvil
  const [menuOpen, setMenuOpen] = useState(false)

  // Detectar el tema guardado o la preferencia del sistema
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('novakey-theme')

    if (savedTheme) {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  // Aplicar el tema a todo el documento
  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    )
  }, [theme])

  // Escuchar cambios en el tema del sistema
  useEffect(() => {
    const systemTheme = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    function handleThemeChange(event) {
      const savedTheme = localStorage.getItem('novakey-theme')

      if (!savedTheme) {
        setTheme(event.matches ? 'dark' : 'light')
      }
    }

    systemTheme.addEventListener('change', handleThemeChange)

    return () => {
      systemTheme.removeEventListener('change', handleThemeChange)
    }
  }, [])

  // Cambiar y guardar el tema
  function toggleTheme() {
    const newTheme = theme === 'dark' ? 'light' : 'dark'

    localStorage.setItem('novakey-theme', newTheme)
    setTheme(newTheme)
  }

  // Cerrar el menú al pulsar un enlace
  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">

      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-page py-4 md:grid-cols-[1fr_auto_1fr]">

        {/* LOGO */}
        <a
          href="#inicio"
          className="font-display text-xl font-bold tracking-tight text-text"
          onClick={closeMenu}
        >
          NOVAKEY<span className="text-brand">.</span>
        </a>

        {/* NAVEGACIÓN */}
        <nav
          id="primary-navigation"
          aria-label="Navegación principal"
          className={`
            ${menuOpen ? 'flex' : 'hidden'}
            absolute left-0 right-0 top-full
            flex-col gap-5 border-b border-border
            bg-surface px-page py-6
            md:static md:flex md:flex-row md:items-center
            md:justify-center md:gap-8 md:border-0
            md:bg-transparent md:p-0
          `}
        >
          <a
            href="#inicio"
            onClick={closeMenu}
            className="text-sm font-semibold text-muted transition hover:text-brand"
          >
            Inicio
          </a>

          <a
            href="#caracteristicas"
            onClick={closeMenu}
            className="text-sm font-semibold text-muted transition hover:text-brand"
          >
            Características
          </a>

          <a
            href="#teclado"
            onClick={closeMenu}
            className="text-sm font-semibold text-muted transition hover:text-brand"
          >
            Teclado
          </a>

          <a
            href="#especificaciones"
            onClick={closeMenu}
            className="text-sm font-semibold text-muted transition hover:text-brand"
          >
            Especificaciones
          </a>
        </nav>

        {/* BOTONES */}
        <div className="flex items-center justify-end gap-2">

          {/* CAMBIO DE TEMA */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Activar modo claro'
                : 'Activar modo oscuro'
            }
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-lg transition hover:border-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          {/* BOTÓN DE COMPRA */}
          <a
            href="#comprar"
            className="flex min-h-11 items-center justify-center rounded-pill bg-brand px-4 text-sm font-bold text-white transition hover:bg-brand-strong active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Comprar
          </a>

          {/* MENÚ HAMBURGUESA */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? 'Cerrar menú' : 'Abrir menú'
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-xl text-text transition hover:border-brand focus-visible:outline-2 focus-visible:outline-brand md:hidden"
          >
            {menuOpen ? '✕' : '☰'}
          </button>

        </div>
      </div>
    </header>
  )
}

export default Navbar