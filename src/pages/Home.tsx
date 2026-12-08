import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { HeartBackground } from '@/components/common/HeartBackground';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <HeartBackground count={20} />
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <Heart className="w-10 h-10 text-romance-red animate-heart-beat mb-4" />
          <h1 className="text-4xl md:text-6xl font-romance font-bold text-romance-red leading-tight mb-6">
            Nossa História ❤️
          </h1>
          <p className="text-xl md:text-2xl text-romance-white/90 font-romance light leading-relaxed max-w-2xl mx-auto">
            Preparei uma surpresa especial para você. Mas antes, quero saber se você realmente conhece a nossa história...
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Button
            variant="primary"
            className="px-12 py-5 text-xl"
            onClick={() => { window.location.href = '/quiz'; }}
          >
            Começar <ArrowRight size={24} className="ml-2" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
