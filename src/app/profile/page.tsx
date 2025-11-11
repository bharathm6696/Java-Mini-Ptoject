'use client';

import { MainLayout } from '@/components/main-layout';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components...ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { quizResults } from '@/lib/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { Trophy, Star, BookOpen } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  const userAvatar = PlaceHolderImages.find((p) => p.id === user.avatar);
  const userQuizHistory = quizResults.filter(r => r.userId === user.id);

  const badgeIcons = {
    'Top Scorer': <Trophy className="w-4 h-4 text-yellow-500" />,
    'Science Whiz': <BookOpen className="w-4 h-4 text-blue-500" />,
    'History Buff': <Star className="w-4 h-4 text-green-500" />,
    'Rookie': <Star className="w-4 h-4 text-gray-500" />,
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <Card className="overflow-hidden">
          <CardHeader className="flex-row items-center gap-6 bg-muted/30 p-6">
            <Avatar className="h-24 w-24 border-4 border-background">
              <AvatarImage src={userAvatar?.imageUrl} alt={user.username} data-ai-hint={userAvatar?.imageHint} />
              <AvatarFallback className="text-3xl">{user.username.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <h1 className="text-2xl font-bold">{user.username}</h1>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <p className="text-sm font-semibold text-primary">Total Score: {user.totalScore.toLocaleString()}</p>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Badges & Achievements</h3>
            <div className="flex flex-wrap gap-2">
              {user.badges.length > 0 ? (
                user.badges.map((badge) => (
                  <Badge key={badge} variant="outline" className="text-sm py-1 px-3 flex items-center gap-2">
                    {badgeIcons[badge as keyof typeof badgeIcons]}
                    {badge}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No badges earned yet. Keep playing!</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quiz History</CardTitle>
            <CardDescription>A log of your recent quiz attempts.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Difficulty</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userQuizHistory.length > 0 ? (
                    userQuizHistory.map((result) => (
                      <TableRow key={result.id}>
                        <TableCell className="font-medium">{result.category}</TableCell>
                        <TableCell><Badge variant={result.difficulty === 'Easy' ? 'default' : result.difficulty === 'Medium' ? 'secondary' : 'destructive'}>{result.difficulty}</Badge></TableCell>
                        <TableCell>{result.score}%</TableCell>
                        <TableCell>{format(new Date(result.date), 'PPP')}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground">No quiz history available.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
