import { AnalysisService } from '../src/services/analysis.service';
import { OpenAIRepository } from '../src/repositories/openai.repository';
import { ApiError, MulterFile } from '../src/utils/types';

// Mock the OpenAIRepository
jest.mock('../src/repositories/openai.repository');

describe('AnalysisService', () => {
  let analysisService: AnalysisService;
  let mockOpenAIRepository: jest.Mocked<OpenAIRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
    analysisService = new AnalysisService();
    mockOpenAIRepository = (analysisService as any).openAIRepository;
  });

  describe('processImage', () => {
    const mockFile: MulterFile = {
      fieldname: 'image',
      originalname: 'test.jpg',
      encoding: '7bit',
      mimetype: 'image/jpeg',
      size: 1024,
      buffer: Buffer.from('fake-image-data'),
    };

    it('should successfully process an image and return tags', async () => {
      const mockTags = [
        { label: 'Dog', confidence: 0.98 },
        { label: 'Park', confidence: 0.85 },
        { label: 'Grass', confidence: 0.75 },
      ];

      mockOpenAIRepository.analyzeImage = jest.fn().mockResolvedValue(mockTags);

      const result = await analysisService.processImage(mockFile);

      expect(result).toHaveProperty('tags');
      expect(result.tags).toHaveLength(3);
      expect(result.tags[0].confidence).toBeGreaterThanOrEqual(result.tags[1].confidence);
      expect(mockOpenAIRepository.analyzeImage).toHaveBeenCalledWith(
        expect.any(String),
        'image/jpeg'
      );
    });

    it('should throw ApiError when no file is provided', async () => {
      await expect(analysisService.processImage(null as any)).rejects.toThrow(ApiError);
      await expect(analysisService.processImage(null as any)).rejects.toThrow(
        'No image file provided'
      );
    });

    it('should throw ApiError when file has no buffer', async () => {
      const invalidFile = { ...mockFile, buffer: undefined } as any;

      await expect(analysisService.processImage(invalidFile)).rejects.toThrow(ApiError);
    });

    it('should sort tags by confidence in descending order', async () => {
      const unsortedTags = [
        { label: 'Low', confidence: 0.5 },
        { label: 'High', confidence: 0.95 },
        { label: 'Medium', confidence: 0.75 },
      ];

      mockOpenAIRepository.analyzeImage = jest.fn().mockResolvedValue(unsortedTags);

      const result = await analysisService.processImage(mockFile);

      expect(result.tags[0].label).toBe('High');
      expect(result.tags[1].label).toBe('Medium');
      expect(result.tags[2].label).toBe('Low');
    });

    it('should propagate errors from OpenAI repository', async () => {
      mockOpenAIRepository.analyzeImage = jest
        .fn()
        .mockRejectedValue(new ApiError('OpenAI API Error', 500));

      await expect(analysisService.processImage(mockFile)).rejects.toThrow('OpenAI API Error');
    });
  });
});

