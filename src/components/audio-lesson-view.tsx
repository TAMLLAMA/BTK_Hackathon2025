'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Music4, WandSparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateAudioLessonAction } from '@/app/actions';

interface AudioLessonViewProps {
  notes: string;
}

export function AudioLessonView({ notes }: AudioLessonViewProps) {
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateAudio = async () => {
    setIsLoading(true);
    const result = await generateAudioLessonAction(notes);
    setIsLoading(false);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Audio Generation Failed',
        description: result.error,
      });
    } else {
      setAudioSrc(result.audio);
      toast({
        title: 'Audio Ready!',
        description: 'Your audio lesson has been generated.',
      });
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">AI-Generated Audio Lesson</CardTitle>
        <CardDescription>
          Listen to a summary of your notes. Perfect for auditory learners or studying on the go.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center p-8 min-h-[250px]">
        {isLoading ? (
          <>
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="text-muted-foreground mt-4">Generating audio, this may take a moment...</p>
          </>
        ) : audioSrc ? (
          <>
            <div className="bg-primary/10 p-6 rounded-full mb-6">
              <Music4 className="w-12 h-12 text-primary" />
            </div>
            <audio controls src={audioSrc} className="w-full max-w-md">
              Your browser does not support the audio element.
            </audio>
          </>
        ) : (
          <div className="text-center">
            <WandSparkles className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">Click the button to generate your audio lesson.</p>
            <Button onClick={handleGenerateAudio}>
                <Music4 className="mr-2"/>
                Generate Audio Lesson
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
