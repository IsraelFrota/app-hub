import { Suspense } from 'react';
import { SuggestionClient } from './SuggestionClient';
import { getSuggestionsService } from '@/services/suggestion.service';

function SuggestionsSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Carregando sugestões"
      className="min-h-screen bg-[#f5f5f7] pb-16 dark:bg-background"
    >
      <div className="mx-auto w-full max-w-6xl animate-pulse px-4 motion-reduce:animate-none sm:px-8">
        <div className="pt-17 pb-4 sm:pt-21">
          <div className="h-9 w-72 max-w-full rounded-lg bg-border/70 sm:h-10 sm:w-96" />
          <div className="mt-3 h-6 w-full max-w-lg rounded-lg bg-border/70" />
        </div>
        <div className="my-3 h-11 rounded-full bg-border/70" />
        <div className="my-3 h-5 w-28 rounded-lg bg-border/70" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 rounded-3xl bg-card" />
          ))}
        </div>
      </div>
    </main>
  );
}

async function SuggestionData() {
  const data = await getSuggestionsService();
  const suggestions = JSON.parse(JSON.stringify(data));
  return <SuggestionClient initialSuggestions={suggestions} />;
}

export default async function SuggestionPage() {
  return (
    <Suspense fallback={<SuggestionsSkeleton />}>
      <SuggestionData />
    </Suspense>
  );
}
