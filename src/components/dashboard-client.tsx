'use client';

import { useState, useRef } from 'react';
import { BarChart, BookOpen, BrainCircuit, HelpCircle, Loader2, UploadCloud, FileText, X, Music4, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { generateStudyToolsAction, extractNotesFromFileAction } from '@/app/actions';
import type { GeneratedData, QuizResult } from '@/lib/types';
import { FlashcardsView } from './flashcards-view';
import { QuizView } from './quiz-view';
import { ConceptMapView } from './concept-map-view';
import { AnalyticsView } from './analytics-view';
import { AudioLessonView } from './audio-lesson-view';
import { TutorView } from './tutor-view';
import { Logo } from './logo';
import Link from 'next/link';

export function DashboardClient() {
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [generatedData, setGeneratedData] = useState<GeneratedData | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setQuizResult(null);
    const result = await generateStudyToolsAction(notes);
    setIsLoading(false);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: result.error,
      });
    } else {
      setGeneratedData(result);
      toast({
        title: 'Success!',
        description: 'Your study tools have been generated.',
      });
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          variant: 'destructive',
          title: 'File too large',
          description: 'Please upload a file smaller than 5MB.',
        });
        return;
      }
      setUploadedFile(file);
      handleFileUpload(file);
    }
  };

  const handleFileUpload = async (file: File) => {
    setIsExtracting(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const dataUri = reader.result as string;
      const result = await extractNotesFromFileAction(dataUri);
      setIsExtracting(false);
      if ('error' in result) {
        toast({
          variant: 'destructive',
          title: 'Extraction Failed',
          description: result.error,
        });
        setUploadedFile(null);
      } else {
        setNotes(result.notes);
        toast({
          title: 'Extraction Successful',
          description: 'Your notes have been extracted from the file.',
        });
      }
    };
    reader.onerror = () => {
      setIsExtracting(false);
      setUploadedFile(null);
      toast({
        variant: 'destructive',
        title: 'File Read Error',
        description: 'There was an error reading your file.',
      });
    };
  };

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResult(result);
  };
  
  const resetDashboard = () => {
    setNotes('');
    setGeneratedData(null);
    setQuizResult(null);
    setUploadedFile(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-5xl mb-8 flex justify-between items-center">
        <Link href="/">
            <Logo />
        </Link>
        {generatedData && (
            <Button onClick={resetDashboard} variant="outline">Start New Session</Button>
        )}
      </header>
      <main className="w-full max-w-5xl">
        {!generatedData ? (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Transform Your Notes into Knowledge</CardTitle>
              <CardDescription>
                Paste your notes below or upload a file (PDF/Image) to get started.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div 
                  className="border-2 border-dashed border-muted rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*,application/pdf"
                  />
                  {isExtracting ? (
                    <>
                      <Loader2 className="h-12 w-12 text-primary animate-spin" />
                      <p className="mt-4 text-muted-foreground">Extracting notes...</p>
                    </>
                  ) : uploadedFile ? (
                    <div className="flex flex-col items-center">
                        <FileText className="h-12 w-12 text-primary" />
                        <p className="mt-4 font-semibold">{uploadedFile.name}</p>
                        <p className="text-sm text-muted-foreground">{Math.round(uploadedFile.size / 1024)} KB</p>
                        <Button variant="ghost" size="sm" className="mt-2 text-destructive hover:text-destructive" onClick={(e) => { e.stopPropagation(); resetDashboard(); }}>
                            <X className="mr-2 h-4 w-4" />
                            Remove
                        </Button>
                    </div>
                  ) : (
                    <>
                      <UploadCloud className="h-12 w-12 text-muted-foreground" />
                      <p className="mt-4 text-muted-foreground">
                        <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">PDF, PNG, JPG, or GIF (max. 5MB)</p>
                    </>
                  )}
                </div>
                <Textarea
                  placeholder="Or paste your notes here... For best results, use at least a few paragraphs of text."
                  className="min-h-[300px] text-base bg-card"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  disabled={isExtracting}
                />
              </div>

              <Button onClick={handleGenerate} disabled={isLoading || isExtracting || notes.length < 20} className="mt-6 w-full sm:w-auto" size="lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Study Tools'
                )}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="analytics" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 h-auto">
              <TabsTrigger value="analytics" className="py-2"><BarChart className="mr-2" />Analytics</TabsTrigger>
              <TabsTrigger value="tutor" className="py-2"><MessageSquare className="mr-2" />Tutor</TabsTrigger>
              <TabsTrigger value="flashcards" className="py-2"><BookOpen className="mr-2" />Flashcards</TabsTrigger>
              <TabsTrigger value="quiz" className="py-2"><HelpCircle className="mr-2" />Quiz</TabsTrigger>
              <TabsTrigger value="concept-map" className="py-2"><BrainCircuit className="mr-2" />Concept Map</TabsTrigger>
              <TabsTrigger value="audio-lesson" className="py-2"><Music4 className="mr-2" />Audio Lesson</TabsTrigger>
            </TabsList>
            <TabsContent value="analytics" className="mt-4">
              <AnalyticsView quizResult={quizResult} />
            </TabsContent>
            <TabsContent value="tutor" className="mt-4">
              <TutorView notes={notes} />
            </TabsContent>
            <TabsContent value="flashcards" className="mt-4">
              {generatedData.flashcards.length > 0 ? (
                <FlashcardsView flashcards={generatedData.flashcards} />
              ) : (
                 <Card><CardHeader><CardTitle>No Flashcards Generated</CardTitle><CardDescription>The AI couldn't generate flashcards from the provided notes. Please try with different content.</CardDescription></CardHeader></Card>
              )}
            </TabsContent>
            <TabsContent value="quiz" className="mt-4">
              {generatedData.quiz ? (
                <QuizView quiz={generatedData.quiz} onQuizComplete={handleQuizComplete} />
              ) : (
                <Card><CardHeader><CardTitle>No Quiz Generated</CardTitle><CardDescription>The AI couldn't generate a quiz from the provided notes. Please try with different content.</CardDescription></CardHeader></Card>
              )}
            </TabsContent>
            <TabsContent value="concept-map" className="mt-4">
                <ConceptMapView conceptMap={generatedData.conceptMap} />
            </TabsContent>
            <TabsContent value="audio-lesson" className="mt-4">
              <AudioLessonView notes={notes} />
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}
