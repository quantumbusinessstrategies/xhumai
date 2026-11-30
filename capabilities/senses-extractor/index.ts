import { logUsage } from '../../backend/utils/logger';

/**
 * Senses Extractor Capability
 * Surfaces moments of sensory presence, embodied attention, and direct experience
 * so reclaimed capacity is invested in actual living more rather than remaining abstract or mental.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - stillness-extractor   → empty space that lets living occur
 * - wonder-extractor      → quality of attention that makes living vivid
 * - presence-extractor    → moments of aliveness
 * - play-extractor        → joy and non-productive pleasure
 * - senses-extractor      → the body that actually does the living
 */

export interface SensesItem {
  item: string;
  type?: 'sight' | 'sound' | 'touch' | 'taste' | 'smell' | 'body' | 'unknown';
  potency?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface SensesResult {
  senses: SensesItem[];
  gaps: string[];
}

export async function runSensesExtractor(input: string): Promise<SensesResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract sensory signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const sensesPatterns = [
      /\b(see|seeing|look|watch|notice|observe|view|light|color)\b/i,
      /\b(hear|hearing|listen|sound|music|voice|silence)\b/i,
      /\b(feel|feeling|touch|texture|warm|cold|skin|body|breath)\b/i,
      /\b(taste|tasting|eat|eating|food|drink|flavor)\b/i,
      /\b(smell|smelling|scent|aroma|fresh|air)\b/i,
      /\b(body|embodied|physical|movement|walk|sit|stand|breathe)\b/i,
    ];

    const sightHints = /\b(see|seeing|look|watch|notice|light|color|view)\b/i;
    const soundHints = /\b(hear|hearing|listen|sound|music|voice)\b/i;
    const touchHints = /\b(feel|feeling|touch|texture|warm|cold|skin)\b/i;
    const tasteHints = /\b(taste|tasting|eat|eating|food|drink|flavor)\b/i;
    const smellHints = /\b(smell|smelling|scent|aroma|fresh)\b/i;
    const bodyHints = /\b(body|embodied|physical|movement|walk|sit|breathe|breath)\b/i;
    const highHints = /\b(fully|deeply|present|aware|conscious|notice|must|essential)\b/i;
    const lowHints = /\b(sometimes|maybe|if time|wish|rush|quickly)\b/i;
    const gapHints = /\b(no time|too busy|never stop|constant|filled|packed|distracted|scrolling|phone)\b/i;

    const senses: SensesItem[] = [];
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

      if (sensesPatterns.some(p => p.test(cleaned))) {
        let type: SensesItem['type'] = 'unknown';
        if (sightHints.test(cleaned)) type = 'sight';
        else if (soundHints.test(cleaned)) type = 'sound';
        else if (touchHints.test(cleaned)) type = 'touch';
        else if (tasteHints.test(cleaned)) type = 'taste';
        else if (smellHints.test(cleaned)) type = 'smell';
        else if (bodyHints.test(cleaned)) type = 'body';

        let potency: SensesItem['potency'] = 'medium';
        if (highHints.test(cleaned)) potency = 'high';
        else if (lowHints.test(cleaned)) potency = 'low';

        if (!senses.some(s => s.item === cleaned)) {
          senses.push({
            item: cleaned,
            type,
            potency,
            note:
              type === 'sight'
                ? 'Visual presence — name what is seen so attention lands in the actual'
                : type === 'sound'
                  ? 'Auditory presence — protect the listening so capacity is not only mental'
                  : type === 'touch'
                    ? 'Tactile presence — the body that confirms living is happening'
                    : type === 'taste'
                      ? 'Taste — a direct, non-optimized moment of living'
                      : type === 'smell'
                        ? 'Scent — immediate and unmediated living'
                        : type === 'body'
                          ? 'Embodied signal — living more requires a body that is present'
                          : 'Sensory signal — name it so reclaimed capacity becomes actual experience',
          });
        }
      }
    }

    if (senses.length === 0) {
      gaps.push('No explicit sensory or embodied presence found — reclaimed capacity risks remaining abstract');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          senses.push({
            item: line,
            type: 'unknown',
            potency: 'low',
            note: 'Candidate for sensory investment — name what the body notices or the capacity stays mental',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'senses-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { senses, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'senses-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
