'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Loader2, MessageSquare, X } from 'lucide-react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';

import {
  Dialog,
  DialogClose,
  DialogTitle,
  DialogHeader,
  DialogContent,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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
  // Um rascunho por sugestão: fechar o modal não descarta o que foi digitado.
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const suggestionId = suggestion?._id ?? '';
  const commentText = drafts[suggestionId] ?? '';
  const reduceMotion = useReducedMotion();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollToNewComment = useRef(false);
  const commentCount = suggestion?.comments.length ?? 0;

  useEffect(() => {
    if (!scrollToNewComment.current) return;
    scrollToNewComment.current = false;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [commentCount, reduceMotion]);

  function setDraft(id: string, text: string) {
    setDrafts((prev) => ({ ...prev, [id]: text }));
  }

  async function handleSubmit() {
    if (!commentText.trim() || !suggestion || isSubmitting) return;

    setIsSubmitting(true);
    scrollToNewComment.current = true;
    try {
      const added = await onAddComment(suggestion._id, commentText, author);
      if (added) {
        setDraft(suggestion._id, '');
        textareaRef.current?.focus();
      } else {
        scrollToNewComment.current = false;
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex h-[92dvh] flex-col gap-0 overflow-hidden rounded-2xl border-black/5 p-0 shadow-2xl motion-reduce:animate-none! sm:h-auto sm:max-h-[90dvh] sm:max-w-[calc(100%-2rem)] sm:rounded-3xl lg:max-w-5xl dark:border-white/10"
        onOpenAutoFocus={(e) => {
          // Foca a área de leitura, evitando abrir o teclado no celular.
          e.preventDefault();
          scrollRef.current?.focus();
        }}
      >
        {suggestion && (
          <MotionConfig reducedMotion="user">
            <div
              ref={scrollRef}
              tabIndex={0}
              role="region"
              aria-label="Sugestão e comentários"
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none [scrollbar-color:var(--ring)_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring/50"
            >
              <DialogHeader className="sticky top-0 z-10 flex-row items-center justify-between gap-4 border-b border-border/60 bg-background/80 py-3 pr-3 pl-5 text-left backdrop-blur-xl sm:pr-5 sm:pl-10">
                <div className="space-y-1">
                  <DialogTitle className="text-xl tracking-tight">
                    Comentários
                  </DialogTitle>
                  <DialogDescription>
                    {commentCount === 1
                      ? '1 comentário'
                      : `${commentCount} comentários`}
                  </DialogDescription>
                </div>
                <DialogClose
                  aria-label="Fechar"
                  className="group flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors group-hover:bg-border group-hover:text-foreground">
                    <X className="size-4" strokeWidth={2.5} />
                  </span>
                </DialogClose>
              </DialogHeader>

              <div className="px-5 pt-6 pb-8 sm:px-10">
                <section
                  aria-label="Sugestão original"
                  className="rounded-2xl bg-muted/70 p-5 sm:p-6"
                >
                  <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <Badge variant="outline" className="rounded-full bg-background">
                      {suggestion.type === 'suggestion' ? 'Sugestão' : 'Feedback'}
                    </Badge>
                    <span className="min-w-0 text-sm font-semibold wrap-anywhere">
                      {suggestion.name || 'Anônimo'}
                    </span>
                    <time
                      dateTime={suggestion.date}
                      title={getFullDate(suggestion.date)}
                      className="text-sm text-muted-foreground"
                    >
                      {getRelativeTime(suggestion.date)}
                    </time>
                  </div>
                  <p className="text-[17px] leading-relaxed whitespace-pre-wrap wrap-anywhere">
                    {suggestion.text}
                  </p>
                </section>

                {commentCount === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-1 py-16 text-center">
                    <MessageSquare
                      className="mb-3 size-10 text-muted-foreground/60"
                      strokeWidth={1.5}
                    />
                    <p className="text-[17px] font-semibold">
                      Nenhum comentário ainda
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Seja o primeiro a comentar!
                    </p>
                  </div>
                ) : (
                  <ul className="mt-2">
                    {suggestion.comments.map((comment, index) => (
                      <motion.li
                        key={comment._id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          type: 'spring',
                          bounce: 0,
                          duration: 0.4,
                          delay: Math.min(index * 0.04, 0.2),
                        }}
                        className="group/item flex gap-3 sm:gap-4"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-6 flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground sm:size-10"
                        >
                          {getInitial(comment.author || '')}
                        </span>
                        {/* A divisória acompanha o texto, não o avatar. */}
                        <div className="min-w-0 flex-1 border-b border-border/70 py-6 group-last/item:border-b-0 group-last/item:pb-0">
                          <div className="mb-1.5 flex flex-wrap items-baseline gap-x-2">
                            <span className="min-w-0 text-[15px] font-semibold wrap-anywhere">
                              {comment.author || 'Anônimo'}
                            </span>
                            <time
                              dateTime={comment.date}
                              title={getFullDate(comment.date)}
                              className="text-sm text-muted-foreground"
                            >
                              {getRelativeTime(comment.date)}
                            </time>
                          </div>
                          <p className="text-[17px] leading-relaxed whitespace-pre-wrap wrap-anywhere">
                            {comment.text}
                          </p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="shrink-0 border-t border-border/60 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-10 sm:py-5"
            >
              <div className="rounded-2xl border bg-muted/40 transition-shadow focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/30">
                <textarea
                  ref={textareaRef}
                  value={commentText}
                  onChange={(e) => setDraft(suggestion._id, e.target.value)}
                  placeholder="Escreva seu comentário..."
                  aria-label="Comentário"
                  className="block field-sizing-content max-h-[25dvh] min-h-16 w-full resize-none bg-transparent px-4 pt-3 pb-1 text-[17px] leading-normal outline-none placeholder:text-muted-foreground"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                      e.preventDefault();
                      handleSubmit();
                    }
                  }}
                />
                <div className="flex items-center gap-3 pr-1.5 pb-1.5 pl-4">
                  <input
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Seu nome (opcional)"
                    aria-label="Seu nome (opcional)"
                    autoComplete="name"
                    className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
                  />
                  <span className="hidden text-xs text-muted-foreground sm:inline">
                    Ctrl + Enter para enviar
                  </span>
                  <Button
                    type="submit"
                    size="icon"
                    aria-label="Enviar comentário"
                    disabled={!commentText.trim() || isSubmitting}
                    className="size-11 rounded-full transition active:scale-95 motion-reduce:active:scale-100"
                  >
                    {isSubmitting ? (
                      <Loader2 className="size-5 animate-spin" />
                    ) : (
                      <ArrowUp className="size-5" strokeWidth={2.5} />
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </MotionConfig>
        )}
      </DialogContent>
    </Dialog>
  );
}
