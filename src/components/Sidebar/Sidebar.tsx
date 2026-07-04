import React from 'react';
import type { ImageItem } from '../../types/image.types';
import { formatBytes } from '../../utils/formatBytes';
import './Sidebar.css';

interface SidebarProps {
  images: ImageItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onAddMore: (files: File[]) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  images,
  selectedId,
  onSelect,
  onRemove,
}) => {
  if (images.length === 0) return null;

  return (
    <aside className="sidebar slide-in">
      <div className="sidebar__header">
        <h3 className="sidebar__title">
          <span>📂</span>
          Imágenes
          <span className="sidebar__count">{images.length}</span>
        </h3>
      </div>
      <ul className="sidebar__list" role="listbox" aria-label="Lista de imágenes">
        {images.map((img) => (
          <li
            key={img.id}
            role="option"
            aria-selected={selectedId === img.id}
            className={`sidebar__item ${selectedId === img.id ? 'sidebar__item--active' : ''}`}
            onClick={() => onSelect(img.id)}
            id={`sidebar-item-${img.id}`}
          >
            <div className="sidebar__thumb">
              <img
                src={img.originalUrl}
                alt={img.name}
                className="sidebar__thumb-img"
              />
              <StatusDot status={img.status} />
            </div>
            <div className="sidebar__info">
              <span className="sidebar__name truncate" title={img.name}>
                {img.name}
              </span>
              <span className="sidebar__meta">
                {img.originalDimensions.width}×{img.originalDimensions.height} •{' '}
                {formatBytes(img.originalSize)}
              </span>
            </div>
            <button
              className="sidebar__remove"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(img.id);
              }}
              title="Eliminar imagen"
              id={`remove-img-${img.id}`}
              aria-label={`Eliminar ${img.name}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};

function StatusDot({ status }: { status: ImageItem['status'] }) {
  if (status === 'idle') return null;
  const map = {
    processing: { color: 'var(--accent-amber)', pulse: true },
    done: { color: 'var(--accent-green)', pulse: false },
    error: { color: '#ef4444', pulse: false },
  } as const;
  const config = map[status as keyof typeof map];
  if (!config) return null;
  return (
    <span
      className={`status-dot ${config.pulse ? 'status-dot--pulse' : ''}`}
      style={{ background: config.color }}
    />
  );
}
