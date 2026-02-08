import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaLocationDot, FaWhatsapp } from 'react-icons/fa6';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-secondary text-light relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/30 skew-x-12 transform origin-bottom"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-accent font-bold tracking-widest uppercase text-sm">Contáctanos</span>
                        <h2 className="text-4xl font-serif font-bold mt-2 mb-6">¿Necesitas Asesoría Legal?</h2>
                        <p className="text-text-muted mb-10 text-lg">
                            Agenda una reunión con nuestros expertos. Estamos comprometidos con tu defensa y tranquilidad.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary p-4 rounded-lg text-accent text-xl">
                                    <FaPhone />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Teléfono</h4>
                                    <p className="text-text-muted">+56 9 1234 5678</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary p-4 rounded-lg text-accent text-xl">
                                    <FaWhatsapp />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">WhatsApp</h4>
                                    <p className="text-text-muted">+56 9 1234 5678</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary p-4 rounded-lg text-accent text-xl">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Email</h4>
                                    <p className="text-text-muted">contacto@solucionesjuridicas.cl</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary p-4 rounded-lg text-accent text-xl">
                                    <FaLocationDot />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Oficina</h4>
                                    <p className="text-text-muted">Av. Providencia 1234, Of. 505, Santiago</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 rounded-2xl shadow-2xl text-primary"
                    >
                        <h3 className="text-2xl font-bold mb-6 font-serif">Envíanos un mensaje</h3>
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Nombre</label>
                                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-accent transition-colors" placeholder="Tu nombre" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Teléfono</label>
                                    <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-accent transition-colors" placeholder="+56 9..." />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-accent transition-colors" placeholder="tu@email.com" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Asunto</label>
                                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-accent transition-colors">
                                    <option>Selecciona un área</option>
                                    <option>Derecho Penal</option>
                                    <option>Derecho Civil</option>
                                    <option>Derecho de Familia</option>
                                    <option>Derecho Laboral</option>
                                    <option>Otro</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Mensaje</label>
                                <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-accent transition-colors" placeholder="¿En qué podemos ayudarte?"></textarea>
                            </div>

                            <button type="submit" className="w-full btn-primary py-4 text-lg">
                                Enviar Mensaje
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
