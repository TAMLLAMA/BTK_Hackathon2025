'use client';

import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizResult } from '@/lib/types';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface AnalyticsViewProps {
  quizResult: QuizResult | null;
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

export function AnalyticsView({ quizResult }: AnalyticsViewProps) {
  const chartData = quizResult
    ? [
        {
          name: 'Quiz Performance',
          correct: quizResult.correctAnswers,
          incorrect: quizResult.incorrectAnswers,
        },
      ]
    : [];

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Your Study Dashboard</CardTitle>
        <CardDescription>
          {quizResult
            ? "Here's your latest quiz performance. Keep up the great work!"
            : 'Welcome! Complete a quiz to see your performance analysis here.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {quizResult ? (
          <div className="grid gap-6">
            <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm text-muted-foreground">Final Score</p>
                    <p className="text-4xl font-bold">{quizResult.score.toFixed(0)}%</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm text-muted-foreground">Correct Answers</p>
                    <p className="text-4xl font-bold text-[hsl(var(--chart-2))]">{quizResult.correctAnswers}/{quizResult.total}</p>
                </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-center">Performance Breakdown</h3>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <RechartsBarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} hide />
                  <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="correct" stackId="a" fill="var(--color-correct)" radius={[4, 4, 4, 4]} />
                  <Bar dataKey="incorrect" stackId="a" fill="var(--color-incorrect)" radius={[4, 4, 4, 4]} />
                </RechartsBarChart>
              </ChartContainer>
            </div>
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-muted-foreground">Your analytics will appear here after you complete a quiz.</p>
            <p className="text-muted-foreground mt-2">Try the 'Quiz' tab to test your knowledge!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
