import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Compass, Watch as WatchIcon, Wrench, Info, Mail } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onNavigate: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F8F8F6]/90 backdrop-blur-md border-b border-[#E5E5E0] py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="text-left group cursor-pointer focus:outline-hidden"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#6E6E6A] block group-hover:text-[#111110] transition-colors">
              Alta Relojería
            </span>
            <span className="text-2xl md:text-3xl font-editorial font-light tracking-wider text-[#111110]">
              VÉRTICE
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleLinkClick('catalog')}
              className="text-xs uppercase tracking-widest text-[#111110] hover:text-[#9A8463] transition-colors cursor-pointer"
            >
              Catálogo
            </button>
            <button
              onClick={() => handleLinkClick('collections')}
              className="text-xs uppercase tracking-widest text-[#111110] hover:text-[#9A8463] transition-colors cursor-pointer"
            >
              Colecciones
            </button>
            <button
              onClick={() => handleLinkClick('atelier')}
              className="text-xs uppercase tracking-widest text-[#111110] hover:text-[#9A8463] transition-colors cursor-pointer"
            >
              Taller
            </button>
            <button
              onClick={() => handleLinkClick('about')}
              className="text-xs uppercase tracking-widest text-[#111110] hover:text-[#9A8463] transition-colors cursor-pointer"
            >
              Nosotros
            </button>
            <button
              onClick={() => handleLinkClick('contact')}
              className="text-xs uppercase tracking-widest text-[#111110] hover:text-[#9A8463] transition-colors cursor-pointer"
            >
              Contacto
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={openCart}
              className="relative p-2 text-[#111110] hover:text-[#9A8463] transition-colors cursor-pointer focus:outline-hidden flex items-center gap-2 bg-[#F1F1EE] md:bg-transparent border border-[#E5E5E0] md:border-none rounded-sm md:rounded-none px-3 md:px-0"
              aria-label="Abrir carrito"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              <span className="hidden md:inline text-xs uppercase tracking-wider font-mono">Bolsa</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 md:relative md:top-0 md:right-0 bg-[#9A8463] text-white text-[10px] font-mono w-5 h-5 md:w-4 md:h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#111110] hover:text-[#9A8463] transition-colors cursor-pointer"
              aria-label="Menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#F8F8F6] pt-24 px-6 flex flex-col justify-between md:hidden animate-in fade-in duration-200">
          <div className="flex flex-col space-y-6">
            <button
              onClick={() => handleLinkClick('catalog')}
              className="text-left text-2xl font-editorial font-light text-[#111110] hover:text-[#9A8463] border-b border-[#E5E5E0] pb-4 flex items-center justify-between"
            >
              <span>Catálogo</span>
              <Compass className="w-5 h-5 text-[#6E6E6A]" />
            </button>
            <button
              onClick={() => handleLinkClick('collections')}
              className="text-left text-2xl font-editorial font-light text-[#111110] hover:text-[#9A8463] border-b border-[#E5E5E0] pb-4 flex items-center justify-between"
            >
              <span>Colecciones</span>
              <WatchIcon className="w-5 h-5 text-[#6E6E6A]" />
            </button>
            <button
              onClick={() => handleLinkClick('atelier')}
              className="text-left text-2xl font-editorial font-light text-[#111110] hover:text-[#9A8463] border-b border-[#E5E5E0] pb-4 flex items-center justify-between"
            >
              <span>Taller y Servicios</span>
              <Wrench className="w-5 h-5 text-[#6E6E6A]" />
            </button>
            <button
              onClick={() => handleLinkClick('about')}
              className="text-left text-2xl font-editorial font-light text-[#111110] hover:text-[#9A8463] border-b border-[#E5E5E0] pb-4 flex items-center justify-between"
            >
              <span>Nosotros</span>
              <Info className="w-5 h-5 text-[#6E6E6A]" />
            </button>
            <button
              onClick={() => handleLinkClick('contact')}
              className="text-left text-2xl font-editorial font-light text-[#111110] hover:text-[#9A8463] border-b border-[#E5E5E0] pb-4 flex items-center justify-between"
            >
              <span>Contacto</span>
              <Mail className="w-5 h-5 text-[#6E6E6A]" />
            </button>
          </div>

          <div className="pb-12 text-center space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#6E6E6A] block">
              VÉRTICE HOROLOGÍA — Madrid & Ginebra
            </span>
            <p className="text-xs text-[#6E6E6A]">Alta relojería minimalista sin compromisos.</p>
          </div>
        </div>
      )}
    </>
  );
};
