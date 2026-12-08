import { ConfettiCanvas } from './ConfettiCanvas';

export function Confetti({ count = 150 }: { count?: number }) {
  return <ConfettiCanvas count={count} />;
}
