'use server';

/**
 * @fileOverview Generates realistic architectural model mockups based on uploaded blueprints.
 *
 * - generateArchitecturalMockup - A function that handles the mockup generation.
 * - GenerateArchitecturalMockupInput - The input type for the generateArchitecturalMockup function.
 * - GenerateArchitecturalMockupOutput - The return type for the generateArchitecturalMockup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateArchitecturalMockupInputSchema = z.object({
  blueprintDataUri: z
    .string()
    .describe(
      "A blueprint image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z
    .string()
    .optional()
    .describe('Optional description of the desired architectural style.'),
});
export type GenerateArchitecturalMockupInput = z.infer<typeof GenerateArchitecturalMockupInputSchema>;

const GenerateArchitecturalMockupOutputSchema = z.object({
  mockupDataUri: z
    .string()
    .describe(
      'The generated architectural mockup image, as a data URI with Base64 encoding.'
    ),
});
export type GenerateArchitecturalMockupOutput = z.infer<typeof GenerateArchitecturalMockupOutputSchema>;

export async function generateArchitecturalMockup(
  input: GenerateArchitecturalMockupInput
): Promise<GenerateArchitecturalMockupOutput> {
  return generateArchitecturalMockupFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateArchitecturalMockupPrompt',
  input: {schema: GenerateArchitecturalMockupInputSchema},
  output: {schema: GenerateArchitecturalMockupOutputSchema},
  prompt: `You are a world-class architectural visualizer. Based on the provided blueprint and description, generate a realistic mockup of the architectural model.

Blueprint: {{media url=blueprintDataUri}}
Description: {{description}}

Generate a photorealistic image representing the architectural design.
`,
});

const generateArchitecturalMockupFlow = ai.defineFlow(
  {
    name: 'generateArchitecturalMockupFlow',
    inputSchema: GenerateArchitecturalMockupInputSchema,
    outputSchema: GenerateArchitecturalMockupOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: [
        {media: {url: input.blueprintDataUri}},
        {
          text: `Generate a realistic architectural model mockup based on this blueprint. ${input.description ?? ''}`,
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    return {mockupDataUri: media!.url!};
  }
);
