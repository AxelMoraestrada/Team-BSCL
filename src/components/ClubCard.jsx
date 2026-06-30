import { motion } from 'framer-motion'
import { CircleDot, Sparkles } from 'lucide-react'
import { useTilt3D } from '../hooks/useTilt3D'

const ACCENT = {
  green: {
    ring: 'border-green-neon',
    glow: 'shadow-[0_0_18px_rgba(183,255,26,0.35)]',
    text: 'text-green-neon',
    hoverShadow: 'group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.55),0_0_30px_rgba(183,255,26,0.18)]',
    gradientFrom: 'from-green-neon/50',
  },
  red: {
    ring: 'border-red-neon',
    glow: 'shadow-[0_0_18px_rgba(255,30,45,0.35)]',
    text: 'text-red-neon',
    hoverShadow: 'group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.55),0_0_30px_rgba(255,30,45,0.18)]',
    gradientFrom: 'from-red-neon/50',
  },
}

export default function ClubCard({ club, index }) {
  const accent = ACCENT[club.accent]
  const tilt = useTilt3D(8)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="holo-card-wrap group relative"
    >
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        className="holo-card relative bg-bg-card border border-white/10 clip-claw-card p-[2px] transition-transform duration-300 hover:-translate-y-1"
      >
        <div
          className={`absolute inset-0 clip-claw-card opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${accent.gradientFrom} via-transparent to-transparent`}
        />

        <div
          className={`relative z-[1] bg-bg-card clip-claw-card h-full flex flex-col px-6 pt-7 pb-7 transition-shadow duration-300 ${accent.hoverShadow}`}
        >
          <div className="flex items-center justify-between mb-4">
            <div
              className={`w-[58px] h-[58px] rounded-full bg-bg-secondary border-2 ${accent.ring} ${accent.glow} flex items-center justify-center text-2xl`}
            >
              {club.emoji}
            </div>
            <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-display tracking-wider uppercase text-green-neon border border-green-neon/30 bg-green-neon/[0.06] px-2.5 py-1">
              <CircleDot size={10} className="fill-green-neon" />
              {club.status}
            </span>
          </div>

          <h3 className="font-display text-white text-xl uppercase tracking-wide mb-3 break-words">{club.name}</h3>

          <p className="text-[0.92rem] leading-relaxed text-steel flex-grow">{club.description}</p>

          <div
            className={`mt-6 inline-flex items-center gap-2 font-display text-[0.74rem] tracking-wider uppercase font-bold ${accent.text} pt-4 border-t border-white/10`}
          >
            <Sparkles size={14} /> Parte de TEAM BSCL
          </div>
        </div>

        <div className="holo-card-shine clip-claw-card" />
      </div>
    </motion.div>
  )
}
