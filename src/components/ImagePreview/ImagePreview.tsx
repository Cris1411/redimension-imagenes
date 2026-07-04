import React, { useState } from 'react';
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from 'react-compare-slider';
import type { ImageItem } from '../../types/image.types';
import { formatBytes, getSizeReduction } from '../../utils/formatBytes';
import './ImagePreview.css';

interface ImagePreviewProps {
  image: ImageItem;
}

type ViewMode = 'compare' | 'original' | 'processed';

export const ImagePreview: React.FC<ImagePreviewProps> = ({ image }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('compare');

  const hasBoth = image.originalUrl && image.processedUrl;
  const sizeReduction = image.processedSize
    ? getSizeReduction(image.originalSize, image.processedSize)
    : null;

  return (
    <div className="image-preview fade-in">
      {/* Barra de info */}
      <div className="preview-info-bar">
        <div className="preview-info-group">
          <span className="preview-info-label">Original</span>
          <span className="preview-info-value">
            {image.originalDimensions.width} × {image.originalDimensions.height}px
          </span>
          <span className="preview-info-size">{formatBytes(image.originalSize)}</span>
        </div>

        {image.processedDimensions && image.processedSize && (
          <>
            <div className="preview-info-arrow">→</div>
            <div className="preview-info-group">
              <span className="preview-info-label">Resultado</span>
              <span className="preview-info-value preview-info-value--accent">
                {image.processedDimensions.width} × {image.processedDimensions.height}px
              </span>
              <span className="preview-info-size">{formatBytes(image.processedSize)}</span>
            </div>
            {sizeReduction !== null && (
              <span
                className={`size-badge ${
                  sizeReduction > 0
                    ? 'size-badge--reduced'
                    : sizeReduction < 0
                    ? 'size-badge--increased'
                    : 'size-badge--same'
                }`}
              >
                {sizeReduction > 0 ? `−${sizeReduction}%` : sizeReduction < 0 ? `+${Math.abs(sizeReduction)}%` : '='}
              </span>
            )}
          </>
        )}
      </div>

      {/* Selector de vista */}
      {hasBoth && (
        <div className="view-tabs">
          {(['compare', 'original', 'processed'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              className={`view-tab ${viewMode === mode ? 'view-tab--active' : ''}`}
              onClick={() => setViewMode(mode)}
              id={`view-tab-${mode}`}
            >
              {mode === 'compare' ? '🔀 Comparar' : mode === 'original' ? '📷 Original' : '✨ Resultado'}
            </button>
          ))}
        </div>
      )}

      {/* Área de preview */}
      <div className="preview-canvas">
        {image.status === 'processing' && (
          <div className="preview-loading">
            <div className="preview-spinner" />
            <p>Procesando imagen...</p>
          </div>
        )}

        {image.status === 'error' && (
          <div className="preview-error">
            <span>⚠️</span>
            <p>Error al procesar la imagen. Intentá con otro formato.</p>
          </div>
        )}

        {image.status !== 'processing' && image.status !== 'error' && (
          <>
            {hasBoth && viewMode === 'compare' ? (
              <ReactCompareSlider
                className="compare-slider"
                itemOne={
                  <ReactCompareSliderImage
                    src={image.originalUrl}
                    alt="Original"
                    style={{ objectFit: 'contain' }}
                  />
                }
                itemTwo={
                  <ReactCompareSliderImage
                    src={image.processedUrl!}
                    alt="Procesado"
                    style={{ objectFit: 'contain' }}
                  />
                }
                style={{ width: '100%', height: '100%' }}
              />
            ) : (
              <div className="preview-single">
                <img
                  src={
                    viewMode === 'processed' && image.processedUrl
                      ? image.processedUrl
                      : image.originalUrl
                  }
                  alt={viewMode === 'processed' ? 'Imagen procesada' : 'Imagen original'}
                  className="preview-image"
                />
                <div className="preview-label">
                  {viewMode === 'processed' ? '✨ Resultado' : '📷 Original'}
                </div>
              </div>
            )}
          </>
        )}

        {!hasBoth && image.status === 'idle' && (
          <div className="preview-idle">
            <span className="preview-idle__icon">⚙️</span>
            <p>Configurá las opciones y presioná <strong>Procesar</strong></p>
          </div>
        )}
      </div>
    </div>
  );
};
