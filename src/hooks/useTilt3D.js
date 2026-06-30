import { useRef, useCallback } from 'react'

/**
 * Hook ligero (sin librerías externas) que da a una card un efecto de inclinación 3D
 * tipo "trading card holográfica" siguiendo el cursor, inspirado en las cards de
 * personaje del propio juego. Pensado para usarse junto con la clase .holo-card
 * (definida en index.css), que aporta perspective + transform-style + el brillo
 * especular que se desliza por la superficie.
 *
 * Por qué un hook propio y no una librería: el efecto es ~15 líneas de matemática de
 * rotación basada en la posición del mouse dentro del elemento. Añadir una dependencia
 * solo para esto sería más peso de bundle que la solución misma, y el comportamiento
 * por defecto de cualquier librería de tilt necesitaría igual de personalización para
 * encajar con el resto de la interacción (glow de color, reset on leave, etc).
 *
 * Se desactiva automáticamente si el usuario tiene reduced-motion activado, o en
 * pantallas táctiles (no hay "hover" real con el dedo, y evita cálculos innecesarios).
 */
export function useTilt3D(maxTilt = 10) {
  const ref = useRef(null)

  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

  const handleMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion || isTouch || !ref.current) return
      const el = ref.current
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height

      const rotateY = (x - 0.5) * maxTilt * 2
      const rotateX = (0.5 - y) * maxTilt * 2

      el.style.setProperty('--tilt-x', `${rotateX}deg`)
      el.style.setProperty('--tilt-y', `${rotateY}deg`)
      el.style.setProperty('--glow-x', `${x * 100}%`)
      el.style.setProperty('--glow-y', `${y * 100}%`)
    },
    [maxTilt, prefersReducedMotion, isTouch]
  )

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.setProperty('--tilt-x', '0deg')
    ref.current.style.setProperty('--tilt-y', '0deg')
  }, [])

  return { ref, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave }
}
