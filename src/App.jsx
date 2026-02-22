import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Team />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
