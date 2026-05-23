import { useScrollReveal } from './hooks/useScrollReveal'
import { Cursor }   from './components/Cursor'
import { Navbar }   from './components/Navbar'
import { Hero }     from './components/Hero'
import { Services } from './components/Services'
import { Process }  from './components/Process'
import { About }    from './components/About'
import { Contact }  from './components/Contact'
import { Footer }   from './components/Footer'

export default function App() {
  useScrollReveal()

  return (
    <>
      <Cursor />
      <Navbar />

      <main>
        <Hero />

        <div className="divider" />
        <Services />

        <div className="divider" />
        <Process />

        <div className="divider" />
        <About />

        <div className="divider" />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
