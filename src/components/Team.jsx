import { motion } from 'framer-motion';
import { teamMembers } from '../data/team';

const Team = () => {
    return (
        <section id="team" className="py-24 bg-white text-primary">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-amber-700 font-bold tracking-widest uppercase text-sm">Nuestro equipo</span>
                    <h2 className="text-4xl font-serif font-bold mt-2">Abogados Expertos</h2>
                    <div className="w-16 h-1 bg-accent mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="relative overflow-hidden rounded-lg shadow-lg aspect-[3/4] mb-6 bg-gray-200">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    loading="lazy" decoding="async"
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <p className="text-white text-sm">
                                        {member.specialties.slice(0, 3).join(" • ")}...
                                    </p>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold font-serif text-primary">{member.name}</h3>
                            <p className="text-amber-700 text-sm font-bold uppercase tracking-wide">Abogado</p>

                            <ul className="mt-4 space-y-1">
                                {member.specialties.slice(0, 4).map((spec) => (
                                    <li key={spec} className="text-sm text-ink-muted flex items-center gap-2">
                                        <span className="w-1 h-1 bg-accent rounded-full" aria-hidden="true"></span>
                                        {spec}
                                    </li>
                                ))}
                                {member.specialties.length > 4 && (
                                    <li className="text-sm text-amber-700 italic">+ {member.specialties.length - 4} más</li>
                                )}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
