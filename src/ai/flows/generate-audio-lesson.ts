'use server';

/**
 * @fileOverview Flow for generating an audio lesson from user notes using Text-to-Speech.
 *
 * - generateAudioLesson - A function that generates an audio lesson from notes.
 * - GenerateAudioLessonInput - The input type for the generateAudioLesson function.
 * - GenerateAudioLessonOutput - The return type for the generateAudioLesson function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateAudioLessonInputSchema = z.object({
  notes: z.string().describe('The notes to generate an audio lesson from.'),
});
export type GenerateAudioLessonInput = z.infer<typeof GenerateAudioLessonInputSchema>;

const GenerateAudioLessonOutputSchema = z.object({
  audio: z.string().describe('The generated audio lesson as a data URI.'),
});
export type GenerateAudioLessonOutput = z.infer<typeof GenerateAudioLessonOutputSchema>;

export async function generateAudioLesson(input: GenerateAudioLessonInput): Promise<GenerateAudioLessonOutput> {
  return generateAudioLessonFlow(input);
}

const summaryPrompt = ai.definePrompt({
  name: 'summarizeNotesForAudioPrompt',
  input: {schema: GenerateAudioLessonInputSchema},
  output: {schema: z.object({ summary: z.string() })},
  prompt: `You are an expert educator. Summarize the following notes into a concise, engaging audio lesson script of about 2-3 paragraphs. Focus on the most important concepts and explain them clearly.

Notes: {{{notes}}}

Summary for audio lesson:`,
});

async function toWav(pcmData: Buffer, channels = 1, rate = 24000, sampleWidth = 2): Promise<string> {
    return new Promise((resolve, reject) => {
      const writer = new wav.Writer({
        channels,
        sampleRate: rate,
        bitDepth: sampleWidth * 8,
      });
  
      const bufs: any[] = [];
      writer.on('error', reject);
      writer.on('data', function (d) {
        bufs.push(d);
      });
      writer.on('end', function () {
        resolve(Buffer.concat(bufs).toString('base64'));
      });
  
      writer.write(pcmData);
      writer.end();
    });
}

const generateAudioLessonFlow = ai.defineFlow(
  {
    name: 'generateAudioLessonFlow',
    inputSchema: GenerateAudioLessonInputSchema,
    outputSchema: GenerateAudioLessonOutputSchema,
  },
  async (input) => {
    // 1. Summarize the notes into a script
    const { output: summaryOutput } = await summaryPrompt(input);
    if (!summaryOutput?.summary) {
        throw new Error('Failed to generate summary for audio lesson.');
    }
    const script = summaryOutput.summary;

    // 2. Convert the script to audio
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: script,
    });

    if (!media) {
      throw new Error('No audio media returned from TTS model.');
    }
    const audioBuffer = Buffer.from(media.url.substring(media.url.indexOf(',') + 1), 'base64');
    
    // 3. Convert PCM to WAV and return as data URI
    const wavBase64 = await toWav(audioBuffer);

    return {
      audio: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
