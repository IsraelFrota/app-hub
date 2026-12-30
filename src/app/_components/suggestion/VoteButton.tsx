'use client';

import { ThumbsUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type VoteButtonProps = {
  voteCount: number;
  hasVoted: boolean;
  onVote: () => void;
};

export function VoteButton({ voteCount, hasVoted, onVote }: VoteButtonProps) {
  const votes = voteCount === 1 ? '1 voto' : `${voteCount} votos`;

  return (
    <motion.button
      type="button"
      onClick={onVote}
      // aria-disabled mantém o foco do teclado no botão depois do voto.
      aria-disabled={hasVoted}
      aria-label={hasVoted ? `Você já votou, ${votes}` : `Votar, ${votes}`}
      title={hasVoted ? 'Você já votou' : 'Votar'}
      whileTap={hasVoted ? undefined : { scale: 0.95 }}
      className={cn(
        'flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold tabular-nums outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50',
        hasVoted
          ? 'cursor-default bg-primary text-primary-foreground'
          : 'cursor-pointer bg-muted text-foreground hover:bg-border'
      )}
    >
      <ThumbsUp className={cn('size-4', hasVoted && 'fill-current')} />
      <motion.span
        key={voteCount}
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
      >
        {voteCount}
      </motion.span>
    </motion.button>
  );
}
