import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart, subtotal } = useCart();

  // Bloquear scroll al abrir el drawer
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeCart]);

  if (!isOpen) return null;

  const handleWhatsAppCheckout = () => {
    const messageLines = [
      'Hola, VÉRTICE Concierge. Deseo tramitar el siguiente pedido:',
      ...items.map(item => `- ${item.quantity}x ${item.watch.name} (${item.watch.brand}) - ${formatCurrency(item.watch.price * item.quantity)}`),
      `\n*Subtotal estimado:* ${formatCurrency(subtotal)}`,
      '*Envío:* Gratuito y asegurado',
      `*Total:* ${formatCurrency(subtotal)}`,
      '\nQuedo a la espera de las instrucciones de pago y envío.'
    ];
    const encoded = encodeURIComponent(messageLines.join('\n'));
    window.open(`https://wa.me/34600000000?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F8F8F6] border-l border-[#E5E5E0] shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-6 border-b border-[#E5E5E0] flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-[#111110] stroke-[1.5]" />
              <h2 className="font-editorial text-xl font-normal text-[#111110]">Bolsa de Compras</h2>
              <span className="text-xs font-mono px-2 py-0.5 bg-[#F1F1EE] rounded-full text-[#6E6E6A]">
                {items.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-[#6E6E6A] hover:text-[#111110] transition-colors cursor-pointer"
              aria-label="Cerrar bolsa"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length > 0 ? (
              items.map((item) => (
                <div
                  key={item.watch.id}
                  className="bg-white border border-[#E5E5E0] p-4 rounded-sm flex gap-4 items-center shadow-2xs"
                >
                  <img
                    src={item.watch.images[0]}
                    alt={item.watch.name}
                    className="w-20 h-20 object-cover rounded-sm border border-[#E5E5E0] shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-[#6E6E6A] block">
                      {item.watch.brand}
                    </span>
                    <h3 className="font-editorial text-lg text-[#111110] truncate">{item.watch.name}</h3>
                    <div className="font-mono text-sm font-medium text-[#111110]">
                      {formatCurrency(item.watch.price)}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#E5E5E0] bg-[#F8F8F6] rounded-sm">
                        <button
                          onClick={() => updateQuantity(item.watch.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs text-[#6E6E6A] hover:text-[#111110] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-mono text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.watch.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs text-[#6E6E6A] hover:text-[#111110] cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.watch.id)}
                        className="text-[#6E6E6A] hover:text-red-600 transition-colors p-1 cursor-pointer"
                        title="Eliminar artículo"
                      >
                        <Trash2 className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-24 text-center space-y-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto border border-[#E5E5E0]">
                  <ShoppingBag className="w-6 h-6 text-[#6E6E6A] stroke-[1.5]" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-editorial text-2xl text-[#111110]">Su bolsa está vacía</h3>
                  <p className="text-xs text-[#6E6E6A] font-light max-w-xs mx-auto">
                    Aún no ha seleccionado ningún guardatiempo. Explore nuestro catálogo para iniciar su adquisición.
                  </p>
                </div>
                <button
                  onClick={closeCart}
                  className="px-6 py-2.5 bg-[#111110] text-white text-xs font-mono uppercase tracking-widest rounded-sm hover:bg-[#9A8463] transition-colors cursor-pointer"
                >
                  Explorar Catálogo
                </button>
              </div>
            )}
          </div>

          {/* Footer & Checkout Summary */}
          {items.length > 0 && (
            <div className="p-6 bg-white border-t border-[#E5E5E0] space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-[#6E6E6A]">
                  <span>Envío asegurado global</span>
                  <span className="font-mono text-[#111110]">Gratuito</span>
                </div>
                <div className="flex justify-between text-xs text-[#6E6E6A]">
                  <span>Garantía oficial</span>
                  <span className="font-mono text-[#111110]">Incluida (5 años)</span>
                </div>
                <div className="flex justify-between text-base font-medium text-[#111110] pt-2 border-t border-[#E5E5E0]">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatCurrency(subtotal)}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-4 bg-[#111110] text-white hover:bg-[#9A8463] text-xs font-mono uppercase tracking-widest transition-colors rounded-sm flex items-center justify-center gap-3 cursor-pointer shadow-sm"
                >
                  <span>Consultar pedido por WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={clearCart}
                    className="text-[11px] font-mono uppercase text-[#6E6E6A] hover:text-red-600 transition-colors cursor-pointer"
                  >
                    Vaciar bolsa
                  </button>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#6E6E6A] font-mono">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9A8463]" />
                    <span>Pago seguro y verificado</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
