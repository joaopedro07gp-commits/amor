import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { Confetti } from '@/components/common/Confetti';
import { HeartBackground } from '@/components/common/HeartBackground';

export default function Final() {
  useEffect(() => {
    document.title = 'AAAAA, EU SABIA! ❤️';
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <HeartBackground count={26} />
      <Confetti count={200} />
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6 pt-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          <div className="glass-card p-8 md:p-14 rounded-3xl flex flex-col items-center justify-center border border-romance-red/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 -mx-4 -my-4 text-romance-red/10">
              <Heart size={64} />
            </div>
            <div className="absolute bottom-0 right-0 -mx-4 -my-4 text-romance-red/10">
              <Heart size={64} />
            </div>

            <div className="mb-8 flex items-center justify-center gap-2 animate-heart-beat">
              <Heart className="w-8 h-8 text-romance-red" />
              <Sparkles className="w-8 h-8 text-yellow-300" />
              <Heart className="w-8 h-8 text-romance-red" />
            </div>

            <h2 className="text-4xl md:text-5xl font-romance font-black text-romance-red mb-6 text-center leading-tight">
              AAAAA, EU SABIA! ❤️
            </h2>

            <div className="mb-10">
              <h3 className="text-xl font-romance font-semibold text-romance-white mb-4 text-center">Minha declaração para você</h3>
              <div className="p-6 rounded-2xl bg-romance-black/40 border border-romance-red/20 text-romance-white/90 font-romance text-lg leading-relaxed text-center max-w-md mx-auto italic">
                Você é a minha melhor decisão. Cada resposta deste jogo só provou o quanto você conhece
                meu coração. Que venham muitos capítulos ao meu lado.
              </div>
            </div>

            <div className="w-full mb-10">
              <h3 className="text-xl font-romance font-semibold text-romance-white mb-4 text-center">Nossas fotos</h3>
              <div className="grid grid-cols-2 gap-4 justify-center max-w-xs mx-auto">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-xl overflow-hidden border border-romance-red/30 bg-romance-black/30 relative group"
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-romance-red/40 group-hover:text-romance-red transition-colors">
                      <Heart size={24} className="group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a href="/" className="mt-6 inline-flex items-center gap-2 text-romance-red font-romance font-semibold hover:underline">
              Voltar ao início <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
