'use server';

/**
 * @fileOverview A flow to determine the timing of zoom in/out effects in a video.
 *
 * - determineZoomPoints - A function that handles the determination of zoom points.
 * - DetermineZoomPointsInput - The input type for the determineZoomPoints function.
 * - DetermineZoomPointsOutput - The return type for the determineZoomPoints function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetermineZoomPointsInputSchema = z.object({
  videoDuration: z.number().describe('The duration of the video in seconds.'),
  zoomFrequency: z
    .enum(['Occasional', 'Often', 'Random'])
    .describe('The frequency of zoom in/out effects.'),
});
export type DetermineZoomPointsInput = z.infer<typeof DetermineZoomPointsInputSchema>;

const DetermineZoomPointsOutputSchema = z.object({
  zoomPoints: z
    .array(z.number())
    .describe('An array of numbers representing the time points (in seconds) at which to apply zoom in/out effects.'),
});
export type DetermineZoomPointsOutput = z.infer<typeof DetermineZoomPointsOutputSchema>;

export async function determineZoomPoints(input: DetermineZoomPointsInput): Promise<DetermineZoomPointsOutput> {
  return determineZoomPointsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'determineZoomPointsPrompt',
  input: {schema: DetermineZoomPointsInputSchema},
  output: {schema: DetermineZoomPointsOutputSchema},
  prompt: `You are a video editing expert. You will receive the video duration and zoom frequency, and return the time points (in seconds) for zoom in/out effects.

Video Duration: {{{videoDuration}}} seconds
Zoom Frequency: {{{zoomFrequency}}}

Generate an array of time points (in seconds) based on the video duration and zoom frequency. The time points should be within the video duration.

Zoom Frequency Options:
- Occasional: Few zoom points.
- Often: Many zoom points.
- Random: A random number of zoom points.

Return the zoom points as a JSON array of numbers.`,
});

const determineZoomPointsFlow = ai.defineFlow(
  {
    name: 'determineZoomPointsFlow',
    inputSchema: DetermineZoomPointsInputSchema,
    outputSchema: DetermineZoomPointsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
