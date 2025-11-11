'use client';

import { useParams, useRouter } from 'next/navigation';
import { MainLayout } from '@/components/main-layout';
import { quizResults } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, CheckCircle, XCircle, RotateCw } from 'lucide-react';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function QuizResultsPage() {
  const params = useParams();
  const router = useRouter();
  const resultId = params.resultId;

  const result = quizResults.find(r => r.id === resultId);

  if (!result) {
    return (
      <MainLayout>
        <div className="text-center">
          <h1 className="text-2xl font-bold">Result Not Found</h1>
          <p className="text-muted-foreground">Sorry, we couldn't find the results for this quiz.</p>
          <Button asChild className="mt-4"><Link href="/dashboard">Go to Dashboard</Link></Button>
        </div>
      </MainLayout>
    );
  }

  const scorePercentage = Math.round((result.tribulations / result.totalQuestions) * 100);
  const incorrectAnswers = result.totalQuestions - result.tribulations;

  const chartData = [
    { name: 'Stats', correct: result.tribulations, incorrect: incorrectAnswers },
  ];

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center w-full">
        <Card className="w-full max-w-2xl shadow-lg">
          <CardHeader className="text-center items-center">
            <Trophy className="w-16 h-16 text-yellow-500" />
            <CardTitle className="text-3xl font-bold mt-2">Quiz Completed!</CardTitle>
            <CardDescription>Here's how you did on the {result.category} ({result.difficulty}) quiz.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="text-center">
              <p className="text-muted-foreground">Your Score</p>
              <p className="text-6xl font-bold text-primary">{scorePercentage}%</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-green-100 dark:bg-green-900/50 rounded-lg">
                <CheckCircle className="w-8 h-8 mx-auto text-green-600 dark:text-green-400" />
                <p className="text-2xl font-bold mt-2">{result.tribulations}</p>
                <p className="text-sm text-muted-foreground">Correct</p>
              </div>
              <div className="p-4 bg-red-100 dark:bg-red-900/50 rounded-lg">
                <XCircle className="w-8 h-8 mx-auto text-red-600 dark:text-red-400" />
                <p className="text-2xl font-bold mt-2">{incorrectAnswers}</p>
                <p className="text-sm text-muted-foreground">Incorrect</p>              
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" hide />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="correct" stackId="a" fill="hsl(var(--primary))" name="Correct" />
                  <Bar dataKey="incorrect" stackId="a" fill="hsl(var(--destructive))" name="Incorrect" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row gap-2">
            <Button asChild className="w-full sm:w-auto flex-1">
              <Link href="/dashboard">Back to Dashboard</Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto flex-1">
              <Link href={`/quiz/${result.category.toLowerCase()}/${result.difficulty}`}>
                <RotateCw className="mr-2 h-4 w-4"/> Play Again
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </MainLayout>
  );
}
