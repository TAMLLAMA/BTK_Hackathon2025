'use client';

import { useState, useMemo } from 'react';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { Quiz, QuizResult } from '@/lib/types';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface QuizViewProps {
  quiz: Quiz;
  onQuizComplete: (result: QuizResult) => void;
}

const chartConfig = {
    correct: {
      label: "Correct",
      color: "hsl(var(--chart-2))",
    },
    incorrect: {
      label: "Incorrect",
      color: "hsl(var(--chart-3))",
    },
  } satisfies ChartConfig;

export function QuizView({ quiz, onQuizComplete }: QuizViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>(Array(quiz.questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const selectedAnswer = userAnswers[currentQuestionIndex];

  const handleAnswerSelect = (option: string) => {
    if (selectedAnswer) return; // Already answered

    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = option;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResult(true);
      const correctCount = userAnswers.filter((answer, index) => answer === quiz.questions[index].answer).length;
      const result: QuizResult = {
        score: (correctCount / quiz.questions.length) * 100,
        total: quiz.questions.length,
        correctAnswers: correctCount,
        incorrectAnswers: quiz.questions.length - correctCount,
      };
      onQuizComplete(result);
    }
  };

  const quizResult: QuizResult | null = useMemo(() => {
    if (!showResult) return null;
    const correctCount = userAnswers.filter((answer, index) => answer === quiz.questions[index].answer).length;
    return {
      score: (correctCount / quiz.questions.length) * 100,
      total: quiz.questions.length,
      correctAnswers: correctCount,
      incorrectAnswers: quiz.questions.length - correctCount,
    };
  }, [showResult, userAnswers, quiz]);

  if (showResult && quizResult) {
    const chartData = [{ name: 'Performance', correct: quizResult.correctAnswers, incorrect: quizResult.incorrectAnswers }];
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Quiz Completed!</CardTitle>
          <CardDescription>Here's how you did. You can review your results on the Analytics tab.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="p-6 bg-secondary rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Your Score</p>
                <p className="text-6xl font-bold">{quizResult.score.toFixed(0)}%</p>
            </div>
            <ChartContainer config={chartConfig} className="h-[100px] w-full">
            <RechartsBarChart data={chartData} layout="vertical" barSize={40}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" hide />
              <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
              <Legend />
              <Bar dataKey="correct" stackId="a" fill="var(--color-correct)" radius={[5, 0, 0, 5]} />
              <Bar dataKey="incorrect" stackId="a" fill="var(--color-incorrect)" radius={[0, 5, 5, 0]} />
            </RechartsBarChart>
          </ChartContainer>
          <Button onClick={() => {
              setCurrentQuestionIndex(0);
              setUserAnswers(Array(quiz.questions.length).fill(null));
              setShowResult(false);
          }} className="w-full">Try Again</Button>
        </CardContent>
      </Card>
    );
  }

  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
            <CardTitle className="font-headline text-2xl">Quiz Time!</CardTitle>
            <span className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </span>
        </div>
        <Progress value={progress} className="w-full" />
      </CardHeader>
      <CardContent>
        <h2 className="text-xl font-semibold mb-6 min-h-[56px]">{currentQuestion.question}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = currentQuestion.answer === option;
            
            let variant: "default" | "outline" | "secondary" | "destructive" | "ghost" | "link" = "outline";
            if (selectedAnswer) {
                if (isCorrect) variant = 'secondary';
                if (isSelected && !isCorrect) variant = 'destructive';
            }

            return (
              <Button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={!!selectedAnswer}
                variant={variant}
                className={cn(
                    "h-auto py-3 justify-start text-left whitespace-normal",
                    {"bg-green-200/50 border-green-500 hover:bg-green-200/60 text-foreground": selectedAnswer && isCorrect},
                    {"bg-red-200/50 border-red-500 hover:bg-red-200/60 text-foreground": selectedAnswer && isSelected && !isCorrect}
                )}
              >
                <div className="flex items-start gap-3">
                    <div className="mt-1">
                        {selectedAnswer && isCorrect && <CheckCircle className="h-5 w-5 text-green-600" />}
                        {selectedAnswer && !isCorrect && isSelected && <XCircle className="h-5 w-5 text-red-600" />}
                    </div>
                    <span>{option}</span>
                </div>
              </Button>
            );
          })}
        </div>
        {selectedAnswer && (
          <div className="mt-6 flex justify-end">
            <Button onClick={handleNext} size="lg">
              {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
