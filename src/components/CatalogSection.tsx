import React, { useState, useMemo } from 'react';
import { WATCHES } from '../data/watches';
import type { Watch, WatchCategory } from '../types/watch';
import { WatchCard } from './WatchCard';
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';

interface CatalogSectionProps {
  onSelectWatch: (watch: Watch) => void;
}

const CATEGORIES: ('Todos' | WatchCategory)[] = ['Todos', 'Vestir', 'Cronógrafo', 'Diver', 'Automático', 'Minimalista'];
const BRANDS = ['Todas', 'KRONOS ATELIER', 'VÉRTICE HOROLOGÍA'];

export const CatalogSection: React.FC<CatalogSectionProps> = ({ onSelectWatch }) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | WatchCategory>('Todos');
  const [selectedBrand, setSelectedBrand] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');

  const filteredWatches = useMemo(() => {
    return WATCHES.filter((watch) => {
      const matchesCategory = selectedCategory === 'Todos' || watch.category === selectedCategory;
      const matchesBrand = selectedBrand === 'Todas' || watch.brand === selectedBrand;
      const matchesSearch =
        watch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesBrand && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, selectedBrand, searchQuery, sortBy]);

  const hasActiveFilters = selectedCategory !== 'Todos' || selectedBrand !== 'Todas' || searchQuery !== '' || sortBy !== 'featured';

  const handleResetFilters = () => {
    setSelectedCategory('Todos');
    setSelectedBrand('Todas');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section id="catalog" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="space-y-12">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5E5E0] pb-8">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#6E6E6A] block">
              Selección Exclusiva
            </span>
            <h2 className="text-3xl md:text-5xl font-editorial font-light text-[#111110]">
              Catálogo de Guardatiempos
            </h2>
            <p className="text-[#6E6E6A] text-sm font-light max-w-xl">
              Explora nuestra colección de alta relojería minimalista. Piezas numeradas con calibres suizos de alta precisión.
            </p>
          </div>
          <div className="text-right font-mono text-xs text-[#6E6E6A]">
            Mostrando <span className="text-[#111110] font-medium">{filteredWatches.length}</span> piezas
          </div>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="space-y-6 bg-white border border-[#E5E5E0] p-6 rounded-sm shadow-2xs">
          {/* Top row: Search and Sort */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="md:col-span-7 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6E6E6A] stroke-[1.5]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nombre, colección o características..."
                className="w-full pl-11 pr-10 py-3 bg-[#F8F8F6] border border-[#E5E5E0] rounded-sm text-sm text-[#111110] focus:outline-hidden focus:border-[#9A8463] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6E6E6A] hover:text-[#111110] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Brand Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-3 bg-[#F8F8F6] border border-[#E5E5E0] rounded-sm text-xs font-mono uppercase tracking-wider text-[#111110] focus:outline-hidden focus:border-[#9A8463] cursor-pointer"
              >
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Selector */}
            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-3 bg-[#F8F8F6] border border-[#E5E5E0] rounded-sm text-xs font-mono uppercase tracking-wider text-[#111110] focus:outline-hidden focus:border-[#9A8463] cursor-pointer"
              >
                <option value="featured">Ordenar: Destacados</option>
                <option value="price-asc">Precio: Menor a Mayor</option>
                <option value="price-desc">Precio: Mayor a Menor</option>
                <option value="newest">Novedades</option>
              </select>
            </div>
          </div>

          {/* Bottom row: Category Chips */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5E5E0]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6E6A] mr-2">Categoría:</span>
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#111110] text-white'
                      : 'bg-[#F8F8F6] border border-[#E5E5E0] text-[#6E6E6A] hover:text-[#111110] hover:border-[#111110]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#9A8463] hover:text-[#111110] transition-colors cursor-pointer uppercase tracking-wider"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Limpiar Filtros</span>
              </button>
            )}
          </div>
        </div>

        {/* Watches Grid */}
        {filteredWatches.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredWatches.map((watch) => (
              <WatchCard key={watch.id} watch={watch} onSelect={onSelectWatch} />
            ))}
          </div>
        ) : (
          <div className="py-24 bg-white border border-[#E5E5E0] rounded-sm text-center space-y-4">
            <div className="w-12 h-12 bg-[#F8F8F6] rounded-full flex items-center justify-center mx-auto border border-[#E5E5E0]">
              <SlidersHorizontal className="w-5 h-5 text-[#6E6E6A] stroke-[1.5]" />
            </div>
            <div className="space-y-1">
              <h3 className="font-editorial text-2xl text-[#111110]">No se encontraron piezas</h3>
              <p className="text-xs text-[#6E6E6A] font-light max-w-sm mx-auto">
                No hay ningún guardatiempo que coincida con los filtros seleccionados. Pruebe a restablecer la búsqueda.
              </p>
            </div>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 bg-[#111110] text-white text-xs font-mono uppercase tracking-widest rounded-sm hover:bg-[#9A8463] transition-colors cursor-pointer"
            >
              Restablecer Filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
