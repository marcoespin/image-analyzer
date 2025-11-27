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
          relative min-h-[320px] w-full rounded-2xl transition-all duration-500 cursor-pointer overflow-hidden
          flex flex-col items-center justify-center border-2 border-dashed
          ${isDragOver
            ? 'border-white/40 bg-white/5 scale-[1.01]'
            : 'border-white/10 hover:border-white/20 hover:bg-white/5'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {previewUrl ? (
          <div className="relative w-full h-full p-6 flex flex-col items-center gap-4">
            <div className="relative w-full max-w-md aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black/40">
               <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-contain"
                />
            </div>
            
            <div className="text-center space-y-1">
               <p className="text-white font-medium truncate max-w-xs text-sm">
                 {fileName}
               </p>
               {fileSize && (
                 <p className="text-white/40 text-xs">{fileSize}</p>
               )}
            </div>
            <p className="text-white/20 text-xs uppercase tracking-widest mt-2">Click to replace</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-6 p-6 text-center">
            <div className={`
              w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500
              bg-gradient-to-tr from-white/5 to-white/0 border border-white/10
              ${isDragOver ? 'scale-110 shadow-[0_0_30px_rgba(255,255,255,0.1)]' : ''}
            `}>
              <svg
                className="w-8 h-8 text-white/70"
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
            
            <div className="space-y-2">
              <p className="text-lg font-light text-white/90">
                Drop your image here
              </p>
              <p className="text-white/40 text-sm">
                or click to browse
              </p>
            </div>

            <div className="flex gap-2">
              {['JPG', 'PNG', 'GIF', 'WEBP'].map((ext) => (
                <span key={ext} className="px-2 py-1 text-[10px] font-bold text-white/20 border border-white/5 rounded bg-white/5">
                  {ext}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
