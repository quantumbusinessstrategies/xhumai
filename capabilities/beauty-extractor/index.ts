import { logUsage } from '../../backend/utils/logger';

/**
 * Beauty Extractor Capability
 * Surfaces sources of beauty, aesthetic appreciation, natural or crafted loveliness,
 * and moments of sensory delight so reclaimed capacity is invested in actual living more
 * rather than residual work or abstract optimization.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - wonder-extractor     → awe and curiosity that make living vivid
 * - senses-extractor     → embodied attention and direct experience
 * - presence-extractor   → moments of aliveness
 * - nourishment-extractor → what genuinely replenishes
 * - beauty-extractor     → the aesthetic quality that makes capacity worth reclaiming
 */

export interface BeautyItem {
  item: string;
  type?: 'nature' | 'craft' | 'art' | 'everyday' | 'person' | 'unknown';
  intensity?: 'high' | 'medium' | 'low';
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
      /\b(beauty|beautiful|lovely|gorgeous|stunning|aesthetic|elegant|pretty)\b/i,
      /\b(sunset|sunrise|forest|ocean|sky|flowers|garden|mountains|stars)\b/i,
      /\b(art|music|painting|poetry|craft|handmade|design|architecture)\b/i,
      /\b(light|color|texture|form|harmony|grace|simple|clean)\b/i,
    ];

    const natureHints = /\b(nature|sunset|sunrise|forest|ocean|sky|flowers|garden|mountains|stars|tree|bird)\b/i;
    const craftHints = /\b(craft|handmade|design|architecture|make|build|create)\b/i;
    const artHints = /\b(art|music|painting|poetry|song|dance|sculpture)\b/i;
    const everydayHints = /\b(everyday|simple|ordinary|light|morning|coffee|walk|home)\b/i;
    const personHints = /\b(person|face|smile|eyes|hands|beauty of|people)\b/i;
    const highHints = /\b(must|essential|core|always|every|sacred|non-negotiable|deep)\b/i;
    const lowHints = /\b(sometimes|maybe|if time|wish|leftover|once|occasionally)\b/i;
    const gapHints = /\b(no time|too busy|never stop|constant|filled|packed|no space|optimized|ugly|rushed)\b/i;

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
        if (natureHints.test(cleaned)) type = 'nature';
        else if (craftHints.test(cleaned)) type = 'craft';
        else if (artHints.test(cleaned)) type = 'art';
        else if (everydayHints.test(cleaned)) type = 'everyday';
        else if (personHints.test(cleaned)) type = 'person';

        let intensity: BeautyItem['intensity'] = 'medium';
        if (highHints.test(cleaned)) intensity = 'high';
        else if (lowHints.test(cleaned)) intensity = 'low';

        if (!beauties.some(b => b.item === cleaned)) {
          beauties.push({
            item: cleaned,
            type,
            intensity,
            note:
              type === 'nature'
                ? 'Natural beauty — protect access so reclaimed hours land in what is already alive'
                : type === 'art'
                  ? 'Art signal — name it so capacity is invested in aesthetic living'
                  : type === 'craft'
                    ? 'Craft — the making that turns capacity into tangible living more'
                    : type === 'everyday'
                      ? 'Everyday beauty — the simple forms that prevent living from staying abstract'
                      : type === 'person'
                        ? 'Human beauty — presence with others that compounds into living more'
                        : 'Beauty signal — name the source so reclaimed capacity returns to actual living',
          });
        }
      }
    }

    if (beauties.length === 0) {
      gaps.push('No explicit beauty, aesthetic, or loveliness found — reclaimed capacity risks remaining abstract or residual work');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          beauties.push({
            item: line,
            type: 'unknown',
            intensity: 'low',
            note: 'Candidate for beauty — name a source of aesthetic appreciation or the capacity stays abstract',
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
