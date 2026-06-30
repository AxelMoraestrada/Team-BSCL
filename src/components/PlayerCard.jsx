import { motion } from 'framer-motion'
import { useTilt3D } from '../hooks/useTilt3D'

// Mapa de imágenes disponible en build time: import.meta.glob carga todos los archivos de
// src/assets que coincidan, así el proyecto compila aunque algún miembro1.png... aún no exista
// con la foto final — solo hay que reemplazar el archivo, sin tocar este componente.
const memberImages = import.meta.glob('../assets/miembro*.png', { eager: true, import: 'default' })

function resolveImage(filename) {
  const match = Object.entries(memberImages).find(([path]) => path.endsWith(`/${filename}`))
  return match ? match[1] : null
}

export default function PlayerCard({ player, index }) {
  const imageSrc = resolveImage(player.image)
  const tilt = useTilt3D(7)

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
        className="holo-card relative bg-bg-card border border-white/10 clip-claw-card hover:-translate-y-1 transition-transform duration-300"
      >
        <div className="relative z-[1] bg-bg-card clip-claw-card h-full overflow-hidden group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.55),0_0_30px_rgba(183,255,26,0.15)] transition-shadow duration-300">
          {/* Etiqueta sobre la imagen */}
          <span
            className="absolute top-0 right-0 z-[2] bg-red-neon text-[#1a0203] font-display text-[0.62rem] tracking-wider uppercase font-bold px-4 py-1.5 shadow-[0_0_14px_rgba(255,30,45,0.4)]"
            style={{ clipPath: 'polygon(14px 0, 100% 0, 100% 100%, 0 100%)', paddingLeft: '18px' }}
          >
            {player.tag}
          </span>

          {/* Imagen grande de perfil */}
          <div className="relative w-full aspect-[4/5] bg-bg-secondary overflow-hidden">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={`Foto de perfil de ${player.name} en Brawl Stars`}
                loading="lazy"
                width="403"
                height="503"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-steel/50 text-sm font-display uppercase tracking-wide">
                {player.image}
              </div>
            )}
            {/* Degradado inferior para legibilidad del nombre si se sobrepone en el futuro */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg-card to-transparent pointer-events-none" />
          </div>

          {/* Nombre + datos debajo de la imagen */}
          <div className="px-6 pt-4 pb-6">
            <h3 className="font-display text-white text-xl uppercase tracking-wide mb-3">{player.name}</h3>

            <div className="flex flex-col gap-2 pt-3 border-t border-white/10">
              <div className="flex justify-between text-[0.86rem]">
                <span className="text-steel uppercase tracking-wide text-[0.72rem] font-bold">Club</span>
                <span className="text-white font-bold">{player.club}</span>
              </div>
              <div className="flex justify-between text-[0.86rem]">
                <span className="text-steel uppercase tracking-wide text-[0.72rem] font-bold">Main</span>
                <span className="text-white font-bold">{player.brawler}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="holo-card-shine clip-claw-card" />
      </div>
    </motion.div>
  )
}
