'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Scenario } from '@/types/game';
import { getUnlockedScenarios } from '@/lib/storage';
import scenariosData from '@/data/scenarios.json';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, X } from 'lucide-react';
import Image from 'next/image';

export default function VaultPage() {
  const router = useRouter();
  const scenarios = scenariosData as Scenario[];
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);

  useEffect(() => {
    setUnlockedIds(getUnlockedScenarios());
  }, []);

  const handleReadCase = (scenario: Scenario) => {
    setSelectedScenario(scenario);
  };

  const handleCloseModal = () => {
    setSelectedScenario(null);
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Glass Card Container */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 mb-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-400 mb-2 drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]">
                The Vault
              </h1>
              <p className="text-slate-50 text-lg">
                Your collection of unlocked case studies
              </p>
            </div>
            <button
              onClick={() => router.push('/')}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 px-8 rounded-lg shadow-lg shadow-amber-500/20 transition-all"
            >
              Back to Menu
            </button>
          </div>

          {/* Grid of Scenario Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scenarios.map((scenario) => {
              const isUnlocked = unlockedIds.includes(scenario.id);

              return (
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`rounded-xl shadow-2xl overflow-hidden bg-slate-800 border-2 ${
                    isUnlocked
                      ? 'border-amber-500/30'
                      : 'border-slate-700 grayscale opacity-50'
                  }`}
                >
                  {scenario.image && (
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={scenario.image}
                        alt={scenario.title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                      {!isUnlocked && (
                        <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center">
                          <Lock className="w-12 h-12 text-slate-500" />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-slate-50 flex-1">
                        {scenario.title}
                      </h3>
                      {!isUnlocked && (
                        <Lock className="w-5 h-5 text-slate-500 flex-shrink-0 ml-2" />
                      )}
                    </div>

                    <p className="text-sm text-amber-400 mb-4 font-semibold">
                      {scenario.realWorld.companyName}
                    </p>

                    <div className="flex gap-2 mb-4">
                      <span className="text-xs px-2 py-1 rounded-full bg-slate-700 text-slate-300">
                        {scenario.industry}
                      </span>
                      <span className="text-xs px-2 py-1 rounded-full bg-slate-700 text-slate-300">
                        {scenario.difficulty}
                      </span>
                    </div>

                    {isUnlocked ? (
                      <button
                        onClick={() => handleReadCase(scenario)}
                        className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 px-8 rounded-lg shadow-lg shadow-amber-500/20 transition-all"
                      >
                        Read Case
                      </button>
                    ) : (
                      <div className="w-full bg-slate-700 text-slate-500 rounded-lg font-semibold text-center py-4 px-8">
                        Play to Unlock
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal for Reading Case */}
      <AnimatePresence>
        {selectedScenario && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8">
                {/* Close Button */}
                <button
                  onClick={handleCloseModal}
                  className="absolute top-4 right-4 p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-slate-400" />
                </button>

                {/* Header */}
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-slate-50 mb-2">
                    {selectedScenario.title}
                  </h2>
                  <p className="text-xl text-amber-400 font-semibold">
                    {selectedScenario.realWorld.companyName}
                  </p>
                </div>

                {/* Real World Data */}
                <div className="space-y-6">
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-amber-500/20">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">
                      What Actually Happened
                    </h3>
                    <p className="text-slate-50 leading-relaxed">
                      {selectedScenario.realWorld.whatHappened}
                    </p>
                  </div>

                  <div className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/20">
                    <h3 className="text-xl font-bold text-purple-400 mb-3">
                      Learning Outcome
                    </h3>
                    <p className="text-slate-50 leading-relaxed italic">
                      {selectedScenario.realWorld.learningOutcome}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
