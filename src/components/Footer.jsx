import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa6';
import { FaScaleUnbalancedFlip } from 'react-icons/fa6';

const Footer = () => {
    return (
        <footer className="bg-primary pt-20 pb-10 border-t border-white/5 text-text-muted">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-6 text-light">
                            <div className="text-accent text-2xl">
                                <FaScaleUnbalancedFlip />
                            </div>
                            <span className="font-serif text-xl font-bold tracking-wide">
                                SOLUCIONES <span className="text-accent">JURÍDICAS</span>
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6">
                            Comprometidos con la excelencia legal y la defensa de sus derechos.
                            Un equipo multidisciplinario a su servicio.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-primary transition-colors">
                                <FaFacebook />
                            </a>
                            <a href="https://www.instagram.com/solucionesjuridicascl/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-primary transition-colors">
                                <FaInstagram />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-primary transition-colors">
                                <FaLinkedin />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-light font-bold mb-6">Enlaces Rápidos</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#hero" className="hover:text-accent transition-colors">Inicio</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Áreas de Práctica</a></li>
                            <li><a href="#team" className="hover:text-accent transition-colors">Nuestro Equipo</a></li>
                            <li><a href="#contact" className="hover:text-accent transition-colors">Contacto</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-light font-bold mb-6">Legal</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-accent transition-colors">Política de Privacidad</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Términos de Uso</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Aviso Legal</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-light font-bold mb-6">Boletín Informativo</h4>
                        <p className="text-sm mb-4">Suscríbete para recibir noticias legales relevantes.</p>
                        <form className="flex">
                            <input
                                type="email"
                                placeholder="Tu email"
                                className="bg-white/5 border border-white/10 rounded-l-md px-4 py-2 w-full focus:outline-none focus:border-accent text-light text-sm"
                            />
                            <button className="bg-accent text-primary px-4 py-2 rounded-r-md font-bold hover:bg-accent-hover transition-colors">
                                OK
                            </button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-white/5 pt-8 text-center text-xs">
                    <p>&copy; {new Date().getFullYear()} Soluciones Jurídicas. Todos los derechos reservados. | Creado por LMMG</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
