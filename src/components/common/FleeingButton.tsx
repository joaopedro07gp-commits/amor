import { useRef, useEffect, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface FleeingButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
}

export function FleeingButton({ onClick, label = 'NÃO', className }: FleeingButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const moveAway = useCallback((clientX: number, clientY: number) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = cx - clientX;
    const dy = cy - clientY;
    const dist = Math.hypot(dx, dy) || 1;
    const force = Math.min(120 / dist, 140);
    const nx = (dx / dist) * force;
    const ny = (dy / dist) * force;

    setPos((cur) => {
      const nx2 = Math.max(0, Math.min(window.innerWidth - rect.width, cur.x + nx));
      const ny2 = Math.max(0, Math.min(window.innerHeight - rect.height, cur.y + ny));
      return { x: nx2, y: ny2 };
    });
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => moveAway(e.clientX, e.clientY),
    [moveAway]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      const t = e.touches[0];
      moveAway(t.clientX, t.clientY);
    },
    [moveAway]
  );

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [handleMouseMove, handleTouchMove]);

  return (
    <motion.button
      ref={ref}
      style={{ position: 'fixed', left: pos.x, top: pos.y }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`rounded-full px-8 py-3 font-romance font-bold text-lg border transition-transform duration-150 outline-none active:scale-95 ${className}`}
    >
      <span className="flex items-center gap-2">{label} <X size={18} className="text-romance-red" /></span>
    </motion.button>
  );
}
