import { logUsage } from '../../backend/utils/logger';

/**
 * Nourishment Extractor Capability
 * Surfaces practices, foods, relationships, environments, and rituals that
 * nourish rather than deplete, so the hours returned by working less become
 * sustained living rather than temporary recovery from depletion.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - energy-extractor     → what drains vs restores
 * - rest-extractor       → protected non-work time
 * - breath-extractor     → immediate nervous-system reset
 * - vitality-extractor   → overall life force
 * - nourishment-extractor → the inputs that make capacity durable
 */

export interface NourishItem {
  item: string;
  type?: 'practice' | 'food' | 'relationship' | 'environment' | 'ritual' | 'unknown';
  frequency?: 'daily' | 'weekly' | 'occasional' | 'missing';
  note?: string;
}

export interface NourishResult {
  nourishments: NourishItem[];
  gaps: string[];
}

export async function runNourishmentExtractor(input: string): Promise<NourishResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract nourishment signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const nourishPatterns = [
      /\b(nourish|nourishing|feed|fuel|restore|replenish|sustain)\b/i,
      /\b(food|meal|eat|cook|sleep|rest|walk|nature|sun|water)\b/i,
      /\b(friend|family|partner|community|connection|support)\b/i,
      /\b(ritual|practice|morning|evening|habit|routine)\b/i,
      /\b(home|space|environment|quiet|garden|outside)\b/i,
    ];

    const practiceHints = /\b(practice|routine|daily|habit)\b/i;
    const foodHints = /\b(food|meal|eat|cook|breakfast|lunch|dinner)\b/i;
    const relHints = /\b(friend|family|partner|people|community)\b/i;
    const envHints = /\b(home|space|nature|outside|quiet|garden)\b/i;
    const ritualHints = /\b(ritual|ceremony|morning|evening|before|after)\b/i;
    const gapHints = /\b(no time to|skip|always working|never rest|depleted|burned out|running on empty)\b/i;

    const nourishments: NourishItem[] = [];
    const gaps: string[] = [];

    for (const line of lines) {
      const cleaned = line
        .replace(/^[-*\u2022]\s+/, '')
        .replace(/^\d+[.)]\s+/, '')
        .trim();
      if (cleaned.length < 10) continue;

      if (gapHints.test(cleaned) && !gaps.includes(cleaned)) {
        gaps.push(cleaned);
      }

      if (nourishPatterns.some(p => p.test(cleaned))) {
        let type: NourishItem['type'] = 'unknown';
        if (practiceHints.test(cleaned)) type = 'practice';
        else if (foodHints.test(cleaned)) type = 'food';
        else if (relHints.test(cleaned)) type = 'relationship';
        else if (envHints.test(cleaned)) type = 'environment';
        else if (ritualHints.test(cleaned)) type = 'ritual';

        let frequency: NourishItem['frequency'] = 'occasional';
        if (/\b(daily|every day|morning|evening)\b/i.test(cleaned)) frequency = 'daily';
        else if (/\b(weekly|weekend)\b/i.test(cleaned)) frequency = 'weekly';
        if (gapHints.test(cleaned)) frequency = 'missing';

        if (!nourishments.some(n => n.item === cleaned)) {
          nourishments.push({
            item: cleaned,
            type,
            frequency,
            note:
              type === 'practice'
                ? 'Repeatable nourishment practice — protects capacity from erosion'
                : type === 'food'
                  ? 'Fuel that either sustains or depletes — make it intentional'
                  : type === 'relationship'
                    ? 'Connection that fills rather than drains'
                    : type === 'environment'
                      ? 'Space that restores by default'
                      : type === 'ritual'
                        ? 'Anchor that turns open time into lived time'
                        : 'Candidate nourishment — what would make this actually restore?',
          });
        }
      }
    }

    if (nourishments.length === 0) {
      gaps.push('No explicit nourishment signals found — capacity is being spent without replenishment');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          nourishments.push({
            item: line,
            type: 'unknown',
            frequency: 'missing',
            note: 'Possible place for nourishment — what would restore here instead of just getting through?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'nourishment-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { nourishments, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'nourishment-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
