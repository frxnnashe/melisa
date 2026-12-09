import { useEffect, useRef, useState } from 'react'
import { portfolioCategories } from '../data/siteContent'

export default function SiteNavigation() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)

  const closeAt = (href) => {
    setOpen(false)
    const target = document.getElementById(href.slice(1))
    if (target) {
      target.tabIndex = -1
      window.requestAnimationFrame(() => target.focus({ preventScroll: true }))
    } else buttonRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const closeOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
      if (event.key === 'Tab') {
        const links = [...rootRef.current.querySelectorAll('button, a, summary')]
          .filter((element) => !element.closest('details:not([open])') || element.tagName === 'SUMMARY')
        const first = links[0]
        const last = links[links.length - 1]
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        }
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const linkClass = 'focus-ring block rounded-lg px-4 py-3 font-display text-lg text-zinc-200 transition-colors hover:bg-white/10 hover:text-white'

  return (
    <nav aria-label="Navegación principal" className="relative z-50 mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
      <a href="#inicio" className="focus-ring text-sm font-medium uppercase tracking-[0.18em] sm:text-base">
        <h1>Melisa Santa Cruz</h1>
      </a>
      <div ref={rootRef} className="relative">
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? 'Cerrar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex min-h-11 items-center gap-3 rounded-full border border-white/35 bg-zinc-950 px-5 font-display text-lg text-white transition-colors hover:bg-zinc-800"
        >
          Menú
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
            {open ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        {open && (
          <div id="mobile-navigation" className="absolute right-0 top-full mt-3 max-h-[calc(100dvh-7rem)] w-[min(22rem,calc(100vw-2.5rem))] overflow-y-auto rounded-2xl bg-zinc-950 p-3 text-left shadow-2xl ring-1 ring-white/15">
            <a className={linkClass} href="#inicio" onClick={() => closeAt('#inicio')}>Inicio</a>
            <details className="group">
              <summary className={`${linkClass} cursor-pointer font-semibold`}>Portfolio</summary>
              <div className="ml-3 border-l border-white/15 pl-2">
                {portfolioCategories.map((category) => (
                  <a
                    key={category.id}
                    href={`#portfolio-${category.id}`}
                    className={linkClass}
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('portfolio-category', { detail: category.id }))
                      closeAt('#portfolio')
                    }}
                  >
                    {category.label}
                  </a>
                ))}
              </div>
            </details>
            <details>
              <summary className={`${linkClass} cursor-pointer font-semibold`}>Sobre mí</summary>
              <div className="ml-3 border-l border-white/15 pl-2">
                {[['Presentación', '#about'], ['Referencias y premios', '#testimonios'], ['Arte y exposiciones', '#arte']].map(([label, href]) => (
                  <a key={href} className={linkClass} href={href} onClick={() => closeAt(href)}>{label}</a>
                ))}
              </div>
            </details>
            <a className={linkClass} href="#services" onClick={() => closeAt('#services')}>Valores y servicios</a>
            <a className={linkClass} href="#contacto" onClick={() => closeAt('#contacto')}>Contacto</a>
          </div>
        )}
      </div>
    </nav>
  )
}
