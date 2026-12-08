import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Heart, Users, List, LogOut, CheckCircle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { LockIcon } from '@/components/common/LockIcon';
import { HeartBackground } from '@/components/common/HeartBackground';
import { useAuth } from '@/contexts/AuthContext';
import { useLock } from '@/hooks/useLock';
import { useQuestions } from '@/hooks/useQuestions';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();
  const { lockState, loading, changeLock } = useLock();
  const { questions, loading: qLoading } = useQuestions();
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!isAdmin) navigate('/admin/login');
    setUnlocked(lockState === 'unlocked');
  }, [isAdmin, lockState, navigate]);

  if (loading || qLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-romance-black">
        <div className="w-10 h-10 border-4 border-romance-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (!isAdmin) return null;

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <HeartBackground count={14} />
      <aside className="fixed inset-y-0 left-0 z-20 w-64 bg-romance-black/90 backdrop-blur border-r border-romance-red/20 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <Lock size={24} className="text-romance-red" />
          <span className="font-romance font-bold text-romance-red text-lg">ADM</span>
        </div>
        <nav className="flex-1 py-4 space-y-2 px-4">
          <a href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-romance-red/20 text-romance-white font-romance font-semibold">
            <Users size={20} /> Visão geral
          </a>
          <a href="/admin/questions" className="flex items-center gap-3 px-4 py-3 rounded-xl text-romance-white/80 hover:bg-romance-red/10 hover:text-romance-white font-romance transition-colors">
            <List size={20} /> Perguntas
          </a>
        </nav>
        <div className="p-6 border-t border-romance-red/20">
          <Button variant="ghost" onClick={() => { logout(); navigate('/admin/login'); }} className="w-full">
            <LogOut size={20} className="mr-2" /> Sair
          </Button>
        </div>
      </aside>

      <main className="flex-1 pl-64 p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10"
        >
          <div>
            <h1 className="text-3xl font-romance font-bold text-romance-white mb-2">Painel Administrativo</h1>
            <p className="text-romance-muted/70 text-sm font-romance">Bem-vindo, {user?.email}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => changeLock('locked')} disabled={!unlocked}>
              <Lock size={18} className="mr-2" /> Bloquear
            </Button>
            <Button onClick={() => changeLock('unlocked')} disabled={unlocked}>
              <Heart size={18} className="mr-2" /> Liberar pedido
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 rounded-3xl border border-romance-red/30 mb-10"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <LockIcon unlocked={unlocked} size={56} />
              <div>
                <h3 className="text-xl font-romance font-bold text-romance-white">Estado do cadeado</h3>
                <p className={`text-sm font-romance ${unlocked ? 'text-romance-red font-bold' : 'text-romance-muted'}`}>
                  {unlocked ? 'Pedido liberado ✅' : 'Pedido bloqueado 🔒'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-romance-white/70 text-sm font-romance">
              <CheckCircle size={16} className={unlocked ? 'text-romance-red' : 'text-romance-muted'} />
              <span>Última alteração: {new Date().toLocaleString('pt-BR')}</span>
            </div>
          </div>
          <div className="bg-romance-black/40 rounded-2xl p-4 border border-romance-red/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-romance-white/80 font-romance">Visível para a namorada</span>
              <span className={`text-sm font-bold ${unlocked ? 'text-romance-red' : 'text-romance-white'}`}>
                {unlocked ? 'SIM — página do pedido disponível' : 'NÃO — cadeado bloqueado'}
              </span>
            </div>
            <div className="w-full bg-romance-red/10 rounded-full h-2 overflow-hidden">
              <div className={`h-full transition-all duration-700 ${unlocked ? 'bg-romance-red shadow-[0_0_15px_rgba(220,38,38,0.6)]' : 'bg-romance-red/30'}`} style={{ width: unlocked ? '100%' : '0%' }} />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="glass-card p-6 rounded-2xl border border-romance-red/30 flex flex-col">
            <div className="w-10 h-10 bg-romance-red/10 rounded-xl flex items-center justify-center text-romance-red mb-4">
              <List size={24} />
            </div>
            <p className="text-xs text-romance-muted/70 font-romance uppercase tracking-widest mb-1">Perguntas cadastradas</p>
            <p className="text-2xl font-romance font-bold text-romance-white">{questions.length}</p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-romance-red/30 flex flex-col">
            <div className="w-10 h-10 bg-romance-red/10 rounded-xl flex items-center justify-center text-romance-red mb-4">
              <Lock size={24} />
            </div>
            <p className="text-xs text-romance-muted/70 font-romance uppercase tracking-widest mb-1">Estado do cadeado</p>
            <p className="text-2xl font-romance font-bold text-romance-white">{unlocked ? 'Liberado' : 'Bloqueado'}</p>
          </div>
          <div className="glass-card p-6 rounded-2xl border border-romance-red/30 flex flex-col">
            <div className="w-10 h-10 bg-romance-red/10 rounded-xl flex items-center justify-center text-romance-red mb-4">
              <Mail size={24} />
            </div>
            <p className="text-xs text-romance-muted/70 font-romance uppercase tracking-widest mb-1">Administrador</p>
            <p className="text-sm font-romance font-bold text-romance-white truncate">{user?.email ?? '—'}</p>
          </div>
        </div>

        <div className="text-center text-romance-muted/50 text-sm font-romance mt-12">
          Gerencie as perguntas e libere o pedido quando estiver pronto.
        </div>
      </main>
    </div>
  );
}
