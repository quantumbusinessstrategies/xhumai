import { logUsage } from '../../backend/utils/logger';

/**
 * Simplicity Extractor Capability
 * Surfaces unnecessary complexity, over-engineering, process bloat, and simplification
 * opportunities from free-form notes so less work is required and capacity permanently
 * returns to living more.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - elimination-extractor → remove what should not exist
 * - ease-extractor        → low-resistance paths
 * - enough-extractor      → what is already sufficient
 * - freedom-extractor     → moves that compound into more life
 */

export interface SimplicityItem {
  item: string;
  type?: 'complexity' | 'bloat' | 'opportunity' | 'unknown';
  impact?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface SimplicityResult {
  simplicities: SimplicityItem[];
  gaps?: string[];
}

export async function runSimplicityExtractor(input: string): Promise<SimplicityResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract simplicity signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const complexityPatterns = [
      /\b(complex|complicated|over-engineered|overengineered|bloated|bureaucracy|process|steps|handoffs|layers|red tape|too many|unnecessary|redundant)\b/i,
      /\b(simplify|simpler|streamline|reduce steps|cut process|minimal|enough|good enough|less is more)\b/i,
      /\b(meeting about the meeting|approval chain|status update for the sake of|tool sprawl)\b/i,
    ];

    const complexityHints = /\b(complex|complicated|over|bloated|bureaucracy|too many|unnecessary|redundant|layers|handoffs)\b/i;
    const opportunityHints = /\b(simplify|simpler|streamline|cut|reduce|minimal|enough|less)\b/i;
    const highHints = /\b(extremely|very|constantly|always|crushing|severe|major)\b/i;

    const simplicities: SimplicityItem[] = [];

    for (const line of lines) {
      const cleaned = line
        .replace(/^[-*\u2022]\s+/, '')
        .replace(/^\d+[.)]\s+/, '')
        .trim();
      if (cleaned.length < 10) continue;

      if (complexityPatterns.some(p => p.test(cleaned))) {
        const isComplexity = complexityHints.test(cleaned);
        const isOpportunity = opportunityHints.test(cleaned);
        let type: SimplicityItem['type'] = 'unknown';
        if (isComplexity && isOpportunity) type = 'opportunity';
        else if (isComplexity) type = 'complexity';
        else if (isOpportunity) type = 'opportunity';

        let impact: SimplicityItem['impact'] = 'medium';
        if (highHints.test(cleaned)) impact = 'high';

        if (!simplicities.some(s => s.item === cleaned)) {
          simplicities.push({
            item: cleaned,
            type,
            impact,
            note:
              type === 'complexity'
                ? 'Candidate to simplify or eliminate'
                : type === 'opportunity'
                  ? 'Explicit simplification opportunity'
                  : 'Complexity-relevant signal',
          });
        }
      }
    }

    if (simplicities.length === 0) {
      for (const line of lines.slice(0, 3)) {
        if (line.length < 140) {
          simplicities.push({
            item: line,
            type: 'unknown',
            impact: 'medium',
            note: 'Candidate for simplicity review',
          });
        }
      }
    }

    const duration = Date.now() - start;

    logUsage({
      capabilityId: 'simplicity-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { simplicities };
  } catch (error: any) {
    const duration = Date.now() - start;

    logUsage({
      capabilityId: 'simplicity-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });

    throw error;
  }
}
