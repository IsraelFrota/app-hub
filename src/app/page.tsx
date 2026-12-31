'use client';

import { useState } from 'react';

import {
  LogIn,
  MessageSquarePlus,
  Search,
  SearchX,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';

import { AppCard } from './_components/card/AppCard';
import { AppDialog } from './_components/dialog/AppDialog';
import { LoginFormContainer } from './_components/auth/LoginFormContainer';
import { SuggestionFormContainer } from './_components/suggestion/SuggestionFormContainer';
import { normalizeText } from '@/lib/utils';
import { groupMeta } from '@/lib/group-meta';

import {
  apps,
  App,
  AppCategory, 
} from "@/lib/link";

export default function Home() {
  const [search, setSearch] = useState('');
  
  const [isSuggestionDialogOpen, setIsSuggestionDialogOpen] = useState(false);
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);

  const normalizedSearch = normalizeText(search.trim());

  const categoryOrder: Record<AppCategory, number> = {
    utilidades: 1,
    auditoria: 2,
    infra: 3,
    rh: 4,
    dp: 5,
  };

  const filteredApps = apps
    .filter(app =>
      normalizeText(app.title).includes(normalizedSearch)
    )
    .sort((a, b) => {
      const groupDiff = a.group - b.group;

      if (groupDiff !== 0) return groupDiff;

      const categoryDiff =
      categoryOrder[a.category] - categoryOrder[b.category];

      if (categoryDiff !== 0) return categoryDiff;
      
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.title.localeCompare(b.title, 'pt-BR', { sensitivity: 'base' });
    });

  const groupedApps = filteredApps.reduce<Record<number, App[]>>(
    (acc, app) => {
      (acc[app.group] ??= []).push(app);
      return acc;
    },
    {}
  );

  const sortedGroups = Object.entries(groupedApps)
    .map(([group, groupApps]) => ({
      group: Number(group),
      groupApps,
    }))
    .sort((a, b) => a.group - b.group);

  return (
    <>
      <main className="min-h-screen bg-[#f5f5f7] pb-16 dark:bg-background">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
          <header className="flex items-start justify-between gap-4 pt-8 pb-4 sm:pt-14">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                AppHub
              </h1>
              <p className="mt-2 text-[17px] text-muted-foreground">
                Os sistemas e planilhas do escritório em um só lugar.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="ghost"
                onClick={() => setIsLoginDialogOpen(true)}
                aria-label="Entrar como gestão"
                className="size-11 rounded-full hover:bg-border/60 sm:w-auto sm:px-4"
              >
                <LogIn className="size-5" />
                <span className="hidden sm:inline">Entrar</span>
              </Button>
              <Button
                onClick={() => setIsSuggestionDialogOpen(true)}
                aria-label="Enviar sugestão"
                className="size-11 rounded-full sm:w-auto sm:px-5"
              >
                <MessageSquarePlus className="size-5" />
                <span className="hidden sm:inline">Enviar sugestão</span>
              </Button>
            </div>
          </header>

          <div className="material-bar sticky top-0 z-20 -mx-4 px-4 py-3 sm:-mx-8 sm:px-8">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                inputMode="search"
                enterKeyHint="search"
                placeholder="Buscar"
                aria-label="Buscar aplicativos"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 w-full rounded-full border bg-card px-11 text-base outline-none transition-shadow placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Limpar busca"
                  onClick={() => setSearch('')}
                  className="absolute top-0 right-0 flex size-11 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          </div>

          <p role="status" className="sr-only">
            {normalizedSearch &&
              (filteredApps.length === 1
                ? '1 aplicativo encontrado'
                : `${filteredApps.length} aplicativos encontrados`)}
          </p>

          {filteredApps.length > 0 ? (
            <div className="mt-5 space-y-10">
              {sortedGroups.map(({ group, groupApps }) => (
                <section key={group} aria-labelledby={`group-${group}`}>
                  <h2
                    id={`group-${group}`}
                    className="mb-4 text-xl font-semibold tracking-tight"
                  >
                    {groupMeta[group]?.label ?? `Grupo ${group}`}
                  </h2>

                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {groupApps.map((app) => (
                      <li key={app.id}>
                        <AppCard item={app} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center justify-center rounded-3xl border border-border/60 bg-card px-6 py-20 text-center">
              <SearchX
                aria-hidden="true"
                className="mb-4 size-10 text-muted-foreground"
                strokeWidth={1.5}
              />
              <p className="text-lg font-semibold">Nenhum aplicativo encontrado</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Confira a grafia ou tente outro termo.
              </p>
              <Button
                variant="secondary"
                onClick={() => setSearch('')}
                className="mt-5 h-11 rounded-full px-5"
              >
                Limpar busca
              </Button>
            </div>
          )}
        </div>
      </main>

      <AppDialog
        title="Acesso da gestão"
        description="Entre para ver também os feedbacks privados."
        open={isLoginDialogOpen}
        onOpenChange={setIsLoginDialogOpen}
      >
        <LoginFormContainer onSuccess={() => setIsLoginDialogOpen(false)} />
      </AppDialog>

      <SuggestionFormContainer
        open={isSuggestionDialogOpen}
        onOpenChange={setIsSuggestionDialogOpen}
      />
    </>
  );
}
