import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'

type NavbarProps = {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const links = [
  ['Inicio', 'inicio'],
  ['Sobre mí', 'sobre-mi'],
  ['Habilidades', 'habilidades'],
  ['Formación', 'formacion'],
  ['Certificaciones', 'certificaciones'],
  ['Contacto', 'contacto'],
]

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#D8E6F3] bg-white/95 backdrop-blur">
      <nav className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-4" aria-label="Navegación principal">
        <a href="#inicio" className="font-semibold tracking-tight text-[#17324D]">RA<span className="text-[#2563EB]">.</span></a>
        <div className="flex items-center gap-2">
          <div id="primary-navigation-links" onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false) }} className={`${open ? 'flex' : 'hidden'} absolute left-0 top-16 w-full flex-col border-b border-[#D8E6F3] bg-white px-4 py-3 md:static md:flex md:w-auto md:flex-row md:border-0 md:bg-transparent md:p-0`}>
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-md px-3 text-sm text-[#4A6783] transition hover:text-[#2563EB]">
                {label}
              </a>
            ))}
          </div>
          <button type="button" onClick={onToggleTheme} aria-label={theme === 'light' ? 'Activar modo noche' : 'Activar modo claro'} aria-pressed={theme === 'dark'} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-[#315B84] transition hover:bg-[#E6F0FF]">
            {theme === 'light' ? <Moon size={20} aria-hidden="true" /> : <Sun size={20} aria-hidden="true" />}
          </button>
          <button type="button" className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg md:hidden" aria-expanded={open} aria-controls="primary-navigation-links" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
