'use server';

/**
 * @fileOverview This file defines a Genkit flow for extracting notes from a file (image or PDF).
 *
 * The flow takes a file data URI and returns the extracted text.
 * - extractNotesFromFile - A function that handles the note extraction process.
 * - ExtractNotesFromFileInput - The input type for the extractNotesFromFile function.
 * - ExtractNotesFromFileOutput - The return type for the extractNotesFromFile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractNotesFromFileInputSchema = z.object({
  fileDataUri: z
    .string()
    .describe(
      "A file (image or PDF) containing notes, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractNotesFromFileInput = z.infer<typeof ExtractNotesFromFileInputSchema>;

const ExtractNotesFromFileOutputSchema = z.object({
  notes: z.string().describe('The extracted notes from the file as a single string of text.'),
});
export type ExtractNotesFromFileOutput = z.infer<typeof ExtractNotesFromFileOutputSchema>;

export async function extractNotesFromFile(input: ExtractNotesFromFileInput): Promise<ExtractNotesFromFileOutput> {
  return extractNotesFromFileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractNotesFromFilePrompt',
  input: {schema: ExtractNotesFromFileInputSchema},
  output: {schema: ExtractNotesFromFileOutputSchema},
  prompt: `You are an expert at accurately transcribing text from various sources, including handwritten notes in images and text within PDF documents.

Your task is to extract all the textual content from the provided file. If it's an image of handwritten notes, transcribe them carefully. If it's a PDF, extract all the text. The output should be a single, clean block of text containing all the information from the source.

File: {{media url=fileDataUri}}`,
});

const extractNotesFromFileFlow = ai.defineFlow(
  {
    name: 'extractNotesFromFileFlow',
    inputSchema: ExtractNotesFromFileInputSchema,
    outputSchema: ExtractNotesFromFileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
