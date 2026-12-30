export type WatchCategory = 'Vestir' | 'Cronógrafo' | 'Diver' | 'Automático' | 'Minimalista';

export interface WatchSpecs {
  diametro: string;
  grosor: string;
  movimiento: string;
  cristal: string;
  resistenciaAgua: string;
  correa: string;
  caja: string;
}

export interface Watch {
  id: string;
  name: string;
  brand: string;
  collection: string;
  category: WatchCategory;
  price: number; // en EUR
  stock: number;
  description: string;
  images: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  specs: WatchSpecs;
}

export interface CartItem {
  watch: Watch;
  quantity: number;
}
