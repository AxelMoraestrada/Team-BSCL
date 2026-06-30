import SectionHeading from './SectionHeading'
import PlayerCard from './PlayerCard'
import { MEMBERS } from '../data/teamData'

export default function Players() {
  return (
    <section id="jugadores" className="py-28">
      <div className="max-w-[1240px] mx-auto px-6">
        <SectionHeading
          eyebrow="Caras de la comunidad"
          title="Miembros"
          highlight="Destacados"
          description="Algunos de los miembros que dan vida a la comunidad día a día, dentro y fuera del juego."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-14">
          {MEMBERS.map((player, i) => (
            <PlayerCard key={player.image} player={player} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
