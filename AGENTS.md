# Contexto del Proyecto: Relojería Minimalista (Demo)

- **Marca ficticia:** "KRONOS ATELIER" (o "VÉRTICE HOROLOGÍA") — alta relojería minimalista.
- **Stack:** React + Vite + TypeScript + Tailwind CSS + Lucide React (iconos).
- **Idioma y moneda:** 100% en español neutro. Precios formateados en **Euros (€)** (ej: `2.450 €`).
- **Estilo visual:** Minimalismo suizo / editorial. Fondo principal blanco roto (`#F8F8F6`) o blanco puro (`#FFFFFF`), superficies en gris muy suave (`#F1F1EE`), texto principal negro carbón (`#111110`), texto secundario gris piedra (`#6E6E6A`), bordes finos (`1px solid #E5E5E0`) y un acento muy sutil en bronce/oro apagado (`#9A8463`). Tipografía: `Cormorant Garamond` o `Playfair Display` para titulares editoriales + `Inter` para interfaz, precios y especificaciones.
- **Imágenes:** Utilizar URLs de imágenes reales y de alta resolución de Unsplash/Pexels temáticas de relojes minimalistas, sin marcas de agua, guardadas centralizadamente en `src/data/watches.ts`. Incluir un estado de fallback visual elegante en caso de error de carga (`onError`).
- **Reglas de código:**
  - Sin backend real; todo funciona con datos mock tipados en TypeScript (`src/types/` y `src/data/`).
  - Componentes pequeños, reutilizables y bien tipados.
  - Diseño responsive (*mobile-first*).
  - Usar `localStorage` únicamente para persistir el carrito de compras.
  - No instalar librerías pesadas innecesarias.