# AUREO 18K · Boutique de Manillas de Oro, Accesorios y Relojes

Sitio web en **React + TypeScript + Vite** para la tienda **AUREO 18K**, estructurado por módulos y orientado a recibir **pedidos directamente por WhatsApp** (sin pasarela de pagos en línea), incluyendo apartados de **Instagram, Facebook y TikTok**.

## Estructura del proyecto

```text
Aureo/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── public/
│   └── images/
│       ├── logo-aureo.png        # Logo oficial de AUREO (encabezado y pie de página)
│       ├── logo-aureo-icon.png   # Monograma oficial (favicon)
│       └── relojes/              # 73 fotografías reales de relojes CURREN organizadas por referencia
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── config/
    │   └── store.ts              # Número de WhatsApp, horarios y enlaces de Instagram, Facebook y TikTok
    ├── types/
    │   └── index.ts              # Tipos TypeScript del catálogo, variantes, fichas técnicas y bolsa
    ├── data/
    │   ├── currenWatches.ts      # 24 referencias de relojes CURREN con sus 73 fotos y especificaciones
    │   ├── products.ts           # Catálogo completo de Relojes CURREN, Manillas 18K y Accesorios
    │   ├── designer.ts           # Balines 18K, acrílicos, dijes, cordones, tallas y colecciones base
    │   └── faq.ts                # Preguntas frecuentes (pedidos por WhatsApp, envíos, oro 18K)
    ├── hooks/
    │   ├── usePersistentState.ts # Persistencia segura en localStorage
    │   └── useOrderBag.ts        # Lógica de la bolsa de pedido para WhatsApp
    ├── utils/
    │   ├── whatsapp.ts           # Generadores de mensajes y enlaces wa.me
    │   ├── search.ts             # Búsqueda normalizada y formato COP
    │   └── storage.ts            # Claves y lectura/escritura segura
    ├── components/
    │   ├── Header.tsx            # Navegación, buscador, favoritos, bolsa y redes
    │   ├── Footer.tsx            # Pie de página con WhatsApp y redes sociales
    │   ├── OrderDrawer.tsx       # Cajón de pedido por WhatsApp (sin pasarela de pagos)
    │   ├── SocialSection.tsx     # Tarjetas destacadas de Instagram, Facebook y TikTok
    │   ├── SocialLinks.tsx       # Enlaces compactos a redes sociales
    │   ├── WhatsAppFloat.tsx     # Botón flotante de pedido WhatsApp
    │   ├── ProductCard.tsx       # Tarjeta con favoritos y botón rápido "Pedir"
    │   ├── BraceletVisual.tsx    # Vista visual de manillas personalizadas
    │   ├── SearchOverlay.tsx     # Buscador global (Ctrl+K)
    │   ├── ImageLightbox.tsx     # Ampliación de fotografías de producto
    │   ├── Icon.tsx
    │   ├── Logo.tsx
    │   ├── SectionTitle.tsx
    │   └── Toast.tsx
    ├── pages/
    │   ├── HomePage.tsx
    │   ├── CatalogPage.tsx       # Relojes, Manillas 18K, Accesorios y Catálogo completo
    │   ├── ProductDetailPage.tsx # Detalle, talla/opción, cantidad y pedido WhatsApp
    │   ├── DesignerPage.tsx      # Estudio interactivo para diseñar manillas 18K
    │   ├── DesignsPage.tsx       # Colecciones base personalizables
    │   ├── FavoritesPage.tsx     # Selección guardada con envío a bolsa o WhatsApp
    │   ├── AboutPage.tsx
    │   ├── FaqPage.tsx
    │   └── ContactPage.tsx       # Formulario directo a WhatsApp + redes sociales
    └── styles/
        ├── index.css
        ├── tokens.css
        ├── base.css
        ├── layout.css
        └── pages.css
```

## Cómo configurar tu WhatsApp y redes sociales

Abre `src/config/store.ts` y actualiza:

- `whatsappNumber`: tu número real con código de país, sin `+` ni espacios (ej. `"573001234567"`).
- `whatsappDisplay`: el número visible en la página de contacto.
- `SOCIAL_PROFILES`: las URLs y nombres de usuario reales de **Instagram**, **Facebook** y **TikTok**.

## Cómo ejecutar el proyecto en local

Requiere **Node.js 18+** instalado:

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```
