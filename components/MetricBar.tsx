'use client';

import { motion } from 'framer-motion';

interface MetricBarProps {
  label: string;
  value: number; // 0-100
  color: string;
}

export default function MetricBar({ label, value, color }: MetricBarProps) {
  const clampedValue = Math.max(0, Math.min(100, value));
  const isLow = clampedValue < 20;

  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-slate-300 truncate">
          {label}
        </span>
        <span className="text-xs font-bold text-white ml-2">
          {Math.round(clampedValue)}
        </span>
      </div>
      <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full relative"
          style={{
            backgroundColor: isLow ? '#ef4444' : color,
            width: `${clampedValue}%`,
            boxShadow: isLow 
              ? '0 0 8px rgba(239, 68, 68, 0.6)' 
              : `0 0 8px ${color}40`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${clampedValue}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          {isLow && (
            <motion.div
              className="h-full w-full bg-red-500 rounded-full"
              animate={{
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
