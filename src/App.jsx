import { FaWhatsapp } from 'react-icons/fa6';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { whatsappUrl } from './config';

function App() {
  return (
    <div className="min-h-screen bg-primary font-sans text-light selection:bg-accent selection:text-primary">
      <a href="#contact" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-accent focus:text-primary focus:px-4 focus:py-2 focus:rounded-md">Ir al formulario de contacto</a>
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
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-transform duration-200"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp className="text-3xl" aria-hidden="true" />
      </a>

    </div>
  )
}

export default App;
