import React from 'react';
import type { ImageItem } from '../../types/image.types';
import type { OutputFormat } from '../../types/image.types';
import { formatBytes } from '../../utils/formatBytes';
import { downloadSingle } from '../../utils/zipExporter';
import { downloadAsZip } from '../../utils/zipExporter';
import { getOutputFilename } from '../../utils/imageProcessor';
import './DownloadPanel.css';

interface DownloadPanelProps {
  image: ImageItem | null;
  allImages: ImageItem[];
  format: OutputFormat;
  onProcessCurrent: () => void;
  onProcessAll: () => void;
  isProcessingAll: boolean;
}

export const DownloadPanel: React.FC<DownloadPanelProps> = ({
  image,
  allImages,
  format,
  onProcessCurrent,
  onProcessAll,
  isProcessingAll,
}) => {
  const hasProcessed = image?.processedUrl && image?.status === 'done';
  const processedCount = allImages.filter((i) => i.status === 'done').length;
  const totalCount = allImages.length;

  const handleDownloadCurrent = () => {
    if (!image?.processedUrl) return;
    const filename = getOutputFilename(image.name, format);
    downloadSingle(image.processedUrl, filename);
  };

  const handleDownloadAll = async () => {
    await downloadAsZip(allImages, format);
  };

  return (
    <div className="download-panel">
      {/* Procesar */}
      <div className="panel-section">
        <p className="form-label">Procesar</p>
        <div className="action-buttons">
          <button
            className="btn-primary action-btn"
            onClick={onProcessCurrent}
            disabled={!image || image.status === 'processing'}
            id="btn-process-current"
          >
            {image?.status === 'processing' ? (
              <>
                <span className="spinning">⚙️</span>
                Procesando...
              </>
            ) : (
              <>⚡ Procesar imagen</>
            )}
          </button>

          {totalCount > 1 && (
            <button
              className="btn-secondary action-btn"
              onClick={onProcessAll}
              disabled={isProcessingAll || totalCount === 0}
              id="btn-process-all"
            >
              {isProcessingAll ? (
                <>
                  <span className="spinning">⚙️</span>
                  Procesando {processedCount}/{totalCount}...
                </>
              ) : (
                <>📦 Procesar todas ({totalCount})</>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Descargar */}
      {(hasProcessed || processedCount > 0) && (
        <div className="panel-section">
          <p className="form-label">Descargar</p>
          <div className="action-buttons">
            {hasProcessed && (
              <div className="download-item">
                <div className="download-info">
                  <span className="download-info__name truncate">{image!.name}</span>
                  <span className="download-info__size">
                    {image!.processedSize ? formatBytes(image!.processedSize) : '—'}
                  </span>
                </div>
                <button
                  className="btn-primary action-btn"
                  onClick={handleDownloadCurrent}
                  id="btn-download-current"
                >
                  ⬇️ Descargar
                </button>
              </div>
            )}

            {processedCount > 1 && (
              <button
                className="btn-secondary action-btn"
                onClick={handleDownloadAll}
                id="btn-download-zip"
              >
                📦 Descargar todas en ZIP ({processedCount} imágenes)
              </button>
            )}
          </div>
        </div>
      )}

      {/* Estado sin imagen */}
      {totalCount === 0 && (
        <div className="download-empty">
          <span>🖼️</span>
          <p>Cargá imágenes para comenzar</p>
        </div>
      )}
    </div>
  );
};
