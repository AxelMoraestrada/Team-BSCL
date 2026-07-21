# TEAM BSCL 🐉

Página web oficial de **TEAM BSCL**, una comunidad de *Brawl Stars* formada por varios clubs. El sitio presenta la identidad de la comunidad, sus clubs, miembros destacados, eventos, premios y canales de contacto.

El proyecto está desarrollado con **React**, **Vite**, **Tailwind CSS** y **Framer Motion**, con una estética gaming/esports inspirada en el logo del dragón de TEAM BSCL.

## ✨ Características principales

- Diseño gaming completamente responsivo.
- Animaciones de entrada y microinteracciones.
- Cards con efecto holográfico 3D que sigue el cursor.
- Presentación de los seis clubs de la comunidad.
- Sección de miembros destacados.
- Eventos internos, retos semanales y premios.
- Accesos a Discord, TikTok, Instagram y WhatsApp.
- SEO, Open Graph y Twitter Card configurados.
- Compatibilidad con la preferencia `prefers-reduced-motion`.
- Carga diferida de imágenes fuera del primer bloque visible.

## 🛠️ Tecnologías utilizadas

- **React** — construcción de la interfaz mediante componentes.
- **Vite** — entorno de desarrollo y compilación.
- **Tailwind CSS** — estilos y diseño responsivo.
- **Framer Motion** — animaciones y transiciones.
- **Lucide React** — iconos generales del sitio.
- **React Icons** — iconos de redes sociales.

El efecto holográfico 3D no utiliza librerías adicionales. Está desarrollado con un hook propio de React y propiedades CSS.

## 📁 Estructura del proyecto

```text
team-bscl-react/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── hooks/
    │   └── useTilt3D.js
    ├── assets/
    │   ├── logo.png
    │   ├── brawl-pass.png
    │   ├── miembro1.png
    │   ├── miembro2.png
    │   ├── miembro3.png
    │   └── miembro4.png
    ├── data/
    │   ├── teamData.js
    │   ├── clubsData.js
    │   └── eventsData.js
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

## 🚀 Instalación y ejecución

### Requisitos

- [Node.js](https://nodejs.org/) 18 o superior.
- npm, incluido con Node.js.

### Ejecutar el proyecto localmente

```bash
# Clona el repositorio
git clone URL-DE-TU-REPOSITORIO

# Entra en la carpeta del proyecto
cd team-bscl-react

# Instala las dependencias
npm install

# Inicia el servidor de desarrollo
npm run dev
```

La página estará disponible normalmente en:

```text
http://localhost:5173
```

## 📦 Compilación para producción

```bash
npm run build
```

Vite generará la carpeta `dist/`, lista para publicarse en Vercel, Netlify u otro servicio de hosting.

Para comprobar localmente la versión de producción:

```bash
npm run preview
```

## 🐉 Personalización del logo

El logo principal se encuentra en:

```text
src/assets/logo.png
```

Para reemplazarlo conservando el mismo nombre, sustituye el archivo y no será necesario modificar el código.

Si utilizas otro nombre, actualiza la importación en `Navbar.jsx` y `Hero.jsx`:

```js
import logo from '../assets/mi-logo.png'
```

El logo aparece en el menú de navegación y como elemento principal del Hero.

## 🛡️ Nuestros Clubs

Los clubs se administran desde:

```text
src/data/clubsData.js
```

La comunidad incluye actualmente:

- Club `#2JU9QGOPP` 🛡️
- Team\|BSCL 🐉
- DIBUJITOS 🐦
- Sugar Blossom 🌸
- TB\|Ruffs 🐶🍷
- The Punisher ☠️

Desde `clubsData.js` puedes cambiar el nombre, emoji, descripción o estado de cada club, así como agregar nuevos registros. No es necesario modificar `Clubs.jsx` ni `ClubCard.jsx`.

Las cards son informativas y no incluyen botones para unirse. El contacto con la comunidad se gestiona únicamente desde la sección **Contacto**.

## 🏆 Eventos y Premios

La imagen principal del premio está ubicada en:

```text
src/assets/brawl-pass.png
```

Se recomienda usar un archivo PNG optimizado y con fondo transparente. Si cambias el nombre del archivo, actualiza la importación en `EventsAndPrizes.jsx`:

```js
import brawlPass from '../assets/nuevo-premio.png'
```

Los tipos de evento y sus premios se administran desde:

```text
src/data/eventsData.js
```

El proyecto incluye tres categorías:

- Torneos internos.
- Retos semanales.
- Eventos de comunidad.

## 🧑‍🤝‍🧑 Miembros Destacados

Los datos de los integrantes se encuentran en el array `MEMBERS` de:

