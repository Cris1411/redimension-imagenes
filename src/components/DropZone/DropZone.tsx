import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import './DropZone.css';

interface DropZoneProps {
  onFilesAdded: (files: File[]) => void;
}

const ACCEPTED_TYPES = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
  'image/bmp': ['.bmp'],
  'image/gif': ['.gif'],
  'image/avif': ['.avif'],
  'image/tiff': ['.tiff', '.tif'],
};

export const DropZone: React.FC<DropZoneProps> = ({ onFilesAdded }) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) onFilesAdded(acceptedFiles);
    },
    [onFilesAdded]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    multiple: true,
  });

  return (
    <div
      {...getRootProps()}
      className={`dropzone ${isDragActive ? 'dropzone--active' : ''} ${isDragReject ? 'dropzone--reject' : ''}`}
      id="dropzone-area"
    >
      <input {...getInputProps()} id="file-input" />
      <div className="dropzone__icon">
        {isDragReject ? '🚫' : isDragActive ? '📂' : '🖼️'}
      </div>
      <div className="dropzone__content">
        {isDragReject ? (
          <>
            <p className="dropzone__title dropzone__title--reject">Formato no soportado</p>
            <p className="dropzone__subtitle">Solo se aceptan imágenes JPG, PNG, WebP, BMP, GIF, AVIF</p>
          </>
        ) : isDragActive ? (
          <>
            <p className="dropzone__title dropzone__title--active">¡Soltá las imágenes acá!</p>
            <p className="dropzone__subtitle">Cargando...</p>
          </>
        ) : (
          <>
            <p className="dropzone__title">Arrastrá imágenes acá</p>
            <p className="dropzone__subtitle">
              o{' '}
              <span className="dropzone__link">hacé clic para seleccionar</span>
            </p>
            <div className="dropzone__formats">
              <span className="badge badge-neutral">JPG</span>
              <span className="badge badge-neutral">PNG</span>
              <span className="badge badge-neutral">WebP</span>
              <span className="badge badge-neutral">BMP</span>
              <span className="badge badge-neutral">GIF</span>
              <span className="badge badge-neutral">AVIF</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
