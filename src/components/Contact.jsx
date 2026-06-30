import { motion } from 'framer-motion'
import { FaWhatsapp, FaDiscord } from 'react-icons/fa'
import { SOCIAL_LINKS } from '../data/teamData'
import Button from './Button'

export default function Contact() {
  return (
    <section id="contacto" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[40px] bg-[radial-gradient(circle,rgba(183,255,26,0.12),transparent_70%)]" />
      </div>

      <div className="max-w-[800px] mx-auto px-6 text-center relative z-[1]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="glass-panel clip-claw-panel px-8 py-14 md:px-16 md:py-16 shadow-[0_25px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="font-display text-[0.72rem] tracking-[0.32em] uppercase text-red-neon mb-4">
            ¿Quieres unirte?
          </div>
          <h2 className="font-display text-white font-extrabold uppercase text-[clamp(1.8rem,4vw,2.6rem)] leading-tight">
            Únete a la <span className="text-green-neon">comunidad</span>
          </h2>
          <p className="text-steel mt-5 text-base max-w-md mx-auto">
            Cuéntanos tu main, tus copas y qué club te gustaría conocer. Únete a nuestro grupo
            de WhatsApp o a Discord para hablar con la comunidad directamente.
          </p>

          <div className="flex flex-wrap gap-5 justify-center mt-9">
            <Button
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              icon={<FaWhatsapp size={18} />}
            >
              Únete al grupo de WhatsApp
            </Button>
            <Button
              href={SOCIAL_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              icon={<FaDiscord size={18} />}
            >
              Únete a Discord
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
