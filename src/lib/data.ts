import type { User, Category, Question, LeaderboardEntry, Quiz } from './types';
import { Atom, BookOpen, Dribbble, Landmark, BrainCircuit, Film } from 'lucide-react';

export const users: User[] = [
  { id: '1', username: 'QuizMaster', email: 'admin@example.com', avatar: '1', totalScore: 1250, badges: ['Top Scorer', 'Science Whiz'], role: 'admin' },
  { id: '2', username: 'PlayerOne', email: 'player1@example.com', avatar: '2', totalScore: 800, badges: ['Rookie'], role: 'player' },
  { id: '3', username: 'JaneDoe', email: 'player2@example.com', avatar: '3', totalScore: 1100, badges: ['History Buff'], role: 'player' },
  { id: '4', username: 'CodeNinja', email: 'player3@example.com', avatar: '4', totalScore: 950, badges: [], role: 'player' },
];

export const categories: Category[] = [
  { id: 'science', name: 'Science', description: 'Test your knowledge of the natural and physical world.', icon: Atom },
  { id: 'history', name: 'History', description: 'From ancient civilizations to modern times.', icon: Landmark },
  { id: 'sports', name: 'Sports', description: 'Questions about your favorite games and athletes.', icon: Dribbble },
  { id: 'literature', name: 'Literature', description: 'Classic books, famous authors, and literary terms.', icon: BookOpen },
  { id: 'general', name: 'General Knowledge', description: 'A mix of topics to challenge everyone.', icon: BrainCircuit },
  { id: 'movies', name: 'Movies', description: 'From blockbuster hits to indie gems.', icon: Film },
];

export const questions: Question[] = [
  // Science
  { id: 'q1', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'What is the chemical symbol for water?', options: ['O2', 'H2O', 'CO2', 'NaCl'], correctOptionIndex: 1 },
  { id: 'q2', category: 'science', difficulty: 'Easy', type: 'true-false', questionText: 'The Earth is flat.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'q3', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], correctOptionIndex: 1 },
  { id: 'q4', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'What is the speed of light?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '1,000,000 km/s'], correctOptionIndex: 0 },

  // History
  { id: 'q5', category: 'history', difficulty: 'Easy', type: 'mcq', questionText: 'Who was the first President of the United States?', options: ['Abraham Lincoln', 'Thomas Jefferson', 'George Washington', 'John Adams'], correctOptionIndex: 2 },
  { id: 'q6', category: 'history', difficulty: 'Medium', type: 'true-false', questionText: 'The Titanic sank in 1912.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q7', category: 'history', difficulty: 'Hard', type: 'mcq', questionText: 'In which year did World War II end?', options: ['1943', '1944', '1945', '1946'], correctOptionIndex: 2 },
  
  // Sports
  { id: 'q8', category: 'sports', difficulty: 'Easy', type: 'true-false', questionText: 'A standard soccer ball has 32 panels.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q9', category: 'sports', difficulty: 'Medium', type: 'mcq', questionText: 'Which country won the first ever FIFA World Cup in 1930?', options: ['Brazil', 'Argentina', 'Uruguay', 'Italy'], correctOptionIndex: 2 },
  { id: 'q10', category: 'sports', difficulty: 'Hard', type: 'mcq', questionText: 'How many NBA championships did Michael Jordan win with the Chicago Bulls?', options: ['4', '5', '6', '7'], correctOptionIndex: 2 },

  // Literature
  { id: 'q11', category: 'literature', difficulty: 'Easy', type: 'mcq', questionText: 'Who wrote "Romeo and Juliet"?', options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'], correctOptionIndex: 1 },
  { id: 'q12', category: 'literature', difficulty: 'Medium', type: 'true-false', questionText: 'The book "1984" was written by George Orwell.', options: ['True', 'False'], correctOptionIndex: 0 },
  
  // General Knowledge
  { id: 'q13', category: 'general', difficulty: 'Easy', type: 'mcq', questionText: 'What is the capital of Japan?', options: ['Beijing', 'Seoul', 'Tokyo', 'Bangkok'], correctOptionIndex: 2 },
  { id: 'q14', category: 'general', difficulty: 'Medium', type: 'mcq', questionText: 'Which is the largest ocean on Earth?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correctOptionIndex: 3 },
];

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, user: { id: '1', username: 'QuizMaster', avatar: '1' }, totalScore: 1250 },
  { rank: 2, user: { id: '3', username: 'JaneDoe', avatar: '3' }, totalScore: 1100 },
  { rank: 3, user: { id: '4', username: 'CodeNinja', avatar: '4' }, totalScore: 950 },
  { rank: 4, user: { id: '2', username: 'PlayerOne', avatar: '2' }, totalScore: 800 },
];

export const quizResults: Quiz[] = [
    {id: 'r1', userId: '2', score: 80, totalQuestions: 10, tribulations: 8, date: '2023-10-26T10:00:00Z', category: 'Science', difficulty: 'Easy'},
    {id: 'r2', userId: '2', score: 60, totalQuestions: 10, tribulations: 6, date: '2023-10-25T14:30:00Z', category: 'History', difficulty: 'Medium'},
    {id: 'r3', userId: '3', score: 90, totalQuestions: 10, tribulations: 9, date: '2023-10-26T11:00:00Z', category: 'Science', difficulty: 'Hard'},
];
