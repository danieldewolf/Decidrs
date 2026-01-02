'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import GameLayout from '@/components/GameLayout';
import MainMenu from '@/components/MainMenu';
import advisorsData from '@/data/advisors.json';
import { Advisor } from '@/types/game';

export default function Home() {
  const router = useRouter();
  const advisors = advisorsData as Advisor[];
  const [view, setView] = useState<'menu' | 'game'>('menu');

  const handleStartGame = () => {
    setView('game');
  };

  const handleAccessVault = () => {
    router.push('/vault');
  };

  const handleQuitToMenu = () => {
    setView('menu');
  };

  if (view === 'menu') {
    return (
      <MainMenu
        onStartGame={handleStartGame}
        onAccessVault={handleAccessVault}
      />
    );
  }

  return (
    <GameLayout
      advisors={advisors}
      onQuitToMenu={handleQuitToMenu}
    />
  );
}
