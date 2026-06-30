import { motion } from 'framer-motion'
import { FaDiscord, FaTiktok, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import SectionHeading from './SectionHeading'
import { SOCIAL_LINKS } from '../data/teamData'

const SOCIALS = [
  {
    key: 'discord',
    label: 'Discord',
    desc: 'Únete al servidor',
    icon: FaDiscord,
    href: SOCIAL_LINKS.discord,
    hoverColor: '#5865F2',
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    desc: 'Clips y highlights',
    icon: FaTiktok,
    href: SOCIAL_LINKS.tiktok,
    hoverColor: '#FFFFFF',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    desc: 'Fotos y novedades',
    icon: FaInstagram,
    href: SOCIAL_LINKS.instagram,
    hoverColor: '#E1306C',
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    desc: 'Únete al grupo',
    icon: FaWhatsapp,
    href: SOCIAL_LINKS.whatsapp,
    hoverColor: '#25D366',
  },
]

export default function Community() {
  return (
    <section className="py-28 text-center">
      <div className="max-w-[1240px] mx-auto px-6">
        <SectionHeading
          eyebrow="Comunidad"
          title="Únete a la"
          highlight="manada"
          center
          description="Sigue a la comunidad, entérate de los próximos eventos y conoce a los demás clubs."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {SOCIALS.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative bg-bg-card border border-white/10 px-6 py-10 flex flex-col items-center gap-3 transition-shadow duration-300 overflow-hidden"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = s.hoverColor
                  e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.4), 0 0 30px ${s.hoverColor}40`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-70"
                  style={{ background: `linear-gradient(90deg, transparent, ${s.hoverColor}, transparent)` }}
                />
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-1 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${s.hoverColor}14`, border: `1px solid ${s.hoverColor}40` }}
                >
                  <Icon size={30} style={{ color: s.hoverColor }} />
                </div>
                <span className="font-display text-[0.85rem] tracking-wider uppercase text-white">
                  {s.label}
                </span>
                <small className="text-steel text-[0.78rem]">{s.desc}</small>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
