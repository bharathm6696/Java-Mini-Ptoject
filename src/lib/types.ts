import { type LucideIcon } from 'lucide-react';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  totalScore: number;
  badges: string[];
  role: 'player' | 'admin';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
}

export type Question = {
  id: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  difficulty: 'Kids' | 'Easy' | 'Medium' | 'Hard' | 'Adaptive';
  category: string;
  type: 'mcq' | 'true-false';
};

export interface Quiz {
  id: string;
  userId: string;
  score: number;
  totalQuestions: number;
  date: string;
  category: string;
  difficulty: 'Kids' | 'Easy' | 'Medium' | 'Hard' | 'Adaptive';
  questions: Question[];
  answers: (number | null)[];
}

export interface LeaderboardEntry {
  rank: number;
  user: Pick<User, 'id' | 'username' | 'avatar'>;
  totalScore: number;
}
