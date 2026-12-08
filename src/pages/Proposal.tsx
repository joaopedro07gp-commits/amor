import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FleeingButton } from '@/components/common/FleeingButton';
import { HeartBackground } from '@/components/common/HeartBackground';

export default function Proposal() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <HeartBackground count={24} />
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6 pt-4 pb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="glass-card p-10 md:p-18 rounded-3xl flex flex-col items-center justify-center border border-romance-red/30">
            <div className="relative mb-12">
              <Heart className="w-24 h-24 text-romance-red animate-heart-beat mx-auto" />
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-romance-red rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.6)] animate-pulse-slow">
                <Heart className="w-5 h-5 text-white" />
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-romance font-black text-romance-red mb-8 text-center leading-tight">
              QUER NAMORAR COMIGO?
            </h2>
            <p className="text-lg text-romance-white/90 font-romance mb-12 text-center leading-relaxed">
              Depois de percorrer nossa história, chegou a hora da última resposta.
            </p>

            <div className="grid grid-cols-2 gap-6 w-full">
              <Button
                variant="primary"
                className="px-10 py-5 text-xl font-black"
                onClick={() => navigate('/final')}
              >
                SIM ❤️ <ArrowRight size={22} className="ml-2" />
              </Button>
              <FleeingButton
                onClick={() => {}}
                label="NÃO"
                className="px-10 py-5 text-xl font-black border-2 border-romance-red bg-romance-black text-romance-red hover:bg-romance-red/10"
              />
            </div>

            <div className="mt-10">
              <p className="text-xs text-romance-muted/60 font-romance uppercase tracking-widest">
                O botão "Não" não quer ser encontrado...
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
