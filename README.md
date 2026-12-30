# VÉRTICE HOROLOGÍA — Demo de Relojería Minimalista

Aplicación web de demostración para **VÉRTICE HOROLOGÍA** / **KRONOS ATELIER**, una boutique ficticia de alta relojería minimalista suiza. Diseñada con estética editorial, tipografía contrastada (`Cormorant Garamond` + `Inter`) y funcionamiento 100% en cliente mediante datos mock tipados.

[Ver Demo en Vivo](https://demo-relojeria-lyart.vercel.app/)

## Características

- **Landing editorial:** Secciones de Hero, Catálogo, Colecciones (*Monolith*, *Équinoxe*, *Abyssos*), Atelier, Filosofía y Contacto.
- **Catálogo y detalle de piezas:** Listado de relojes con vista rápida en modal (`WatchDetailModal`) incluyendo especificaciones técnicas y precios formateados en euros (`€`).
- **Carrito persistente:** Drawer lateral (`CartDrawer`) gestionado con React Context (`CartContext`) y persistido en `localStorage`, acompañado de notificaciones toast (`ToastNotification`).
- **Sin backend:** Toda la información de productos vive en `src/data/watches.ts` con tipos definidos en `src/types/watch.ts`.

## Stack tecnológico

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (iconografía)
- **Framer Motion** (animaciones)

## Estructura principal

```text
src/
├── components/   # Navbar, Hero, CatalogSection, WatchCard, WatchDetailModal, CartDrawer, etc.
├── context/      # CartContext (estado del carrito y persistencia en localStorage)
├── data/         # Datos mock del catálogo (watches.ts)
├── types/        # Definiciones TypeScript (watch.ts)
└── utils/        # Formateo de moneda en euros (formatCurrency.ts)
```

## Comandos

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Compilar para producción (TypeScript + Vite)
npm run build

# Previsualizar el build de producción
npm run preview

# Ejecutar linter (oxlint)
npm run lint
```
