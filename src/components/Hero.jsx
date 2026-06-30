import { motion } from 'framer-motion'
import logo from '../assets/logo.png'
import Button from './Button'
import { useTilt3D } from '../hooks/useTilt3D'

const STATS = [
  { value: '6', label: 'Clubs', color: 'text-green-neon' },
  { value: '+230', label: 'Integrantes', color: 'text-red-neon' },
  {
    value: 'Top 197',
    label: 'Región Perú',
    color: 'text-green-neon',
    note: 'Hito alcanzado por la comunidad TEAM BSCL dentro de la región Perú.',
  },
  { value: 'Activos', label: 'Eventos y premios', color: 'text-red-neon' },
]

export default function Hero() {
  const tilt = useTilt3D(6)

  return (
    <header id="inicio" className="relative min-h-screen flex items-center pt-[78px] overflow-hidden">
      {/* Glows ambientales */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute w-[620px] h-[620px] rounded-full -top-[180px] -left-[180px] blur-[10px] bg-[radial-gradient(circle,rgba(183,255,26,0.55),transparent_70%)] animate-floatGlow" />
        <div className="absolute w-[680px] h-[680px] rounded-full -bottom-[220px] -right-[220px] blur-[10px] bg-[radial-gradient(circle,rgba(255,30,45,0.5),transparent_70%)] animate-floatGlowSlow" />
        {/* Patrón de escamas sutil inspirado en el dragón del logo, muy tenue para no competir con el contenido */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" preserveAspectRatio="none">
          <defs>
            <pattern id="scalePattern" width="44" height="38" patternUnits="userSpaceOnUse">
              <path
                d="M22 0 C30 0 34 8 34 16 C34 24 30 32 22 38 C14 32 10 24 10 16 C10 8 14 0 22 0 Z"
                fill="none"
                stroke="#B7FF1A"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#scalePattern)" />
        </svg>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 relative z-[1] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 font-display text-[0.74rem] tracking-[0.3em] uppercase text-red-neon border border-red-neon/40 bg-red-neon/[0.06] px-4 py-2 mb-6">
              <span className="w-[7px] h-[7px] rounded-full bg-red-neon shadow-[0_0_10px_#FF1E2D] animate-pulseDot" />
              Comunidad de Clubs de Brawl Stars
            </div>

            <h1 className="font-display font-black uppercase text-white text-glow-white text-[clamp(3rem,9vw,6.4rem)] leading-[1.05]">
              TEAM <span className="text-green-neon" style={{ WebkitTextStroke: '1px rgba(183,255,26,0.4)' }}>BSCL</span>
            </h1>

            <p className="font-display uppercase font-bold tracking-wider text-steel text-[clamp(1rem,2vw,1.3rem)] mt-4">
              Comunidad de <span className="text-red-neon">Brawl Stars</span>
            </p>

            <p className="mt-5 text-[1.08rem] leading-relaxed text-steel max-w-[520px] mx-auto lg:mx-0">
              Somos BSCL: una comunidad formada por 6 clubs donde se organizan eventos, retos
              y dinámicas con premios. Un espacio para participar, divertirse y crecer junto a
              otros jugadores.
            </p>

            <div className="flex flex-wrap gap-5 mt-10 justify-center lg:justify-start">
              <Button href="#contacto" variant="primary">
                Únete a la Comunidad
              </Button>
              <Button href="#clubs" variant="outline">
                Ver Clubs
              </Button>
            </div>

            {/* Panel de stats con glassmorphism */}
            <div className="glass-panel inline-block rounded-2xl px-6 py-5 mt-12 mx-auto lg:mx-0">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-5">
                {STATS.map((s) => (
                  <div key={s.label} title={s.note}>
                    <div className={`font-display font-extrabold text-[1.7rem] sm:text-[1.9rem] ${s.color}`}>{s.value}</div>
                    <div className="text-[0.7rem] tracking-[0.14em] uppercase text-steel mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[0.78rem] text-steel/70 mt-3 max-w-[420px] mx-auto lg:mx-0">
              Top 197 región Perú: hito alcanzado por la comunidad TEAM BSCL.
            </p>
          </motion.div>

          {/* Logo grande con anillos orbitales + holo tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
            className="relative flex items-center justify-center h-[340px] md:h-[460px] holo-card-wrap"
          >
            <div className="absolute w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full border border-green-neon/30 animate-spinSlow">
              <span className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[10px] h-[10px] rounded-full bg-green-neon shadow-[0_0_12px_#B7FF1A]" />
              <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-[10px] h-[10px] rounded-full bg-red-neon shadow-[0_0_12px_#FF1E2D]" />
            </div>
            <div className="absolute w-[350px] h-[350px] md:w-[440px] md:h-[440px] rounded-full border border-dashed border-red-neon/25 animate-spinSlowReverse" />

            <div
              ref={tilt.ref}
              onMouseMove={tilt.onMouseMove}
              onMouseLeave={tilt.onMouseLeave}
              className="holo-card group relative z-[2] w-[220px] h-[220px] md:w-[300px] md:h-[300px] rounded-[28px] border border-white/10 bg-bg-secondary flex items-center justify-center p-2 overflow-hidden shadow-[0_0_50px_rgba(255,30,45,0.28),0_0_80px_rgba(183,255,26,0.16),0_25px_50px_rgba(0,0,0,0.6)]"
            >
              <img
                src={logo}
                alt="Logo oficial de TEAM BSCL: dragón gris con detalles verde neón y contorno rojo"
                className="w-full h-full object-contain rounded-[20px]"
                style={{ filter: 'drop-shadow(0 0 18px rgba(255,30,45,0.25))' }}
              />
              <div className="holo-card-shine rounded-[28px]" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[2]">
        <span className="font-display text-[0.65rem] tracking-[0.2em] uppercase text-steel">Scroll</span>
        <div className="w-px h-9 bg-gradient-to-b from-green-neon to-transparent animate-pulse" />
      </div>
    </header>
  )
}

