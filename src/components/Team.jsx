import { motion } from 'framer-motion';
import { teamMembers } from '../data/team';
import { FaUserTie } from 'react-icons/fa6'; // Fallback icon

const Team = () => {
    return (
        <section id="team" className="py-24 bg-white text-primary">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-accent font-bold tracking-widest uppercase text-sm">Nuestro Equipo</span>
                    <h2 className="text-4xl font-serif font-bold mt-2">Abogados Expertos</h2>
                    <div className="w-16 h-1 bg-accent mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="relative overflow-hidden rounded-lg shadow-lg aspect-[3/4] mb-6 bg-gray-200">
                                {/* Image Placeholder Note: 
                    If images are missing, this fallback will show. 
                    Ensure images are in public/assets/ with correct names. 
                */}
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "https://via.placeholder.com/400x500?text=No+Image"; // Or hide and show icon
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                                <div className="hidden absolute inset-0 items-center justify-center bg-gray-100 text-gray-400">
                                    <FaUserTie className="text-6xl" />
                                </div>

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <p className="text-white text-sm">
                                        {member.specialties.slice(0, 3).join(" • ")}...
                                    </p>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold font-serif text-primary">{member.name}</h3>
                            <p className="text-accent text-sm font-medium uppercase tracking-wide">Abogado</p>

                            <ul className="mt-4 space-y-1">
                                {member.specialties.slice(0, 4).map((spec, i) => ( // Show first 4 specialties
                                    <li key={i} className="text-xs text-text-muted flex items-center gap-2">
                                        <span className="w-1 h-1 bg-accent rounded-full"></span>
                                        {spec}
                                    </li>
                                ))}
                                {member.specialties.length > 4 && (
                                    <li className="text-xs text-accent italic">+ {member.specialties.length - 4} más</li>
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
