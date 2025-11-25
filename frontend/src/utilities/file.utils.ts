const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export const isValidImageType = (file: File): boolean => {
  return ALLOWED_TYPES.includes(file.type);
};

export const isValidFileSize = (file: File): boolean => {
  return file.size <= MAX_FILE_SIZE;
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const getConfidenceColor = (confidence: number): string => {
  if (confidence >= 0.9) return 'bg-emerald-500';
  if (confidence >= 0.7) return 'bg-lime-500';
  if (confidence >= 0.5) return 'bg-amber-500';
  return 'bg-rose-500';
};

export const getConfidenceTextColor = (confidence: number): string => {
  if (confidence >= 0.9) return 'text-emerald-600';
  if (confidence >= 0.7) return 'text-lime-600';
  if (confidence >= 0.5) return 'text-amber-600';
  return 'text-rose-600';
};

export const validateFile = (file: File): { valid: boolean; error?: string } => {
  if (!isValidImageType(file)) {
    return {
      valid: false,
      error: `Invalid file type. Allowed types: ${ALLOWED_TYPES.join(', ')}`,
    };
  }

  if (!isValidFileSize(file)) {
    return {
      valid: false,
      error: `File size exceeds the maximum limit of ${formatFileSize(MAX_FILE_SIZE)}`,
    };
  }

  return { valid: true };
};

