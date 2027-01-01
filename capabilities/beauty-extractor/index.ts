import { logUsage } from '../../backend/utils/logger';

/**
 * Beauty Extractor Capability
 * Surfaces moments, environments, objects, and experiences of beauty, aesthetics,
 * and sensory pleasure so reclaimed capacity is invested in actual appreciation
 * and living more rather than residual productivity or default stimulation.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - awe-extractor        → expansive wonder and scale
 * - senses-extractor     → embodied presence
 * - presence-extractor   → quality of being here
 * - leisure-extractor    → non-productive living
 * - beauty-extractor     → the specific, inhabitable beauty that makes living more vivid and worth protecting
 */

export interface BeautyItem {
  item: string;
  type?: 'natural' | 'made' | 'human' | 'sensory' | 'everyday' | 'unknown';
  potency?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface BeautyResult {
  beauties: BeautyItem[];
  gaps: string[];
}

export async function runBeautyExtractor(input: string): Promise<BeautyResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract beauty signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const beautyPatterns = [
      /\b(beauty|beautiful|gorgeous|stunning|lovely|pretty|elegant|graceful|aesthetic)\b/i,
      /\b(art|music|design|architecture|light|color|texture|form)\b/i,
      /\b(flower|garden|sunset|sky|tree|water|nature)\b/i,
      /\b(appreciate|notice|savor|admire|wonder at)\b/i,
    ];

    const naturalHints = /\b(nature|flower|garden|sunset|sky|tree|water|forest|ocean|light)\b/i;
    const madeHints = /\b(art|music|design|architecture|craft|made|built|created)\b/i;
    const humanHints = /\b(person|people|face|smile|kindness|gesture|presence)\b/i;
    const sensoryHints = /\b(sound|smell|taste|touch|texture|color|light|warm)\b/i;
    const everydayHints = /\b(everyday|ordinary|simple|small|morning|coffee|walk)\b/i;
    const highHints = /\b(must|essential|core|always|every|sacred|non-negotiable|deep)\b/i;
    const lowHints = /\b(sometimes|maybe|if time|wish|leftover|once|brief)\b/i;
    const gapHints = /\b(no time|too busy|never stop|constant|filled|packed|no space|optimized|no beauty|ugly|ignore)\b/i;

    const beauties: BeautyItem[] = [];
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

      if (beautyPatterns.some(p => p.test(cleaned))) {
        let type: BeautyItem['type'] = 'unknown';
        if (naturalHints.test(cleaned)) type = 'natural';
        else if (madeHints.test(cleaned)) type = 'made';
        else if (humanHints.test(cleaned)) type = 'human';
        else if (sensoryHints.test(cleaned)) type = 'sensory';
        else if (everydayHints.test(cleaned)) type = 'everyday';

        let potency: BeautyItem['potency'] = 'medium';
        if (highHints.test(cleaned)) potency = 'high';
        else if (lowHints.test(cleaned)) potency = 'low';

        if (!beauties.some(b => b.item === cleaned)) {
          beauties.push({
            item: cleaned,
            type,
            potency,
            note:
              type === 'natural'
                ? 'Natural beauty — let reclaimed capacity meet the living world'
                : type === 'made'
                  ? 'Made beauty — invest presence in what humans have shaped with care'
                  : type === 'human'
                    ? 'Human beauty — notice what expands aliveness in people'
                    : type === 'sensory'
                      ? 'Sensory beauty — inhabit the direct experience'
                      : type === 'everyday'
                        ? 'Everyday beauty — protect the small moments that compound into living more'
                        : 'Beauty signal — name it so reclaimed hours are invested in actual appreciation',
          });
        }
      }
    }

    if (beauties.length === 0) {
      gaps.push('No explicit beauty signals found — reclaimed capacity risks remaining productive or abstract');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          beauties.push({
            item: line,
            type: 'unknown',
            potency: 'low',
            note: 'Candidate for beauty — what here could be appreciated if you slowed into it?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'beauty-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { beauties, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'beauty-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
