'use client';

import { motion } from 'framer-motion';
import { getHighScore } from '@/lib/storage';
import { useEffect, useState } from 'react';

interface MainMenuProps {
  onStartGame: () => void;
  onAccessVault: () => void;
}

export default function MainMenu({ onStartGame, onAccessVault }: MainMenuProps) {
  const [highScore, setHighScore] = useState<number>(0);

  useEffect(() => {
    setHighScore(getHighScore());
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Glassmorphic Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-12 md:p-16 max-w-4xl w-full mx-4"
      >
        <div className="text-center">
          {/* Title */}
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-6xl md:text-8xl font-serif font-bold text-amber-400 mb-4 drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]"
          >
            Decidrs
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-2xl md:text-3xl text-slate-50 mb-12 font-light"
          >
            Can you beat history?
          </motion.p>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12">
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartGame}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 px-8 rounded-lg shadow-lg shadow-amber-500/20 transition-all min-w-[280px]"
            >
              Start New Tenure
            </motion.button>

            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onAccessVault}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 px-8 rounded-lg shadow-lg shadow-amber-500/20 transition-all min-w-[280px]"
            >
              Access Vault
            </motion.button>
          </div>

          {/* Footer - Best Score */}
          {highScore > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-8"
            >
              <p className="text-slate-400 text-lg mb-2">Best Score</p>
              <p className="text-amber-400 text-4xl font-bold">{highScore}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
