import React from 'react';
import type { ProcessOptions, ResizeMode } from '../../types/image.types';
import type { ImageDimensions } from '../../types/image.types';
import { calculateDimensions } from '../../utils/imageProcessor';
import { PresetButtons } from '../PresetButtons/PresetButtons';
import './ResizeControls.css';

interface ResizeControlsProps {
  options: ProcessOptions;
  originalDimensions: ImageDimensions | null;
  onUpdateOptions: (partial: Partial<ProcessOptions>) => void;
}

export const ResizeControls: React.FC<ResizeControlsProps> = ({
  options,
  originalDimensions,
  onUpdateOptions,
}) => {
  const { resize } = options;

  const resultDimensions = originalDimensions
    ? calculateDimensions(originalDimensions, resize)
    : null;

  const setMode = (mode: ResizeMode) => {
    onUpdateOptions({ resize: { ...resize, mode } });
  };

  const setWidth = (width: number) => {
    if (isNaN(width) || width < 1) return;
    if (resize.lockAspectRatio && originalDimensions) {
      const ratio = originalDimensions.width / originalDimensions.height;
      onUpdateOptions({
        resize: { ...resize, width, height: Math.round(width / ratio) },
      });
    } else {
      onUpdateOptions({ resize: { ...resize, width } });
    }
  };

  const setHeight = (height: number) => {
    if (isNaN(height) || height < 1) return;
    if (resize.lockAspectRatio && originalDimensions) {
      const ratio = originalDimensions.width / originalDimensions.height;
      onUpdateOptions({
        resize: { ...resize, height, width: Math.round(height * ratio) },
      });
    } else {
      onUpdateOptions({ resize: { ...resize, height } });
    }
  };

  const setPercentage = (percentage: number) => {
    onUpdateOptions({ resize: { ...resize, percentage } });
  };

  const toggleLock = () => {
    onUpdateOptions({ resize: { ...resize, lockAspectRatio: !resize.lockAspectRatio } });
  };

  const applyPreset = (w: number, h: number) => {
    onUpdateOptions({
      resize: { ...resize, mode: 'exact', width: w, height: h, lockAspectRatio: false },
    });
  };

  const modes: { value: ResizeMode; label: string; icon: string }[] = [
    { value: 'exact', label: 'Exacto', icon: '📐' },
    { value: 'percentage', label: 'Porcentaje', icon: '%' },
    { value: 'width', label: 'Por ancho', icon: '↔' },
    { value: 'height', label: 'Por alto', icon: '↕' },
  ];

  return (
    <div className="resize-controls">
      {/* Selector de modo */}
      <div>
        <p className="form-label">Modo de redimensionamiento</p>
        <div className="mode-tabs" role="tablist">
          {modes.map((m) => (
            <button
              key={m.value}
              role="tab"
              aria-selected={resize.mode === m.value}
              className={`mode-tab ${resize.mode === m.value ? 'mode-tab--active' : ''}`}
              onClick={() => setMode(m.value)}
              id={`mode-tab-${m.value}`}
            >
              <span className="mode-tab__icon">{m.icon}</span>
              <span className="mode-tab__label">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Controles según modo */}
      {resize.mode === 'exact' && (
        <div className="dimension-row">
          <div className="dimension-field">
            <label className="form-label" htmlFor="input-width">Ancho (px)</label>
            <input
              id="input-width"
              type="number"
              min={1}
              max={8192}
              value={resize.width}
              onChange={(e) => setWidth(parseInt(e.target.value))}
            />
          </div>
          <button
            className={`lock-btn ${resize.lockAspectRatio ? 'lock-btn--active' : ''}`}
            onClick={toggleLock}
            title={resize.lockAspectRatio ? 'Desbloquear proporción' : 'Bloquear proporción'}
            id="btn-lock-aspect"
          >
            {resize.lockAspectRatio ? '🔒' : '🔓'}
          </button>
          <div className="dimension-field">
            <label className="form-label" htmlFor="input-height">Alto (px)</label>
            <input
              id="input-height"
              type="number"
              min={1}
              max={8192}
              value={resize.height}
              onChange={(e) => setHeight(parseInt(e.target.value))}
              disabled={resize.lockAspectRatio}
            />
          </div>
        </div>
      )}

      {resize.mode === 'percentage' && (
        <div>
          <label className="form-label" htmlFor="input-percentage">
            Porcentaje: <span className="form-value">{resize.percentage}%</span>
          </label>
          <input
            id="input-percentage"
            type="range"
            min={1}
            max={400}
            value={resize.percentage}
            onChange={(e) => setPercentage(parseInt(e.target.value))}
          />
          <div className="percentage-hints">
            {[25, 50, 75, 100, 150, 200].map((p) => (
              <button
                key={p}
                className="pct-chip"
                onClick={() => setPercentage(p)}
                id={`pct-chip-${p}`}
              >
                {p}%
              </button>
            ))}
          </div>
        </div>
      )}

      {resize.mode === 'width' && (
        <div>
          <label className="form-label" htmlFor="input-width-only">Ancho (px)</label>
          <input
            id="input-width-only"
            type="number"
            min={1}
            max={8192}
            value={resize.width}
            onChange={(e) => setWidth(parseInt(e.target.value))}
          />
          <p className="dimension-hint">El alto se ajusta automáticamente</p>
        </div>
      )}

      {resize.mode === 'height' && (
        <div>
          <label className="form-label" htmlFor="input-height-only">Alto (px)</label>
          <input
            id="input-height-only"
            type="number"
            min={1}
            max={8192}
            value={resize.height}
            onChange={(e) => setHeight(parseInt(e.target.value))}
          />
          <p className="dimension-hint">El ancho se ajusta automáticamente</p>
        </div>
      )}

      {/* Resultado calculado */}
      {resultDimensions && (
        <div className="result-preview">
          <span className="result-preview__label">Resultado:</span>
          <span className="result-preview__dims">
            {resultDimensions.width} × {resultDimensions.height} px
          </span>
          {originalDimensions && (
            <span className="result-preview__orig">
              (original: {originalDimensions.width} × {originalDimensions.height})
            </span>
          )}
        </div>
      )}

      <div className="divider" />

      {/* Presets */}
      <PresetButtons onApplyPreset={applyPreset} />
    </div>
  );
};
