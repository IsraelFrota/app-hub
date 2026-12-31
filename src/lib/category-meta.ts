import { AppCategory } from '@/lib/link';

export const categoryMeta: Record<
  AppCategory,
  { label: string; badgeClass: string }
> = {
  auditoria: {
    label: 'Comitê 5S',
    badgeClass: 'bg-blue-100 text-blue-800',
  },
  rh: {
    label: 'RH',
    badgeClass: 'bg-emerald-100 text-emerald-800',
  },
  dp: {
    label: 'DP',
    badgeClass: 'bg-purple-100 text-purple-800',
  },
  infra: {
    label: 'Infra',
    badgeClass: 'bg-orange-100 text-orange-800',
  },
  utilidades: {
    label: 'Utilidades',
    badgeClass: 'bg-gray-100 text-gray-800',
  },
};
