import { FaWhatsapp } from 'react-icons/fa6';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-primary font-sans text-light selection:bg-accent selection:text-primary">
      <Navbar />

      <main>
        <Hero />
        <Services />
        <Team />
        <Contact />
      </main>

      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/569XXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 active:scale-90 transition-transform duration-300 animate-bounce-slow"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp className="text-3xl" />
      </a>

      {/* Scroll to Top helper could go here */}
    </div>
  )
}

export default App;
