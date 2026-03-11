import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import About from './components/About'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Promo from './components/Promo'
import FAQ from './components/FAQ'
import Location from './components/Location'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <Gallery />
        <Reviews />
        <Promo />
        <FAQ />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
