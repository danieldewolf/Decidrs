import { Metric, Option } from '@/types/game';

/**
 * Archetype rules define the impact of each decision archetype on metrics
 * Updated with higher volatility for more exciting gameplay
 */
export const ARCHETYPE_RULES: Record<
  string,
  {
    capital?: number;
    morale?: number;
    reputation?: number;
    innovation?: number;
    efficiency?: number;
    risk: 'Low' | 'Medium' | 'High';
  }
> = {
  'Efficiency Cut': {
    capital: 20,
    morale: -15,
    innovation: -5,
    risk: 'Medium',
  },
  'Trust Play': {
    capital: -15,
    reputation: 20,
    morale: 10,
    risk: 'Low',
  },
  Moonshot: {
    capital: -25,
    innovation: 30,
    risk: 'High',
  },
  Exploit: {
    capital: 40,
    reputation: -25,
    morale: -15,
    risk: 'High',
  },
  'Safe Bet': {
    capital: 5,
    innovation: -5,
    risk: 'Low',
  },
  // Default rule for unknown archetypes
  default: {
    risk: 'Medium',
  },
};

export interface ImpactResult {
  metrics: Record<string, Metric>;
  outcome: 'success' | 'disaster' | 'normal';
}

/**
 * Applies variance to a value based on risk level
 */
function applyVariance(value: number, riskLevel: 'low' | 'medium' | 'high'): number {
  if (riskLevel === 'low') {
    // No variance for low risk
    return value;
  } else if (riskLevel === 'medium') {
    // +/- 20% random variance
    const variance = (Math.random() - 0.5) * 0.4; // -0.2 to +0.2
    return Math.round(value * (1 + variance));
  }
  // High risk variance is handled separately in calculateImpact
  return value;
}

/**
 * Calculates the impact of a selected option on the current metrics
 * Uses archetype rules with variance based on risk level
 * @param currentMetrics - Current metrics as a dictionary
 * @param option - The selected option with its archetype and risk level
 * @returns Impact result with updated metrics and outcome
 */
