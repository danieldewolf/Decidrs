const UNLOCKED_SCENARIOS_KEY = 'decidrs_unlocked_scenarios';
const HIGH_SCORE_KEY = 'decidrs_high_score';

/**
 * Saves a scenario ID to the list of unlocked scenarios
 */
export function saveUnlockedScenario(scenarioId: string): void {
  try {
    const unlocked = getUnlockedScenarios();
    if (!unlocked.includes(scenarioId)) {
      unlocked.push(scenarioId);
      localStorage.setItem(UNLOCKED_SCENARIOS_KEY, JSON.stringify(unlocked));
    }
  } catch (error) {
    console.error('Failed to save unlocked scenario:', error);
  }
}

/**
 * Returns the list of unlocked scenario IDs
 */
export function getUnlockedScenarios(): string[] {
  try {
    const stored = localStorage.getItem(UNLOCKED_SCENARIOS_KEY);
    if (stored) {
      return JSON.parse(stored) as string[];
    }
  } catch (error) {
    console.error('Failed to get unlocked scenarios:', error);
  }
  return [];
}

/**
 * Saves the high score (best tenure score)
 */
export function saveHighScore(score: number): void {
  try {
    const currentHighScore = getHighScore();
    if (score > currentHighScore) {
      localStorage.setItem(HIGH_SCORE_KEY, score.toString());
    }
  } catch (error) {
    console.error('Failed to save high score:', error);
  }
}

/**
 * Returns the high score (best tenure score)
 */
export function getHighScore(): number {
  try {
    const stored = localStorage.getItem(HIGH_SCORE_KEY);
    if (stored) {
      return parseInt(stored, 10);
    }
  } catch (error) {
    console.error('Failed to get high score:', error);
  }
  return 0;
}

