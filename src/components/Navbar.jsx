import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'

const LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Clubs', href: '#clubs' },
  { label: 'Miembros', href: '#jugadores' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] backdrop-blur-xl border-b transition-colors duration-300 ${
        scrolled ? 'bg-bg-main/90 border-green-neon/25 shadow-[0_8px_30px_rgba(0,0,0,0.4)]' : 'bg-bg-main/60 border-white/10'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 h-[78px] flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 font-display font-black text-lg tracking-wide text-white group">
          <span className="w-[42px] h-[42px] rounded-full overflow-hidden border border-green-neon/45 shadow-[0_0_12px_rgba(183,255,26,0.35),0_0_18px_rgba(255,30,45,0.18)] flex items-center justify-center bg-black flex-shrink-0 transition-shadow duration-300 group-hover:shadow-[0_0_20px_rgba(183,255,26,0.55),0_0_28px_rgba(255,30,45,0.3)]">
            <img src={logo} alt="Logo TEAM BSCL" className="w-full h-full object-cover scale-[1.55]" />
          </span>
          TEAM <span className="text-green-neon">BSCL</span>
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative font-display text-[0.78rem] tracking-[0.12em] uppercase text-steel hover:text-white transition-colors duration-200 py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-green-neon shadow-[0_0_8px_rgba(183,255,26,0.55)] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-green-neon"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={`lg:hidden fixed top-[78px] left-0 right-0 bottom-0 bg-bg-main/98 backdrop-blur-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <ul className="flex flex-col pt-8">
          {LINKS.map((link) => (
            <li key={link.href} className="border-b border-white/10">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-center py-5 font-display text-lg text-white uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
