'use client';

import { useEffect, useRef, useState } from 'react';
import { Calendar, Loader2, MessageSquare, Send } from 'lucide-react';
import { motion } from 'framer-motion';

import {
  Dialog,
  DialogTitle,
  DialogHeader,
  DialogContent,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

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

type CommentDialogProps = {
  suggestion: SuggestionData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddComment: (id: string, text: string, author: string) => Promise<boolean>;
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

function getFullDate(dateString: string): string {
  return new Date(dateString).toLocaleString('pt-BR', {
    dateStyle: 'long',
    timeStyle: 'short',
  });
}

function getInitial(name: string): string {
  return (name.trim() || 'Anônimo').charAt(0).toUpperCase();
}

export function CommentDialog({
  suggestion,
  open,
  onOpenChange,
  onAddComment,
}: CommentDialogProps) {
  const [author, setAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollToNewComment = useRef(false);
  const commentCount = suggestion?.comments.length ?? 0;

  useEffect(() => {
    if (!scrollToNewComment.current) return;
    scrollToNewComment.current = false;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [commentCount]);

  async function handleSubmit() {
    if (!commentText.trim() || !suggestion || isSubmitting) return;

    setIsSubmitting(true);
    scrollToNewComment.current = true;
    try {
      const added = await onAddComment(suggestion._id, commentText, author);
      if (added) {
        setCommentText('');
      } else {
        scrollToNewComment.current = false;
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleClose() {
    setAuthor('');
    setCommentText('');
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="flex h-[90dvh] flex-col gap-0 overflow-hidden p-0 sm:h-auto sm:max-h-[90dvh] sm:max-w-[calc(100%-2rem)] lg:max-w-4xl"
        onOpenAutoFocus={(e) => {
          // Foca a área de leitura, evitando abrir o teclado no celular.
          e.preventDefault();
          scrollRef.current?.focus();
        }}
      >
        <DialogHeader className="shrink-0 border-b px-4 py-4 pr-12 text-left sm:px-6 sm:pr-12">
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Comentários
          </DialogTitle>
          <DialogDescription>
            {commentCount === 1 ? '1 comentário' : `${commentCount} comentários`}
          </DialogDescription>
        </DialogHeader>

        {suggestion && (
          <>
            <div
              ref={scrollRef}
              tabIndex={0}
              role="region"
              aria-label="Sugestão e comentários"
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50 sm:px-6"
            >
              <div className="rounded-lg bg-muted p-4">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge
                    variant={suggestion.type === 'suggestion' ? 'default' : 'outline'}
                    className="text-xs"
                  >
                    {suggestion.type === 'suggestion' ? 'Sugestão' : 'Feedback'}
                  </Badge>
                  <span className="min-w-0 text-sm font-medium wrap-anywhere">
                    {suggestion.name || 'Anônimo'}
                  </span>
                  <time
                    dateTime={suggestion.date}
                    title={getFullDate(suggestion.date)}
                    className="flex items-center gap-1 text-xs text-muted-foreground"
                  >
                    <Calendar className="w-3 h-3" />
                    {getRelativeTime(suggestion.date)}
                  </time>
                </div>
                <p className="text-base leading-relaxed text-foreground/90 whitespace-pre-wrap wrap-anywhere">
                  {suggestion.text}
                </p>
              </div>

              {commentCount === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                  <MessageSquare className="w-8 h-8 mb-2 opacity-50" />
                  <p className="text-sm">Nenhum comentário ainda</p>
                  <p className="text-xs">Seja o primeiro a comentar!</p>
                </div>
              ) : (
                <ul className="mt-2 divide-y">
                  {suggestion.comments.map((comment, index) => (
                    <motion.li
                      key={comment._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: Math.min(index * 0.05, 0.3) }}
                      className="py-5 last:pb-0"
                    >
                      <div className="mb-2 flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground"
                        >
                          {getInitial(comment.author || '')}
                        </span>
                        <span className="min-w-0 text-sm font-medium wrap-anywhere">
                          {comment.author || 'Anônimo'}
                        </span>
                        <time
                          dateTime={comment.date}
                          title={getFullDate(comment.date)}
                          className="shrink-0 text-xs text-muted-foreground"
                        >
                          {getRelativeTime(comment.date)}
                        </time>
                      </div>
                      <p className="text-base leading-relaxed text-foreground/90 whitespace-pre-wrap wrap-anywhere sm:pl-[42px]">
                        {comment.text}
                      </p>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            <div className="shrink-0 space-y-2 border-t px-4 py-4 sm:px-6">
              <Textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Escreva seu comentário..."
                aria-label="Comentário"
                className="min-h-[72px] max-h-[25dvh] resize-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                    handleSubmit();
                  }
                }}
              />
              <div className="flex items-center gap-2">
                <Input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Seu nome (opcional)"
                  aria-label="Seu nome (opcional)"
                  className="min-w-0 flex-1 sm:max-w-64"
                />
                <span className="ml-auto hidden text-xs text-muted-foreground sm:inline">
                  Ctrl + Enter para enviar
                </span>
                <Button
                  onClick={handleSubmit}
                  disabled={!commentText.trim() || isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Comentar
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
