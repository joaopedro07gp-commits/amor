import { useState, useEffect } from 'react';

interface ProgressBarProps {
  value: number;
  max: number;
}

export function ProgressBar({ value, max }: ProgressBarProps) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    setAnimated(value);
  }, [value]);

  const percent = max ? Math.round((animated / max) * 100) : 0;

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-1 text-xs font-romance text-romance-muted uppercase tracking-widest">
        <span>Etapa {Math.min(animated + 1, max)} de {max}</span>
        <span>{percent}%</span>
      </div>
      <div className="w-full h-2 bg-romance-red/10 rounded-full overflow-hidden border border-romance-red/20">
        <div
          className="h-full bg-romance-red rounded-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(220,38,38,0.6)]"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
