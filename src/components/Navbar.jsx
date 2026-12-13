import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaScaleUnbalancedFlip } from 'react-icons/fa6';
import { whatsappUrl } from '../config';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', href: '#hero' },
        { name: 'Áreas de práctica', href: '#services' },
        { name: 'Equipo', href: '#team' },
        { name: 'Contacto', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || isOpen ? 'bg-primary shadow-lg py-2' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                {/* Logo */}
                <a href="#hero" className="flex items-center gap-2 group" aria-label="Soluciones Jurídicas, ir al inicio">
                    <div className="text-accent text-3xl" aria-hidden="true">
                        <FaScaleUnbalancedFlip />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-serif text-xl md:text-2xl font-bold tracking-wide text-light">
                            SOLUCIONES <span className="text-accent">JURÍDICAS</span>
                        </span>
                        <span className="text-[0.65rem] tracking-[0.2em] text-slate-400 uppercase hidden md:block">
                            Asesoría Legal Integral
                        </span>
                    </div>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-light/90 hover:text-accent font-medium text-sm tracking-wide transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                    <a
                        href={whatsappUrl('Hola, quiero agendar una consulta gratuita.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline text-sm px-5 py-2"
                    >
                        Consulta Gratuita
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    className="md:hidden text-2xl text-accent w-11 h-11 grid place-items-center"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                >
                    {isOpen ? <HiX /> : <HiMenu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        id="mobile-menu"
                        className="md:hidden bg-primary border-t border-white/10 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-light hover:text-accent font-medium py-2 border-b border-white/5"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href={whatsappUrl('Hola, quiero agendar una consulta gratuita.')}
                                className="btn-primary text-center mt-2"
                                onClick={() => setIsOpen(false)}
                            >
                                Consulta Gratuita
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
