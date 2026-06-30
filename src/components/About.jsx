import { motion } from 'framer-motion'
import { PartyPopper, Trophy, Users } from 'lucide-react'
import SectionHeading from './SectionHeading'

const PILLARS = [
  {
    icon: PartyPopper,
    title: 'Participar',
    text: 'Eventos, retos y dinámicas abiertas a todos los miembros de la comunidad.',
  },
  {
    icon: Trophy,
    title: 'Ganar premios',
    text: 'Brawl Pass, gemas, roles especiales y reconocimientos para los participantes.',
  },
  {
    icon: Users,
    title: 'Crecer juntos',
    text: '6 clubs, una sola comunidad activa, amigable y en constante crecimiento.',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="py-28 bg-bg-secondary border-y border-white/10 relative">
      <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="relative h-[280px] md:h-[380px] glass-panel clip-claw-panel flex items-center justify-center overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 30% 20%, rgba(183,255,26,0.16), transparent 55%), radial-gradient(circle at 80% 90%, rgba(255,30,45,0.16), transparent 55%)',
              }}
            />
            <span
              className="relative z-[1] font-display font-black text-[5rem] md:text-[7.5rem] tracking-wide"
              style={{ color: 'transparent', WebkitTextStroke: '2px rgba(191,199,213,0.3)' }}
            >
              BSCL
            </span>
          </div>

          <div className="flex flex-col mt-8">
            {PILLARS.map((p, i) => {
              const Icon = p.icon
              return (
                <div
                  key={p.title}
                  className={`flex gap-4 py-4 ${i !== PILLARS.length - 1 ? 'border-b border-white/10' : ''}`}
                >
                  <div className="w-[42px] h-[42px] flex-shrink-0 border border-green-neon bg-green-neon/5 flex items-center justify-center text-green-neon shadow-[0_0_14px_rgba(183,255,26,0.25),inset_0_1px_0_rgba(255,255,255,0.1)]"
                    style={{ clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 0 100%, 0 8px)' }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-white text-base uppercase tracking-wide mb-1">{p.title}</h3>
                    <p className="text-[0.95rem] text-steel leading-relaxed">{p.text}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="Quiénes somos"
            title="Una comunidad,"
            highlight="varios clubs"
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="mt-6 space-y-4 text-[1.08rem] leading-relaxed text-steel"
          >
            <p>
              <strong className="text-white font-bold">TEAM BSCL</strong> es una comunidad de Brawl
              Stars formada por varios clubs, creada para organizar eventos, retos, dinámicas y
              premios para sus miembros.
            </p>
            <p>
              Nuestro objetivo es unir jugadores, crear actividades y hacer crecer una comunidad
              activa dentro del juego. Cada club tiene su propia identidad, pero todos forman parte
              de una misma familia bajo el escudo del dragón.
            </p>
            <p>Si buscas un espacio para participar, divertirte y conocer gente nueva, este es tu lugar.</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

