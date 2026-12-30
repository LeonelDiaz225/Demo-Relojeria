import React from 'react';
import type { Watch } from '../types/watch';
import { formatCurrency } from '../utils/formatCurrency';
import { ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface WatchCardProps {
  watch: Watch;
  onSelect: (watch: Watch) => void;
}

export const WatchCard: React.FC<WatchCardProps> = ({ watch, onSelect }) => {
  const { addItem } = useCart();

  return (
    <div className="group bg-white border border-[#E5E5E0] rounded-sm p-5 flex flex-col justify-between transition-all duration-300 hover:border-[#9A8463] hover:shadow-md">
      <div className="space-y-4">
        {/* Imagen con aspect ratio y hover zoom */}
        <div className="aspect-square bg-[#F1F1EE] rounded-sm overflow-hidden relative cursor-pointer" onClick={() => onSelect(watch)}>
          <img
            src={watch.images[0]}
            alt={watch.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
            }}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
            {watch.isNew && (
              <span className="bg-[#111110] text-white text-[9px] uppercase font-mono px-2 py-0.5 tracking-widest">
                Novedad
              </span>
            )}
            {watch.stock === 0 && (
              <span className="bg-[#6E6E6A] text-white text-[9px] uppercase font-mono px-2 py-0.5 tracking-widest">
                Agotado
              </span>
            )}
          </div>

          {/* Quick view hover button overlay */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(watch);
              }}
              className="p-3 bg-white text-[#111110] rounded-full hover:bg-[#111110] hover:text-white transition-colors shadow-sm cursor-pointer"
              title="Ver detalle"
            >
              <Eye className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-1.5 cursor-pointer" onClick={() => onSelect(watch)}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6E6A]">
              {watch.brand}
            </span>
            <span className="text-[10px] font-mono text-[#9A8463] uppercase">
              {watch.category}
            </span>
          </div>
          <h3 className="font-editorial text-xl font-normal text-[#111110] group-hover:text-[#9A8463] transition-colors">
            {watch.name}
          </h3>
          <p className="text-xs text-[#6E6E6A] font-light line-clamp-2">
            {watch.description}
          </p>
        </div>
      </div>

      {/* Footer / Price & Actions */}
      <div className="pt-4 mt-4 border-t border-[#E5E5E0] flex items-center justify-between">
        <div>
          <span className="text-[10px] font-mono text-[#6E6E6A] block uppercase">Precio</span>
          <span className="font-mono text-base font-medium text-[#111110]">
            {formatCurrency(watch.price)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelect(watch)}
            className="px-3 py-2 bg-[#F1F1EE] hover:bg-[#E5E5E0] text-[#111110] text-xs font-mono uppercase tracking-wider transition-colors rounded-sm cursor-pointer"
          >
            Detalles
          </button>
          <button
            onClick={() => addItem(watch, 1)}
            disabled={watch.stock === 0}
            className="p-2 bg-[#111110] text-white hover:bg-[#9A8463] disabled:bg-[#D1D1CB] disabled:cursor-not-allowed transition-colors rounded-sm cursor-pointer"
            title="Añadir a la bolsa"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};
