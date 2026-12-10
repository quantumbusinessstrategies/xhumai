import { logUsage } from '../../backend/utils/logger';

/**
 * Gratitude Extractor Capability
 * Surfaces moments, people, conditions, and experiences that can be appreciated
 * so reclaimed capacity is invested in actual living more through gratitude rather than remaining abstract.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - savor-extractor       → moments to slow into
 * - delight-extractor     → sources of joy
 * - presence-extractor    → aliveness in the now
 * - enough-extractor      → what is already sufficient
 * - gratitude-extractor   → the quality of appreciation that makes living more vivid
 */

export interface GratitudeItem {
  item: string;
  type?: 'person' | 'moment' | 'condition' | 'experience' | 'thing' | 'unknown';
  potency?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface GratitudeResult {
  gratitudes: GratitudeItem[];
  gaps: string[];
}

export async function runGratitudeExtractor(input: string): Promise<GratitudeResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract gratitude signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const gratitudePatterns = [
      /\b(grateful|gratitude|thankful|appreciate|appreciation|blessed|lucky|fortunate)\b/i,
      /\b(love|joy|happy|smile|warm|kind|support|family|friends|health)\b/i,
      /\b(already|have|enough|simple|small|daily|everyday)\b/i,
    ];

    const personHints = /\b(family|friend|partner|child|parent|colleague|team|someone)\b/i;
    const momentHints = /\b(moment|time|when|today|morning|evening|this)\b/i;
    const conditionHints = /\b(health|home|peace|safety|freedom|time)\b/i;
    const experienceHints = /\b(experience|trip|meal|walk|conversation|work)\b/i;
    const highHints = /\b(deeply|very|extremely|so|much|huge|core)\b/i;
    const lowHints = /\b(a bit|somewhat|small|little|sometimes)\b/i;
    const gapHints = /\b(never|don't|forget|too busy|no time to|can't appreciate)\b/i;

    const gratitudes: GratitudeItem[] = [];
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

      if (gratitudePatterns.some(p => p.test(cleaned))) {
        let type: GratitudeItem['type'] = 'unknown';
        if (personHints.test(cleaned)) type = 'person';
        else if (momentHints.test(cleaned)) type = 'moment';
        else if (conditionHints.test(cleaned)) type = 'condition';
        else if (experienceHints.test(cleaned)) type = 'experience';

        let potency: GratitudeItem['potency'] = 'medium';
        if (highHints.test(cleaned)) potency = 'high';
        else if (lowHints.test(cleaned)) potency = 'low';

        if (!gratitudes.some(g => g.item === cleaned)) {
          gratitudes.push({
            item: cleaned,
            type,
            potency,
            note:
              type === 'person'
                ? 'Person to appreciate — let reclaimed capacity reach them'
                : type === 'moment'
                  ? 'Moment to savor — slow down and inhabit it'
                  : type === 'condition'
                    ? 'Condition already sufficient — notice it instead of chasing more'
                    : type === 'experience'
                      ? 'Experience to be grateful for — invest presence here'
                      : 'Gratitude signal — name it so living more includes appreciation',
          });
        }
      }
    }

    if (gratitudes.length === 0) {
      gaps.push('No explicit gratitude signals found — reclaimed capacity risks staying abstract');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          gratitudes.push({
            item: line,
            type: 'unknown',
            potency: 'low',
            note: 'Candidate for gratitude — what here is already worth appreciating?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'gratitude-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { gratitudes, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'gratitude-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
