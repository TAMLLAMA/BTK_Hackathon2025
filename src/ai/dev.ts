import { config } from 'dotenv';
config();

import '@/ai/flows/generate-flashcards.ts';
import '@/ai/flows/generate-concept-map.ts';
import '@/ai/flows/generate-quiz.ts';
import '@/ai/flows/extract-notes-from-file.ts';
import '@/ai/flows/generate-audio-lesson.ts';
import '@/ai/flows/generate-explanation.ts';
