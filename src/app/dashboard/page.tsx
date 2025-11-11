import { MainLayout } from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { categories } from '@/lib/data';
import Link from 'next/link';

export default function DashboardPage() {
  const displayCategories = categories.filter(category => category.id !== 'kids');

  return (
    <MainLayout>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to the QuizTime Challenge! Select a category and difficulty to begin.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
        {displayCategories.map((category) => (
          <Card key={category.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              <category.icon className="w-10 h-10 text-primary" />
              <div>
                <CardTitle>{category.name}</CardTitle>
                <CardDescription className="line-clamp-2">{category.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              {/* Additional content can go here if needed */}
            </CardContent>
            <CardFooter className="flex justify-between gap-2">
              <Button asChild variant="outline" className="flex-1">
                <Link href={`/quiz/${category.id}/Easy`}>Easy</Link>
              </Button>
              <Button asChild className="flex-1 bg-accent hover:bg-accent/80">
                <Link href={`/quiz/${category.id}/Medium`}>Medium</Link>
              </Button>
              <Button asChild variant="destructive" className="flex-1">
                <Link href={`/quiz/${category.id}/Hard`}>Hard</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </MainLayout>
  );
}
