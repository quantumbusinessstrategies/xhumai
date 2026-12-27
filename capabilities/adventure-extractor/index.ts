import { logUsage } from '../../backend/utils/logger';

/**
 * Adventure Extractor Capability
 * Surfaces opportunities for adventure, novelty, exploration, and stepping outside routine
 * so reclaimed capacity is invested in actual living more rather than familiar filling or residual productivity.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - wonder-extractor     → awe and curiosity
 * - play-extractor       → joy and non-productive pleasure
 * - leisure-extractor    → unstructured non-work
 * - freedom-extractor    → expanded optionality
 * - adventure-extractor  → the living that leaves the known path
 */

export interface AdventureItem {
  item: string;
  type?: 'novelty' | 'exploration' | 'spontaneity' | 'unknown';
  scale?: 'micro' | 'medium' | 'grand';
  note?: string;
}

export interface AdventureResult {
  adventures: AdventureItem[];
  gaps: string[];
}

export async function runAdventureExtractor(input: string): Promise<AdventureResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract adventure signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const adventurePatterns = [
      /\b(adventure|explore|novelty|new|try|spontaneous|unplanned|unknown|path|travel|discover)\b/i,
      /\b(step outside|leave routine|break pattern|something different|first time)\b/i,
      /\b(curiosity|wonder|awe|alive|alive again)\b/i,
    ];

    const noveltyHints = /\b(new|novel|different|first|unfamiliar|fresh)\b/i;
    const explorationHints = /\b(explore|discover|wander|travel|map|see)\b/i;
    const spontaneityHints = /\b(spontaneous|unplanned|impulse|now|just go)\b/i;
    const microHints = /\b(small|quick|local|walk|coffee|street)\b/i;
    const grandHints = /\b(trip|journey|big|month|year|abroad)\b/i;
    const gapHints = /\b(no time|too busy|routine|same old|can't leave|stuck)\b/i;

    const adventures: AdventureItem[] = [];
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

      if (adventurePatterns.some(p => p.test(cleaned))) {
        let type: AdventureItem['type'] = 'unknown';
        if (noveltyHints.test(cleaned)) type = 'novelty';
        else if (explorationHints.test(cleaned)) type = 'exploration';
        else if (spontaneityHints.test(cleaned)) type = 'spontaneity';

        let scale: AdventureItem['scale'] = 'medium';
        if (microHints.test(cleaned)) scale = 'micro';
        else if (grandHints.test(cleaned)) scale = 'grand';

        if (!adventures.some(a => a.item === cleaned)) {
          adventures.push({
            item: cleaned,
            type,
            scale,
            note:
              type === 'novelty'
                ? 'Novelty — the small departure that makes the hour alive'
                : type === 'exploration'
                  ? 'Exploration — reclaimed capacity becomes discovery'
                  : type === 'spontaneity'
                    ? 'Spontaneity — the unplanned hour that is living more'
                    : 'Adventure signal — invest the freed hour outside the known',
          });
        }
      }
    }

    if (adventures.length === 0) {
      gaps.push('No explicit adventure signals found — capacity risks remaining in the familiar');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          adventures.push({
            item: line,
            type: 'unknown',
            scale: 'medium',
            note: 'Candidate for adventure — what small departure would make this living?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'adventure-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { adventures, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'adventure-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
