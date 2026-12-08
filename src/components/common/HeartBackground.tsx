import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface HeartBackgroundProps {
  count?: number;
}

export function HeartBackground({ count = 18 }: HeartBackgroundProps) {
  const hearts = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((i) => (
        <motion.div
          key={i}
          initial={{ y: 100, opacity: 0, scale: 0.5 }}
          animate={{
            y: -100,
            opacity: [0, 0.5, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 5,
            repeatType: 'loop',
          }}
          className="absolute text-romance-red/10 select-none"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${16 + Math.random() * 40}px`,
          }}
        >
          <Heart size={32} />
        </motion.div>
      ))}
    </div>
  );
}
