import React, { useState } from 'react';
import { DropZone } from '../DropZone/DropZone';
import { ResizeControls } from '../ResizeControls/ResizeControls';
import { FormatControls } from '../FormatControls/FormatControls';
import { ImagePreview } from '../ImagePreview/ImagePreview';
import { DownloadPanel } from '../DownloadPanel/DownloadPanel';
import { Sidebar } from '../Sidebar/Sidebar';
import { useImageProcessor } from '../../hooks/useImageProcessor';
import type { OutputFormat } from '../../types/image.types';
import './ImageEditor.css';

type PanelTab = 'resize' | 'format' | 'download';

export const ImageEditor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PanelTab>('resize');

  const {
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
  } = useImageProcessor();

  const hasImages = images.length > 0;

  const handleProcessCurrent = () => {
    if (selectedId) processSingle(selectedId);
  };

  const tabs: { value: PanelTab; label: string; icon: string }[] = [
    { value: 'resize', label: 'Redimensionar', icon: '📐' },
    { value: 'format', label: 'Formato', icon: '🎨' },
    { value: 'download', label: 'Descargar', icon: '⬇️' },
  ];

  return (
    <div className="editor">
      {/* Área principal */}
      <div className="editor__main">
        {/* Sidebar con lista de imágenes */}
        {hasImages && (
          <Sidebar
            images={images}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onRemove={removeImage}
            onAddMore={addImages}
          />
        )}

        {/* Centro: preview o dropzone */}
        <div className="editor__center">
          {!hasImages ? (
            <div className="editor__welcome fade-in">
              <div className="welcome-hero">
                <div className="welcome-hero__icon">✨</div>
                <h2 className="welcome-hero__title">Forja de Pixeles</h2>
                <p className="welcome-hero__sub">
                  Redimensioná, convertí y optimizá imágenes<br />
                  completamente en tu navegador — sin subir nada a internet
                </p>
              </div>
              <DropZone onFilesAdded={addImages} />
              <div className="welcome-features">
                {[
                  { icon: '📐', title: 'Redimensionamiento', desc: 'Exacto, porcentaje o presets' },
                  { icon: '🔄', title: 'Conversión', desc: 'JPG, PNG, WebP, BMP' },
                  { icon: '🗜️', title: 'Compresión', desc: 'Control de calidad en tiempo real' },
                  { icon: '🔀', title: 'Comparación', desc: 'Slider antes/después' },
                  { icon: '📦', title: 'Lote en ZIP', desc: 'Múltiples imágenes a la vez' },
                  { icon: '🔒', title: '100% privado', desc: 'Todo en tu navegador' },
                ].map((f) => (
                  <div key={f.title} className="feature-card">
                    <span className="feature-card__icon">{f.icon}</span>
                    <div>
                      <p className="feature-card__title">{f.title}</p>
                      <p className="feature-card__desc">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="editor__workspace fade-in">
              {/* Dropzone pequeña para agregar más */}
              <div className="editor__add-more">
                <DropZone onFilesAdded={addImages} />
              </div>

              {/* Preview de la imagen seleccionada */}
              {selectedImage ? (
                <ImagePreview image={selectedImage} />
              ) : (
                <div className="editor__no-selection">
                  <span>👈</span>
                  <p>Seleccioná una imagen de la lista para editarla</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Panel lateral de controles */}
        {hasImages && (
          <aside className="editor__controls">
            {/* Tabs */}
            <div className="control-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.value}
                  className={`control-tab ${activeTab === tab.value ? 'control-tab--active' : ''}`}
                  onClick={() => setActiveTab(tab.value)}
                  id={`control-tab-${tab.value}`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Contenido del tab */}
            <div className="control-content">
              {activeTab === 'resize' && (
                <ResizeControls
                  options={options}
                  originalDimensions={selectedImage?.originalDimensions ?? null}
                  onUpdateOptions={updateOptions}
                />
              )}
              {activeTab === 'format' && (
                <FormatControls
                  options={options}
                  onUpdateFormat={updateFormat as (f: OutputFormat) => void}
                  onUpdateQuality={updateQuality}
                />
              )}
              {activeTab === 'download' && (
                <DownloadPanel
                  image={selectedImage}
                  allImages={images}
                  format={options.format}
                  onProcessCurrent={handleProcessCurrent}
                  onProcessAll={processAll}
                  isProcessingAll={isProcessingAll}
                />
              )}
            </div>

            {/* Botón de proceso rápido siempre visible */}
            {activeTab !== 'download' && (
              <div className="control-footer">
                <button
                  className="btn-primary action-process-btn"
                  onClick={handleProcessCurrent}
                  disabled={!selectedImage || selectedImage.status === 'processing'}
                  id="btn-quick-process"
                >
                  {selectedImage?.status === 'processing' ? (
                    <><span className="spinning">⚙️</span> Procesando...</>
                  ) : (
                    <>⚡ Procesar imagen</>
                  )}
                </button>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
};
