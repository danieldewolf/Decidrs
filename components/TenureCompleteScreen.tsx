'use client';

import { Metric } from '@/types/game';
import { motion } from 'framer-motion';
import MetricBar from './MetricBar';

interface TenureCompleteScreenProps {
  metrics: Record<string, Metric>;
  onStartNewTenure: () => void;
  onQuitToMenu?: () => void;
}

export default function TenureCompleteScreen({
  metrics,
  onStartNewTenure,
  onQuitToMenu,
}: TenureCompleteScreenProps) {
  const metricArray = Object.values(metrics);
  
  // Calculate final score (average of all metrics)
  const finalScore = Math.round(
    metricArray.reduce((sum, metric) => sum + metric.value, 0) /
      metricArray.length
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 md:p-12 max-w-4xl w-full"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl font-serif font-bold text-amber-400 mb-4 drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]"
          >
            Tenure Complete
          </motion.h1>
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-slate-50"
          >
            Congratulations on completing your tenure!
          </motion.p>
        </div>

        {/* Final Score */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-block bg-slate-800/50 border border-amber-500/30 rounded-xl p-6 shadow-lg">
            <p className="text-sm font-semibold text-slate-400 mb-2">
              Final Score
            </p>
            <p className="text-5xl font-bold text-amber-400">{finalScore}</p>
          </div>
        </motion.div>

        {/* Final Metrics Summary */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-slate-50 mb-6 text-center">
            Final Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {metricArray.map((metric) => (
              <div
                key={metric.id}
                className="bg-slate-800/50 rounded-lg p-4 border border-white/10"
              >
                <MetricBar
                  label={metric.label}
                  value={metric.value}
                  color={metric.color}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={onStartNewTenure}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 px-8 rounded-lg shadow-lg shadow-amber-500/20 transition-all"
          >
            Start New Tenure
          </button>
          {onQuitToMenu && (
            <button
              onClick={onQuitToMenu}
              className="bg-slate-700 hover:bg-slate-600 text-slate-50 font-bold py-4 px-8 rounded-xl border border-slate-600 transition-all duration-200"
            >
              Back to Menu
            </button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
