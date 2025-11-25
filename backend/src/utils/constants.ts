export const ALLOWED_MIME_TYPES: string[] = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
];

export const MAX_FILE_SIZE: number = 5 * 1024 * 1024; // 5MB

export const OPENAI_MODEL = 'gpt-4o';

export const IMAGE_ANALYSIS_PROMPT = `Analyze this image and provide a list of descriptive tags that describe its content.
For each tag, provide a confidence score between 0 and 1.

Return your response as a JSON object with the following structure:
{
  "tags": [
    { "label": "Tag Name", "confidence": 0.95 },
    { "label": "Another Tag", "confidence": 0.87 }
  ]
}

Guidelines:
- Provide between 5 and 10 tags
- Tags should describe objects, scenes, colors, activities, emotions, or any relevant visual elements
- Confidence scores should reflect how certain you are about each tag
- Order tags by confidence (highest first)
- Use simple, descriptive labels (1-3 words each)

Return ONLY the JSON object, no additional text.`;

