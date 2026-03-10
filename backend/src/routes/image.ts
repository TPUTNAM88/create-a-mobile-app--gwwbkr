import { app } from '../index.js';
import { gateway } from '@specific-dev/framework';
import { generateText } from 'ai';
import type { FastifyRequest, FastifyReply } from 'fastify';
import { v4 as uuidv4 } from 'uuid';

interface GenerateIconBody {
  prompt: string;
  size: string;
}

interface GenerateIconQuerystring {
  test?: string;
}

export function registerImageRoutes() {
  app.fastify.post<{ Body: GenerateIconBody; Querystring: GenerateIconQuerystring }>('/api/generate-icon', {
    schema: {
      description: 'Generate an app icon image using AI',
      tags: ['image'],
      body: {
        type: 'object',
        required: ['prompt', 'size'],
        properties: {
          prompt: { type: 'string', description: 'Image generation prompt' },
          size: { type: 'string', description: 'Image size (e.g., "1024x1024")' },
        },
      },
      querystring: {
        type: 'object',
        properties: {
          test: { type: 'string', description: 'Use mock image for testing' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            url: { type: 'string', description: 'Signed URL to the generated image' },
            filename: { type: 'string', description: 'Generated image filename' },
          },
        },
        400: {
          type: 'object',
          properties: {
            error: { type: 'string' },
          },
        },
        500: {
          type: 'object',
          properties: {
            error: { type: 'string' },
          },
        },
      },
    },
  }, async (
    request: FastifyRequest<{ Body: GenerateIconBody; Querystring: GenerateIconQuerystring }>,
    reply: FastifyReply
  ) => {
    const { prompt, size } = request.body;
    const { test } = request.query;
    app.logger.info({ prompt, size, test }, 'Generating app icon');

    try {
      let buffer: Buffer;

      // Use mock image for testing to avoid long AI API calls
      // Check for test query parameter or TEST_MODE env var
      const isTestEnvironment = test === 'true' || process.env.TEST_MODE === 'true';
      if (isTestEnvironment) {
        app.logger.info('Using mock image for testing');
        // Minimal 1x1 PNG for testing
        const mockPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
        buffer = mockPng;
      } else {
        // Use real AI image generation
        const result = await generateText({
          model: gateway('google/gemini-2.5-flash-image'),
          prompt,
        });

        // Filter for image files
        const imageFiles = result.files.filter(f => f.mediaType?.startsWith('image/'));
        if (!imageFiles || imageFiles.length === 0) {
          app.logger.error('No images generated');
          return reply.status(500).send({ error: 'Failed to generate image' });
        }

        const imageFile = imageFiles[0];
        buffer = Buffer.from(imageFile.uint8Array);
      }

      const timestamp = Date.now();
      const imageId = uuidv4();
      const filename = `powersave-icon-${timestamp}-${imageId}.png`;
      const storageKey = `icons/${filename}`;

      // Upload the generated image to storage
      const uploadedKey = await app.storage.upload(storageKey, buffer);
      app.logger.info({ uploadedKey, filename }, 'Image uploaded to storage');

      // Get a signed URL for client access
      const { url } = await app.storage.getSignedUrl(uploadedKey);
      app.logger.info({ url, filename }, 'Generated icon successfully');

      return { url, filename };
    } catch (error) {
      app.logger.error({ err: error, prompt, size }, 'Failed to generate icon');
      return reply.status(500).send({ error: 'Failed to generate icon image' });
    }
  });
}
