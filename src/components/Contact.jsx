import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaLocationDot, FaWhatsapp, FaCircleCheck } from 'react-icons/fa6';
import { CONTACT, whatsappUrl } from '../config';

const AREAS = ['Derecho Penal', 'Derecho Civil', 'Derecho de Familia', 'Derecho Laboral', 'Derecho Corporativo', 'Ley de Tránsito', 'Otro'];
const field = 'w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-base focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-colors';

const initial = { name: '', phone: '', email: '', area: '', message: '' };

function validate(v) {
    const e = {};
    if (!v.name.trim()) e.name = 'Escribe tu nombre.';
    if (!v.phone.trim() && !v.email.trim()) e.phone = 'Déjanos un teléfono o un email para responderte.';
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Revisa el email: parece incompleto.';
    if (!v.area) e.area = 'Elige el área de tu consulta.';
    if (v.message.trim().length < 10) e.message = 'Cuéntanos tu caso en al menos una frase.';
    return e;
}

const Contact = () => {
    const [values, setValues] = useState(initial);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

    const onSubmit = (e) => {
        e.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length) {
            document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
            return;
        }
        const text = `Hola, soy ${values.name}. Consulta sobre ${values.area}.\n\n${values.message}\n\nContacto: ${[values.phone, values.email].filter(Boolean).join(' · ')}`;
        window.open(whatsappUrl(text), '_blank', 'noopener');
        setSent(true);
        setValues(initial);
    };

    const items = [
        { Icon: FaPhone, label: 'Teléfono', value: CONTACT.phoneDisplay, href: `tel:+${CONTACT.whatsapp}` },
        { Icon: FaWhatsapp, label: 'WhatsApp', value: CONTACT.phoneDisplay, href: whatsappUrl() },
        { Icon: FaEnvelope, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
        { Icon: FaLocationDot, label: 'Oficina', value: CONTACT.address },
    ];

    const err = (k) => errors[k] && <p id={`e-${k}`} className="mt-1 text-sm text-red-700">{errors[k]}</p>;
    const aria = (k) => ({ id: `f-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined });

    return (
        <section id="contact" className="py-24 bg-secondary text-light relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                        <span className="text-accent font-bold tracking-widest uppercase text-sm">Contacto</span>
                        <h2 className="text-4xl font-serif font-bold mt-2 mb-6">¿Necesitas asesoría legal?</h2>
                        <p className="text-slate-300 mb-10 text-lg">
                            Cuéntanos tu caso y te respondemos con los próximos pasos. La primera orientación no tiene costo.
                        </p>

                        <ul className="space-y-6">
                            {items.map((it) => (
                                <li key={it.label} className="flex items-start gap-4">
                                    <div className="bg-primary p-4 rounded-lg text-accent text-xl" aria-hidden="true"><it.Icon /></div>
                                    <div>
                                        <h3 className="font-bold text-lg">{it.label}</h3>
                                        {it.href
                                            ? <a href={it.href} className="text-slate-300 hover:text-accent transition-colors" target={it.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{it.value}</a>
                                            : <p className="text-slate-300">{it.value}</p>}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
                                className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl text-primary">
                        <h3 className="text-2xl font-bold mb-2 font-serif">Envíanos tu consulta</h3>
                        <p className="text-ink-muted mb-6 text-sm">Al enviar se abre WhatsApp con tu mensaje listo.</p>

                        {sent && (
                            <div role="status" className="mb-6 flex gap-3 items-start rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-emerald-900">
                                <FaCircleCheck className="mt-1 shrink-0" aria-hidden="true" />
                                <p>Abrimos WhatsApp con tu consulta. Si no se abrió, escríbenos directo al {CONTACT.phoneDisplay}.</p>
                            </div>
                        )}

                        <form className="space-y-4" onSubmit={onSubmit} noValidate>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="f-name" className="block text-sm font-bold mb-1">Nombre</label>
                                    <input {...aria('name')} type="text" autoComplete="name" className={field} value={values.name} onChange={set('name')} />
                                    {err('name')}
                                </div>
                                <div>
                                    <label htmlFor="f-phone" className="block text-sm font-bold mb-1">Teléfono</label>
                                    <input {...aria('phone')} type="tel" autoComplete="tel" className={field} placeholder="+56 9" value={values.phone} onChange={set('phone')} />
                                    {err('phone')}
                                </div>
                            </div>
                            <div>
                                <label htmlFor="f-email" className="block text-sm font-bold mb-1">Email <span className="font-normal text-ink-muted">(opcional)</span></label>
                                <input {...aria('email')} type="email" autoComplete="email" className={field} value={values.email} onChange={set('email')} />
                                {err('email')}
                            </div>
                            <div>
                                <label htmlFor="f-area" className="block text-sm font-bold mb-1">Área de la consulta</label>
                                <select {...aria('area')} className={field} value={values.area} onChange={set('area')}>
                                    <option value="">Selecciona un área</option>
                                    {AREAS.map((a) => <option key={a}>{a}</option>)}
                                </select>
                                {err('area')}
                            </div>
                            <div>
                                <label htmlFor="f-message" className="block text-sm font-bold mb-1">Tu caso</label>
                                <textarea {...aria('message')} rows="4" className={field} placeholder="Cuéntanos brevemente qué pasó" value={values.message} onChange={set('message')} />
                                {err('message')}
                            </div>
                            <button type="submit" className="w-full btn-primary py-4 text-lg inline-flex items-center justify-center gap-2">
                                <FaWhatsapp aria-hidden="true" /> Enviar consulta
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
