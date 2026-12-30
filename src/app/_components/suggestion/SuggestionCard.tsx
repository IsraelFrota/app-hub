'use client';

import { MessageSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { VoteButton } from './VoteButton';

type Comment = {
  _id: string;
  author: string;
  text: string;
  date: string;
};

type SuggestionData = {
  _id: string;
  date: string;
  name: string;
  text: string;
  type: 'suggestion' | 'feedback';
  vote: number;
  comments: Comment[];
};

type SuggestionCardProps = {
  suggestion: SuggestionData;
  hasVoted: boolean;
  onVote: (id: string) => void;
  onOpenComments: (suggestion: SuggestionData) => void;
};

function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'agora';
  if (diffMins < 60) return `há ${diffMins}min`;
  if (diffHours < 24) return `há ${diffHours}h`;
  if (diffDays < 7) return `há ${diffDays}d`;
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

export function SuggestionCard({
  suggestion,
  hasVoted,
  onVote,
  onOpenComments,
}: SuggestionCardProps) {
  const author = suggestion.name?.trim() || 'Anônimo';
  const commentCount = suggestion.comments.length;
  const commentLabel =
    commentCount === 1 ? '1 comentário' : `${commentCount} comentários`;

  return (
    <article className="rounded-3xl border border-border/60 bg-card p-5 shadow-xs sm:p-7">
      <header className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground"
        >
          {author.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold wrap-anywhere first-letter:uppercase">{author}</p>
          {/* O texto depende do relógio e do fuso, que diferem no servidor. */}
          <time
            dateTime={suggestion.date}
            suppressHydrationWarning
            className="text-sm text-muted-foreground"
          >
            {getRelativeTime(suggestion.date)}
          </time>
        </div>
        <Badge
          variant={suggestion.type === 'suggestion' ? 'outline' : 'secondary'}
          className="self-start"
        >
          {suggestion.type === 'suggestion' ? 'Sugestão' : 'Feedback'}
        </Badge>
      </header>

      <p className="mt-4 text-[17px] leading-relaxed whitespace-pre-wrap wrap-anywhere">
        {suggestion.text}
      </p>

      <footer className="mt-5 flex items-center gap-2">
        <VoteButton
          voteCount={suggestion.vote}
          hasVoted={hasVoted}
          onVote={() => onVote(suggestion._id)}
        />
        <button
          type="button"
          onClick={() => onOpenComments(suggestion)}
          className="flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <MessageSquare className="size-4" />
          {commentCount === 0 ? 'Comentar' : commentLabel}
        </button>
      </footer>
    </article>
  );
}
