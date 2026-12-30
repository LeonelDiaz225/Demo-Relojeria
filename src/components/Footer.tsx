import React from 'react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#111110] text-[#F8F8F6] pt-16 pb-12 px-6 md:px-12 border-t border-[#E5E5E0]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
        {/* Brand Info */}
        <div className="md:col-span-5 space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#9A8463] block">
              Alta Relojería Minimalista
            </span>
            <span className="text-3xl font-editorial font-light tracking-wider text-white">
              VÉRTICE
            </span>
          </div>
          <p className="text-xs text-[#9c9c99] font-light max-w-sm leading-relaxed">
            Fabricación de relojes mecánicos de pulsera bajo los preceptos de la arquitectura purista suiza. Simetría, precisión y silencio absoluto.
          </p>
          <div className="text-xs text-[#9A8463] font-mono">
            © 2026 VÉRTICE HOROLOGÍA S.A. Todos los derechos reservados.
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-mono uppercase tracking-widest text-[#9A8463]">Navegación</h4>
          <ul className="space-y-2.5 text-xs text-[#9c9c99] font-light">
            <li>
              <button onClick={() => onNavigate('catalog')} className="hover:text-white transition-colors cursor-pointer">
                Catálogo General
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('collections')} className="hover:text-white transition-colors cursor-pointer">
                Colecciones Exclusivas
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('atelier')} className="hover:text-white transition-colors cursor-pointer">
                Servicio de Taller
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
                Salón Privado & Contacto
              </button>
            </li>
          </ul>
        </div>

        {/* Legal & Privacy */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-xs font-mono uppercase tracking-widest text-[#9A8463]">Garantía & Compromiso</h4>
          <p className="text-xs text-[#9c9c99] font-light leading-relaxed">
            Cada guardatiempo está numerado individualmente y cuenta con certificación de origen suizo. Envicios asegurados a nivel mundial mediante transporte acorazado.
          </p>
          <div className="pt-2 flex items-center gap-4 text-[11px] text-[#9c9c99] font-mono">
            <span>Privacidad</span>
            <span>·</span>
            <span>Términos Legales</span>
            <span>·</span>
            <span>Prensa</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#9c9c99] font-light gap-4">
        <span>Madrid · Ginebra · Tokio</span>
        <span className="font-editorial italic tracking-wider">«La medida exacta de lo eterno.»</span>
      </div>
    </footer>
  );
};
