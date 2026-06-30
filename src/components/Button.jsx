export default function Button({
  children,
  href = '#',
  variant = 'primary',
  icon,
  iconPosition = 'left',
  className = '',
  target,
  rel,
}) {
  const base =
    'clip-claw-btn inline-flex items-center justify-center gap-2 font-display text-[0.8rem] tracking-wider uppercase font-bold px-8 py-4 transition-all duration-300 ease-out relative overflow-hidden'

  const variants = {
    primary:
      'bg-gradient-to-b from-green-neon to-[#9fe015] text-[#07140a] shadow-glow-green hover:-translate-y-1 hover:shadow-glow-green-lg hover:brightness-110 active:translate-y-0',
    outline:
      'bg-white/[0.02] text-white border border-[1.5px] border-red-neon shadow-[0_0_16px_rgba(255,30,45,0.18)_inset] hover:-translate-y-1 hover:shadow-glow-red hover:bg-red-neon/[0.08] active:translate-y-0',
  }

  return (
    <a href={href} target={target} rel={rel} className={`${base} ${variants[variant]} ${className}`}>
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </a>
  )
}
