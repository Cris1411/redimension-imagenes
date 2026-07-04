import type { ImageDimensions, OutputFormat, ProcessOptions } from '../types/image.types';

/**
 * Carga una imagen desde una URL y devuelve un HTMLImageElement
 */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Obtiene las dimensiones de un archivo de imagen
 */
export async function getImageDimensions(file: File): Promise<ImageDimensions> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    return { width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Calcula las dimensiones finales según las opciones de redimensionamiento
 */
export function calculateDimensions(
  original: ImageDimensions,
  options: ProcessOptions['resize']
): ImageDimensions {
  const { mode, width, height, percentage, lockAspectRatio } = options;
  const ratio = original.width / original.height;

  switch (mode) {
    case 'percentage': {
      const factor = percentage / 100;
      return {
        width: Math.round(original.width * factor),
        height: Math.round(original.height * factor),
      };
    }
    case 'width':
      return {
        width: width,
        height: Math.round(width / ratio),
      };
    case 'height':
      return {
        width: Math.round(height * ratio),
        height: height,
      };
    case 'exact':
    default:
      if (lockAspectRatio) {
        // Ajusta para mantener la proporción dentro del bounding box
        const scaleW = width / original.width;
        const scaleH = height / original.height;
        const scale = Math.min(scaleW, scaleH);
        return {
          width: Math.round(original.width * scale),
          height: Math.round(original.height * scale),
        };
      }
      return { width, height };
  }
}

/**
 * Procesa una imagen usando Canvas API: redimensiona, convierte y comprime
 */
export async function processImage(
  file: File,
  options: ProcessOptions
): Promise<{ blob: Blob; dimensions: ImageDimensions }> {
  const url = URL.createObjectURL(file);

  try {
    const img = await loadImage(url);
    const original: ImageDimensions = {
      width: img.naturalWidth,
      height: img.naturalHeight,
    };

    const targetDimensions = calculateDimensions(original, options.resize);

    const canvas = document.createElement('canvas');
    canvas.width = targetDimensions.width;
    canvas.height = targetDimensions.height;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No se pudo obtener el contexto del canvas');

    // Fondo blanco para formatos que no soportan transparencia (JPEG, BMP)
    if (options.format === 'image/jpeg' || options.format === 'image/bmp') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Dibujar la imagen redimensionada con interpolación de alta calidad
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetDimensions.width, targetDimensions.height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error('Error al generar el blob de imagen'));
        },
        options.format,
        options.quality
      );
    });

    return { blob, dimensions: targetDimensions };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Convierte un Blob a Data URL
 */
export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Obtiene la extensión de archivo para un formato MIME
 */
export function getExtension(format: OutputFormat): string {
  const map: Record<OutputFormat, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/bmp': 'bmp',
  };
  return map[format] ?? 'jpg';
}

/**
 * Genera el nombre del archivo de salida
 */
export function getOutputFilename(originalName: string, format: OutputFormat): string {
  const baseName = originalName.replace(/\.[^/.]+$/, '');
  return `${baseName}_redimensionado.${getExtension(format)}`;
}
