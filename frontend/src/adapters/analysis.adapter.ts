import { AnalysisResult, ImageTag } from '@/models/image-tag.model';

interface ApiTagResponse {
  label: string;
  confidence: number;
}

interface ApiAnalysisResponse {
  tags: ApiTagResponse[];
}

export const createAnalysisAdapter = (response: ApiAnalysisResponse): AnalysisResult => ({
  tags: response.tags.map((tag: ApiTagResponse): ImageTag => ({
    label: tag.label,
    confidence: tag.confidence,
  })),
});

