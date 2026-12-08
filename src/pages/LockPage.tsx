import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { LockIcon } from '@/components/common/LockIcon';
import { HeartBackground } from '@/components/common/HeartBackground';
import { useLock } from '@/hooks/useLock';
import { useAuth } from '@/contexts/AuthContext';

export default function LockPage() {
  const { isAdmin } = useAuth();
  const { lockState, loading, changeLock } = useLock();
  const [ unlocked, setUnlocked ] = useState(false);

  useEffect(() => {
    setUnlocked(lockState === 'unlocked');
  }, [lockState]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-romance-black">
        <div className="w-10 h-10 border-4 border-romance-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <HeartBackground count={18} />
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6 pt-4 pb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="glass-card p-10 md:p-16 rounded-3xl flex flex-col items-center justify-center border border-romance-red/30">
            <LockIcon unlocked={unlocked} size={110} />
            <div className="mt-10">
              <h2 className="text-3xl md:text-4xl font-romance font-bold text-romance-red mb-6 text-center">
                Você chegou até aqui... ❤️
              </h2>
              <p className="text-lg text-romance-white/90 font-romance mb-10 text-center leading-relaxed">
                Ainda existe uma última surpresa esperando para ser desbloqueada.
              </p>
              <div className="flex items-center gap-3 justify-center mb-10 text-romance-white/60 text-sm font-romance">
                <Lock size={16} className={unlocked ? 'text-romance-red' : 'text-romance-muted'} />
                <span>{unlocked ? 'Liberado' : 'Bloqueado'}</span>
              </div>
              {!unlocked && (
                <div className="space-y-3">
                  <div className="p-5 rounded-xl bg-romance-red/10 border border-romance-red/30 text-romance-red/90 text-center font-romance">
                    <Clock size={18} className="mr-2 mb-2" />
                    Esta etapa precisa de autorização. Aguardando liberação...
                  </div>
                  <p className="text-sm text-romance-muted/70 text-center">
                    Só quem tem acesso ao painel administrativo pode liberar o pedido de namoro.
                  </p>
                </div>
              )}
            </div>
          </div>
          {isAdmin && (
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant={unlocked ? 'outline' : 'primary'} onClick={() => changeLock('locked')}>
                Trancar cadeado
              </Button>
              <Button variant={unlocked ? 'primary' : 'outline'} onClick={() => changeLock('unlocked')}>
                Liberar pedido
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
