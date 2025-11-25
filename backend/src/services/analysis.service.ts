import { OpenAIRepository } from '../repositories/openai.repository';
import { AnalysisResponse, ApiError, MulterFile } from '../utils/types';

export class AnalysisService {
  private openAIRepository: OpenAIRepository;

  constructor() {
    this.openAIRepository = new OpenAIRepository();
  }

  async processImage(file: MulterFile): Promise<AnalysisResponse> {
    if (!file || !file.buffer) {
      throw new ApiError('No image file provided', 400);
    }

    const base64Image = file.buffer.toString('base64');
    const mimeType = file.mimetype;

    const tags = await this.openAIRepository.analyzeImage(base64Image, mimeType);

    return {
      tags: tags.sort((a, b) => b.confidence - a.confidence),
    };
  }
}

