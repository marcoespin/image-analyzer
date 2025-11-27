'use client';

import { useCallback, useRef, useState, DragEvent, ChangeEvent } from 'react';
import { formatFileSize } from '@/utilities/file.utils';

interface ImageUploaderProps {
  onFileSelect: (file: File) => void;
  previewUrl: string | null;
  disabled?: boolean;
}

export const ImageUploader = ({
  onFileSelect,
  previewUrl,
  disabled = false,
}: ImageUploaderProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragOver(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      if (disabled) return;

      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        const file = files[0];
        setFileName(file.name);
        setFileSize(formatFileSize(file.size));
        onFileSelect(file);
      }
    },
    [onFileSelect, disabled]
  );

  const handleFileChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        const file = files[0];
        setFileName(file.name);
        setFileSize(formatFileSize(file.size));
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const handleClick = useCallback(() => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  }, [disabled]);

  return (
    <div className="w-full h-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />

      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative w-full aspect-[4/3] lg:aspect-square rounded-[2rem] overflow-hidden cursor-pointer
          transition-all duration-500 ease-out
          border-2 border-dashed
          flex flex-col items-center justify-center
          ${isDragOver
            ? 'border-violet-500 bg-violet-500/10 scale-[1.02] shadow-2xl'
            : 'border-[var(--glass-border)] bg-[var(--glass-card)] hover:border-white/30 hover:bg-[var(--glass-highlight)]'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {previewUrl ? (
          <div className="relative w-full h-full p-4 group">
            {/* Image Container */}
            <div className="w-full h-full rounded-2xl overflow-hidden relative shadow-lg">
               <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0 mix-blend-overlay"></div>
               <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-contain relative z-10 transition-transform duration-700 group-hover:scale-105"
                />
            </div>
            
            {/* Overlay Info */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-panel px-6 py-2 rounded-full flex items-center gap-3 backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 shadow-lg">
               <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
               <div className="text-center">
                 <p className="text-glass-primary font-bold truncate max-w-[150px] text-xs">
                   {fileName}
                 </p>
               </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-6 p-6 text-center z-10">
            {/* Icon Circle */}
            <div className={`
              w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500
              glass-panel shadow-lg
              ${isDragOver ? 'scale-110 shadow-violet-500/30' : 'group-hover:scale-105'}
            `}>
              <svg
                className={`w-10 h-10 transition-colors duration-300 ${isDragOver ? 'text-violet-400' : 'text-glass-secondary'}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            
            <div className="space-y-1">
              <p className="text-xl font-bold text-glass-primary">
                Drop Image
              </p>
              <p className="text-sm text-glass-secondary font-light">
                or click to browse
              </p>
            </div>
            
            <div className="flex gap-2 opacity-60">
               <span className="text-[10px] font-mono border border-glass rounded px-1.5 py-0.5 text-glass-secondary">JPG</span>
               <span className="text-[10px] font-mono border border-glass rounded px-1.5 py-0.5 text-glass-secondary">PNG</span>
               <span className="text-[10px] font-mono border border-glass rounded px-1.5 py-0.5 text-glass-secondary">WEBP</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
