import { useState, useCallback } from 'react';
import type { ImageItem, ProcessOptions, OutputFormat } from '../types/image.types';
import {
  processImage,
  blobToDataUrl,
  getImageDimensions,
  getOutputFilename,
} from '../utils/imageProcessor';
import { generateId } from '../utils/formatBytes';

const DEFAULT_OPTIONS: ProcessOptions = {
  resize: {
    mode: 'exact',
    width: 1280,
    height: 720,
    percentage: 50,
    lockAspectRatio: true,
  },
  format: 'image/jpeg',
  quality: 0.85,
};

export function useImageProcessor() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [options, setOptions] = useState<ProcessOptions>(DEFAULT_OPTIONS);
  const [isProcessingAll, setIsProcessingAll] = useState(false);

  const selectedImage = images.find((img) => img.id === selectedId) ?? null;

  const addImages = useCallback(async (files: File[]) => {
    const newItems: ImageItem[] = await Promise.all(
      files.map(async (file) => {
        const url = URL.createObjectURL(file);
        const dims = await getImageDimensions(file);
        const id = generateId();
        return {
          id,
          file,
          originalUrl: url,
          processedUrl: null,
          originalDimensions: dims,
          processedDimensions: null,
          originalSize: file.size,
          processedSize: null,
          name: file.name,
          status: 'idle' as const,
        };
      })
    );

    setImages((prev) => {
      const updated = [...prev, ...newItems];
      return updated;
    });

    // Seleccionar el primero nuevo automáticamente si no hay selección
    setSelectedId((prev) => prev ?? newItems[0]?.id ?? null);
  }, []);

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const img = prev.find((i) => i.id === id);
      if (img) {
        URL.revokeObjectURL(img.originalUrl);
        if (img.processedUrl && img.processedUrl.startsWith('blob:')) {
          URL.revokeObjectURL(img.processedUrl);
        }
      }
      return prev.filter((i) => i.id !== id);
    });
    setSelectedId((prev) => (prev === id ? null : prev));
  }, []);

  const processSingle = useCallback(
    async (id: string) => {
      const img = images.find((i) => i.id === id);
      if (!img) return;

      setImages((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: 'processing' as const } : i))
      );

      try {
        const { blob, dimensions } = await processImage(img.file, options);
        const dataUrl = await blobToDataUrl(blob);

        setImages((prev) =>
          prev.map((i) =>
            i.id === id
              ? {
                  ...i,
                  processedUrl: dataUrl,
                  processedDimensions: dimensions,
                  processedSize: blob.size,
                  status: 'done' as const,
                }
              : i
          )
        );
      } catch (err) {
        console.error('Error al procesar imagen:', err);
        setImages((prev) =>
          prev.map((i) => (i.id === id ? { ...i, status: 'error' as const } : i))
        );
      }
    },
    [images, options]
  );

  const processAll = useCallback(async () => {
    setIsProcessingAll(true);
    for (const img of images) {
      await processSingle(img.id);
    }
    setIsProcessingAll(false);
  }, [images, processSingle]);

  const updateOptions = useCallback((partial: Partial<ProcessOptions>) => {
    setOptions((prev) => ({ ...prev, ...partial }));
  }, []);

  const updateFormat = useCallback((format: OutputFormat) => {
    setOptions((prev) => ({ ...prev, format }));
  }, []);

  const updateQuality = useCallback((quality: number) => {
    setOptions((prev) => ({ ...prev, quality }));
  }, []);

  const getDownloadFilename = useCallback(
    (img: ImageItem) => {
      return getOutputFilename(img.name, options.format);
    },
    [options.format]
  );

  return {
    images,
    selectedImage,
    selectedId,
    options,
    isProcessingAll,
    addImages,
    removeImage,
    processSingle,
    processAll,
    setSelectedId,
    updateOptions,
    updateFormat,
    updateQuality,
    getDownloadFilename,
  };
}
