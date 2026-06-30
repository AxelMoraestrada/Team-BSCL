# TEAM BSCL — Comunidad de Brawl Stars (React + Vite + Tailwind)

Página web oficial de **TEAM BSCL**, comunidad de Brawl Stars formada por varios clubs, construida
con React, Vite, Tailwind CSS y Framer Motion. Estilo visual gaming / esports inspirado en el logo
del dragón, con un mensaje enfocado en comunidad, eventos y premios.

## 📁 Estructura del proyecto

```
team-bscl-react/
├── index.html                 ← HTML raíz de Vite (fuentes + SEO completo: meta tags, OG, Twitter Card)
├── package.json
├── vite.config.js
├── tailwind.config.js         ← paleta de colores y animaciones personalizadas
├── postcss.config.js
├── .gitignore
└── src/
    ├── main.jsx                ← punto de entrada de React
    ├── App.jsx                 ← ensambla todas las secciones
    ├── index.css                ← Tailwind + estilos globales (glow, clip-paths, holo-card, glass-panel)
    ├── hooks/
    │   └── useTilt3D.js         ← hook del efecto holográfico 3D (sin librerías externas)
    ├── assets/
    │   ├── logo.png             ← 👉 tu logo del dragón (optimizado, 310 KB)
    │   ├── brawl-pass.png       ← 👉 imagen del premio Brawl Pass (sección Eventos y Premios)
    │   └── miembro1-4.png       ← fotos de perfil de los miembros destacados (optimizadas)
    ├── data/
    │   ├── teamData.js          ← miembros destacados y links de redes (edítalo aquí)
    │   ├── clubsData.js         ← los 6 clubs de la comunidad (edítalo aquí)
    │   └── eventsData.js        ← tipos de eventos internos (torneos, retos, comunidad)
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Clubs.jsx
        ├── ClubCard.jsx
        ├── Players.jsx
        ├── PlayerCard.jsx
        ├── EventsAndPrizes.jsx
        ├── Community.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── Button.jsx
        └── SectionHeading.jsx
```

## 🐉 Dónde colocar el logo

El logo ya viene incluido en `src/assets/logo.png`. Si quieres reemplazarlo por otra versión:

1. Copia tu archivo de imagen dentro de `src/assets/`.
2. Si lo nombras igual (`logo.png`), no necesitas tocar nada más.
3. Si le pones otro nombre, abre `src/components/Navbar.jsx` y `src/components/Hero.jsx` y cambia
   esta línea al inicio del archivo:
   ```js
   import logo from '../assets/logo.png'
   ```
   por el nombre de tu archivo, por ejemplo `import logo from '../assets/mi-logo.png'`.

El logo se usa automáticamente en dos lugares: pequeño en el **Navbar** y grande en el **Hero**.

## 🐲 Sección Nuestros Clubs

La comunidad TEAM BSCL está formada por 6 clubs, cada uno con su propia card en la sección
**Nuestros Clubs** (`src/components/Clubs.jsx`). Los 6 clubs ya vienen cargados en
**`src/data/clubsData.js`**:

- Club #2JU9QGOPP 🛡️
- Team\|BSCL 🐉 (club principal)
- DIBUJITOS 🐦
- Sugar Blossom 🌸
- TB\|Ruffs 🐶🍷
- The Punisher ☠️

Para editar el nombre, emoji, descripción o estado de cualquier club, o para agregar uno nuevo,
solo edita ese archivo — no necesitas tocar `Clubs.jsx` ni `ClubCard.jsx`. Las cards son puramente
informativas: muestran el club como parte de la comunidad TEAM BSCL, sin botones ni enlaces de
unión o redirección (ese flujo vive solo en la sección **Contacto**).

## 🏆 Sección Eventos y Premios

La imagen del premio (`src/assets/brawl-pass.png`) se usa como elemento visual principal de la
sección **Eventos y Premios** (`src/components/EventsAndPrizes.jsx`), dentro de una card destacada
con glow dorado. Ya viene incluida, recortada y optimizada con fondo transparente.

Si quieres reemplazarla por otra imagen de premio:

1. Copia tu archivo dentro de `src/assets/` (idealmente en PNG con fondo transparente).
2. Si lo nombras igual (`brawl-pass.png`), no necesitas tocar nada más.
3. Si le pones otro nombre, abre `src/components/EventsAndPrizes.jsx` y cambia esta línea:
   ```js
   import brawlPass from '../assets/brawl-pass.png'
   ```

Los tres tipos de evento (Torneos internos, Retos semanales, Eventos de comunidad) están
centralizados en **`src/data/eventsData.js`**, junto con su premio asociado, por si quieres editar
los textos o agregar un cuarto tipo de evento.

## 🧑‍🤝‍🧑 Sección Miembros Destacados

Los 4 miembros destacados ya están completos en **`src/data/teamData.js`**, en el array
`MEMBERS`, con su foto real (recortada de su perfil del juego), nombre, club, main brawler y
etiqueta:

```js
{
  image: 'miembro1.png',   // nombre del archivo dentro de src/assets/
  name: 'Nombre real',
  club: 'Nombre del club',
  brawler: 'Main brawler',
  tag: 'Etiqueta',         // se muestra como badge sobre la imagen
}
```

**Para actualizar o agregar un miembro más adelante:**
1. Coloca la imagen dentro de `src/assets/` (puede ser una captura de perfil recortada, como las
   4 actuales, o cualquier foto vertical).
2. Edita o agrega su objeto correspondiente en `MEMBERS` con nombre, club, main brawler y etiqueta.
3. No necesitas tocar `PlayerCard.jsx` ni `Players.jsx` — el componente detecta automáticamente
   la imagen por nombre de archivo.

