'use client';

import { Advisor } from '@/types/game';
import { 
  DollarSign, 
  Users, 
  Target, 
  Megaphone,
  Briefcase 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdvisorChipProps {
  advisor: Advisor;
  isActive: boolean;
  onClick?: () => void;
}

const roleIcons: Record<string, typeof DollarSign> = {
  Finance: DollarSign,
  HR: Users,
  Sales: Target,
  Marketing: Megaphone,
};

export default function AdvisorChip({ 
  advisor, 
  isActive, 
  onClick 
}: AdvisorChipProps) {
  const Icon = roleIcons[advisor.role] || Briefcase;

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center justify-center gap-1 p-3 rounded-full transition-all duration-200',
        'min-w-[80px] h-[80px] border-2',
        isActive
          ? 'ring-2 ring-amber-400 bg-amber-100 text-amber-900 border-amber-300 shadow-lg scale-105'
          : 'grayscale opacity-70 hover:grayscale-0 hover:opacity-100 bg-white/10 border-white/20 text-slate-300 hover:text-white'
      )}
      aria-label={`${advisor.name} - ${advisor.role}`}
    >
      <Icon className="w-6 h-6" />
      <span className="text-xs font-medium text-center">{advisor.role}</span>
    </button>
  );
}
