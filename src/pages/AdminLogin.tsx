import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { HeartBackground } from '@/components/common/HeartBackground';
import { useAuth } from '@/contexts/AuthContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { signInAdmin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signInAdmin(email, password);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'E-mail ou senha inválidos.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <HeartBackground count={16} />
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6 pt-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="glass-card p-8 md:p-12 rounded-3xl border border-romance-red/30">
            <div className="flex items-center gap-2 mb-6">
              <Lock size={24} className="text-romance-red" />
              <h2 className="text-2xl font-romance font-bold text-romance-red">Painel Administrativo</h2>
            </div>
            <p className="text-romance-white/70 text-sm mb-8 text-center">
              Acesso restrito ao administrador do site.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-romance text-romance-white/80 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-romance-black/30 border border-romance-red/30 text-white font-romance focus:outline-none focus:border-romance-red focus:ring-1 focus:ring-romance-red transition-all"
                  placeholder="seu-email@exemplo.com"
                />
              </div>
              <div>
                <label className="block text-sm font-romance text-romance-white/80 mb-2">
                  Senha
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-romance-black/30 border border-romance-red/30 text-white font-romance focus:outline-none focus:border-romance-red focus:ring-1 focus:ring-romance-red transition-all"
                  placeholder="••••••••"
                />
              </div>
              {error && (
                <div className="p-3 rounded-xl bg-romance-red/10 border border-romance-red/30 text-romance-red text-sm font-romance flex items-center gap-2">
                  <AlertCircle size={18} /> {error}
                </div>
              )}
              <Button variant="primary" type="submit" disabled={submitting} className="w-full">
                {submitting ? 'Entrando...' : 'Acessar painel'} <Mail size={20} className="ml-2" />
              </Button>
            </form>

            <p className="mt-8 text-xs text-romance-muted/60 font-romance text-center">
              A senha nunca é armazenada no frontend. Autenticação via servidor.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
