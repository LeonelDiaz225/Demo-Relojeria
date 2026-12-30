import React from 'react';
import { Wrench, Sparkles, Shield, Clock, ArrowRight } from 'lucide-react';

interface AtelierSectionProps {
  onContactClick: () => void;
}

export const AtelierSection: React.FC<AtelierSectionProps> = ({ onContactClick }) => {
  const services = [
    {
      icon: <Clock className="w-5 h-5 text-[#9A8463] stroke-[1.5]" />,
      title: 'Revisión y Ajuste de Calibre',
      description: 'Desmontaje completo, ultrasonidos, lubricación con aceites suizos sintéticos y calibración de marcha en 6 posiciones.'
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#9A8463] stroke-[1.5]" />,
      title: 'Pulido y Restauración de Caja',
      description: 'Devolución de las geometrías originales mediante cepillado manual y acabado satinado o espejo según especificación.'
    },
    {
      icon: <Shield className="w-5 h-5 text-[#9A8463] stroke-[1.5]" />,
      title: 'Hermeticidad y Cristales',
      description: 'Sustitución de juntas tóricas, pruebas de presión estanca en seco/húmedo y reemplazo de zafiro antirreflejos.'
    },
    {
      icon: <Wrench className="w-5 h-5 text-[#9A8463] stroke-[1.5]" />,
      title: 'Tasación y Autenticación',
      description: 'Certificado oficial de autenticidad y valoración de piezas vintage y contemporáneas firmado por maestros relojeros.'
    }
  ];

  return (
    <section id="atelier" className="py-20 md:py-32 bg-[#F1F1EE]/50 border-t border-b border-[#E5E5E0]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image / Atelier atmosphere */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3] bg-white border border-[#E5E5E0] rounded-sm overflow-hidden relative shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
                alt="Taller de alta relojería Vértice"
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80';
                }}
              />
            </div>
            <div className="p-6 bg-white border border-[#E5E5E0] rounded-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6E6A] block">Laboratorio Central</span>
                <span className="font-editorial text-base text-[#111110]">Madrid & Ginebra</span>
              </div>
              <span className="text-xs font-mono text-[#9A8463] uppercase tracking-wider">Cita previa</span>
            </div>
          </div>

          {/* Right Column: Services List */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#6E6E6A] block">
                Servicio Técnico & Taller
              </span>
              <h2 className="text-3xl md:text-4xl font-editorial font-light text-[#111110]">
                Maestría artesanal al servicio de su legado.
              </h2>
              <p className="text-[#6E6E6A] font-light leading-relaxed">
                Cada reloj VÉRTICE o Kronos requiere una atención meticulosa. Nuestro taller cuenta con maestros relojeros formados en la tradición suiza y equipamiento de alta precisión.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {services.map((service, index) => (
                <div key={index} className="bg-white border border-[#E5E5E0] p-5 rounded-sm space-y-3">
                  <div className="w-10 h-10 bg-[#F8F8F6] rounded-sm flex items-center justify-center border border-[#E5E5E0]">
                    {service.icon}
                  </div>
                  <h3 className="font-editorial text-lg font-medium text-[#111110]">{service.title}</h3>
                  <p className="text-xs text-[#6E6E6A] font-light leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={onContactClick}
                className="px-6 py-3.5 bg-[#111110] text-white hover:bg-[#9A8463] text-xs font-mono uppercase tracking-widest transition-colors rounded-sm inline-flex items-center gap-3 cursor-pointer"
              >
                <span>Solicitar Revisión o Consulta</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
