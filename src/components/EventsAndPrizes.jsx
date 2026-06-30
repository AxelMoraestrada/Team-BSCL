import { motion } from 'framer-motion'
import { Gift, ArrowRight } from 'lucide-react'
import brawlPass from '../assets/brawl-pass.png'
import SectionHeading from './SectionHeading'
import { EVENTS } from '../data/eventsData'
import { useTilt3D } from '../hooks/useTilt3D'
import Button from './Button'

const ACCENT_STYLES = {
  green: {
    border: 'border-l-green-neon',
    text: 'text-green-neon',
    iconBorder: 'border-green-neon',
    iconShadow: 'shadow-[0_0_14px_rgba(183,255,26,0.3)]',
  },
  red: {
    border: 'border-l-red-neon',
    text: 'text-red-neon',
    iconBorder: 'border-red-neon',
    iconShadow: 'shadow-[0_0_14px_rgba(255,30,45,0.3)]',
  },
}

export default function EventsAndPrizes() {
  const tilt = useTilt3D(5)

  return (
    <section id="eventos" className="py-28 bg-bg-secondary border-y border-white/10 relative overflow-hidden">
      {/* Glow ambiental dorado sutil, exclusivo de esta sección por el premio */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[520px] h-[520px] rounded-full top-1/3 -right-[160px] blur-[20px] bg-[radial-gradient(circle,rgba(255,200,40,0.10),transparent_70%)]" />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 relative z-[1]">
        <SectionHeading
          eyebrow="Diversión y participación"
          title="Eventos y"
          highlight="Premios"
          description="En TEAM BSCL realizamos eventos internos para fortalecer la participación, la unión y el crecimiento de nuestros jugadores. Los miembros del club podrán participar en torneos amistosos, retos semanales y dinámicas especiales, donde los más participativos podrán ganar premios como Brawl Pass, gemas, roles exclusivos y reconocimientos dentro de la comunidad."
        />

        {/* Card principal destacada: Brawl Pass */}
        <div className="holo-card-wrap mt-14">
          <motion.div
            ref={tilt.ref}
            onMouseMove={tilt.onMouseMove}
            onMouseLeave={tilt.onMouseLeave}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="holo-card group relative glass-panel shimmer-sweep clip-claw-panel overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.5)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] items-center relative z-[1]">
              {/* Imagen del premio con glow dorado/verde */}
              <div className="relative flex items-center justify-center py-14 px-8 md:py-20">
                <div className="absolute w-[320px] h-[320px] rounded-full blur-[5px] bg-[radial-gradient(circle,rgba(255,200,40,0.35),rgba(183,255,26,0.12)_55%,transparent_75%)] animate-floatGlow" />
                <motion.img
                  src={brawlPass}
                  alt="Brawl Pass, premio de los sorteos periódicos de la comunidad TEAM BSCL"
                  loading="lazy"
                  initial={{ rotate: -8 }}
                  whileInView={{ rotate: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.06, rotate: 2 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="relative z-[1] w-[260px] md:w-[320px] drop-shadow-[0_0_35px_rgba(255,200,40,0.45)]"
                />
              </div>

              {/* Texto del premio destacado */}
              <div className="px-8 md:px-4 pb-12 md:pb-0 md:pr-14">
                <div className="inline-flex items-center gap-2 font-display text-[0.68rem] tracking-[0.2em] uppercase text-yellow-300/90 border border-yellow-300/30 bg-yellow-300/[0.06] px-3 py-1.5 mb-5">
                  <Gift size={14} />
                  Premio destacado
                </div>
                <h3 className="font-display text-white font-extrabold uppercase text-2xl md:text-3xl leading-tight">
                  Sorteos de Brawl Pass <span className="text-green-neon">cada cierto tiempo</span>
                </h3>
                <p className="mt-4 text-steel leading-relaxed">
                  Cada cierto tiempo realizamos sorteos dentro de la comunidad. Los miembros que
                  participan entran a la rifa para ganar Brawl Pass, gemas y otros premios dentro
                  de sus clubs.
                </p>
              </div>
            </div>

            <div className="holo-card-shine clip-claw-panel" />
          </motion.div>
        </div>

        {/* Cards secundarias: tipos de evento */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          {EVENTS.map((event, i) => {
            const Icon = event.icon
            const accent = ACCENT_STYLES[event.accent]
            return (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
                className={`bg-bg-card border border-white/10 border-l-[3px] ${accent.border} px-7 py-8 transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]`}
              >
                <div
                  className={`w-11 h-11 flex items-center justify-center border ${accent.iconBorder} ${accent.iconShadow} ${accent.text} mb-5`}
                  style={{ clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 0 100%, 0 8px)' }}
                >
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-white text-lg uppercase mb-2">{event.title}</h3>
                <p className="text-[0.92rem] leading-relaxed text-steel">{event.text}</p>
                <div className="mt-5 pt-4 border-t border-white/10">
                  <span className="block text-[0.68rem] tracking-[0.14em] uppercase text-steel mb-1">
                    Premio
                  </span>
                  <span className={`font-display font-bold text-sm ${accent.text}`}>{event.prize}</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center mt-12 text-center"
        >
          <Button href="#contacto" variant="primary" icon={<ArrowRight size={18} />} iconPosition="right">
            Participar en eventos
          </Button>
          <p className="text-steel/70 text-[0.82rem] mt-6 max-w-md">
            Los premios estarán sujetos a disponibilidad y serán anunciados en los canales
            oficiales de la comunidad.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
