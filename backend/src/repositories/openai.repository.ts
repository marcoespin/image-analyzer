import OpenAI from 'openai';
import { envConfig } from '../config/env.config';
import { ImageTag, ApiError } from '../utils/types';
import { OPENAI_MODEL, IMAGE_ANALYSIS_PROMPT } from '../utils/constants';

export class OpenAIRepository {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: envConfig.OPENAI_API_KEY,
    });
  }

  async analyzeImage(base64Image: string, mimeType: string): Promise<ImageTag[]> {
    try {
      const response = await this.client.chat.completions.create({
        model: OPENAI_MODEL,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: IMAGE_ANALYSIS_PROMPT,
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${mimeType};base64,${base64Image}`,
                  detail: 'auto',
                },
              },
            ],
          },
        ],
        max_tokens: 1000,
        temperature: 0.3,
      });

      const content = response.choices[0]?.message?.content;

      if (!content) {
        throw new ApiError('No response from OpenAI', 500);
      }

      const parsedResponse = this.parseResponse(content);
      return parsedResponse;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      if (error instanceof OpenAI.APIError) {
        throw new ApiError(`OpenAI API Error: ${error.message}`, error.status || 500);
      }

      throw new ApiError('Failed to analyze image', 500);
    }
  }

  private parseResponse(content: string): ImageTag[] {
    try {
      // Remove markdown code blocks if present
      let cleanContent = content.trim();
      if (cleanContent.startsWith('```json')) {
        cleanContent = cleanContent.slice(7);
      } else if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.slice(3);
      }
      if (cleanContent.endsWith('```')) {
        cleanContent = cleanContent.slice(0, -3);
      }
      cleanContent = cleanContent.trim();

      const parsed = JSON.parse(cleanContent);

      if (!parsed.tags || !Array.isArray(parsed.tags)) {
        throw new Error('Invalid response structure');
      }

      return parsed.tags.map((tag: { label: string; confidence: number }) => ({
        label: String(tag.label),
        confidence: Math.min(1, Math.max(0, Number(tag.confidence))),
      }));
    } catch {
      throw new ApiError('Failed to parse OpenAI response', 500);
    }
  }
}