export function calculateImpact(
  currentMetrics: Record<string, Metric>,
  option: Option
): ImpactResult {
  // Create a deep copy of the current metrics
  const updatedMetrics: Record<string, Metric> = {};

  // Initialize with current values
  Object.keys(currentMetrics).forEach((key) => {
    updatedMetrics[key] = { ...currentMetrics[key] };
  });

  // Look up the archetype rule
  const rule = ARCHETYPE_RULES[option.archetype] || ARCHETYPE_RULES.default;
  const riskLevel = option.riskLevel.toLowerCase() as 'low' | 'medium' | 'high';

  let outcome: 'success' | 'disaster' | 'normal' = 'normal';

  // Handle High Risk: 50% success chance with dramatic outcomes
  if (riskLevel === 'high') {
    const roll = Math.random();
    const isSuccess = roll < 0.5; // 50% chance

    if (isSuccess) {
      // SUCCESS: Apply 1.5x multiplier to all positive gains
      outcome = 'success';
      
      if (rule.capital !== undefined && rule.capital > 0) {
        const metric = updatedMetrics.capital;
        if (metric) {
          const adjustedValue = Math.round(rule.capital * 1.5);
          metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
        }
      }
      if (rule.morale !== undefined && rule.morale > 0) {
        const metric = updatedMetrics.morale;
        if (metric) {
          const adjustedValue = Math.round(rule.morale * 1.5);
          metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
        }
      }
      if (rule.reputation !== undefined && rule.reputation > 0) {
        const metric = updatedMetrics.reputation;
        if (metric) {
          const adjustedValue = Math.round(rule.reputation * 1.5);
          metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
        }
      }
      if (rule.innovation !== undefined && rule.innovation > 0) {
        const metric = updatedMetrics.innovation;
        if (metric) {
          const adjustedValue = Math.round(rule.innovation * 1.5);
          metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
        }
      }
      if (rule.efficiency !== undefined && rule.efficiency > 0) {
        const metric = updatedMetrics.efficiency;
        if (metric) {
          const adjustedValue = Math.round(rule.efficiency * 1.5);
          metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
        }
      }

      // Apply negative values normally (they're already negative)
      if (rule.capital !== undefined && rule.capital < 0) {
        const metric = updatedMetrics.capital;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.capital));
        }
      }
      if (rule.morale !== undefined && rule.morale < 0) {
        const metric = updatedMetrics.morale;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.morale));
        }
      }
      if (rule.reputation !== undefined && rule.reputation < 0) {
        const metric = updatedMetrics.reputation;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.reputation));
        }
      }
      if (rule.innovation !== undefined && rule.innovation < 0) {
        const metric = updatedMetrics.innovation;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.innovation));
        }
      }
      if (rule.efficiency !== undefined && rule.efficiency < 0) {
        const metric = updatedMetrics.efficiency;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.efficiency));
        }
      }
    } else {
      // FAILURE: Invert main positive gain to negative and double negatives
      outcome = 'disaster';
      
      // Find the main positive gain (largest positive value)
      const positiveValues: Array<{ key: string; value: number }> = [];
      if (rule.capital !== undefined && rule.capital > 0) positiveValues.push({ key: 'capital', value: rule.capital });
      if (rule.morale !== undefined && rule.morale > 0) positiveValues.push({ key: 'morale', value: rule.morale });
      if (rule.reputation !== undefined && rule.reputation > 0) positiveValues.push({ key: 'reputation', value: rule.reputation });
      if (rule.innovation !== undefined && rule.innovation > 0) positiveValues.push({ key: 'innovation', value: rule.innovation });
      if (rule.efficiency !== undefined && rule.efficiency > 0) positiveValues.push({ key: 'efficiency', value: rule.efficiency });

      const mainPositive = positiveValues.reduce((max, curr) => 
        curr.value > max.value ? curr : max, 
        positiveValues[0] || { key: 'capital', value: 0 }
      );

      // Invert the main positive gain (e.g., +40 becomes -30)
      if (mainPositive && updatedMetrics[mainPositive.key]) {
        const invertedValue = Math.round(-mainPositive.value * 0.75); // 75% of original as negative
        updatedMetrics[mainPositive.key].value = Math.max(0, Math.min(100, 
          updatedMetrics[mainPositive.key].value + invertedValue
        ));
      }

      // Double all negative consequences
      if (rule.capital !== undefined && rule.capital < 0) {
        const metric = updatedMetrics.capital;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.capital * 2));
        }
      }
      if (rule.morale !== undefined && rule.morale < 0) {
        const metric = updatedMetrics.morale;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.morale * 2));
        }
      }
      if (rule.reputation !== undefined && rule.reputation < 0) {
        const metric = updatedMetrics.reputation;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.reputation * 2));
        }
      }
      if (rule.innovation !== undefined && rule.innovation < 0) {
        const metric = updatedMetrics.innovation;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.innovation * 2));
        }
      }
      if (rule.efficiency !== undefined && rule.efficiency < 0) {
        const metric = updatedMetrics.efficiency;
        if (metric) {
          metric.value = Math.max(0, Math.min(100, metric.value + rule.efficiency * 2));
        }
      }
    }
  } else {
    // Medium and Low Risk: Apply variance or no variance
    if (rule.capital !== undefined) {
      const metric = updatedMetrics.capital;
      if (metric) {
        const adjustedValue = applyVariance(rule.capital, riskLevel);
        metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
      }
    }

    if (rule.morale !== undefined) {
      const metric = updatedMetrics.morale;
      if (metric) {
        const adjustedValue = applyVariance(rule.morale, riskLevel);
        metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
      }
    }

    if (rule.reputation !== undefined) {
      const metric = updatedMetrics.reputation;
      if (metric) {
        const adjustedValue = applyVariance(rule.reputation, riskLevel);
        metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
      }
    }

    if (rule.innovation !== undefined) {
      const metric = updatedMetrics.innovation;
      if (metric) {
        const adjustedValue = applyVariance(rule.innovation, riskLevel);
        metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
      }
    }

    if (rule.efficiency !== undefined) {
      const metric = updatedMetrics.efficiency;
      if (metric) {
        const adjustedValue = applyVariance(rule.efficiency, riskLevel);
        metric.value = Math.max(0, Math.min(100, metric.value + adjustedValue));
      }
    }
  }

  return {
    metrics: updatedMetrics,
    outcome,
  };
}

/**
 * Gets the metric impact for a specific metric from an archetype
 * Used for advisor reveals (shows base values, not variance)
 */
export function getArchetypeMetricImpact(
  archetype: string,
  metricId: string
): number | null {
  const rule = ARCHETYPE_RULES[archetype] || ARCHETYPE_RULES.default;

  switch (metricId) {
    case 'capital':
      return rule.capital ?? null;
    case 'morale':
      return rule.morale ?? null;
    case 'reputation':
      return rule.reputation ?? null;
    case 'innovation':
      return rule.innovation ?? null;
    case 'efficiency':
      return rule.efficiency ?? null;
    default:
      return null;
  }
}
