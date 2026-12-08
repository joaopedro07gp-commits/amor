import { doc, onSnapshot } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { useEffect, useState, useCallback } from 'react';
import { db, functions } from '@/firebase';
import { useAuth } from '@/contexts/AuthContext';
import type { LockState } from '@/types';

const setLockState = httpsCallable(functions, 'setLockState');

export function useLock() {
  const { user } = useAuth();
  const [lockState, setLockStateLocal] = useState<LockState>('locked');
  const [lockUpdatedAt, setLockUpdatedAt] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'meta', 'config'), (snap: any) => {
      if (snap.exists()) {
        const data = snap.data();
        setLockStateLocal(data.lockState || 'locked');
        setLockUpdatedAt(data.lockUpdatedAt || null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const changeLock = useCallback(async (state: LockState) => {
    if (!user) return false;
    try {
      await setLockState({ state });
      return true;
    } catch (e: any) {
      return false;
    }
  }, [user]);

  return { lockState, lockUpdatedAt, loading, changeLock };
}
