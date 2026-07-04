// Tipos para el procesador de imágenes

export type OutputFormat = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/bmp';

export type ResizeMode = 'exact' | 'percentage' | 'width' | 'height';

export interface ImageDimensions {
  width: number;
  height: number;
}

export interface ResizeOptions {
  mode: ResizeMode;
  width: number;
  height: number;
  percentage: number;
  lockAspectRatio: boolean;
}

export interface ProcessOptions {
  resize: ResizeOptions;
  format: OutputFormat;
  quality: number; // 0-1
}

export interface ImageItem {
  id: string;
  file: File;
  originalUrl: string;
  processedUrl: string | null;
  originalDimensions: ImageDimensions;
  processedDimensions: ImageDimensions | null;
  originalSize: number;
  processedSize: number | null;
  name: string;
  status: 'idle' | 'processing' | 'done' | 'error';
}

export interface ProcessingPreset {
  label: string;
  icon: string;
  width: number;
  height: number;
  lockAspectRatio: boolean;
}
