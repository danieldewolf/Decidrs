'use client';

import { Metric, Scenario, Advisor } from '@/types/game';
import MetricBar from './MetricBar';
import ScenarioCard from './ScenarioCard';
import AdvisorChip from './AdvisorChip';
import ResultOverlay from './ResultOverlay';
import GameOverScreen from './GameOverScreen';
import TenureCompleteScreen from './TenureCompleteScreen';
import { useState, useMemo, useEffect } from 'react';
import scenariosData from '@/data/scenarios.json';
import { calculateImpact } from '@/lib/gameEngine';
import { INITIAL_METRICS } from '@/lib/constants';
import { motion, AnimatePresence } from 'framer-motion';
import { saveUnlockedScenario, saveHighScore } from '@/lib/storage';
import { X } from 'lucide-react';

interface GameLayoutProps {
  advisors: Advisor[];
  onQuitToMenu?: () => void;
}

type GameState = 'playing' | 'result' | 'gameover' | 'tenure_complete';

export default function GameLayout({ advisors, onQuitToMenu }: GameLayoutProps) {
  const scenarios = scenariosData as Scenario[];
  
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [metrics, setMetrics] = useState<Record<string, Metric>>(INITIAL_METRICS);
  const [gameState, setGameState] = useState<GameState>('playing');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [activeAdvisorId, setActiveAdvisorId] = useState<string | null>(null);
  const [gameOverReason, setGameOverReason] = useState<string>('');
  const [lastOutcome, setLastOutcome] = useState<'success' | 'disaster' | 'normal'>('normal');
  const [showDisasterFlash, setShowDisasterFlash] = useState(false);

  const currentScenario = useMemo(() => {
    return scenarios[currentScenarioIndex] || null;
  }, [scenarios, currentScenarioIndex]);

  const metricArray = useMemo(() => Object.values(metrics), [metrics]);

  // Flash effect for disasters
  useEffect(() => {
    if (showDisasterFlash) {
      const timer = setTimeout(() => setShowDisasterFlash(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showDisasterFlash]);

  /**
   * Determines the game over reason based on which metric is <= 0
   */
  const determineGameOverReason = (newMetrics: Record<string, Metric>): string | null => {
    if (newMetrics.capital.value <= 0) {
      return 'Bankruptcy';
    }
    if (newMetrics.morale.value <= 0) {
      return 'Mutiny';
    }
    if (newMetrics.reputation.value <= 0) {
      return 'Public Scandal';
    }
    if (newMetrics.innovation.value <= 0) {
      return 'Stagnation';
    }
    if (newMetrics.efficiency.value <= 0) {
      return 'Operational Failure';
    }
    return null;
  };

  const handleOptionSelect = (optionId: string) => {
    // Prevent action if game is not in playing state
    if (gameState !== 'playing') return;
    if (!currentScenario) return;

    const option = currentScenario.options.find((opt) => opt.id === optionId);
    if (!option) return;

    // Calculate new metrics with variance
    const impactResult = calculateImpact(metrics, option);
    const { metrics: newMetrics, outcome } = impactResult;
    
    // Store outcome for visual feedback
    setLastOutcome(outcome);
    
    // Show disaster flash if it's a disaster
    if (outcome === 'disaster') {
      setShowDisasterFlash(true);
    }
    
    // Check for game over conditions
    const reason = determineGameOverReason(newMetrics);
    if (reason) {
      setMetrics(newMetrics);
      setGameOverReason(reason);
      setGameState('gameover');
      return;
    }
    
    // Update state - set to 'result' but DON'T increment scenario index yet
    setMetrics(newMetrics);
    setSelectedOptionId(optionId);
    setGameState('result');
  };

  const handleNextScenario = () => {
    // Save the current scenario as unlocked
    if (currentScenario) {
      saveUnlockedScenario(currentScenario.id);
    }

    // Now increment the scenario index and reset to 'playing'
    const nextIndex = currentScenarioIndex + 1;
    
    if (nextIndex >= scenarios.length) {
      // All scenarios completed - show tenure complete screen
      setGameState('tenure_complete');
    } else {
      setCurrentScenarioIndex(nextIndex);
      setGameState('playing');
      setSelectedOptionId(null);
      setLastOutcome('normal');
    }
  };

  const handleRestart = () => {
    setCurrentScenarioIndex(0);
    setMetrics(INITIAL_METRICS);
    setGameState('playing');
    setSelectedOptionId(null);
    setActiveAdvisorId(null);
    setGameOverReason('');
    setLastOutcome('normal');
    setShowDisasterFlash(false);
  };

  const handleAdvisorClick = (advisorId: string) => {
    // Prevent advisor clicks if game is over
    if (gameState === 'gameover' || gameState === 'tenure_complete') return;
    setActiveAdvisorId(activeAdvisorId === advisorId ? null : advisorId);
  };

  // Game Over Screen (failure)
  if (gameState === 'gameover') {
    return <GameOverScreen reason={gameOverReason} />;
  }

  // Calculate final score for tenure complete
  const calculateFinalScore = (): number => {
    const metricArray = Object.values(metrics);
    return Math.round(
      metricArray.reduce((sum, metric) => sum + metric.value, 0) /
        metricArray.length
    );
  };

  // Tenure Complete Screen (success)
  if (gameState === 'tenure_complete') {
    const finalScore = calculateFinalScore();
    // Save high score
    saveHighScore(finalScore);
    
    return (
      <TenureCompleteScreen
        metrics={metrics}
        onStartNewTenure={handleRestart}
        onQuitToMenu={onQuitToMenu}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Disaster Flash Overlay */}
      <AnimatePresence>
        {showDisasterFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-red-600/80 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="text-center"
            >
              <h1 className="text-6xl md:text-8xl font-black text-white drop-shadow-2xl mb-4">
                CRITICAL FAILURE
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-white/90">
                The gamble backfired!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Header with Metric Bars - Glassmorphism Effect */}
      <header className="sticky top-0 z-10 backdrop-blur-xl border-b border-white/5">
        <div className="container mx-auto px-4 py-4 relative">
          {/* Quit Button - Top Left */}
          {onQuitToMenu && (
            <button
              onClick={onQuitToMenu}
              className="absolute top-4 left-4 p-2 hover:bg-white/20 rounded-lg transition-colors z-20"
              title="Quit to Menu"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          )}
          <div className="flex gap-4 items-end">
            {metricArray.map((metric) => (
              <MetricBar
                key={metric.id}
                label={metric.label}
                value={metric.value}
                color={metric.color}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Main Body with Scenario Card */}
      <main className="flex-1 container mx-auto px-4 py-8 relative">
        {currentScenario && (
          <>
            <ScenarioCard
              scenario={currentScenario}
              onOptionSelect={gameState === 'playing' ? handleOptionSelect : undefined}
              disabled={gameState !== 'playing'}
              activeAdvisorId={activeAdvisorId}
              advisors={advisors}
              metrics={metrics}
            />

            {/* Result Overlay - shown when gameState is 'result' */}
            {gameState === 'result' && selectedOptionId && currentScenario && (
              <ResultOverlay
                scenario={currentScenario}
                userOptionId={selectedOptionId}
                onNext={handleNextScenario}
                outcome={lastOutcome}
              />
            )}
          </>
        )}
      </main>

      {/* Footer with Advisor Chips */}
      <footer className="backdrop-blur-xl border-t border-white/5">
        <div className="container mx-auto px-4 py-4">
          <div className="flex gap-3 justify-center flex-wrap">
            {advisors.map((advisor) => (
              <AdvisorChip
                key={advisor.id}
                advisor={advisor}
                isActive={activeAdvisorId === advisor.id}
                onClick={() => handleAdvisorClick(advisor.id)}
              />
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
