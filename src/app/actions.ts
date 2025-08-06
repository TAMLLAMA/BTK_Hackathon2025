'use server';

import { generateFlashcards } from '@/ai/flows/generate-flashcards';
import { generateConceptMapFromNotes } from '@/ai/flows/generate-concept-map';
import { generateQuiz } from '@/ai/flows/generate-quiz';
import { extractNotesFromFile } from '@/ai/flows/extract-notes-from-file';
import { generateAudioLesson } from '@/ai/flows/generate-audio-lesson';
import { generateExplanation } from '@/ai/flows/generate-explanation';
import type { GeneratedData, Quiz } from '@/lib/types';

export async function extractNotesFromFileAction(
  fileDataUri: string,
): Promise<{ notes: string } | { error: string }> {
  try {
    const result = await extractNotesFromFile({ fileDataUri });
    return { notes: result.notes };
  } catch (error) {
    console.error('Error extracting notes from file:', error);
    return {
      error: 'An unexpected error occurred while extracting notes from the file. Please try again later.',
    };
  }
}

export async function generateStudyToolsAction(
  notes: string
): Promise<Omit<GeneratedData, 'audioLesson'> | { error: string }> {
  try {
    if (!notes || notes.trim().length < 20) {
      return { error: 'Please provide more detailed notes for better results.' };
    }

    const [flashcardsData, conceptMapData, quizData] = await Promise.all([
      generateFlashcards({ notes }),
      generateConceptMapFromNotes({ notes }),
      generateQuiz({ notes, numQuestions: 5 }),
    ]);

    let parsedQuiz: Quiz | null = null;
    if (quizData.quiz) {
      try {
        parsedQuiz = JSON.parse(quizData.quiz);
      } catch (error) {
        console.error('Failed to parse quiz JSON:', error);
        // Do not throw an error, just proceed without a quiz
        parsedQuiz = null;
      }
    }

    return {
      flashcards: flashcardsData.flashcards,
      quiz: parsedQuiz,
      conceptMap: conceptMapData.conceptMap,
    };
  } catch (error) {
    console.error('Error generating study tools:', error);
    return {
      error: 'An unexpected error occurred while generating study materials. Please try again later.',
    };
  }
}

export async function generateAudioLessonAction(
  notes: string,
): Promise<{ audio: string; } | { error: string; }> {
    try {
        const result = await generateAudioLesson({ notes });
        return { audio: result.audio };
    } catch (error) {
        console.error('Error generating audio lesson:', error);
        return {
            error: 'An unexpected error occurred while generating the audio lesson. Please try again later.',
        };
    }
}


export async function generateExplanationAction(
  notes: string,
  question: string
): Promise<{ answer: string } | { error: string }> {
  try {
    const result = await generateExplanation({ notes, question });
    return { answer: result.answer };
  } catch (error) {
    console.error('Error generating explanation:', error);
    return {
      error: 'An unexpected error occurred while generating the explanation. Please try again later.',
    };
  }
}
