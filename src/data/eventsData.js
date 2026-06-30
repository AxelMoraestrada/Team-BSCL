import { Gamepad2, Vote, Users2 } from 'lucide-react'

// Edita aquí los tipos de eventos internos de la comunidad: se reflejan en la sección Eventos y Premios.
export const EVENTS = [
  {
    icon: Gamepad2,
    title: 'Minijuegos semanales',
    text: 'Dinámicas cortas dentro de los clubs cada semana, pensadas para divertirse y participar sin presión.',
    prize: 'Brawl Pass o gemas',
    accent: 'green',
  },
  {
    icon: Vote,
    title: 'Eventos por votación',
    text: 'La comunidad propone y vota qué actividad se realiza, para que las dinámicas reflejen lo que todos quieren jugar.',
    prize: 'Roles especiales y reconocimiento',
    accent: 'red',
  },
  {
    icon: Users2,
    title: 'Eventos de comunidad',
    text: 'Dinámicas para unir a los clubs, conocer nuevos miembros y fortalecer la cultura BSCL.',
    prize: 'Puesto destacado en la página o Discord',
    accent: 'green',
  },
]
