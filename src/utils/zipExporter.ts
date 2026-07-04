import JSZip from 'jszip';
import type { ImageItem } from '../types/image.types';
import { getOutputFilename } from './imageProcessor';

/**
 * Descarga múltiples imágenes procesadas en un archivo ZIP
 */
export async function downloadAsZip(images: ImageItem[], format: string): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('redimension-imagenes');

  const processed = images.filter((img) => img.processedUrl && img.status === 'done');

  for (const img of processed) {
    if (!img.processedUrl) continue;

    // Convertir data URL a Blob
    const response = await fetch(img.processedUrl);
    const blob = await response.blob();
    const filename = getOutputFilename(img.name, format as never);
    folder?.file(filename, blob);
  }

  const content = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'imagenes_procesadas.zip';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Descarga una sola imagen
 */
export function downloadSingle(url: string, filename: string): void {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
