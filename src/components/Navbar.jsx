import { useEffect, useState } from 'react'

function Navbar() {
  // Estado del menú móvil
  const [menuOpen, setMenuOpen] = useState(false)

  // Recuperar tema guardado o consultar el sistema
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('novakey-theme')

    if (savedTheme) {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  // Aplicar la clase dark a todo el documento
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

  // Cerrar el menú
  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md dark:border-brand/20 dark:bg-background/95">

      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-page py-3">

        {/* LOGO */}
        <a
          href="#inicio"
          onClick={closeMenu}
          className="shrink-0 font-display text-xl font-bold tracking-tight text-text"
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
            bg-surface px-page py-6 shadow-card
            md:static md:flex md:flex-row md:items-center
            md:justify-center md:gap-8 md:border-0
            md:bg-transparent md:p-0 md:shadow-none
            dark:border-brand/20 dark:bg-surface
            md:dark:bg-transparent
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

          {/* Comprar dentro del menú móvil */}
          <a
            href="#comprar"
            onClick={closeMenu}
            className="flex min-h-11 items-center justify-center rounded-pill bg-brand px-5 font-bold text-on-brand transition hover:bg-brand-strong md:hidden dark:bg-brand-strong dark:text-on-brand"
          >
            Comprar ahora →
          </a>

        </nav>

        {/* BOTONES */}
        <div className="flex shrink-0 items-center gap-2">

          {/* CAMBIO DE TEMA */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Activar modo claro'
                : 'Activar modo oscuro'
            }
            className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-lg text-text transition hover:border-brand focus-visible:outline-2 focus-visible:outline-brand dark:border-brand/30 dark:bg-surface"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          {/* COMPRAR: ESCRITORIO */}
          <a
            href="#comprar"
            className="hidden min-h-11 items-center justify-center rounded-pill bg-brand px-5 text-sm font-bold text-on-brand transition hover:bg-brand-strong active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:flex dark:bg-brand-strong dark:text-on-brand"
          >
            Comprar
          </a>

          {/* HAMBURGUESA: MÓVIL */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? 'Cerrar menú' : 'Abrir menú'
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-xl text-text transition hover:border-brand focus-visible:outline-2 focus-visible:outline-brand md:hidden dark:border-brand/30 dark:bg-surface"
          >
            {menuOpen ? '✕' : '☰'}
          </button>

        </div>
      </div>
    </header>
  )
}

export default Navbar