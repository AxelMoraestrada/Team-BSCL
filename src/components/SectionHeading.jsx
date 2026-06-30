import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, highlight, center = false, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={center ? 'text-center' : ''}
    >
      <div
        className={`font-display text-[0.72rem] tracking-[0.32em] uppercase text-green-neon flex items-center gap-3 mb-4 ${
          center ? 'justify-center' : ''
        }`}
      >
        <span className="w-6 h-[2px] bg-green-neon shadow-[0_0_8px_rgba(183,255,26,0.55)]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-white font-extrabold uppercase tracking-tight text-[clamp(2rem,4vw,3rem)] leading-tight">
        {title} <span className="text-green-neon">{highlight}</span>
      </h2>
      {description && (
        <p className={`mt-4 text-steel text-base max-w-xl ${center ? 'mx-auto' : ''}`}>{description}</p>
      )}
    </motion.div>
  )
}
