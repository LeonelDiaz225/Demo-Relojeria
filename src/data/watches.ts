import type { Watch } from '../types/watch';

export const WATCHES: Watch[] = [
  {
    id: 'vertice-cronos-01',
    name: 'Kronos Monolith 38mm',
    brand: 'KRONOS ATELIER',
    collection: 'Monolith',
    category: 'Minimalista',
    price: 1850,
    stock: 5,
    description: 'Una reinterpretación absoluta del vacío y el tiempo. Esfera antracitada mate sin índices numéricos, protegida por cristal de zafiro abombado con tratamiento antirreflejos.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true,
    isNew: false,
    specs: {
      diametro: '38 mm',
      grosor: '8.4 mm',
      movimiento: 'Calibre automático suizo ETA 2892-A2',
      cristal: 'Zafiro antirreflejos de doble cara',
      resistenciaAgua: '5 ATM (50 metros)',
      correa: 'Piel de becerro italiana curtida vegetal',
      caja: 'Acero inoxidable 316L pulido a mano'
    }
  },
  {
    id: 'vertice-solstice-02',
    name: 'Solstice Équinoxe',
    brand: 'VÉRTICE HOROLOGÍA',
    collection: 'Équinoxe',
    category: 'Vestir',
    price: 2450,
    stock: 3,
    description: 'Diseñado para la elegancia nocturna. Agujas dauphine en oro rosa de 18k sobre fondo marfil opalino. Delgadez extrema y presencia inconfundible.',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true,
    isNew: true,
    specs: {
      diametro: '39 mm',
      grosor: '7.8 mm',
      movimiento: 'Movimiento mecánico de carga manual Sellita SW215',
      cristal: 'Zafiro abombado resistente a rayaduras',
      resistenciaAgua: '3 ATM (30 metros)',
      correa: 'Cocodrilo genuino negro con hebilla ardillón',
      caja: 'Oro rosa de 18k cepillado vertical'
    }
  },
  {
    id: 'vertice-chrono-03',
    name: 'Chronographe Puriste',
    brand: 'KRONOS ATELIER',
    collection: 'Puriste',
    category: 'Cronógrafo',
    price: 3600,
    stock: 2,
    description: 'La máxima expresión de la alta relojería clásica sin distracciones. Dos contadores perfectamente simétricos y escala taquimétrica sutilmente integrada.',
    images: [
      'https://images.unsplash.com/photo-1547996160-81f3a375510fa?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true,
    isNew: false,
    specs: {
      diametro: '41 mm',
      grosor: '11.2 mm',
      movimiento: 'Cronógrafo mecánico rueda de pilares Valjoux 7750 modificado',
      cristal: 'Zafiro con tratamiento interno antirreflejos',
      resistenciaAgua: '10 ATM (100 metros)',
      correa: 'Brazalete de malla milanesa en acero inoxidable',
      caja: 'Acero inoxidable 316L acabado satinado'
    }
  },
  {
    id: 'vertice-diver-04',
    name: 'Abyssos Minimal Steel',
    brand: 'VÉRTICE HOROLOGÍA',
    collection: 'Abyssos',
    category: 'Diver',
    price: 2100,
    stock: 4,
    description: 'Inspirado en el silencio de las profundidades marinas. Bisel interno giratorio bidireccional y legibilidad nocturna de alta pureza lumis.',
    images: [
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false,
    isNew: true,
    specs: {
      diametro: '40 mm',
      grosor: '12.0 mm',
      movimiento: 'Automático suizo calibre Soprod M100',
      cristal: 'Zafiro extra grueso (2.5mm)',
      resistenciaAgua: '20 ATM (200 metros)',
      correa: 'Caucho natural vulcanizado hidrófugo',
      caja: 'Acero inoxidable granallado'
    }
  },
  {
    id: 'vertice-auto-05',
    name: 'Calibre 1968 Heritage',
    brand: 'KRONOS ATELIER',
    collection: 'Heritage',
    category: 'Automático',
    price: 1950,
    stock: 6,
    description: 'Un homenaje a la edad de oro del diseño modernista. Esfera sectorial en tonos plata y grafito con segundero descentrado a las seis.',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512163143273-0363242f36f3?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false,
    isNew: false,
    specs: {
      diametro: '38.5 mm',
      grosor: '9.1 mm',
      movimiento: 'Automático ETA 2824-2 acabado Elaboré',
      cristal: 'Zafiro con perfil abombado clásico',
      resistenciaAgua: '5 ATM (50 metros)',
      correa: 'Piel de becerro marrón coñac texturizada',
      caja: 'Acero inoxidable pulido espejo'
    }
  },
  {
    id: 'vertice-zenith-06',
    name: 'Zenith Monochrome',
    brand: 'VÉRTICE HOROLOGÍA',
    collection: 'Monochrome',
    category: 'Minimalista',
    price: 1450,
    stock: 8,
    description: 'La máxima pureza cromática en blanco y negro absoluto. Sin numeración, solo dos manecillas finas marcando el compás del presente.',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true,
    isNew: false,
    specs: {
      diametro: '37 mm',
      grosor: '7.5 mm',
      movimiento: 'Cuarzo suizo Ronda alta precisión',
      cristal: 'Zafiro plano antirreflejos',
      resistenciaAgua: '3 ATM (30 metros)',
      correa: 'Malla de acero inoxidable color negro DLC',
      caja: 'Acero inoxidable con tratamiento DLC negro mate'
    }
  },
  {
    id: 'vertice-aurea-07',
    name: 'Aurea Solis Gold',
    brand: 'KRONOS ATELIER',
    collection: 'Aurea',
    category: 'Vestir',
    price: 4800,
    stock: 2,
    description: 'Caja maciza en oro amarillo de 18 quilates con esfera satinada en tono champán cálido. Una pieza de colección para ocasiones memorables.',
    images: [
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false,
    isNew: true,
    specs: {
      diametro: '38 mm',
      grosor: '8.0 mm',
      movimiento: 'Automático ultraplano manufactura Peseux 7001 mod.',
      cristal: 'Zafiro de alta resistencia',
      resistenciaAgua: '3 ATM (30 metros)',
      correa: 'Piel de cocodrilo marrón oscuro',
      caja: 'Oro amarillo de 18k pulido'
    }
  },
  {
    id: 'vertice-nocturne-08',
    name: 'Nocturne Noir 40mm',
    brand: 'VÉRTICE HOROLOGÍA',
    collection: 'Nocturne',
    category: 'Automático',
    price: 2200,
    stock: 4,
    description: 'Oscuridad sofisticada con acabado PVD negro y detalles sutiles en antracita. Movimiento automático visible a través del fondo de caja transparente.',
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1547996160-81f3a375510fa?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false,
    isNew: false,
    specs: {
      diametro: '40 mm',
      grosor: '9.8 mm',
      movimiento: 'Automático Sellita SW200-1',
      cristal: 'Zafiro tintado antirreflejos',
      resistenciaAgua: '5 ATM (50 metros)',
      correa: 'Piel de becerro negra con pespunte tono sobre tono',
      caja: 'Acero con revestimiento PVD negro mate'
    }
  },
  {
    id: 'vertice-tempo-09',
    name: 'Tempo Minimal Field',
    brand: 'KRONOS ATELIER',
    collection: 'Field',
    category: 'Minimalista',
    price: 1600,
    stock: 7,
    description: 'Inspirado en los relojes de dotación militar clásica pero reinterpretado bajo los cánones de la arquitectura escandinava e italiana.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false,
    isNew: false,
    specs: {
      diametro: '38 mm',
      grosor: '9.0 mm',
      movimiento: 'Automático mecánico calibre Miyota 9015',
      cristal: 'Zafiro abombado',
      resistenciaAgua: '10 ATM (100 metros)',
      correa: 'Textil NATO de alta resistencia color gris arena',
      caja: 'Acero inoxidable granallado mate'
    }
  },
  {
    id: 'vertice-titanium-10',
    name: 'Titanium Aero 42',
    brand: 'VÉRTICE HOROLOGÍA',
    collection: 'Aero',
    category: 'Cronógrafo',
    price: 3100,
    stock: 3,
    description: 'La ligereza absoluta del titanio grade 5 combinada con una esfera gris pizarra y subesferas de lectura ultra nítida.',
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true,
    isNew: true,
    specs: {
      diametro: '42 mm',
      grosor: '12.5 mm',
      movimiento: 'Cronógrafo automático Valjoux A05.H31',
      cristal: 'Zafiro antirreflejos de alta dureza',
      resistenciaAgua: '10 ATM (100 metros)',
      correa: 'Brazalete articulado de titanio Grado 5',
      caja: 'Titanio Grado 5 cepillado'
    }
  },
  {
    id: 'vertice-lumina-11',
    name: 'Lumina Mother of Pearl',
    brand: 'KRONOS ATELIER',
    collection: 'Lumina',
    category: 'Vestir',
    price: 2300,
    stock: 5,
    description: 'Esfera de nácar natural blanco que refleja sutiles destellos irisados con cada movimiento de la muñeca. Una obra de delicadeza.',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false,
    isNew: false,
    specs: {
      diametro: '36 mm',
      grosor: '8.2 mm',
      movimiento: 'Automático suizo ETA 2671',
      cristal: 'Zafiro abombado',
      resistenciaAgua: '3 ATM (30 metros)',
      correa: 'Piel de becerro blanca perlada',
      caja: 'Acero inoxidable pulido brillante'
    }
  }
];
