import { MainLayout } from '@/components/main-layout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { leaderboard } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Trophy } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function LeaderboardPage() {
  return (
    <MainLayout>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground">See who is leading the challenge. Keep playing to climb the ranks!</p>
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border shadow-md">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-1/4 text-center">Rank</TableHead>
              <TableHead className="w-1/2">Player</TableHead>
              <TableHead className="w-1/4 text-right">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaderboard.map((entry) => {
              const userAvatar = PlaceHolderImages.find((p) => p.id === entry.user.avatar);
              return (
                <TableRow key={entry.user.id} className="font-medium">
                  <TableCell className="text-center">
                    <div className="flex justify-center">
                      {entry.rank === 1 && <Trophy className="w-6 h-6 text-yellow-500" />}
                      {entry.rank === 2 && <Trophy className="w-6 h-6 text-gray-400" />}
                      {entry.rank === 3 && <Trophy className="w-6 h-6 text-yellow-700" />}
                      {entry.rank > 3 && <span className="text-lg">{entry.rank}</span>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={userAvatar?.imageUrl} alt={entry.user.username} data-ai-hint={userAvatar?.imageHint} />
                        <AvatarFallback>{entry.user.username.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span>{entry.user.username}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="secondary" className="text-lg">{entry.totalScore.toLocaleString()}</Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </MainLayout>
  );
}
