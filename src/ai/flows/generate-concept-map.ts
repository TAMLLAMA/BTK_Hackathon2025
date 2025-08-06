'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a concept map from user notes.
 *
 * The flow takes notes as input and returns a concept map highlighting the relationships between key ideas.
 * @fileOverview A concept map generation AI agent.
 *
 * - generateConceptMapFromNotes - A function that handles the concept map generation process.
 * - GenerateConceptMapInput - The input type for the generateConceptMapFromNotes function.
 * - GenerateConceptMapOutput - The return type for the generateConceptMapFromNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConceptMapInputSchema = z.object({
  notes: z
    .string()
    .describe('The notes to generate a concept map from.'),
});
export type GenerateConceptMapInput = z.infer<typeof GenerateConceptMapInputSchema>;

const GenerateConceptMapOutputSchema = z.object({
  conceptMap: z.string().describe('A visual concept map in markdown format, highlighting the relationships between key ideas.'),
});
export type GenerateConceptMapOutput = z.infer<typeof GenerateConceptMapOutputSchema>;

export async function generateConceptMapFromNotes(input: GenerateConceptMapInput): Promise<GenerateConceptMapOutput> {
  return generateConceptMapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConceptMapPrompt',
  input: {schema: GenerateConceptMapInputSchema},
  output: {schema: GenerateConceptMapOutputSchema},
  prompt: `You are an expert at creating visual concept maps from notes.

  Based on the notes provided, generate a concept map in markdown format that highlights the relationships between key ideas. Use Mermaid syntax. Enclose code with three backticks.

Notes: {{{notes}}}`,
});

const generateConceptMapFlow = ai.defineFlow(
  {
    name: 'generateConceptMapFlow',
    inputSchema: GenerateConceptMapInputSchema,
    outputSchema: GenerateConceptMapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
