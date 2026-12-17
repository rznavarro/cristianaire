import Hero from './hero/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Process from './sections/Process'
import Equipment from './sections/Equipment'
import Clients from './sections/Clients'
import Gallery from './sections/Gallery'
import Faq from './sections/Faq'
import Contact from './sections/Contact'
import FinalCta from './sections/FinalCta'
import Footer from './sections/Footer'
import Floating from './sections/Floating'

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Equipment />
        <Clients />
        <Gallery />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <Floating />
    </>
  )
}
