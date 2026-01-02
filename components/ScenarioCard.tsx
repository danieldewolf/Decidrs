'use client';

import { Scenario, Advisor, Metric } from '@/types/game';
import { cn } from '@/lib/utils';
import { getArchetypeMetricImpact } from '@/lib/gameEngine';
import Image from 'next/image';

interface ScenarioCardProps {
  scenario: Scenario;
  onOptionSelect?: (optionId: string) => void;
  disabled?: boolean;
  activeAdvisorId?: string | null;
  advisors: Advisor[];
  metrics: Record<string, Metric>;
}

export default function ScenarioCard({
  scenario,
  onOptionSelect,
  disabled = false,
  activeAdvisorId,
  advisors,
  metrics,
}: ScenarioCardProps) {
  // Find the active advisor and get their targetMetricId
  const activeAdvisor = activeAdvisorId
    ? advisors.find((a) => a.id === activeAdvisorId)
    : null;
  const revealedMetricId = activeAdvisor?.targetMetricId || null;

  // Helper function to find and format the revealed metric impact
  // Uses archetype rules instead of consequences
  const getRevealedMetricImpact = (option: Scenario['options'][0]) => {
    if (!revealedMetricId) return null;

    const change = getArchetypeMetricImpact(option.archetype, revealedMetricId);
    if (change === null || change === 0) return null;

    const metric = metrics[revealedMetricId];
    const metricLabel = metric?.label || revealedMetricId;
    const isPositive = change > 0;

    return {
      label: metricLabel,
      change: change,
      isPositive,
    };
  };

  return (
    <div className="bg-slate-800 rounded-xl shadow-2xl overflow-hidden max-w-4xl mx-auto">
      {/* Image Section */}
      {scenario.image && (
        <div className="relative h-64 w-full overflow-hidden">
          <Image
            src={scenario.image}
            alt={scenario.title}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      )}

      {/* Content Section */}
      <div className="p-8 space-y-6">
        {/* Industry and Difficulty Tags */}
        <div className="flex gap-2 flex-wrap">
          {scenario.industry && (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-700 text-amber-400 border border-slate-600">
              {scenario.industry}
            </span>
          )}
          {scenario.difficulty && (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-700 text-amber-400 border border-slate-600">
              {scenario.difficulty}
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-white">
          {scenario.title}
        </h2>

        {/* Context Section - Serif italic for story feel */}
        {scenario.context && (
          <p className="text-base italic font-serif text-slate-100 leading-relaxed">
            {scenario.context}
          </p>
        )}

        {/* Question - Bold sans-serif */}
        <p className="text-lg font-bold text-white leading-relaxed">
          {scenario.question}
        </p>

        {/* Options - Weighty buttons with press effect */}
        <div className="space-y-3">
          {scenario.options.map((option) => {
            const revealedImpact = getRevealedMetricImpact(option);

            return (
              <button
                key={option.id}
                onClick={() => onOptionSelect?.(option.id)}
                disabled={disabled}
                className={cn(
                  'w-full p-4 rounded-lg border-2 text-left transition-all duration-150',
                  'bg-slate-700 text-white border-slate-600',
                  'hover:bg-amber-600 hover:border-amber-500 hover:text-white',
                  'active:bg-amber-700',
                  disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 flex items-center gap-2 flex-wrap">
                    <span className="font-semibold">{option.text}</span>
                    {revealedImpact && (
                      <span
                        className={cn(
                          'text-xs font-semibold px-2 py-1 rounded',
                          revealedImpact.isPositive
                            ? 'bg-green-500 text-white'
                            : 'bg-red-500 text-white'
                        )}
                      >
                        {revealedImpact.isPositive ? '+' : ''}
                        {revealedImpact.change} {revealedImpact.label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-600 text-white">
                      {option.archetype}
                    </span>
                    <span className="text-xs font-semibold uppercase text-slate-300">
                      {option.riskLevel}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
