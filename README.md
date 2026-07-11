# ✨ Forja de Píxeles — Redimensionador de Imágenes

**Redimensioná, convertí y optimizá imágenes completamente en tu navegador.**  
Sin servidores. Sin subir archivos. 100% privado, gratuito y listo para instalarse como app.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![PWA](https://img.shields.io/badge/PWA-Instalable-5A0FC8?style=flat-square)](https://web.dev/progressive-web-apps/)

---

## 📖 Descripción

Forja de Píxeles es una aplicación web moderna para procesar imágenes de forma local y segura. Utiliza la API de Canvas de HTML5 para redimensionar, convertir y comprimir archivos sin enviar nada a un servidor.

Está pensada para diseñadores, fotógrafos, desarrolladores y cualquier persona que necesite trabajar rápido con imágenes desde el navegador.

---

## 🚀 Funcionalidades

### 🖼️ Carga de imágenes

- Drag & Drop para subir una o varias imágenes
- Selector de archivos del sistema
- Vista previa en miniaturas con estado de procesamiento
- Formatos soportados: JPG, JPEG, PNG, WebP, BMP, GIF, AVIF y TIFF

### 📐 Redimensionamiento

- Modo Exacto
- Modo Porcentaje
- Modo Por ancho
- Modo Por alto
- Presets rápidos como 4K, FHD, HD, cuadrado, Instagram, Twitter/X, thumbnail e ícono

### 🎨 Conversión de formato

- JPG
- PNG
- WebP
- BMP

### 🗜️ Calidad y compresión

- Ajuste de calidad de 0 a 100%
- Visualización del tamaño antes y después
- Indicador de reducción o aumento porcentual

### 🔀 Comparación visual

- Slider interactivo antes/después
- Vista de comparación, solo original o solo resultado

### 📦 Descarga

- Descarga individual de cada imagen procesada
- Descarga en lote como ZIP
- Nombres de archivo generados automáticamente

### 📱 Instalación como app

- Soporte de Progressive Web App (PWA)
- Opción “Instalar app” desde la propia interfaz
- Funciona como aplicación instalada en PC y móviles compatibles

### 🔒 Privacidad total

- Todo el procesamiento ocurre en tu dispositivo
- No se suben archivos a ningún servidor
- No requiere cuenta ni registro

---

## 🛠️ Stack tecnológico

| Tecnología | Versión | Propósito |
| --- | --- | --- |
| React | 19.x | Interfaz de usuario |
| TypeScript | 5.x | Tipado estático |
| Vite | 8.x | Servidor de desarrollo y build |
| react-dropzone | latest | Carga por arrastre |
| react-compare-slider | latest | Comparación visual |
| jszip | latest | Exportación en ZIP |
| vite-plugin-pwa | latest | Instalación como PWA |
| Canvas API | nativa | Procesamiento de imágenes |

---

## 📁 Estructura del proyecto

```text
redimension-imagenes/
├── public/
│   ├── manifest.webmanifest
│   └── pwa-icon.svg
├── src/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   ├── types/
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## ⚙️ Instalación y uso

### Requisitos

- Node.js 18 o superior
- npm 9 o superior

### Pasos

```bash
git clone https://github.com/tu-usuario/redimension-imagenes.git
cd redimension-imagenes
npm install
npm run dev
```

La app estará disponible en <http://localhost:5173>

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| npm run dev | Inicia el servidor de desarrollo |
| npm run build | Genera la build de producción |
| npm run preview | Previsualiza la build localmente |

---

## 📸 Capturas

La experiencia de Forja de Píxeles está pensada para ser simple, visual y productiva:

- Pantalla principal con carga de imágenes por arrastre o selección
- Panel de ajustes para redimensionar, convertir y comprimir
- Vista previa comparativa antes/después
- Opción de descarga individual o en lote como ZIP
- Botón de instalación como app para usarla como PWA

> Pronto se incorporarán capturas reales de la interfaz para mostrar el flujo completo del proyecto.

---

## 📱 Instalar en Android y iPhone

Forja de Píxeles está preparada como Progressive Web App, así que podés instalarla en tu celular como si fuera una app nativa.

### Android

1. Abrí la app en Chrome o Edge.
2. Tocá el botón de menú del navegador.
3. Seleccioná “Instalar app” o “Agregar a pantalla de inicio”.
4. Confirmá la instalación.

### iPhone

1. Abrí la app en Safari.
2. Tocá el botón de compartir.
3. Elegí “Agregar a la pantalla de inicio”.
4. Confirmá y ya quedará instalada.

> En algunos navegadores o dispositivos, la opción puede aparecer automáticamente en la barra superior o en el menú.

---

## 🎨 Diseño

La interfaz sigue un estilo visual moderno con:

- Dark mode elegante
- Glassmorphism en header y overlays
- Gradientes índigo/violeta
- Animaciones suaves y responsive
- Tipografía Inter

---

## 🗺️ Roadmap

- [x] PWA instalada y habilitada para instalar la app
- [ ] Recorte de imágenes (crop)
- [ ] Marca de agua
- [ ] Rotación y volteo
- [ ] Filtros básicos
- [ ] Historial de configuraciones
- [ ] Exportación a AVIF

---

## 📄 Licencia

Este proyecto se distribuye bajo licencia MIT.

---

## 👤 Autor

Cristian R. Sánchez

Desarrollado con ❤️ desde Argentina 🇦🇷

---

Si te resulta útil este proyecto, ¡te agradecería mucho una estrella en GitHub!
