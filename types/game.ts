export interface Metric {
  id: string;
  label: string;
  value: number; // 0-100
  color: string;
}

export interface Advisor {
  id: string;
  name: string;
  role: string; // e.g. HR, Finance
  description: string;
  targetMetricId: string; // The metric this advisor reveals
}

export interface Consequence {
  metricId: string;
  change: number; // positive or negative change to the metric
}

export interface Option {
  id: string;
  text: string;
  archetype: string; // e.g. Moonshot, Lean Pivot - mapped dynamically via ARCHETYPE_RULES
  riskLevel: 'low' | 'medium' | 'high';
}

export interface RealWorld {
  companyName: string;
  whatHappened: string;
  learningOutcome: string;
}

export interface Scenario {
  id: string;
  title: string;
  image?: string; // Optional image path
  context: string; // Intro text (Beat1_Setup)
  question: string;
  industry: string; // e.g. "Consumer Tech"
  difficulty: string; // e.g. "Easy"
  options: Option[];
  realWorld: RealWorld;
}

export interface GameState {
  metrics: Record<string, Metric>; // Dictionary of Metric
  currentScenarioId: string | null;
  inventory: Advisor[];
  isGameOver: boolean;
}

