// Implemented the Genkit flow for automatically determining audio glitch effect timing and intensity.

'use server';

/**
 * @fileOverview Generates audio glitch points with timing and intensity for video editing.
 *
 * - generateAudioGlitchPoints - A function that generates the audio glitch points.
 * - GenerateAudioGlitchPointsInput - The input type for the generateAudioGlitchPoints function.
 * - GenerateAudioGlitchPointsOutput - The return type for the generateAudioGlitchPoints function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAudioGlitchPointsInputSchema = z.object({
  videoDuration: z
    .number()
    .describe('The duration of the video in seconds.'),
  glitchFrequency: z
    .string()
    .describe(
      'The frequency of glitches (Occasional, Often, Random)'
    ).optional(),
  glitchIntensity: z
    .string()
    .describe('The intensity of glitches (Low, Medium, High)')
    .optional(),
});
export type GenerateAudioGlitchPointsInput = z.infer<
  typeof GenerateAudioGlitchPointsInputSchema
>;

const GenerateAudioGlitchPointsOutputSchema = z.array(
  z.object({
    time: z
      .number()
      .describe('The time in seconds at which the glitch should occur.'),
    intensity: z
      .number()
      .describe('The intensity of the glitch (0-1).'),
  })
);
export type GenerateAudioGlitchPointsOutput = z.infer<
  typeof GenerateAudioGlitchPointsOutputSchema
>;

export async function generateAudioGlitchPoints(
  input: GenerateAudioGlitchPointsInput
): Promise<GenerateAudioGlitchPointsOutput> {
  return generateAudioGlitchPointsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAudioGlitchPointsPrompt',
  input: {schema: GenerateAudioGlitchPointsInputSchema},
  output: {schema: GenerateAudioGlitchPointsOutputSchema},
  prompt: `You are a creative video editing assistant. Your task is to determine the timing and intensity of audio glitch effects for a video.

  The video is {{videoDuration}} seconds long.

  The user has requested a glitch frequency of {{glitchFrequency}} and a glitch intensity of {{glitchIntensity}}.

  Based on these parameters, generate a list of glitch points. Each glitch point should include the time (in seconds) at which the glitch should occur, and the intensity of the glitch (a number between 0 and 1).

  Return a JSON array of objects. Each object should have a "time" and an "intensity" field.

  Example:
  [
    { "time": 2.5, "intensity": 0.7 },
    { "time": 7.1, "intensity": 0.3 },
    { "time": 12.8, "intensity": 0.9 }
  ]
  `,
});

const generateAudioGlitchPointsFlow = ai.defineFlow(
  {
    name: 'generateAudioGlitchPointsFlow',
    inputSchema: GenerateAudioGlitchPointsInputSchema,
    outputSchema: GenerateAudioGlitchPointsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
