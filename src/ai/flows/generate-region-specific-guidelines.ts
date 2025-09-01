// use server'

/**
 * @fileOverview Generates region-specific disaster preparedness guidelines.
 *
 * - generateRegionSpecificGuidelines - A function that generates region-specific disaster preparedness guidelines.
 * - GenerateRegionSpecificGuidelinesInput - The input type for the generateRegionSpecificGuidelines function.
 * - GenerateRegionSpecificGuidelinesOutput - The return type for the generateRegionSpecificGuidelines function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRegionSpecificGuidelinesInputSchema = z.object({
  region: z.string().describe('The specific region for which guidelines are needed (e.g., "California", "Bangladesh").'),
  disasterType: z.string().describe('The type of disaster to prepare for (e.g., "earthquake", "flood", "cyclone").'),
  existingGuidelines: z.string().optional().describe('Optional existing guidelines to build upon.'),
});
export type GenerateRegionSpecificGuidelinesInput = z.infer<typeof GenerateRegionSpecificGuidelinesInputSchema>;

const GenerateRegionSpecificGuidelinesOutputSchema = z.object({
  guidelines: z.string().describe('The generated region-specific disaster preparedness guidelines.'),
});
export type GenerateRegionSpecificGuidelinesOutput = z.infer<typeof GenerateRegionSpecificGuidelinesOutputSchema>;

export async function generateRegionSpecificGuidelines(input: GenerateRegionSpecificGuidelinesInput): Promise<GenerateRegionSpecificGuidelinesOutput> {
  return generateRegionSpecificGuidelinesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRegionSpecificGuidelinesPrompt',
  input: {schema: GenerateRegionSpecificGuidelinesInputSchema},
  output: {schema: GenerateRegionSpecificGuidelinesOutputSchema},
  prompt: `You are an expert in generating disaster preparedness guidelines tailored to specific regions and disaster types.

  Based on the region: {{{region}}} and the disaster type: {{{disasterType}}}, generate comprehensive and actionable guidelines.

  If existing guidelines are provided: {{{existingGuidelines}}}, build upon them and tailor them to the specified region and disaster type.

  The guidelines should include information on:
  - Preparing before the disaster
  - What to do during the disaster
  - What to do after the disaster
  - Key resources and contacts for the specified region.
  `,
});

const generateRegionSpecificGuidelinesFlow = ai.defineFlow(
  {
    name: 'generateRegionSpecificGuidelinesFlow',
    inputSchema: GenerateRegionSpecificGuidelinesInputSchema,
    outputSchema: GenerateRegionSpecificGuidelinesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
