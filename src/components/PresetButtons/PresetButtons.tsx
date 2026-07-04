import React from 'react';
import type { ProcessingPreset } from '../../types/image.types';
import './PresetButtons.css';

interface PresetButtonsProps {
  onApplyPreset: (w: number, h: number) => void;
}

const PRESETS: ProcessingPreset[] = [
  { label: 'FHD', icon: '🖥️', width: 1920, height: 1080, lockAspectRatio: false },
  { label: 'HD', icon: '📺', width: 1280, height: 720, lockAspectRatio: false },
  { label: '4K', icon: '✨', width: 3840, height: 2160, lockAspectRatio: false },
  { label: 'Cuadrado', icon: '⬜', width: 1080, height: 1080, lockAspectRatio: false },
  { label: 'Instagram', icon: '📸', width: 1080, height: 1350, lockAspectRatio: false },
  { label: 'Twitter/X', icon: '🐦', width: 1500, height: 500, lockAspectRatio: false },
  { label: 'Thumbnail', icon: '🖼️', width: 320, height: 180, lockAspectRatio: false },
  { label: 'Ícono', icon: '🔲', width: 512, height: 512, lockAspectRatio: false },
  { label: 'Favicon', icon: '⚡', width: 32, height: 32, lockAspectRatio: false },
];

export const PresetButtons: React.FC<PresetButtonsProps> = ({ onApplyPreset }) => {
  return (
    <div className="presets">
      <p className="form-label">Presets rápidos</p>
      <div className="presets__grid">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            className="preset-btn"
            onClick={() => onApplyPreset(preset.width, preset.height)}
            title={`${preset.width} × ${preset.height} px`}
            id={`preset-${preset.label.toLowerCase().replace(/\//g, '-')}`}
          >
            <span className="preset-btn__icon">{preset.icon}</span>
            <span className="preset-btn__label">{preset.label}</span>
            <span className="preset-btn__dims">
              {preset.width}×{preset.height}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
