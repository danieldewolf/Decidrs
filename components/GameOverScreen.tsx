'use client';

import { motion } from 'framer-motion';

interface GameOverScreenProps {
  reason: string;
}

export default function GameOverScreen({ reason }: GameOverScreenProps) {
  const handleTryAgain = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-12 md:p-16 max-w-3xl w-full"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring', damping: 15 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-red-500 mb-6 drop-shadow-lg">
              GAME OVER
            </h1>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <p className="text-2xl md:text-3xl font-bold text-red-500 mb-4">
              {reason}
            </p>
            <p className="text-xl text-slate-50">
              You have been removed by the board.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <button
              onClick={handleTryAgain}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 px-8 rounded-lg shadow-lg shadow-amber-500/20 transition-all"
            >
              Try Again
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
