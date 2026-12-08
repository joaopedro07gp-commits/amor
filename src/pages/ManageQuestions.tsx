import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { List, ArrowLeft, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { HeartBackground } from '@/components/common/HeartBackground';
import { useAuth } from '@/contexts/AuthContext';
import { useQuestions } from '@/hooks/useQuestions';
import type { Question } from '@/types';

export default function ManageQuestions() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { questions, loading, add, edit, remove } = useQuestions();
  const [editing, setEditing] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [ans, setAns] = useState('');
  const [type, setType] = useState<'multiple' | 'text'>('multiple');
  const [order, setOrder] = useState(1);
  const [options, setOptions] = useState<string[]>(['']);

  useEffect(() => {
    if (!isAdmin) navigate('/admin/login');
  }, [isAdmin, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-romance-black">
        <div className="w-10 h-10 border-4 border-romance-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (!isAdmin) return null;

  const optionsArr = options.filter(Boolean);

  const handleAddOption = () => setOptions([...options, '']);
  const removeOption = (i: number) => setOptions(options.filter((_, idx) => idx !== i));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim() || !ans.trim()) return;
    const data: Partial<Question> = {
      question: q.trim(),
      correctAnswer: ans.trim(),
      type,
      order,
      ...(type === 'multiple' ? { options: optionsArr } : {}),
    };
    if (editing) {
      await edit(editing, data);
      setEditing(null);
    } else {
      await add(data);
    }
    setQ(''); setAns(''); setOptions(['']); setOrder(1);
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <HeartBackground count={12} />
      <aside className="fixed inset-y-0 left-0 z-20 w-64 bg-romance-black/90 backdrop-blur border-r border-romance-red/20 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <List size={24} className="text-romance-red" />
          <span className="font-romance font-bold text-romance-red text-lg">Perguntas</span>
        </div>
        <nav className="flex-1 py-4 space-y-2 px-4">
          <a href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-romance-white/80 hover:bg-romance-red/10 hover:text-romance-white font-romance transition-colors">
            <Mail size={20} /> Dashboard
          </a>
          <a href="/admin/questions" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-romance-red/20 text-romance-white font-romance font-semibold">
            <List size={20} /> Gerenciar
          </a>
        </nav>
        <div className="p-6 border-t border-romance-red/20">
          <Button variant="ghost" onClick={() => navigate('/admin/dashboard')} className="w-full">
            <ArrowLeft size={20} className="mr-2" /> Voltar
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
            <h1 className="text-3xl font-romance font-bold text-romance-white mb-2">Gerenciar Perguntas</h1>
            <p className="text-romance-muted/70 text-sm font-romance">Cadastre, edite ou remova questões da nossa história.</p>
          </div>
          <Button variant="outline" onClick={() => setEditing(null)} className="hidden sm:block">
            <Mail size={18} className="mr-2" /> Nova pergunta
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 rounded-2xl border border-romance-red/30"
            >
              <h3 className="text-lg font-romance font-bold text-romance-white mb-4 flex items-center gap-2">
                <Mail size={20} className="text-romance-red" />
                {editing ? 'Editar pergunta' : 'Nova pergunta'}
              </h3>
              <form onSubmit={save} className="space-y-4">
                <div>
                  <label className="block text-sm font-romance text-romance-white/80 mb-2">Pergunta</label>
                  <input
                    type="text"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-romance-black/30 border border-romance-red/30 text-white font-romance focus:outline-none focus:border-romance-red"
                    placeholder="Ex: Onde nos conhecemos?"
                  />
                </div>
                <div className="space-y-3">
                  <label className="block text-sm font-romance text-romance-white/80 mb-2">Resposta correta</label>
                  <input
                    type="text"
                    value={ans}
                    onChange={(e) => setAns(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-romance-black/30 border border-romance-red/30 text-white font-romance focus:outline-none focus:border-romance-red"
                    placeholder="A resposta que ela deve digitar/escolher"
                  />
                  <p className="text-xs text-romance-muted/60">Não é exposta ao cliente.</p>
                </div>
                <div>
                  <label className="block text-sm font-romance text-romance-white/80 mb-2">Tipo</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as 'multiple' | 'text')}
                    className="w-full px-4 py-3 rounded-xl bg-romance-black/30 border border-romance-red/30 text-white font-romance focus:outline-none focus:border-romance-red"
                  >
                    <option value="multiple">Múltipla escolha</option>
                    <option value="text">Texto livre</option>
                  </select>
                </div>
                {type === 'multiple' && (
                  <div className="space-y-3">
                    <label className="block text-sm font-romance text-romance-white/80 mb-2">Alternativas</label>
                    {optionsArr.map((opt, i) => (
                      <div key={i} className="flex gap-2">
                        <input
                          value={opt}
                          onChange={(e) => {
                            const next = [...optionsArr];
                            next[i] = e.target.value;
                            setOptions(next);
                          }}
                          className="flex-1 px-4 py-3 rounded-xl bg-romance-black/30 border border-romance-red/30 text-white font-romance focus:outline-none focus:border-romance-red"
                          placeholder={`Opção ${i + 1}`}
                        />
                        <button
                          type="button"
                          onClick={() => removeOption(i)}
                          disabled={optionsArr.length === 1}
                          className="p-3 rounded-xl bg-romance-red/10 text-romance-red hover:bg-romance-red/20 transition-colors"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddOption}
                      className="w-full py-3 rounded-xl border-2 border-dashed border-romance-red/40 text-romance-red font-romance text-sm hover:bg-romance-red/10 transition-colors"
                    >
                      + Adicionar alternativa
                    </button>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-romance text-romance-white/80 mb-2">Ordem</label>
                  <input
                    type="number"
                    value={String(order)}
                    onChange={(e) => setOrder(parseInt(e.target.value, 10) || 1)}
                    className="w-full px-4 py-3 rounded-xl bg-romance-black/30 border border-romance-red/30 text-white font-romance focus:outline-none focus:border-romance-red"
                  />
                </div>
                <Button type="submit" className="w-full">
                  {editing ? 'Salvar alterações' : 'Cadastrar pergunta'}
                </Button>
                {editing && (
                  <Button variant="outline" type="button" onClick={() => setEditing(null)} className="w-full mt-3">
                    Cancelar
                  </Button>
                )}
              </form>
            </motion.div>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 rounded-2xl border border-romance-red/30"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-romance font-bold text-romance-white">Perguntas cadastradas</h3>
                <span className="text-sm text-romance-muted font-romance">{questions.length} questão(s)</span>
              </div>
              {questions.length === 0 ? (
                <div className="text-center py-12 text-romance-muted/60 font-romance">
                  Nenhuma pergunta cadastrada ainda. Crie a primeira acima.
                </div>
              ) : (
                <div className="space-y-3">
                  {questions.map((question) => (
                    <div
                      key={question.id}
                      className="p-4 rounded-xl border border-romance-red/20 bg-romance-black/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-romance-white font-romance text-sm leading-tight">{question.question}</p>
                        <p className="text-xs text-romance-muted/60 mt-1">
                          Tipo: {question.type} • Ordem: {question.order} • ID: {question.id.slice(0, 6)}
                        </p>
                        {question.type === 'multiple' && question.options && (
                          <p className="text-xs text-romance-red/70 mt-1 font-romance">
                            Alternativas: {question.options.join(' | ')}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2 sm:flex-col w-full sm:w-auto">
                        <Button
                          variant="outline"
                          onClick={() => {
                            setEditing(question.id);
                            setQ(question.question);
                            setAns(question.correctAnswer ?? '');
                            setType(question.type);
                            setOrder(question.order);
                            setOptions(question.type === 'multiple' ? (question.options ?? []) : ['']);
                          }}
                          className="px-4 py-2 text-sm"
                        >
                          Editar
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => remove(question.id)}
                          className="px-4 py-2 text-sm text-romance-red hover:bg-romance-red/10"
                        >
                          Remover
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
