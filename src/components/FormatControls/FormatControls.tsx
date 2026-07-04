import React from 'react';
import type { OutputFormat, ProcessOptions } from '../../types/image.types';
import './FormatControls.css';

interface FormatControlsProps {
  options: ProcessOptions;
  onUpdateFormat: (format: OutputFormat) => void;
  onUpdateQuality: (quality: number) => void;
}

const FORMATS: { value: OutputFormat; label: string; supportsQuality: boolean; desc: string }[] = [
  { value: 'image/jpeg', label: 'JPG', supportsQuality: true, desc: 'Mejor para fotos' },
  { value: 'image/png', label: 'PNG', supportsQuality: false, desc: 'Con transparencia' },
  { value: 'image/webp', label: 'WebP', supportsQuality: true, desc: 'Moderno y liviano' },
  { value: 'image/bmp', label: 'BMP', supportsQuality: false, desc: 'Sin compresión' },
];

export const FormatControls: React.FC<FormatControlsProps> = ({
  options,
  onUpdateFormat,
  onUpdateQuality,
}) => {
  const currentFormat = FORMATS.find((f) => f.value === options.format);
  const supportsQuality = currentFormat?.supportsQuality ?? false;
  const qualityPercent = Math.round(options.quality * 100);

  return (
    <div className="format-controls">
      <div>
        <p className="form-label">Formato de salida</p>
        <div className="format-grid">
          {FORMATS.map((fmt) => (
            <button
              key={fmt.value}
              className={`format-btn ${options.format === fmt.value ? 'format-btn--active' : ''}`}
              onClick={() => onUpdateFormat(fmt.value)}
              id={`format-btn-${fmt.label.toLowerCase()}`}
            >
              <span className="format-btn__name">{fmt.label}</span>
              <span className="format-btn__desc">{fmt.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {supportsQuality && (
        <div className="quality-section">
          <label className="form-label" htmlFor="input-quality">
            Calidad:{' '}
            <span
              className={`quality-value ${
                qualityPercent >= 80
                  ? 'quality-value--high'
                  : qualityPercent >= 50
                  ? 'quality-value--mid'
                  : 'quality-value--low'
              }`}
            >
              {qualityPercent}%
            </span>
          </label>
          <input
            id="input-quality"
            type="range"
            min={10}
            max={100}
            value={qualityPercent}
            onChange={(e) => onUpdateQuality(parseInt(e.target.value) / 100)}
          />
          <div className="quality-labels">
            <span>Menor tamaño</span>
            <span>Mayor calidad</span>
          </div>
        </div>
      )}

      {!supportsQuality && (
        <div className="quality-notice">
          <span>ℹ️</span>
          <span>El formato <strong>{currentFormat?.label}</strong> no aplica control de calidad.</span>
        </div>
      )}
    </div>
  );
};
