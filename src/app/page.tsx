
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { BookOpen, BrainCircuit, Mic, FileDigit, Users, Lightbulb } from 'lucide-react';
import { Logo } from '@/components/logo';

export default function LandingPage() {
  const features = [
    {
      icon: <FileDigit className="h-8 w-8 text-primary" />,
      title: 'Automated Note Transcription',
      description: 'Upload handwritten notes or PDFs and have them instantly transcribed into text.',
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: 'Dynamic Flashcards',
      description: 'Generate interactive flashcards from your notes to test your knowledge.',
    },
    {
      icon: <BrainCircuit className="h-8 w-8 text-primary" />,
      title: 'Concept Maps',
      description: 'Visualize the key concepts and their connections with AI-generated concept maps.',
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-primary" />,
      title: 'Interactive Quizzes',
      description: 'Challenge yourself with multiple-choice quizzes created from your study material.',
    },
    {
      icon: <Mic className="h-8 w-8 text-primary" />,
      title: 'Audio Lessons',
      description: 'Listen to your notes summarized as audio lessons, perfect for on-the-go learning.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Personal AI Tutor',
      description: 'Ask questions and get detailed explanations about your notes from a friendly AI tutor.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
            <Logo />
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-16 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              The Smarter Way to Study
            </h1>
            <p className="max-w-[700px] mx-auto mt-4 text-lg text-muted-foreground md:text-xl">
              Transform your notes into interactive study tools with the power of AI. From flashcards to quizzes, get everything you need to ace your exams.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/dashboard">Get Started for Free</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Everything You Need, All in One Place
              </h2>
              <p className="max-w-[700px] mx-auto mt-4 text-muted-foreground md:text-xl">
                StudyFlow AI provides a comprehensive suite of tools to enhance your learning experience.
              </p>
            </div>
            <div className="grid gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section className="w-full py-16 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6 text-center">
                 <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                    Ready to Revolutionize Your Studying?
                </h2>
                <p className="max-w-[700px] mx-auto mt-4 text-lg text-muted-foreground md:text-xl">
                    Stop re-reading and start engaging with your material.
                </p>
                <div className="mt-8">
                    <Button asChild size="lg">
                        <Link href="/dashboard">Launch StudyFlow AI</Link>
                    </Button>
                </div>
            </div>
        </section>

      </main>
      <footer className="py-6 border-t">
        <div className="container text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} StudyFlow AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
