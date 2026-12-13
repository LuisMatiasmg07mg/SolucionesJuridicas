import { motion } from 'framer-motion';
import { FaGavel, FaScaleUnbalanced, FaFileContract, FaUserShield, FaBuilding, FaRoad } from 'react-icons/fa6';

const services = [
    {
        icon: <FaGavel />,
        title: "Derecho Penal",
        description: "Defensa jurídica especializada, controles de detención y querellas."
    },
    {
        icon: <FaScaleUnbalanced />,
        title: "Derecho Civil",
        description: "Asesoría integral en conflictos civiles, contratos y obligaciones."
    },
    {
        icon: <FaFileContract />,
        title: "Derecho Laboral",
        description: "Protección de derechos del trabajador y asesoría a empresas."
    },
    {
        icon: <FaUserShield />,
        title: "Derecho de Familia",
        description: "Divorcios, pensiones de alimentos y cuidado personal."
    },
    {
        icon: <FaBuilding />,
        title: "Derecho Corporativo",
        description: "Constitución de sociedades y asesoría legal para empresas."
    },
    {
        icon: <FaRoad />,
        title: "Ley de Tránsito",
        description: "Defensa en causas por accidentes de tránsito y policía local."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-light text-primary">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-primary mb-4">Áreas de Práctica</h2>
                    <div className="w-24 h-1 bg-accent mx-auto"></div>
                    <p className="mt-4 text-ink-muted max-w-2xl mx-auto">
                        Ofrecemos asesoría legal integral en diversas ramas del derecho, garantizando una representación profesional y ética.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.06, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                            className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 hover:border-accent transition-[border-color,transform] duration-300 hover:-translate-y-1"
                        >
                            <div className="text-4xl text-accent mb-6" aria-hidden="true">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-serif font-bold mb-3">{service.title}</h3>
                            <p className="text-ink-muted leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
