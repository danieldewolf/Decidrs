import { Metric } from '@/types/game';

export const INITIAL_METRICS: Record<string, Metric> = {
  capital: {
    id: 'capital',
    label: 'Capital',
    value: 50,
    color: '#3b82f6', // blue
  },
  morale: {
    id: 'morale',
    label: 'Morale',
    value: 50,
    color: '#10b981', // green
  },
  reputation: {
    id: 'reputation',
    label: 'Reputation',
    value: 50,
    color: '#8b5cf6', // purple
  },
  innovation: {
    id: 'innovation',
    label: 'Innovation',
    value: 50,
    color: '#f59e0b', // amber
  },
  efficiency: {
    id: 'efficiency',
    label: 'Efficiency',
    value: 50,
    color: '#ef4444', // red
  },
};

