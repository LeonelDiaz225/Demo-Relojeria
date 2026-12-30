import React from 'react';
import { CartProvider } from './context/CartContext';
import type { Watch } from './types/watch';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { AtelierSection } from './components/AtelierSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WatchDetailModal } from './components/WatchDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { ToastNotification } from './components/ToastNotification';

function MainApp() {
  const [selectedWatchForDetail, setSelectedWatchForDetail] = React.useState<Watch | null>(null);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#111110] flex flex-col justify-between selection:bg-[#9A8463]/25">
      <Navbar onNavigate={handleNavigate} />
      
      <main className="flex-grow">
        <Hero
          onExplore={() => handleNavigate('catalog')}
          onAtelier={() => handleNavigate('atelier')}
        />

        <CatalogSection onSelectWatch={(watch) => setSelectedWatchForDetail(watch)} />

        {/* Sección de Colecciones */}
        <div id="collections" className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E5E5E0]">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#6E6E6A]">Líneas Exclusivas</span>
            <h2 className="text-3xl md:text-4xl font-editorial font-light">Arquitectura del Tiempo</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-[#E5E5E0] p-8 rounded-sm space-y-4 hover:border-[#9A8463] transition-colors">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#9A8463]">Línea 01</span>
              <h3 className="font-editorial text-2xl">Monolith</h3>
              <p className="text-xs text-[#6E6E6A] font-light leading-relaxed">Esferas puristas y geometría absoluta para el día a día. Automatismos suizos de alta fiabilidad.</p>
            </div>
            <div className="bg-white border border-[#E5E5E0] p-8 rounded-sm space-y-4 hover:border-[#9A8463] transition-colors">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#9A8463]">Línea 02</span>
              <h3 className="font-editorial text-2xl">Équinoxe</h3>
              <p className="text-xs text-[#6E6E6A] font-light leading-relaxed">Alta relojería de vestir con metales nobles y delgadez extrema. Elegancia nocturna sin concesiones.</p>
            </div>
            <div className="bg-white border border-[#E5E5E0] p-8 rounded-sm space-y-4 hover:border-[#9A8463] transition-colors">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#9A8463]">Línea 03</span>
              <h3 className="font-editorial text-2xl">Abyssos</h3>
              <p className="text-xs text-[#6E6E6A] font-light leading-relaxed">Herramientas de inmersión bajo los cánones del diseño suizo. Biseles internos y legibilidad nocturna pura.</p>
            </div>
          </div>
        </div>

        <AtelierSection onContactClick={() => handleNavigate('contact')} />
        
        <div id="about" className="py-24 px-6 md:px-12 max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#6E6E6A] block">Nuestra Filosofía</span>
          <h2 className="text-3xl md:text-5xl font-editorial font-light leading-tight">
            «El tiempo no se mide; se contempla en su silencio.»
          </h2>
          <p className="text-[#6E6E6A] font-light leading-relaxed max-w-2xl mx-auto text-base">
            Fundada en Ginebra por un colectivo de diseñadores industriales y maestros relojeros, VÉRTICE rechaza el ruido visual de la relojería comercial para devolver al guardatiempo su papel como obra de arte funcional.
          </p>
        </div>

        <ContactSection />

        {/* Modal de Detalle de Reloj */}
        <WatchDetailModal
          watch={selectedWatchForDetail}
          onClose={() => setSelectedWatchForDetail(null)}
        />

        {/* Drawer del Carrito */}
        <CartDrawer />

        {/* Notificación Toast Minimalista */}
        <ToastNotification />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export function App() {
  return (
    <CartProvider>
      <MainApp />
    </CartProvider>
  );
}

export default App;
