'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { MotionConfig } from 'framer-motion';
import { ChevronLeft, Inbox, SearchX } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { SuggestionCard } from '@/app/_components/suggestion/SuggestionCard';
import {
  SuggestionFilters,
  FilterType,
  SortType,
} from '@/app/_components/suggestion/SuggestionFilters';
import { CommentDialog } from '@/app/_components/suggestion/CommentDialog';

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

type SuggestionClientProps = {
  initialSuggestions: SuggestionData[];
};

// Ignora maiúsculas e acentos: "sugestao" encontra "Sugestão".
function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

export function SuggestionClient({ initialSuggestions }: SuggestionClientProps) {
  const [suggestions, setSuggestions] = useState<SuggestionData[]>(initialSuggestions);
  const [selectedSuggestion, setSelectedSuggestion] = useState<SuggestionData | null>(null);
  const [votedSuggestions, setVotedSuggestions] = useState<string[]>([]);
  const pendingVotes = useRef(new Set<string>());
  const [hydrated, setHydrated] = useState(false);

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [sortType, setSortType] = useState<SortType>('recent');

  useEffect(() => {
    const voted = JSON.parse(localStorage.getItem('votedSuggestions') || '[]');
    setVotedSuggestions(voted);
    setHydrated(true);
  }, []);

  function hasVoted(id: string) {
    return votedSuggestions.includes(id);
  }

  function markAsVoted(id: string) {
    setVotedSuggestions((prev) => {
      const updated = [...prev, id];
      localStorage.setItem('votedSuggestions', JSON.stringify(updated));
      return updated;
    });
  }

  async function vote(id: string) {
    if (hasVoted(id) || pendingVotes.current.has(id)) return;
    pendingVotes.current.add(id);

    try {
      const response = await fetch('/api/suggestion', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        toast.error('Erro ao registrar voto');
        return;
      }

      setSuggestions((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, vote: item.vote + 1 } : item
        )
      );

      setSelectedSuggestion((prev) =>
        prev && prev._id === id ? { ...prev, vote: prev.vote + 1 } : prev
      );

      markAsVoted(id);
      toast.success('Voto computado com sucesso!');
    } catch {
      toast.error('Erro ao registrar voto');
    } finally {
      pendingVotes.current.delete(id);
    }
  }

  async function addComment(id: string, text: string, author: string): Promise<boolean> {
    if (!text.trim()) return false;

    try {
      const response = await fetch('/api/comment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ suggestionId: id, text, author }),
      });

      if (!response.ok) {
        toast.error('Erro ao adicionar comentário');
        return false;
      }

      const { comment } = await response.json();

      setSuggestions((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, comments: [...item.comments, comment] }
            : item
        )
      );

      setSelectedSuggestion((prev) =>
        prev && prev._id === id
          ? { ...prev, comments: [...prev.comments, comment] }
          : prev
      );

      toast.success('Comentário adicionado!');
      return true;
    } catch {
      toast.error('Erro ao adicionar comentário');
      return false;
    }
  }

  const filteredAndSorted = useMemo(() => {
    let result = [...suggestions];

    if (filterType !== 'all') {
      result = result.filter((s) => s.type === filterType);
    }

    if (search.trim()) {
      const normalizedSearch = normalize(search.trim());
      result = result.filter(
        (s) =>
          normalize(s.text).includes(normalizedSearch) ||
          (s.name && normalize(s.name).includes(normalizedSearch))
      );
    }

    switch (sortType) {
      case 'votes':
        result.sort((a, b) => b.vote - a.vote);
        break;
      case 'comments':
        result.sort((a, b) => b.comments.length - a.comments.length);
        break;
      case 'recent':
      default:
        result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    return result;
  }, [suggestions, filterType, search, sortType]);

  const counts = useMemo(() => ({
    all: suggestions.length,
    suggestion: suggestions.filter((s) => s.type === 'suggestion').length,
    feedback: suggestions.filter((s) => s.type === 'feedback').length,
  }), [suggestions]);

  const isFiltering = search.trim() !== '' || filterType !== 'all';
  const resultCount = filteredAndSorted.length;

  function clearFilters() {
    setSearch('');
    setFilterType('all');
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-16 dark:bg-background">
      <MotionConfig reducedMotion="user">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
          <header className="pt-4 pb-4 sm:pt-8">
            <Link
              href="/"
              className="-ml-2 inline-flex h-11 items-center gap-1 rounded-full pr-4 pl-2 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <ChevronLeft className="size-5" />
              AppHub
            </Link>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Feedbacks e Sugestões
            </h1>
            <p className="mt-2 text-[17px] text-muted-foreground">
              Vote nas ideias que fazem sentido para você e participe da conversa.
            </p>
          </header>

          <div className="sticky top-0 z-20 -mx-4 bg-[#f5f5f7]/80 px-4 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 dark:bg-background/80">
            <SuggestionFilters
              search={search}
              onSearchChange={setSearch}
              filterType={filterType}
              onFilterTypeChange={setFilterType}
              sortType={sortType}
              onSortTypeChange={setSortType}
              counts={counts}
            />
          </div>

          <p
            aria-live="polite"
            className="py-3 text-sm text-muted-foreground tabular-nums"
          >
            {isFiltering
              ? `${resultCount} de ${counts.all} resultados`
              : resultCount === 1
                ? '1 publicação'
                : `${resultCount} publicações`}
          </p>

          {resultCount === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-border/60 bg-card px-6 py-20 text-center">
              {isFiltering ? (
                <SearchX className="mb-4 size-10 text-muted-foreground/60" strokeWidth={1.5} />
              ) : (
                <Inbox className="mb-4 size-10 text-muted-foreground/60" strokeWidth={1.5} />
              )}
              <p className="text-lg font-semibold">
                {isFiltering ? 'Nenhum resultado' : 'Nenhuma sugestão ainda'}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {isFiltering
                  ? 'Tente outro termo ou remova os filtros.'
                  : 'Envie a primeira pela página inicial do AppHub.'}
              </p>
              {isFiltering && (
                <Button
                  variant="secondary"
                  onClick={clearFilters}
                  className="mt-5 h-11 rounded-full px-5"
                >
                  Limpar filtros
                </Button>
              )}
            </div>
          ) : (
            <ul className="space-y-4">
              {filteredAndSorted.map((suggestion) => (
                <li key={suggestion._id}>
                  <SuggestionCard
                    suggestion={suggestion}
                    hasVoted={hydrated && hasVoted(suggestion._id)}
                    onVote={vote}
                    onOpenComments={setSelectedSuggestion}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </MotionConfig>

      <CommentDialog
        suggestion={selectedSuggestion}
        open={!!selectedSuggestion}
        onOpenChange={(open) => {
          if (!open) setSelectedSuggestion(null);
        }}
        onAddComment={addComment}
      />
    </main>
  );
}
