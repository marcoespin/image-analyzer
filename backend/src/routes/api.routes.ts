import { Router } from 'express';
import { AnalysisController } from '../controllers/analysis.controller';
import { uploadMiddleware } from '../middlewares/upload.middleware';

const router = Router();
const analysisController = new AnalysisController();

router.post('/analyze', uploadMiddleware, analysisController.analyze);

export { router as apiRoutes };

