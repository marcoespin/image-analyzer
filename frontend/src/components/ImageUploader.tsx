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
    <div className="w-full">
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
          relative min-h-[280px] rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer
          ${isDragOver
            ? 'border-violet-500 bg-violet-500/10 scale-[1.02]'
            : 'border-slate-600 hover:border-violet-400 hover:bg-slate-800/50'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${previewUrl ? 'p-4' : 'p-8'}
        `}
      >
        {previewUrl ? (
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-full max-w-md mx-auto overflow-hidden rounded-xl shadow-2xl">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-full h-auto max-h-[300px] object-contain bg-slate-900"
              />
            </div>
            {fileName && (
              <div className="text-center">
                <p className="text-slate-300 font-medium truncate max-w-xs">
                  {fileName}
                </p>
                {fileSize && (
                  <p className="text-slate-500 text-sm">{fileSize}</p>
                )}
              </div>
            )}
            <p className="text-slate-500 text-sm">
              Click or drag to change image
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full min-h-[200px] gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-violet-400"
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
            <div className="text-center">
              <p className="text-slate-200 font-semibold text-lg mb-1">
                Drop your image here
              </p>
              <p className="text-slate-500 text-sm">
                or click to browse from your computer
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {['JPG', 'PNG', 'GIF', 'WebP'].map((format) => (
                <span
                  key={format}
                  className="px-3 py-1 text-xs font-medium text-slate-400 bg-slate-800 rounded-full"
                >
                  {format}
                </span>
              ))}
            </div>
            <p className="text-slate-600 text-xs mt-2">Max file size: 5MB</p>
          </div>
        )}
      </div>
    </div>
  );
};

