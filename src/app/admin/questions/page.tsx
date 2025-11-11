'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/main-layout';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { questions as initialQuestions, categories } from '@/lib/data';
import type { Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AdminQuestionsPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  React.useEffect(() => {
    if (!isLoading && user?.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, isLoading, router]);
  
  const openNewDialog = () => {
    setEditingQuestion(null);
    setIsDialogOpen(true);
  };
  
  const openEditDialog = (question: Question) => {
    setEditingQuestion(question);
    setIsDialogOpen(true);
  };
  
  const handleDelete = (questionId: string) => {
    setQuestions(questions.filter(q => q.id !== questionId));
  }

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newQuestionData: Question = {
        id: editingQuestion ? editingQuestion.id : `q${Date.now()}`,
        questionText: formData.get('questionText') as string,
        options: [
            formData.get('optionA') as string,
            formData.get('optionB') as string,
            formData.get('optionC') as string,
            formData.get('optionD') as string,
        ].filter(Boolean),
        correctOptionIndex: parseInt(formData.get('correctOptionIndex') as string, 10),
        category: formData.get('category') as string,
        difficulty: formData.get('difficulty') as 'Easy' | 'Medium' | 'Hard',
        type: (formData.get('type') as 'mcq' | 'true-false') || 'mcq',
    };

    if (newQuestionData.type === 'true-false') {
        newQuestionData.options = ['True', 'False'];
    }

    if (editingQuestion) {
        setQuestions(questions.map(q => q.id === editingQuestion.id ? newQuestionData : q));
    } else {
        setQuestions([...questions, newQuestionData]);
    }
    setIsDialogOpen(false);
    setEditingQuestion(null);
  };


  if (isLoading || user?.role !== 'admin') {
    return <MainLayout><p>Verifying access...</p></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Question Bank</h1>
          <p className="text-muted-foreground">Manage quiz questions and answers.</p>
        </div>
        <Button onClick={openNewDialog}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Question
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border shadow-md">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Question</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Difficulty</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {questions.map((question) => (
              <TableRow key={question.id}>
                <TableCell className="font-medium max-w-sm truncate">{question.questionText}</TableCell>
                <TableCell>{question.category}</TableCell>
                <TableCell>
                  <Badge variant={question.difficulty === 'Easy' ? 'default' : question.difficulty === 'Medium' ? 'secondary' : 'destructive'}>
                    {question.difficulty}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => openEditDialog(question)}>Edit</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(question.id)} className="text-red-600">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>Playing
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingQuestion ? 'Edit Question' : 'Add New Question'}</DialogTitle>
            <DialogDescription>
              {editingQuestion ? 'Modify the details of the existing question.' : 'Fill out the form to add a new question to the bank.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="grid gap-4 py-4">
             {/* Form fields will go here */}
            <div className="grid gap-2">
                <Label htmlFor="questionText">Question Text</Label>
                <Input id="questionText" name="questionText" defaultValue={editingQuestion?.questionText} required />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="type">Type</Label>
                    <Select name="type" defaultValue={editingQuestion?.type || 'mcq'}>
                        <SelectTrigger><SelectValue/></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="mcq">Multiple Choice</SelectItem>
                            <SelectItem value="true-false">True/False</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="category">Category</Label>
                    <Select name="category" defaultValue={editingQuestion?.category} required>
                        <SelectTrigger><SelectValue/></SelectTrigger>
                        <SelectContent>
                            {categories.map(c => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="optionA">Option A</Label>
                    <Input id="optionA" name="optionA" defaultValue={editingQuestion?.options[0]} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="optionB">Option B</Label>
                    <Input id="optionB" name="optionB" defaultValue={editingQuestion?.options[1]} />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="optionC">Option C</Label>
                    <Input id="optionC" name="optionC" defaultValue={editingQuestion?.options[2]} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="optionD">Option D</Label>
                    <Input id="optionD" name="optionD" defaultValue={editingQuestion?.options[3]} />
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="correctOptionIndex">Correct Option (Index 0-3)</Label>
                    <Input id="correctOptionIndex" name="correctOptionIndex" type="number" min="0" max="3" defaultValue={editingQuestion?.correctOptionIndex} required />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="difficulty">Difficulty</Label>
                     <Select name="difficulty" defaultValue={editingQuestion?.difficulty} required>
                        <SelectTrigger><SelectValue/></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Easy">Easy</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="Hard">Hard</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button type="submit">Save Question</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </MainLayout>
  );
}
