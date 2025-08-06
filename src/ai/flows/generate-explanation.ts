'use server';

/**
 * @fileOverview Flow for generating an explanation based on user notes and a question.
 *
 * - generateExplanation - A function that answers a user's question based on their notes.
 * - GenerateExplanationInput - The input type for the generateExplanation function.
 * - GenerateExplanationOutput - The return type for the generateExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateExplanationInputSchema = z.object({
  notes: z.string().describe("The user's study notes which provide context."),
  question: z.string().describe("The user's question about the notes."),
});
export type GenerateExplanationInput = z.infer<typeof GenerateExplanationInputSchema>;

const GenerateExplanationOutputSchema = z.object({
  answer: z.string().describe("The AI-generated answer to the user's question, explained in a clear and simple way."),
});
export type GenerateExplanationOutput = z.infer<typeof GenerateExplanationOutputSchema>;

export async function generateExplanation(input: GenerateExplanationInput): Promise<GenerateExplanationOutput> {
  return generateExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateExplanationPrompt',
  input: {schema: GenerateExplanationInputSchema},
  output: {schema: GenerateExplanationOutputSchema},
  prompt: `You are an expert tutor AI. Your goal is to explain concepts clearly and concisely to a student.

You will be given the student's study notes for context, and a specific question they have about those notes.

Your task is to answer their question based *only* on the information provided in the notes. Explain the concept as if you were talking to a high school student. Be friendly, encouraging, and clear.

Here is the student's context:
---
{{{notes}}}
---

Here is the student's question:
"{{{question}}}"

Your answer:`,
});

const generateExplanationFlow = ai.defineFlow(
  {
    name: 'generateExplanationFlow',
    inputSchema: GenerateExplanationInputSchema,
    outputSchema: GenerateExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
