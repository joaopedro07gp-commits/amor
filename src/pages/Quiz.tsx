import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useQuiz } from '@/hooks/useQuiz';
import { HeartBackground } from '@/components/common/HeartBackground';
import { useAuth } from '@/contexts/AuthContext';

interface AnswerOption {
  label: string;
  value: string;
}

export default function Quiz() {
  const { signInAnon, user } = useAuth();
  const { questions, progress, loading, validating, submitAnswer, advance, finishQuiz } = useQuiz();
  const [selected, setSelected] = useState<string>('');
  const [textAnswer, setTextAnswer] = useState('');
  const [showError, setShowError] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);

  useEffect(() => {
    if (!user) {
      signInAnon();
    }
  }, [user, signInAnon]);

  useEffect(() => {
    if (progress) setQuestionIndex(progress.currentQuestionIndex);
    if (progress?.answers) {
      const cur = questions[questionIndex];
      setSelected(cur ? (progress.answers[cur.id] ?? '') : '');
    }
  }, [progress, questions, questionIndex]);

  const current = questions[questionIndex];
  const total = questions.length;

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-romance-black">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-romance-red border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-romance-white/70 font-romance">Preparando o quiz...</p>
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-romance-black text-center px-6">
        <HeartBackground count={24} />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 glass-card p-10 md:p-16 rounded-3xl max-w-md w-full border border-romance-red/30"
        >
          <div className="w-16 h-16 bg-romance-red/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse-slow">
            <Heart className="w-8 h-8 text-romance-red" />
          </div>
          <h2 className="text-3xl font-romance font-bold text-romance-red mb-6">Você acertou tudo! ❤️</h2>
          <p className="text-romance-white/90 text-lg mb-10 leading-relaxed">
            Agora aguarde a liberação do seu pedido. Volte em breve para descobrir a surpresa.
          </p>
          <Button variant="outline" onClick={() => finishQuiz()} className="w-full">
            Finalizar etapas
          </Button>
        </motion.div>
      </div>
    );
  }

  const isMultiple = current.type === 'multiple';
  const options: AnswerOption[] = (current.options?.map((o) => ({ label: o, value: o })) ?? []);

  const handleSelect = (value: string) => {
    setSelected(value);
    setShowError(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const answer = isMultiple ? selected : textAnswer.trim();
    if (!answer) {
      setShowError(true);
      return;
    }
    const correct = await submitAnswer(current.id, answer);
    if (correct) {
      setShowError(false);
      const next = questionIndex + 1;
      if (next >= total) {
        await finishQuiz();
      } else {
        await advance(next);
        setQuestionIndex(next);
        setSelected('');
        setTextAnswer('');
      }
    } else {
      setShowError(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <HeartBackground count={20} />
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6 pt-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <ProgressBar value={questionIndex} max={Math.max(total - 1, 0)} />

          <div className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden border border-romance-red/30">
            <h2 className="text-3xl md:text-4xl font-romance font-bold text-romance-red mb-8 text-center">
              Pergunta {questionIndex + 1} de {total}
            </h2>
            <p className="text-xl text-romance-white/90 font-romance mb-10 text-center leading-relaxed">
              {current.question}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isMultiple ? (
                options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelect(opt.value)}
                    className={`w-full py-4 px-6 rounded-2xl border transition-all duration-300 text-left font-romance text-lg ${
                      selected === opt.value
                        ? 'bg-romance-red border-romance-red text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]'
                        : 'bg-romance-black/20 border-romance-red/30 text-romance-white/80 hover:bg-romance-red/10 hover:border-romance-red/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))
              ) : (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={textAnswer}
                    onChange={(e) => setTextAnswer(e.target.value)}
                    className="w-full px-5 py-4 rounded-xl bg-romance-black/30 border border-romance-red/30 text-white font-romance text-lg focus:outline-none focus:border-romance-red focus:ring-1 focus:ring-romance-red transition-all placeholder-romance-muted/60"
                    placeholder="Digite sua resposta..."
                    disabled={validating}
                  />
                </div>
              )}

              {showError && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-romance-red/10 border border-romance-red/30 text-romance-red text-sm font-romance animate-shake">
                  <RefreshCw size={16} /> Que pena, não foi dessa vez. Tente novamente, meu amor.
                </div>
              )}

              <button
                type="submit"
                disabled={!selected && !textAnswer.trim() || validating}
                className="btn-primary w-full mt-2"
              >
                {validating ? 'Validando...' : isMultiple ? 'Responder' : 'Enviar resposta'} <ArrowRight size={20} className="ml-2" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
