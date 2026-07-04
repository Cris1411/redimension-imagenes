
# ✨ Forja de Píxeles — Redimensionador de Imágenes

**Redimensioná, convertí y optimizá imágenes completamente en tu navegador.**  
Sin servidores. Sin subir archivos. 100% privado y gratuito.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-green?style=flat-square)](./LICENSE)

</div>

---

## 📖 Descripción

**PixelForge** es una aplicación web moderna para el procesamiento de imágenes que funciona íntegramente en el navegador del usuario mediante la **Canvas API** de HTML5. No requiere backend, no almacena datos en ningún servidor y no sube archivos a internet: todo el procesamiento ocurre localmente en tu dispositivo.

Está orientada a diseñadores, fotógrafos, desarrolladores web y cualquier usuario que necesite optimizar imágenes rápidamente sin depender de herramientas externas o de pago.

---

## 🚀 Funcionalidades

### 🖼️ Carga de Imágenes

- **Drag & Drop** — arrastrá y soltá una o múltiples imágenes directamente en la pantalla
- **Selector de archivos** — navegación tradicional por el sistema de archivos
- **Vista previa en miniaturas** en el panel lateral con estado de procesamiento
- **Formatos soportados**: JPG, JPEG, PNG, WebP, BMP, GIF, AVIF, TIFF

### 📐 Redimensionamiento

|Modo|Descripción|
|---|---|
|**Exacto**|Especificá ancho y alto en píxeles con opción de bloqueo de proporción|
|**Porcentaje**|Escalado desde 1% hasta 400% del tamaño original|
|**Por ancho**|Fijá el ancho y el alto se calcula automáticamente|
|**Por alto**|Fijá el alto y el ancho se calcula automáticamente|

#### Presets rápidos incluidos

`4K (3840×2160)` · `FHD (1920×1080)` · `HD (1280×720)` · `Cuadrado (1080×1080)` · `Instagram (1080×1350)` · `Twitter/X (1500×500)` · `Thumbnail (320×180)` · `Ícono (512×512)` · `Favicon (32×32)`

### 🎨 Conversión de Formato

- **JPG** — ideal para fotografías, máxima compatibilidad
- **PNG** — soporte de transparencia (canal alfa)
- **WebP** — formato moderno con mejor compresión
- **BMP** — sin compresión, máxima fidelidad

### 🗜️ Compresión y Calidad

- Control deslizante de calidad **0–100%** para formatos JPG y WebP
- Visualización del **tamaño de archivo antes y después** del procesamiento
- Indicador de **reducción o aumento porcentual** del tamaño

### 🔀 Comparación Visual

- **Slider interactivo** antes/después para comparar el original con el resultado
- Modos de vista: comparación · solo original · solo resultado

### 📦 Descarga

- **Descarga individual** de la imagen procesada
- **Descarga en lote como ZIP** para múltiples imágenes procesadas simultáneamente
- Nombre de archivo de salida generado automáticamente

### 🔒 Privacidad Total

- Ningún archivo sale de tu navegador
- No hay telemetría ni analytics
- No requiere cuenta ni registro

---

## 🛠️ Stack Tecnológico

