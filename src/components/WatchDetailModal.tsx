import React, { useState, useEffect } from 'react';
import type { Watch } from '../types/watch';
import { formatCurrency } from '../utils/formatCurrency';
import { useCart } from '../context/CartContext';
import { X, Shield, Truck, RefreshCw, ShoppingBag, Check } from 'lucide-react';

interface WatchDetailModalProps {
  watch: Watch | null;
  onClose: () => void;
}

export const WatchDetailModal: React.FC<WatchDetailModalProps> = ({ watch, onClose }) => {
  const { addItem, openCart } = useCart();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Bloquear scroll del body al abrir el modal
  useEffect(() => {
    if (watch) {
      document.body.style.overflow = 'hidden';
      setActiveImageIndex(0);
      setQuantity(1);
      setAddedFeedback(false);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [watch]);

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!watch) return null;

  const handleAddToCart = () => {
    addItem(watch, quantity);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      onClose();
      openCart();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Overlay click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative bg-[#F8F8F6] border border-[#E5E5E0] max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl z-10 flex flex-col lg:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-white border border-[#E5E5E0] rounded-full text-[#111110] hover:bg-[#111110] hover:text-white transition-colors cursor-pointer shadow-xs"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {/* Left: Gallery Column */}
        <div className="lg:w-1/2 p-6 md:p-8 bg-white border-b lg:border-b-0 lg:border-r border-[#E5E5E0] flex flex-col justify-between">
          <div className="aspect-square bg-[#F1F1EE] rounded-sm overflow-hidden mb-4 relative border border-[#E5E5E0]">
            <img
              src={watch.images[activeImageIndex] || watch.images[0]}
              alt={watch.name}
              className="w-full h-full object-cover object-center transition-all duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80';
              }}
            />
            {watch.isNew && (
              <span className="absolute top-4 left-4 bg-[#111110] text-white text-[10px] uppercase font-mono px-2.5 py-1 tracking-widest">
                Novedad 2026
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {watch.images.length > 1 && (
            <div className="flex items-center gap-3">
              {watch.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-16 rounded-sm overflow-hidden border transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-[#9A8463] ring-1 ring-[#9A8463]' : 'border-[#E5E5E0] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details & Specs Column */}
        <div className="lg:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E6A]">
                  {watch.brand} · <span className="text-[#9A8463]">{watch.collection}</span>
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 bg-[#F1F1EE] border border-[#E5E5E0] uppercase text-[#6E6E6A]">
                  Stock: {watch.stock} disp.
                </span>
              </div>
              <h2 className="text-3xl font-editorial font-light text-[#111110]">{watch.name}</h2>
              <div className="text-2xl font-mono font-medium text-[#111110] pt-1">
                {formatCurrency(watch.price)}
              </div>
            </div>

            <p className="text-sm text-[#6E6E6A] font-light leading-relaxed">
              {watch.description}
            </p>

            {/* Technical Specs Table */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#111110] border-b border-[#E5E5E0] pb-2">
                Especificaciones Técnicas
              </h4>
              <div className="grid grid-cols-2 gap-y-2.5 text-xs">
                <div>
                  <span className="text-[#6E6E6A] block">Diámetro de caja</span>
                  <span className="font-mono text-[#111110] font-medium">{watch.specs.diametro}</span>
                </div>
                <div>
                  <span className="text-[#6E6E6A] block">Grosor</span>
                  <span className="font-mono text-[#111110] font-medium">{watch.specs.grosor}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#6E6E6A] block">Movimiento</span>
                  <span className="font-mono text-[#111110] font-medium">{watch.specs.movimiento}</span>
                </div>
                <div>
                  <span className="text-[#6E6E6A] block">Cristal</span>
                  <span className="font-mono text-[#111110] font-medium">{watch.specs.cristal}</span>
                </div>
                <div>
                  <span className="text-[#6E6E6A] block">Resistencia al agua</span>
                  <span className="font-mono text-[#111110] font-medium">{watch.specs.resistenciaAgua}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#6E6E6A] block">Correa / Brazalete</span>
                  <span className="font-mono text-[#111110] font-medium">{watch.specs.correa}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quantity & Add to Cart Action */}
          <div className="space-y-4 pt-6 border-t border-[#E5E5E0]">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[#E5E5E0] bg-white rounded-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2.5 text-[#6E6E6A] hover:text-[#111110] transition-colors cursor-pointer"
                >
                  -
                </button>
                <span className="w-10 text-center font-mono text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(watch.stock, quantity + 1))}
                  className="px-3 py-2.5 text-[#6E6E6A] hover:text-[#111110] transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={watch.stock === 0}
                className={`flex-1 py-3.5 px-6 rounded-sm text-xs font-mono uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#9A8463] text-white'
                    : 'bg-[#111110] text-white hover:bg-[#9A8463] disabled:bg-[#D1D1CB] disabled:cursor-not-allowed'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>¡Añadido a la Bolsa!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Añadir a la Bolsa · {formatCurrency(watch.price * quantity)}</span>
                  </>
                )}
              </button>
            </div>

            {/* Guarantees info */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[10px] text-[#6E6E6A] font-mono">
              <div className="flex flex-col items-center gap-1">
                <Shield className="w-4 h-4 text-[#9A8463]" />
                <span>Garantía 5 Años</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-[#9A8463]" />
                <span>Envío Asegurado</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RefreshCw className="w-4 h-4 text-[#9A8463]" />
                <span>Devolución 30 Días</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
