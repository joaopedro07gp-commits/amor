import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { useEffect, useState, useCallback } from 'react';
import { db, functions } from '@/firebase';
import { useAuth } from '@/contexts/AuthContext';
import type { Question } from '@/types';

const createQuestion = httpsCallable(functions, 'createQuestion');
const updateQuestion = httpsCallable(functions, 'updateQuestion');
const deleteQuestion = httpsCallable(functions, 'deleteQuestion');

export function useQuestions() {
  const { user, isAdmin } = useAuth();
  const [list, setList] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'questions'), orderBy('order', 'asc'));
    const unsub = onSnapshot(q, (snap: any) => {
      setList(snap.docs.map((d: any) => ({ id: d.id, ...(d.data() as Omit<Question, 'id'>) })));
      setLoading(false);
    });
    return () => unsub();
  }, [user]);

  const add = useCallback(async (data: Partial<Question>) => {
    if (!isAdmin || !user) return;
    const res = await createQuestion({
      question: data.question ?? '',
      options: data.options ?? null,
      correctAnswer: data.correctAnswer ?? '',
      type: data.type ?? 'multiple',
      order: data.order ?? 1,
    });
    return res.data;
  }, [isAdmin, user]);

  const edit = useCallback(async (id: string, data: Partial<Omit<Question, 'id'>>) => {
    if (!isAdmin || !user) return;
    await updateQuestion({ questionId: id, ...data });
  }, [isAdmin, user]);

  const remove = useCallback(async (id: string) => {
    if (!isAdmin || !user) return;
    await deleteQuestion({ questionId: id });
  }, [isAdmin, user]);

  return { questions: list, loading, isAdmin, add, edit, remove };
}
