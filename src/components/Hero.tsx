import React from 'react';
import { ArrowUpRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onAtelier: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onAtelier }) => {
  return (
    <section id="hero" className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Editorial Copy */}
        <div className="lg:col-span-6 space-y-8 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F1F1EE] border border-[#E5E5E0] rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9A8463]"></span>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6E6E6A]">
              Manufactura Suiza / Colección 2026
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-light text-[#111110] leading-[1.12] tracking-tight">
              La quietud del tiempo, <br />
              <span className="italic font-normal">reducida a su esencia.</span>
            </h1>
            <p className="text-[#6E6E6A] text-base md:text-lg font-light leading-relaxed max-w-xl">
              VÉRTICE nace del rechazo a lo superfluo. Alta relojería purista con calibres suizos automáticos y estéticas arquitectónicas para quienes entienden que el lujo verdadero reside en el silencio.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onExplore}
              className="px-8 py-4 bg-[#111110] text-white hover:bg-[#9A8463] text-xs font-mono uppercase tracking-widest transition-colors rounded-sm flex items-center justify-center gap-3 cursor-pointer group"
            >
              <span>Explorar Colección</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={onAtelier}
              className="px-8 py-4 bg-transparent border border-[#111110] text-[#111110] hover:bg-[#F1F1EE] text-xs font-mono uppercase tracking-widest transition-colors rounded-sm flex items-center justify-center cursor-pointer"
            >
              Servicio Técnico
            </button>
          </div>

          {/* Value Props Mini Bar */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#E5E5E0]">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#9A8463] stroke-[1.5] shrink-0" />
              <span className="text-xs text-[#6E6E6A] font-light">Garantía oficial de 5 años</span>
            </div>
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-[#9A8463] stroke-[1.5] shrink-0" />
              <span className="text-xs text-[#6E6E6A] font-light">Envío asegurado global</span>
            </div>
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-[#9A8463] stroke-[1.5] shrink-0" />
              <span className="text-xs text-[#6E6E6A] font-light">Devolución en 30 días</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Watch Showcase */}
        <div className="lg:col-span-6 relative">
          <div className="relative aspect-[4/5] bg-[#F1F1EE] rounded-sm overflow-hidden border border-[#E5E5E0] shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80"
              alt="Vértice Monolith Reloj Minimalista"
              className="w-full h-full object-cover object-center scale-100 hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1400&q=80';
              }}
            />
            {/* Editorial Floating Badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-5 border border-[#E5E5E0] rounded-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6E6A] block">Pieza Destacada</span>
                <span className="font-editorial text-lg text-[#111110]">Kronos Monolith 38mm</span>
              </div>
              <span className="font-mono text-sm font-medium text-[#9A8463]">1.850 €</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
