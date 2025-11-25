import { Request, Response, NextFunction } from 'express';
import { AnalysisService } from '../services/analysis.service';
import { ApiError, MulterFile } from '../utils/types';

export class AnalysisController {
  private analysisService: AnalysisService;

  constructor() {
    this.analysisService = new AnalysisService();
  }

  analyze = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const file = req.file as MulterFile | undefined;

      if (!file) {
        throw new ApiError('No image file uploaded. Please upload an image.', 400);
      }

      const result = await this.analysisService.processImage(file);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}

