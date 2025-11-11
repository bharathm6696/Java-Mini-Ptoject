import { questions as allQuestions, categories } from '@/lib/data';
import { MainLayout } from '@/components/main-layout';
import QuizClient from '../quiz-client';
import { notFound } from 'next/navigation';
import type { Question } from '@/lib/types';

const QUESTIONS_PER_QUIZ = 15;

function shuffle(array: any[]) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

export default function QuizPage({ params }: { params: { slug: string[] } }) {
  const [category, difficulty] = params.slug;

  if (!category || !difficulty) {
    return notFound();
  }

  const categoryDetails = categories.find(c => c.id.toLowerCase() === category.toLowerCase());
  if(!categoryDetails){
    return notFound();
  }

  const quizQuestions = allQuestions.filter(
    (q) => q.category.toLowerCase() === category.toLowerCase() && q.difficulty === difficulty
  );

  if (quizQuestions.length === 0) {
    return (
      <MainLayout>
        <div className="text-center">
          <h1 className="text-2xl font-bold">No Questions Found</h1>
          <p className="text-muted-foreground">
            Sorry, we couldn't find any questions for the {difficulty} {categoryDetails.name} quiz.
          </p>
        </div>
      </MainLayout>
    );
  }

  const randomizedQuestions = shuffle(quizQuestions).slice(0, QUESTIONS_PER_QUIZ);

  return (
    <MainLayout>
      <QuizClient 
        questions={randomizedQuestions as Question[]} 
        categoryName={categoryDetails.name}
        difficulty={difficulty as 'Easy' | 'Medium' | 'Hard'}
      />
    </MainLayout>
  );
}
