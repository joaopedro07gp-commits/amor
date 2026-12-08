import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { useEffect, useState, useCallback } from 'react';
import { db, functions } from '@/firebase';
import { useAuth } from '@/contexts/AuthContext';
import type { Question, Progress } from '@/types';

const validateAnswer = httpsCallable(functions, 'validateAnswer');

export function useQuiz() {
  const { user, signInAnon } = useAuth();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loading, setLoading] = useState(true);
  const [validating, setValidating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      signInAnon().catch(() => {});
    }
  }, [user, signInAnon]);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const q = query(collection(db, 'questions'), orderBy('order', 'asc'));
    const unsub = onSnapshot(q, (snap: any) => {
      const list: Question[] = snap.docs.map((d: any) => ({
        id: d.id,
        ...(d.data() as Omit<Question, 'id'>),
      }));
      setQuestions(list);
      setLoading(false);
    }, (err: any) => {
      setError(err.message);
      setLoading(false);
    });
    return () => unsub();
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const ref = doc(db, `users/${user.uid}/progress`, 'couple');
    const unsub = onSnapshot(ref, (snap: any) => {
      if (snap.exists()) {
        setProgress(snap.data() as Progress);
      } else {
        const initial: Progress = {
          uid: user.uid,
          currentQuestionIndex: 0,
          answers: {},
          completed: false,
          updatedAt: null,
        };
        setDoc(ref, initial);
        setProgress(initial);
      }
    });
    return () => unsub();
  }, [user]);

  const saveProgress = useCallback(async (updates: Partial<Progress>) => {
    if (!user || !progress) return;
    const ref = doc(db, `users/${user.uid}/progress`, 'couple');
    await setDoc(ref, { ...progress, ...updates, uid: user.uid, updatedAt: new Date() }, { merge: true });
    setProgress((p) => (p ? { ...p, ...updates } : null));
  }, [user, progress]);

  const submitAnswer = useCallback(async (questionId: string, answer: string) => {
    if (!questions.length) return false;
    setValidating(true);
    setError(null);
    try {
      const res = await validateAnswer({ questionId, answer });
      const correct = (res.data as { correct: boolean }).correct;
      return correct;
    } catch (e: any) {
      setError(e.message || 'Erro ao validar resposta');
      return false;
    } finally {
      setValidating(false);
    }
  }, [questions.length]);

  const advance = useCallback(async (nextIndex: number) => {
    if (!progress) return;
    await saveProgress({ currentQuestionIndex: nextIndex });
  }, [progress, saveProgress]);

  const finishQuiz = useCallback(async () => {
    if (!progress) return;
    await saveProgress({ completed: true });
  }, [progress, saveProgress]);

  return {
    questions,
    progress,
    loading,
    validating,
    error,
    submitAnswer,
    advance,
    finishQuiz,
    isAuthenticated: !!user,
  };
}
