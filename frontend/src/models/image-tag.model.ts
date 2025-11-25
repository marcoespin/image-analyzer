export interface ImageTag {
  label: string;
  confidence: number;
}

export interface AnalysisResult {
  tags: ImageTag[];
}

export interface AnalysisError {
  error: string;
  statusCode: number;
  timestamp: string;
}

