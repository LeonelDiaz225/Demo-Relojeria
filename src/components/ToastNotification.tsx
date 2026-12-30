import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toast, openCart } = useCart();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-[#111110] text-white px-5 py-4 rounded-sm shadow-xl border border-[#E5E5E0]/20 flex items-center gap-4 max-w-sm">
        <div className="w-9 h-9 bg-[#9A8463] text-white rounded-sm flex items-center justify-center shrink-0">
          <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#9A8463] block">
            {toast.message}
          </span>
          <p className="font-editorial text-base text-white truncate">{toast.watchName}</p>
        </div>
        <button
          onClick={openCart}
          className="text-xs font-mono uppercase tracking-wider text-[#9A8463] hover:text-white underline transition-colors cursor-pointer shrink-0"
        >
          Ver bolsa
        </button>
      </div>
    </div>
  );
};
