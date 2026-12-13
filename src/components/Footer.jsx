import { FaInstagram, FaWhatsapp, FaScaleUnbalancedFlip } from 'react-icons/fa6';
import { CONTACT, whatsappUrl } from '../config';

const links = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Áreas de práctica', href: '#services' },
    { name: 'Equipo', href: '#team' },
    { name: 'Contacto', href: '#contact' },
];

const Footer = () => (
    <footer className="bg-primary pt-16 pb-10 border-t border-white/5 text-slate-400">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                <div>
                    <div className="flex items-center gap-2 mb-4 text-light">
                        <FaScaleUnbalancedFlip className="text-accent text-2xl" aria-hidden="true" />
                        <span className="font-serif text-xl font-bold tracking-wide">SOLUCIONES <span className="text-accent">JURÍDICAS</span></span>
                    </div>
                    <p className="text-sm leading-relaxed max-w-xs">Asesoría legal integral en Santiago. Un equipo multidisciplinario a tu servicio.</p>
                </div>
                <nav aria-label="Pie de página">
                    <h2 className="text-light font-bold mb-4 font-sans text-base">Secciones</h2>
                    <ul className="space-y-2 text-sm">
                        {links.map((l) => <li key={l.href}><a href={l.href} className="hover:text-accent transition-colors">{l.name}</a></li>)}
                    </ul>
                </nav>
                <div>
                    <h2 className="text-light font-bold mb-4 font-sans text-base">Contacto</h2>
                    <ul className="space-y-2 text-sm">
                        <li><a href={`mailto:${CONTACT.email}`} className="hover:text-accent transition-colors">{CONTACT.email}</a></li>
                        <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent transition-colors"><FaWhatsapp aria-hidden="true" /> {CONTACT.phoneDisplay}</a></li>
                        <li><a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent transition-colors"><FaInstagram aria-hidden="true" /> @solucionesjuridicascl</a></li>
                    </ul>
                </div>
            </div>
            <p className="border-t border-white/5 pt-8 text-center text-xs">
                © {new Date().getFullYear()} Soluciones Jurídicas. Todos los derechos reservados. · Sitio por LMMG
            </p>
        </div>
    </footer>
);

export default Footer;