```text
src/data/teamData.js
```

Ejemplo de registro:

```js
{
  image: 'miembro1.png',
  name: 'Nombre del miembro',
  club: 'Nombre del club',
  brawler: 'Main brawler',
  tag: 'Etiqueta'
}
```

Cada card muestra:

- Imagen de perfil.
- Etiqueta o función dentro de la comunidad.
- Nombre del miembro.
- Club al que pertenece.
- Main brawler.

Para añadir un integrante, coloca su imagen en `src/assets/` y agrega un nuevo objeto al array `MEMBERS`. No es necesario modificar `Players.jsx` ni `PlayerCard.jsx`.

## 🌐 Redes sociales

Los enlaces están centralizados en `SOCIAL_LINKS`, dentro de:

```text
src/data/teamData.js
```

Reemplaza las direcciones de ejemplo por los enlaces oficiales de:

- Discord.
- TikTok.
- Instagram.
- WhatsApp.

Para WhatsApp utiliza el formato internacional, sin espacios ni símbolos:

```text
https://wa.me/51XXXXXXXXX
```

## 🎴 Efecto holográfico 3D

Las cards de clubs, miembros destacados, el marco del logo y el premio principal cuentan con un efecto de inclinación 3D.

La lógica se encuentra en:

```text
src/hooks/useTilt3D.js
```

Los estilos relacionados están definidos en `src/index.css` mediante las clases:

```text
.holo-card-wrap
.holo-card
.holo-card-shine
```

Para aplicarlo a un componente nuevo:

```jsx
const tilt = useTilt3D(8)

return (
  <div className="holo-card-wrap">
    <div
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="holo-card"
    >
      <div className="holo-card-shine" />
      {/* Contenido de la card */}
    </div>
  </div>
)
```

El efecto:

- Se desactiva en dispositivos táctiles.
- Respeta la preferencia de movimiento reducido del sistema.
- Utiliza una inclinación sutil para mantener una experiencia cómoda.

Se recomienda comprobar el resultado en Safari y dispositivos iOS después del despliegue.

## 🔍 SEO y redes sociales

El archivo `index.html` incluye:

- Título y meta descripción.
- Meta keywords.
- URL canónica.
- Open Graph para WhatsApp, Discord y Facebook.
- Twitter Card de imagen grande.
- Idioma y configuración regional.
- Jerarquía semántica de títulos.
- Textos alternativos en las imágenes.

La estructura utiliza un solo `h1` en el Hero, títulos `h2` para las secciones y `h3` para los subtítulos de las cards.

### Antes de publicar

Reemplaza `https://teambscl.com/` por la dirección real de la página en las siguientes etiquetas de `index.html`:

- `canonical`.
- `og:url`.
- `og:image`.
- `twitter:image`.

También debes colocar una imagen para compartir en redes en la carpeta `public/`:

```text
public/og-image.png
```

Para obtener una mejor vista previa al compartir el enlace, se recomienda una imagen de **1200 × 630 px** optimizada.

## 🎨 Identidad visual

| Color | Código | Uso principal |
| --- | --- | --- |
| Fondo principal | `#0B0F19` | Fondo general de la página |
| Fondo secundario | `#111827` | Secciones alternas |
| Verde neón | `#B7FF1A` | CTA, detalles y efectos glow |
| Rojo neón | `#FF1E2D` | Acentos secundarios |
| Gris metálico | `#BFC7D5` | Texto de cuerpo |
| Blanco | `#FFFFFF` | Títulos y elementos destacados |

Las tipografías utilizadas son:

- **Orbitron** para títulos y elementos de estilo gaming.
- **Rajdhani** para textos y contenido general.

Ambas fuentes se cargan desde Google Fonts en `index.html`.

## 🌍 Despliegue

El proyecto puede publicarse fácilmente en **Vercel**:

1. Sube el código a un repositorio de GitHub.
2. Inicia sesión en [Vercel](https://vercel.com/).
3. Importa el repositorio.
4. Verifica que el framework seleccionado sea **Vite**.
5. Confirma `npm run build` como comando de compilación.
6. Confirma `dist` como directorio de salida.
7. Publica el proyecto.

## 📌 Datos que debes actualizar

Antes de presentar o publicar el sitio, revisa lo siguiente:

- URL del repositorio en el comando `git clone`.
- Enlaces oficiales de las redes sociales.
- Número oficial de WhatsApp.
- Dominio real en las etiquetas SEO.
- Imagen `public/og-image.png`.
- Información e imágenes de los miembros destacados.
- Datos actuales de los clubs, eventos y premios.

---

Desarrollado para la comunidad **TEAM BSCL** 🐉
 
