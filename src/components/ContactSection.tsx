import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Consulta sobre pieza',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#6E6E6A] block">
              Atención Exclusiva
            </span>
            <h2 className="text-3xl md:text-4xl font-editorial font-light text-[#111110]">
              Inicie una conversación con nuestros expertos.
            </h2>
            <p className="text-[#6E6E6A] font-light leading-relaxed">
              Ya sea para adquirir una pieza personalizada, solicitar asistencia técnica en nuestro taller o concertar una visita privada en Madrid o Ginebra.
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-[#E5E5E0]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#F1F1EE] rounded-sm flex items-center justify-center border border-[#E5E5E0] shrink-0">
                <MapPin className="w-5 h-5 text-[#9A8463] stroke-[1.5]" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E6A] block">Salón Privado & Taller</span>
                <p className="text-sm font-medium text-[#111110] mt-0.5">Calle Serrano 42, 1º Izda. · 28001 Madrid</p>
                <p className="text-xs text-[#6E6E6A]">Rue du Rhône 14 · 1204 Ginebra, Suiza</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#F1F1EE] rounded-sm flex items-center justify-center border border-[#E5E5E0] shrink-0">
                <Mail className="w-5 h-5 text-[#9A8463] stroke-[1.5]" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E6A] block">Correo Electrónico</span>
                <p className="text-sm font-medium text-[#111110] mt-0.5">concierge@vertice-horologia.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#F1F1EE] rounded-sm flex items-center justify-center border border-[#E5E5E0] shrink-0">
                <Phone className="w-5 h-5 text-[#9A8463] stroke-[1.5]" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E6A] block">Línea Directa / Concierge</span>
                <p className="text-sm font-medium text-[#111110] mt-0.5">+34 912 884 900</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#F1F1EE] rounded-sm flex items-center justify-center border border-[#E5E5E0] shrink-0">
                <Clock className="w-5 h-5 text-[#9A8463] stroke-[1.5]" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E6A] block">Horario de Atención</span>
                <p className="text-sm font-medium text-[#111110] mt-0.5">Lunes a Viernes: 10:00 – 19:00 (Cita previa)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 bg-white border border-[#E5E5E0] p-8 md:p-12 rounded-sm shadow-sm">
          {submitted ? (
            <div className="py-16 text-center space-y-6">
              <div className="w-16 h-16 bg-[#F1F1EE] text-[#9A8463] rounded-full flex items-center justify-center mx-auto border border-[#E5E5E0]">
                <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-editorial font-light text-[#111110]">Consulta Recibida con Éxito</h3>
                <p className="text-sm text-[#6E6E6A] max-w-md mx-auto font-light">
                  Un maestro relojero o asesor personal de VÉRTICE se pondrá en contacto con usted en un plazo inferior a 24 horas.
                </p>
              </div>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: 'Consulta sobre pieza', message: '' });
                }}
                className="px-6 py-2.5 bg-[#111110] text-white text-xs font-mono uppercase tracking-widest rounded-sm hover:bg-[#9A8463] transition-colors cursor-pointer"
              >
                Enviar Nueva Consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-editorial font-light text-[#111110]">Formulario de Concierge</h3>
                <p className="text-xs text-[#6E6E6A] font-light">Complete los campos para atender su solicitud con absoluta discreción.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#6E6E6A] block">Nombre y Apellidos</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ej. Don Carlos de Borbón"
                    className="w-full px-4 py-3 bg-[#F8F8F6] border border-[#E5E5E0] rounded-sm text-sm text-[#111110] focus:outline-hidden focus:border-[#9A8463] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#6E6E6A] block">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="carlos@ejemplo.com"
                    className="w-full px-4 py-3 bg-[#F8F8F6] border border-[#E5E5E0] rounded-sm text-sm text-[#111110] focus:outline-hidden focus:border-[#9A8463] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-[#6E6E6A] block">Motivo de la Consulta</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F8F8F6] border border-[#E5E5E0] rounded-sm text-sm text-[#111110] focus:outline-hidden focus:border-[#9A8463] transition-colors cursor-pointer"
                >
                  <option value="Consulta sobre pieza">Adquisición / Consulta de Pieza</option>
                  <option value="Servicio técnico / Taller">Servicio Técnico / Taller</option>
                  <option value="Cita salón privado">Solicitar Cita en Salón Privado</option>
                  <option value="Otro">Otro asunto</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-[#6E6E6A] block">Mensaje o Requerimiento</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describa su consulta con el mayor detalle posible..."
                  className="w-full px-4 py-3 bg-[#F8F8F6] border border-[#E5E5E0] rounded-sm text-sm text-[#111110] focus:outline-hidden focus:border-[#9A8463] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#111110] text-white hover:bg-[#9A8463] text-xs font-mono uppercase tracking-widest transition-colors rounded-sm flex items-center justify-center gap-3 cursor-pointer shadow-sm"
              >
                <span>Transmitir Mensaje al Concierge</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
