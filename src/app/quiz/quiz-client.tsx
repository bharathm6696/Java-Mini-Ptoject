'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Clock, HelpCircle } from 'lucide-react';
import type { Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { quizResults } from '@/lib/data';

const TIME_PER_QUESTION = 30; // seconds

interface QuizClientProps {
  questions: Question[];
  categoryName: string;
  difficulty: 'Kids' | 'Easy' | 'Medium' | 'Hard' | 'Adaptive';
}

export default function QuizClient({ questions, categoryName, difficulty }: QuizClientProps) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleNextQuestion = useCallback(() => {
    setIsAnswered(false);
    setSelectedOption(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setTimeLeft(TIME_PER_QUESTION);
    } else {
      setQuizFinished(true);
    }
  }, [currentQuestionIndex, questions.length]);

  useEffect(() => {
    if (quizFinished) {
      const resultId = `res${Date.now()}`;
      const correctAnswersCount = answers.reduce((count, answer, index) => {
        if (answer !== null && answer === questions[index].correctOptionIndex) {
          return count + 1;
        }
        return count;
      }, 0);

      quizResults.push({
        id: resultId,
        userId: 'temp-user',
        score: correctAnswersCount,
        totalQuestions: questions.length,
        date: new Date().toISOString(),
        category: categoryName,
        difficulty: difficulty,
        questions: questions,
        answers: answers,
      });
      router.push(`/quiz-results/${resultId}`);
      return;
    }

    if (isAnswered) return;

    if (timeLeft === 0) {
      setAnswers(prev => [...prev, null]);
      handleNextQuestion();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswered, quizFinished, handleNextQuestion, router, score, questions.length, categoryName, difficulty, answers, questions]);

  const handleAnswer = (optionIndex: number) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOption(optionIndex);
    setAnswers(prev => [...prev, optionIndex]);

    if (optionIndex === currentQuestion.correctOptionIndex) {
      const points = 1;
      setScore((prev) => prev + points);
    }

    setTimeout(handleNextQuestion, 2000);
  };
  
  if(quizFinished) return null;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto">
      <Card className="w-full shadow-lg">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>{categoryName} - {difficulty}</span>
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          </div>
          <Progress value={(timeLeft / TIME_PER_QUESTION) * 100} className="w-full h-2 mt-2" />
           <div className="flex justify-between items-center text-sm font-medium mt-1">
              <span className="text-primary">Score: {score}</span>
              <div className="flex items-center gap-1 text-orange-500">
                <Clock className="w-4 h-4" />
                <span>{timeLeft}s</span>
              </div>
            </div>
        </CardHeader>
        <CardContent className="pt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl md:text-2xl font-bold text-center">
                <HelpCircle className="inline-block w-6 h-6 mr-2 text-primary" />
                {currentQuestion.questionText}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                {currentQuestion.options.map((option, index) => {
                  const isCorrect = index === currentQuestion.correctOptionIndex;
                  const isSelected = selectedOption === index;
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      size="lg"
                      className={cn(
                        "justify-start text-left h-auto py-3 whitespace-normal",
                        isAnswered && isCorrect && "bg-green-100 dark:bg-green-900/50 border-green-500 text-green-700 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/50",
                        isAnswered && isSelected && !isCorrect && "bg-red-100 dark:bg-red-900/50 border-red-500 text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50"
                      )}
                      onClick={() => handleAnswer(index)}
                      disabled={isAnswered}
                    >
                      <span className="mr-4 font-bold text-primary">{String.fromCharCode(65 + index)}</span>
                      <span>{option}</span>
                      {isAnswered && isCorrect && <CheckCircle2 className="ml-auto w-5 h-5 text-green-500" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle className="ml-auto w-5 h-5 text-red-500" />}
                    </Button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </CardContent>
        <CardFooter>
            {/* The footer is intentionally left blank as next question logic is automatic */}
        </CardFooter>
      </Card>
    </div>
  );
}
