import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Clubs from './components/Clubs'
import Players from './components/Players'
import EventsAndPrizes from './components/EventsAndPrizes'
import Community from './components/Community'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative bg-bg-main text-steel font-body">
      <div className="app-bg-texture" />
      <Navbar />
      <main className="relative z-[1]">
        <Hero />
        <About />
        <Clubs />
        <Players />
        <EventsAndPrizes />
        <Community />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
