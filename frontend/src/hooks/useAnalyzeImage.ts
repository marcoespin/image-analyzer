'use client';

import { useState, useCallback } from 'react';
import { AnalysisResult } from '@/models/image-tag.model';
import { AnalysisService } from '@/services/analysis.service';
import { validateFile } from '@/utilities/file.utils';

interface UseAnalyzeImageState {
  loading: boolean;
  error: string | null;
  result: AnalysisResult | null;
  previewUrl: string | null;
  selectedFile: File | null;
}

interface UseAnalyzeImageReturn extends UseAnalyzeImageState {
  selectFile: (file: File) => void;
  analyze: () => Promise<void>;
  reset: () => void;
}

export const useAnalyzeImage = (): UseAnalyzeImageReturn => {
  const [state, setState] = useState<UseAnalyzeImageState>({
    loading: false,
    error: null,
    result: null,
    previewUrl: null,
    selectedFile: null,
  });

  const selectFile = useCallback((file: File) => {
    const validation = validateFile(file);

    if (!validation.valid) {
      setState((prev) => ({
        ...prev,
        error: validation.error || 'Invalid file',
        selectedFile: null,
        previewUrl: null,
        result: null,
      }));
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setState((prev) => {
      // Revoke previous URL to prevent memory leaks
      if (prev.previewUrl) {
        URL.revokeObjectURL(prev.previewUrl);
      }
      return {
        ...prev,
        selectedFile: file,
        previewUrl,
        error: null,
        result: null,
      };
    });
  }, []);

  const analyze = useCallback(async () => {
    if (!state.selectedFile) {
      setState((prev) => ({
        ...prev,
        error: 'Please select an image first',
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));

    try {
      const result = await AnalysisService.analyzeImage(state.selectedFile);
      setState((prev) => ({
        ...prev,
        loading: false,
        result,
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to analyze image',
      }));
    }
  }, [state.selectedFile]);

  const reset = useCallback(() => {
    setState((prev) => {
      if (prev.previewUrl) {
        URL.revokeObjectURL(prev.previewUrl);
      }
      return {
        loading: false,
        error: null,
        result: null,
        previewUrl: null,
        selectedFile: null,
      };
    });
  }, []);

  return {
    ...state,
    selectFile,
    analyze,
    reset,
  };
};