|Tecnología|Versión|Propósito|
|---|---|---|
|[React](https://react.dev/)|19.x|Framework UI con hooks|
|[TypeScript](https://www.typescriptlang.org/)|5.x|Tipado estático|
|[Vite](https://vitejs.dev/)|8.x|Bundler y servidor de desarrollo|
|[react-dropzone](https://react-dropzone.js.org/)|latest|Zona de arrastre de archivos|
|[react-compare-slider](https://react-compare-slider.vercel.app/)|latest|Slider de comparación antes/después|
|[jszip](https://stuk.github.io/jszip/)|latest|Generación de archivos ZIP en el navegador|
|**Canvas API**|nativa|Redimensionamiento y conversión de imágenes|
|**CSS Variables**|nativa|Sistema de diseño con dark mode|

---

## 📁 Estructura del Proyecto

```text
redimension-imagenes/
├── public/
├── src/
│   ├── components/
│   │   ├── DropZone/               # Zona de carga con drag & drop
│   │   │   ├── DropZone.tsx
│   │   │   └── DropZone.css
│   │   ├── ImageEditor/            # Componente orquestador principal
│   │   │   ├── ImageEditor.tsx
│   │   │   └── ImageEditor.css
│   │   ├── ImagePreview/           # Vista previa con slider comparación
│   │   │   ├── ImagePreview.tsx
│   │   │   └── ImagePreview.css
│   │   ├── ResizeControls/         # Controles de redimensionamiento
│   │   │   ├── ResizeControls.tsx
│   │   │   └── ResizeControls.css
│   │   ├── FormatControls/         # Selección de formato y calidad
│   │   │   ├── FormatControls.tsx
│   │   │   └── FormatControls.css
│   │   ├── DownloadPanel/          # Panel de procesado y descarga
│   │   │   ├── DownloadPanel.tsx
│   │   │   └── DownloadPanel.css
│   │   ├── PresetButtons/          # Presets de dimensiones rápidos
│   │   │   ├── PresetButtons.tsx
│   │   │   └── PresetButtons.css
│   │   └── Sidebar/                # Panel lateral con lista de imágenes
│   │       ├── Sidebar.tsx
│   │       └── Sidebar.css
│   ├── hooks/
│   │   └── useImageProcessor.ts    # Estado global y lógica de procesamiento
│   ├── utils/
│   │   ├── imageProcessor.ts       # Canvas API: resize, convert, compress
│   │   ├── zipExporter.ts          # Exportación como ZIP o descarga individual
│   │   └── formatBytes.ts          # Utilidades de formato y generación de IDs
│   ├── types/
│   │   └── image.types.ts          # Tipos TypeScript globales
│   ├── App.tsx                     # Componente raíz
│   ├── App.css                     # Estilos del layout principal
│   ├── main.tsx                    # Punto de entrada de React
│   └── index.css                   # Sistema de diseño CSS (variables, base, utilidades)
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## ⚙️ Instalación y Uso

### Prerrequisitos

- [Node.js](https://nodejs.org/) v18 o superior
- npm v9 o superior

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/redimension-imagenes.git
cd redimension-imagenes

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en **[http://localhost:5173](http://localhost:5173)**

### Scripts disponibles

|Comando|Descripción|
|---|---|
|`npm run dev`|Inicia el servidor de desarrollo con HMR|
|`npm run build`|Genera el bundle de producción optimizado|
|`npm run preview`|Previsualiza el bundle de producción localmente|

---

## 🎨 Diseño

La interfaz fue diseñada siguiendo principios de **modern dark UI**:

- 🌑 **Dark mode** nativo — fondo profundo `#080814` con acentos en índigo-violeta
- 🪟 **Glassmorphism** — header y overlays con `backdrop-filter: blur`
- ✨ **Gradientes** — paleta `#6366f1 → #8b5cf6` (índigo a violeta)
- 🎭 **Micro-animaciones** — transiciones suaves, hover effects y animación flotante
- 📱 **Responsive** — adaptable a desktop, tablet y móvil
- 🔤 **Tipografía** — [Inter](https://rsms.me/inter/) de Google Fonts

---

## 🗺️ Roadmap

- [ ] Recorte de imágenes (crop) con selección visual
- [ ] Marca de agua (watermark) con texto o imagen
- [ ] Rotación y volteo (flip horizontal/vertical)
- [ ] Filtros básicos (brillo, contraste, saturación)
- [ ] Historial de configuraciones en `localStorage`
- [ ] Exportación a formato AVIF
- [ ] PWA (Progressive Web App) para uso offline

---

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**. Podés usarlo, modificarlo y distribuirlo libremente, siempre que mantengas el aviso de copyright.

---

## 👤 Autor

Cristian R. Sanchez

Desarrollado con ❤️ y mucho ☕ desde Argentina 🇦🇷

---

⭐ Si este proyecto te fue útil, no olvides dejar una estrella en GitHub.

*Todo el procesamiento ocurre en tu navegador — ningún archivo sale de tu dispositivo.*
