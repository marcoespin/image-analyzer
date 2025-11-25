import axios, { AxiosError } from 'axios';
import { envConfig } from '@/config/env.config';
import { AnalysisResult } from '@/models/image-tag.model';
import { createAnalysisAdapter } from '@/adapters/analysis.adapter';

export class AnalysisService {
  private static readonly API_URL = envConfig.API_URL;

  static async analyzeImage(file: File): Promise<AnalysisResult> {
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await axios.post(
        `${this.API_URL}/api/analyze`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      return createAnalysisAdapter(response.data);
    } catch (error) {
      if (error instanceof AxiosError) {
        const message = error.response?.data?.error || 'Failed to analyze image';
        throw new Error(message);
      }
      throw new Error('An unexpected error occurred');
    }
  }
}

