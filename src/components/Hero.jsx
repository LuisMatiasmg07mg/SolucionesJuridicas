import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image Placeholder */}
            {/* PRO TIP: Once 'maso.jpg' is restored to public/assets/, add 'bg-hero-pattern' class here and remove the gradient */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary via-slate-900 to-black">
                {/* Optional: Add a subtle pattern overlay if desired */}
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 z-10" />

            {/* Content */}
            <div className="container mx-auto px-4 relative z-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 border border-accent/50 rounded-full text-accent text-sm tracking-widest uppercase mb-6 backdrop-blur-sm">
                        Expertos en Derecho
                    </span>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                        Defensa Jurídica <br />
                        <span className="text-accent">Integral y Efectiva</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
                        Comprometidos con la excelencia y la protección de sus derechos.
                        Su tranquilidad es nuestra prioridad.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <a href="#contact" className="btn-primary text-lg px-8 py-4">
                            Agendar Asesoría
                        </a>
                        <a href="#services" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
                            Nuestras Áreas
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-white/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1, duration: 1.5, repeat: Infinity }}
            >
                <span className="text-sm uppercase tracking-widest">Deslizar</span>
            </motion.div>
        </section>
    );
};

export default Hero;
