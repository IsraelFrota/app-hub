'use client';

import { ArrowUpDown, Search, X } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export type FilterType = 'all' | 'suggestion' | 'feedback';
export type SortType = 'recent' | 'votes' | 'comments';

type SuggestionFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filterType: FilterType;
  onFilterTypeChange: (type: FilterType) => void;
  sortType: SortType;
  onSortTypeChange: (type: SortType) => void;
  counts: Record<FilterType, number>;
};

const filterOptions: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'suggestion', label: 'Sugestões' },
  { value: 'feedback', label: 'Feedbacks' },
];

const sortOptions: { value: SortType; label: string }[] = [
  { value: 'recent', label: 'Mais recentes' },
  { value: 'votes', label: 'Mais votados' },
  { value: 'comments', label: 'Mais comentados' },
];

export function SuggestionFilters({
  search,
  onSearchChange,
  filterType,
  onFilterTypeChange,
  sortType,
  onSortTypeChange,
  counts,
}: SuggestionFiltersProps) {
  // Visitantes só recebem sugestões; sem os dois tipos, o filtro não ajuda.
  const showTypeFilter = counts.suggestion > 0 && counts.feedback > 0;

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="flex min-w-0 flex-1 gap-2">
        <div className="relative min-w-0 flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            placeholder="Buscar"
            aria-label="Buscar por texto ou nome"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-11 w-full rounded-full border bg-card pr-11 pl-11 text-base outline-none transition-shadow placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
          />
          {search && (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => onSearchChange('')}
              className="absolute top-0 right-0 flex size-11 items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <Select
          value={sortType}
          onValueChange={(value) => onSortTypeChange(value as SortType)}
        >
          <SelectTrigger
            aria-label="Ordenar"
            className="rounded-full bg-card px-4 shadow-none data-[size=default]:h-11"
          >
            <ArrowUpDown className="size-4" />
            <span className="hidden sm:inline">
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent position="popper" align="end" className="rounded-xl">
            {sortOptions.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                className="rounded-lg py-2.5"
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {showTypeFilter && (
        <div
          role="group"
          aria-label="Filtrar por tipo"
          className="flex rounded-full bg-border/60 p-1"
        >
          {filterOptions.map((option) => {
            const isActive = filterType === option.value;

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterTypeChange(option.value)}
                className={cn(
                  'flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:px-4',
                  isActive
                    ? 'bg-card text-foreground shadow-sm dark:bg-white/15'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {option.label}
                <span className="text-xs text-muted-foreground tabular-nums">
                  {counts[option.value]}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
