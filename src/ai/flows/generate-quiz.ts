// src/ai/flows/generate-quiz.ts
'use server';
/**
 * @fileOverview Generates a quiz from user-uploaded notes.
 *
 * - generateQuiz - A function that generates a quiz from the given notes.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  notes: z.string().describe('The notes to generate a quiz from.'),
  topic: z.string().optional().describe('The topic of the quiz.'),
  numQuestions: z.number().optional().default(5).describe('The number of questions to generate.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.object({
  quiz: z.string().describe('The generated quiz in JSON format.'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are a quiz generator. You will generate a quiz from the given notes.

Notes: {{{notes}}}

Topic: {{{topic}}}

Number of questions: {{{numQuestions}}}

Generate a quiz with the specified number of questions from the notes.  The output must be JSON format, with a "questions" array. Each question should have a "question" field and an "answer" field.  Each question should be multiple choice with 4 answer options.

Example output:
{
  "questions": [
    {
      "question": "What is the capital of France?",
      "options": ["London", "Paris", "Berlin", "Rome"],
      "answer": "Paris"
    },
    {
      "question": "What is the highest mountain in the world?",
      "options": ["Mount Everest", "K2", "Kangchenjunga", "Lhotse"],
      "answer": "Mount Everest"
    }
  ]
}
`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
