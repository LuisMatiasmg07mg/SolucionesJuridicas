import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { teamMembers } from '../data/team';
import { whatsappUrl } from '../config';

const ease = [0.23, 1, 0.32, 1];

const Hero = () => {
    const [a, b, c] = teamMembers;
    return (
        <section id="hero" className="relative overflow-hidden bg-primary pt-32 pb-20 md:pt-40 md:pb-28">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_20%,rgba(212,175,55,0.12),transparent_70%)]" />

            <div className="container mx-auto px-4 md:px-8 relative grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
                    <p className="text-accent font-bold tracking-[0.18em] uppercase text-xs mb-5">Estudio jurídico · Santiago</p>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.08] mb-6 text-balance">
                        Defensa jurídica <span className="text-accent">clara, cercana y efectiva</span>
                    </h1>
                    <p className="text-lg text-slate-300 max-w-xl mb-10">
                        Cuatro abogados que te acompañan en causas penales, civiles, laborales, de familia y empresas.
                        Te explicamos tu caso en simple y te decimos qué hacer desde la primera conversación.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="#contact" className="btn-primary text-lg px-8 py-4 text-center">Agendar asesoría</a>
                        <a href={whatsappUrl('Hola, quiero hacer una consulta legal.')} target="_blank" rel="noopener noreferrer"
                           className="btn-outline text-lg px-8 py-4 border-white/70 text-white hover:bg-white hover:text-primary inline-flex items-center justify-center gap-2">
                            <FaWhatsapp aria-hidden="true" /> Escribir por WhatsApp
                        </a>
                    </div>
                    <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md border-t border-white/10 pt-6">
                        <div className="flex flex-col-reverse gap-1"><dt className="text-xs text-slate-400">Abogados</dt><dd className="text-3xl font-serif font-bold text-white">4</dd></div>
                        <div className="flex flex-col-reverse gap-1"><dt className="text-xs text-slate-400">Áreas de práctica</dt><dd className="text-3xl font-serif font-bold text-white">6</dd></div>
                        <div className="flex flex-col-reverse gap-1"><dt className="text-xs text-slate-400">Primera orientación</dt><dd className="text-3xl font-serif font-bold text-white">Gratis</dd></div>
                    </dl>
                </motion.div>

                <motion.div className="relative hidden md:grid grid-cols-2 gap-4 max-w-lg lg:ml-auto"
                            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease }}>
                    <img src={a.image} alt={a.name} width="350" height="460" className="row-span-2 w-full h-full object-cover object-top rounded-xl shadow-2xl" />
                    <img src={b.image} alt={b.name} width="350" height="220" className="w-full aspect-[4/5] object-cover object-top rounded-xl shadow-2xl" />
                    <img src={c.image} alt={c.name} width="350" height="220" className="w-full aspect-[4/5] object-cover object-top rounded-xl shadow-2xl" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
