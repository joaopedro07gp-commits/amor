import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface LockIconProps {
  unlocked?: boolean;
  size?: number;
}

export function LockIcon({ unlocked = false, size = 80 }: LockIconProps) {
  return (
    <motion.div
      initial={false}
      animate={{ rotate: unlocked ? 0 : 0 }}
      className="relative flex items-center justify-center"
    >
      {/* Cadeado */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={unlocked ? 'text-romance-red animate-pulse-slow' : 'text-romance-white'}
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
      {/* Brilho ao redor */}
      {unlocked && (
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg width={size + 20} height={size + 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-romance-red opacity-40">
            <circle cx="12" cy="12" r="13" />
            <Sparkles className="w-4 h-4 fill-current" />
          </svg>
        </motion.div>
      )}
      {/* Coracoes decorativos */}
      <div className="absolute top-1/2 left-[-14px] -translate-y-1/2">
        <Heart size={20} className={unlocked ? 'text-romance-red animate-heart-beat' : 'text-romance-red/40'} />
      </div>
      <div className="absolute top-1/2 right-[-14px] -translate-y-1/2">
        <Heart size={20} className={unlocked ? 'text-romance-red animate-heart-beat' : 'text-romance-red/40'} />
      </div>
    </motion.div>
  );
}
