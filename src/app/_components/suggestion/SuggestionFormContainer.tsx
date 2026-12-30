'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { toast } from 'sonner';
import { X } from 'lucide-react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { SuggestionFormView } from '@/app/_components/suggestion/SuggestionFormView';

import {
  suggestionSchema,
  type SuggestionForm,
} from '@/lib/schemas/suggestion.schema';

type SuggestionFormContainerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

// O formulário vive fora do Dialog: fechar o modal não descarta o rascunho.
export function SuggestionFormContainer({
  open,
  onOpenChange,
}: SuggestionFormContainerProps) {
  const [loading, setLoading] = useState(false);

  const suggestionForm = useForm<SuggestionForm>({
    resolver: zodResolver(suggestionSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      text: '',
      type: 'suggestion',
      vote: 0,
    }
  });

  async function onSubmit(values: SuggestionForm) {
    setLoading(true);
    try {
      const response = await fetch('/api/suggestion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: values.name,
          text: values.text,
          type: values.type,
          vote: 0,
        }),
      });

      if (!response.ok) {
        toast.error('Erro ao registrar. Tente novamente.');
        return;
      }

      suggestionForm.reset();
      onOpenChange(false);
      toast.success('Enviado com sucesso! Obrigado pela sua contribuição.');
    } catch (error) {
      console.error(error);
      toast.error('Erro de conexão. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[92dvh] flex-col gap-0 overflow-hidden rounded-3xl border-black/5 p-0 shadow-2xl motion-reduce:animate-none! sm:max-w-3xl dark:border-white/10"
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          suggestionForm.setFocus('text');
        }}
      >
        <DialogHeader className="shrink-0 flex-row items-start justify-between gap-4 pt-5 pr-3 pl-5 text-left sm:pt-7 sm:pr-6 sm:pl-8">
          <div className="space-y-1.5 pt-1.5">
            <DialogTitle className="text-2xl font-bold tracking-tight">
              Compartilhe sua ideia
            </DialogTitle>
            <DialogDescription className="text-[15px]">
              Conte o que podemos melhorar.
            </DialogDescription>
          </div>
          <DialogClose
            aria-label="Fechar"
            className="group flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors group-hover:bg-border group-hover:text-foreground">
              <X className="size-4" strokeWidth={2.5} />
            </span>
          </DialogClose>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pt-5 pb-5 sm:px-8 sm:pt-6 sm:pb-8">
          <SuggestionFormView
            loading={loading}
            onSubmit={onSubmit}
            suggestionForm={suggestionForm}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
