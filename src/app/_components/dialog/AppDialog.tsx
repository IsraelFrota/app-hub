import { ReactNode } from 'react';
import { X } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogClose,
  DialogTitle,
  DialogHeader,
  DialogContent,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';

type DialogSize = 'sm' | 'md' | 'lg' | 'xl';

type AppDialogProps = {
  title: string;
  description: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  footer?: ReactNode;
  size?: DialogSize;
  contentClassName?: string;
};

const sizeMap: Record<DialogSize, string> = {
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-md',
  lg: 'sm:max-w-lg',
  xl: 'sm:max-w-2xl',
};

export function AppDialog({
  title,
  description,
  children,
  open,
  onOpenChange,
  footer,
  size = 'md',
  contentClassName,
}: AppDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className={cn(
          'flex max-h-[92dvh] flex-col gap-0 overflow-hidden rounded-3xl border-black/5 p-0 shadow-2xl motion-reduce:animate-none!',
          sizeMap[size],
          contentClassName
        )}
      >
        <DialogHeader className="shrink-0 flex-row items-start justify-between gap-4 pt-5 pr-3 pl-5 text-left sm:pt-6 sm:pr-4 sm:pl-6">
          <div className="space-y-1.5 pt-1.5">
            <DialogTitle className="text-2xl font-bold tracking-tight">
              {title}
            </DialogTitle>
            <DialogDescription className="text-[15px]">
              {description}
            </DialogDescription>
          </div>
          <DialogClose
            aria-label="Fechar"
            className="group flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors group-hover:bg-border group-hover:text-foreground">
              <X className="size-4" strokeWidth={2.5} />
            </span>
          </DialogClose>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6">
          {children}
        </div>

        {footer && (
          <DialogFooter className="shrink-0 px-5 pb-5 sm:px-6 sm:pb-6">
            {footer}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
