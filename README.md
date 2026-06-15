# KUVO Luxury — Landing Page

> Awwwards-grade UX clonada de Spylt, 100% adaptada a la marca KUVO.
> Stack: React + Vite + GSAP ScrollTrigger + TailwindCSS v4

## 🚀 Cómo levantar en local

```bash
# 1. Instalar dependencias
npm install

# 2. Dev server local
npm run dev

# 3. Build para GitHub Pages
npm run build
# → genera la carpeta docs/ lista para deploy
```

## 🌐 GitHub Pages

Repositorio: `https://github.com/ChiliCode-Official/KUVO`

En **Settings → Pages**, selecciona:
- Source: **Deploy from a branch**
- Branch: `main`
- Folder: `/docs`

URL final: `https://chilicode-official.github.io/KUVO/`

## 📁 Estructura del proyecto

```
Spylt-awward-clone-main/
├── src/
│   ├── components/
│   │   ├── NavBar.jsx          ← Logo KUVO, navegación
│   │   ├── ClipPathTitle.jsx   ← Badges animados (pillares)
│   │   ├── FlavorSlider.jsx    ← Slider horizontal de colección
│   │   ├── FlavorTitle.jsx     ← Título "Diseñamos 4 / piezas"
│   │   └── VideoPinSection.jsx ← Video que se abre en círculo
│   ├── sections/
│   │   ├── HeroSection.jsx     ← Hero: "Lujo Reimaginado"
│   │   ├── MessageSection.jsx  ← Filosofía KUVO (word-reveal)
│   │   ├── FlavorSection.jsx   ← Contenedor slider colección
│   │   ├── NutritionSection.jsx ← Métricas de calidad artesanal
│   │   ├── BenefitSection.jsx  ← 4 pilares de la marca
│   │   ├── TestimonialSection.jsx ← Showcase videos
│   │   └── FooterSection.jsx   ← #KUVOLUXURY + social + newsletter
│   ├── constants/index.js      ← Datos de productos, métricas, videos
│   ├── utils/splitText.js      ← Helper SplitText gratuito (no GSAP Club)
│   └── index.css               ← Sistema de diseño KUVO (paleta + tipografía)
├── public/
│   ├── images/                 ← Assets estáticos (temporalmente Spylt)
│   │   ├── circle-text.svg     ← ✅ KUVO circular text SVG
│   │   └── play.svg            ← Play button icon
│   ├── videos/                 ← Videos (temporalmente Spylt)
│   └── fonts/                  ← ProximaNova (reemplazar por Inter si se desea)
├── docs/                       ← 📦 BUILD para GitHub Pages
│   ├── index.html              ← ✅ Meta tags KUVO completos
│   ├── assets/                 ← JS + CSS compilados
│   ├── images/                 ← Copia de assets
│   └── videos/                 ← Copia de videos
├── vite.config.js              ← base: /KUVO/
└── package.json                ← kuvo-luxury v1.0.0
```

## 🖼️ Assets a reemplazar con tus links de Imgur

Cuando tengas tus imágenes/videos en Imgur, reemplaza estas referencias:

### En `public/images/` → `docs/images/`

| Archivo actual (Spylt) | Reemplazar con tu asset KUVO |
|----------------------|------------------------------|
| `hero-bg.png` | Imagen de fondo hero (mobile) |
| `hero-img.png` | Producto/modelo hero (mobile) |
| `{black,brown,blue,orange}-drink.webp` | Tus 4 productos KUVO |
| `{black,brown,blue,orange}-elements.webp` | Elementos decorativos |
| `{black,brown,blue,orange}-bg.svg` | Fondos de colores para las cards |
| `big-img.png` | Imagen de artesanía/craftsmanship |
| `slider-dip.png` | Separador wave entre secciones |
| `footer-dip.png` | Separador wave al footer |
| `footer-drink.png` | Imagen product footer (mobile) |

### En `public/videos/` → `docs/videos/`

| Archivo actual (Spylt) | Reemplazar con tu video KUVO |
|----------------------|------------------------------|
| `hero-bg.mp4` | Video de fondo hero (desktop) |
| `pin-video.mp4` | Video atelier que se abre en círculo |
| `splash.mp4` | Video splash footer (desktop) |
| `f1.mp4` a `f7.mp4` | Tus 7 videos showcase KUVO |

### En `src/components/NavBar.jsx`
- Logo: Ya apunta a `https://i.imgur.com/Tfqqtla.png` ✅

## 🎨 Paleta de colores KUVO

```
--kuvo-black:    #111111
--kuvo-ivory:    #F5F0E8
--kuvo-gold:     #B8960C
--kuvo-charcoal: #2C2C2C
--kuvo-mist:     #E8E4DD
```

## 🔤 Tipografía

- **Display**: Cormorant Garamond (300, 400, 700)
- **Body**: Inter (100–500)

## ✅ Carpeta a subir a GitHub Pages

**Solo sube la carpeta `docs/`** al repo `ChiliCode-Official/KUVO` en la rama `main`.

## ⚡ Nota técnica

El proyecto usa un **helper de SplitText propio** (`src/utils/splitText.js`) que replica
las animaciones de GSAP SplitText sin necesitar licencia de GSAP Club.
Las animaciones son idénticas visualmente.
