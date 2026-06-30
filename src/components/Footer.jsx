import { FaDiscord, FaTiktok, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { SOCIAL_LINKS } from '../data/teamData'

const FOOTER_SOCIALS = [
  { icon: FaDiscord, href: SOCIAL_LINKS.discord, label: 'Discord' },
  { icon: FaTiktok, href: SOCIAL_LINKS.tiktok, label: 'TikTok' },
  { icon: FaInstagram, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
  { icon: FaWhatsapp, href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-white/10 pt-16 pb-8">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="flex flex-wrap justify-between items-start gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="font-display text-2xl font-black text-white tracking-wide">
              TEAM <span className="text-green-neon">BSCL</span>
            </div>
            <p className="text-steel text-[0.92rem] mt-2.5 max-w-[320px]">
              Comunidad de Brawl Stars formada por varios clubs. Eventos, retos y premios para todos.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div>
              <h4 className="font-display text-[0.74rem] tracking-[0.12em] uppercase text-green-neon mb-4">
                Navegación
              </h4>
              {[
                ['Inicio', '#inicio'],
                ['Nosotros', '#nosotros'],
                ['Clubs', '#clubs'],
                ['Miembros', '#jugadores'],
                ['Eventos', '#eventos'],
              ].map(([label, href]) => (
                <a key={href} href={href} className="block text-steel text-[0.9rem] mb-2.5 hover:text-white transition-colors">
                  {label}
                </a>
              ))}
            </div>
            <div>
              <h4 className="font-display text-[0.74rem] tracking-[0.12em] uppercase text-green-neon mb-4">
                Comunidad
              </h4>
              {FOOTER_SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-steel text-[0.9rem] mb-2.5 hover:text-white transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between items-center gap-4 pt-6">
          <p className="text-steel text-[0.82rem]">© 2026 TEAM BSCL. Todos los derechos reservados.</p>
          <div className="flex gap-3.5">
            {FOOTER_SOCIALS.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-steel hover:border-green-neon hover:text-green-neon hover:shadow-[0_0_14px_rgba(183,255,26,0.3)] transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
