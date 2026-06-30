import SectionHeading from './SectionHeading'
import ClubCard from './ClubCard'
import { CLUBS } from '../data/clubsData'

export default function Clubs() {
  return (
    <section id="clubs" className="py-28">
      <div className="max-w-[1240px] mx-auto px-6">
        <SectionHeading
          eyebrow="La comunidad"
          title="Nuestros"
          highlight="Clubs"
          description="TEAM BSCL está formado por 6 clubs de Brawl Stars, cada uno con su propia identidad y miembros activos. Estos clubs forman parte de una misma comunidad donde se realizan eventos, minijuegos semanales, votaciones y sorteos para los miembros."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-14">
          {CLUBS.map((club, i) => (
            <ClubCard key={club.name} club={club} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
