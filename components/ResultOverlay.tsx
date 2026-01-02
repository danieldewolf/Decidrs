'use client';

import { Scenario } from '@/types/game';
import { motion } from 'framer-motion';

interface ResultOverlayProps {
  scenario: Scenario;
  userOptionId: string;
  onNext: () => void;
  outcome?: 'success' | 'disaster' | 'normal';
}

export default function ResultOverlay({
  scenario,
  userOptionId,
  onNext,
  outcome = 'normal',
}: ResultOverlayProps) {
  const selectedOption = scenario.options.find((opt) => opt.id === userOptionId);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          // Optional: close on backdrop click
        }
      }}
    >
      {/* Dark semi-transparent backdrop */}
      <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm" />

      {/* Content Card - Slides up from bottom */}
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-t-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 space-y-8">
          {/* Header */}
          <div className="text-center border-b border-white/10 pb-6">
            <h2 className="text-3xl font-bold text-slate-50 mb-2">
              Decision Result
            </h2>
            {selectedOption && (
              <p className="text-lg text-slate-400">
                {selectedOption.archetype}
              </p>
            )}
            {outcome === 'disaster' && (
              <div className="mt-4 px-4 py-2 bg-red-500/20 border-2 border-red-500 rounded-lg">
                <p className="text-lg font-bold text-red-400">
                  ⚠️ Critical Failure - The Risk Backfired!
                </p>
              </div>
            )}
            {outcome === 'success' && (
              <div className="mt-4 px-4 py-2 bg-green-500/20 border-2 border-green-500 rounded-lg">
                <p className="text-lg font-bold text-green-400">
                  ✨ High Risk Success - The Gamble Paid Off!
                </p>
              </div>
            )}
          </div>

          {/* Pattern Card - Learning Outcome */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/20">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-purple-400 mb-2">
                  Pattern Card
                </h3>
                <p className="text-base text-slate-50 leading-relaxed">
                  {scenario.realWorld.learningOutcome}
                </p>
              </div>
            </div>
          </div>

          {/* Reality Check - Real World Data with Gold header */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-amber-500/20">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-amber-400 mb-4">
                  What Actually Happened
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-300 mb-1">
                      Company: {scenario.realWorld.companyName}
                    </h4>
                  </div>
                  <div>
                    <p className="text-base text-slate-50 leading-relaxed">
                      {scenario.realWorld.whatHappened}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Continue Button - Standard Primary Button */}
          <button
            onClick={onNext}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 px-8 rounded-lg shadow-lg shadow-amber-500/20 transition-all"
          >
            Continue
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