La card de cada miembro muestra: imagen grande de perfil, la etiqueta (badge sobre la imagen), y
debajo el nombre, club y main brawler. No se muestran copas, ID ni ranking.

## ✏️ Dónde editar redes sociales

Las redes sociales están centralizadas en **`src/data/teamData.js`**:
- `SOCIAL_LINKS` → reemplaza las URLs de ejemplo por tus enlaces reales de Discord, TikTok,
  Instagram y WhatsApp (el de WhatsApp debe tener el formato `https://wa.me/51XXXXXXXXX`).

No necesitas tocar ningún componente para actualizar esta información.

## 🎴 Efecto holográfico 3D (holo-card)

Las cards de **Clubs**, **Miembros Destacados**, el **Hero** (marco del logo) y el premio
destacado de **Eventos y Premios** tienen un efecto de inclinación 3D que sigue al cursor, como
una carta holográfica del propio juego. Está hecho con `src/hooks/useTilt3D.js` (un hook propio,
sin librerías) + las clases `.holo-card-wrap`, `.holo-card` y `.holo-card-shine` en `index.css`.

- Se **desactiva automáticamente** en pantallas táctiles (no hay cursor real) y si la persona
  tiene activada la preferencia de sistema "reducir movimiento".
- Es sutil a propósito (5-8 grados de inclinación máxima) para que se sienta premium sin marear.
- Si quieres aplicarlo a una card nueva, solo necesitas: `const tilt = useTilt3D(8)` y pasar
  `ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}` al contenedor,
  envuelto en un `<div className="holo-card-wrap">` exterior.

**Nota honesta:** no tengo forma de abrir un navegador real en mi entorno de trabajo para
verificar el render pixel-por-pixel en cada motor (Chrome/Firefox/Safari). El efecto usa
`clip-path` y `transform: rotateX/rotateY` en el mismo elemento, lo cual es estándar en navegadores
modernos, pero te recomiendo revisarlo tú mismo en Safari/iOS apenas lo despliegues, por si ese
motor en particular necesita un ajuste menor.

## 🔍 SEO

`index.html` ya incluye:
- Title y meta description con el copy que pediste.
- Meta keywords.
- Open Graph completo (title, description, image, url, locale, site_name) para que se vea bien
  al compartir en WhatsApp, Discord o Facebook.
- Twitter Card (`summary_large_image`).
- `rel="canonical"` — **debes reemplazar `https://teambscl.com/` por tu dominio real** una vez
  que publiques la página (búscalo con Ctrl+F en `index.html`, aparece 4 veces: canonical,
  og:url, og:image y twitter:image).
- La imagen de Open Graph (`og-image.png`) está referenciada pero **debes subir ese archivo a la
  raíz de tu hosting** (puedes usar el mismo `logo.png` renombrado, o una imagen 1200×630
  optimizada para redes sociales).

Todas las imágenes tienen texto alternativo (`alt`) descriptivo, y las que están fuera del primer
scroll (fotos de miembros, Brawl Pass) usan `loading="lazy"` para no ralentizar la carga inicial.
La jerarquía de títulos es correcta: un solo `<h1>` (el título del Hero), `<h2>` para cada título
de sección, `<h3>` para subtítulos dentro de cards.

## 🚀 Instalación y ejecución

Necesitas tener [Node.js](https://nodejs.org) instalado (versión 18 o superior).

```bash
# 1. Entra a la carpeta del proyecto
cd team-bscl-react

# 2. Instala las dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm run dev
```

Esto abrirá la web en `http://localhost:5173`.

### Compilar para producción

```bash
npm run build
```

Esto genera la carpeta `dist/` lista para subir a cualquier hosting (Vercel, Netlify, hosting
tradicional, etc.). Para previsualizar el build de producción localmente:

```bash
npm run preview
```

## 🎨 Identidad visual

| Color              | Hex       | Uso                                  |
|---------------------|-----------|---------------------------------------|
| Fondo principal      | `#0B0F19` | Fondo base de toda la página           |
| Fondo secundario     | `#111827` | Secciones alternas (Nosotros, Eventos) |
| Verde neón           | `#B7FF1A` | Acentos, glow, CTA principal           |
| Rojo neón            | `#FF1E2D` | Acentos secundarios, glow, alertas     |
| Gris metálico        | `#BFC7D5` | Texto de cuerpo                        |
| Blanco               | `#FFFFFF` | Títulos                                |

Tipografías: **Orbitron** (display/títulos) y **Rajdhani** (texto de cuerpo), ambas cargadas desde
Google Fonts en `index.html`.

## 🧩 Librerías usadas

Estas ya estaban en el proyecto, ninguna es nueva en esta actualización:

- **framer-motion** → animaciones de entrada al hacer scroll y micro-interacciones (hover de
  botones, rotación del Brawl Pass, etc.). Se queda porque ya estructura toda la animación de
  scroll-reveal del sitio; quitarla significaría reescribir esa lógica a mano sin ganar nada.
- **lucide-react** → iconos de la sección Nosotros, Eventos y Clubs.
- **react-icons** (`react-icons/fa`) → iconos de Discord, TikTok, Instagram y WhatsApp.

**El efecto 3D holográfico nuevo NO usa ninguna librería** (ni `react-tilt`, ni `vanilla-tilt`,
ni similares) — está hecho a mano en `useTilt3D.js` con matemática simple de rotación + CSS
custom properties. Es ~40 líneas de código y evita sumar peso al bundle por un efecto que ya
podíamos lograr con lo que el proyecto ya tenía disponible (React + CSS).

Todo queda listo para copiar, pegar, instalar y ejecutar sin pasos adicionales.
#   T e a m - B S C L  
 