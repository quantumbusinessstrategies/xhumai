import { logUsage } from '../../backend/utils/logger';

/**
 * Awe Extractor Capability
 * Surfaces moments, environments, and experiences that evoke awe, wonder,
 * and expansive aliveness so reclaimed capacity is invested in actual living
 * more rather than residual productivity or default stimulation.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - wonder-extractor     → curiosity and open questioning
 * - senses-extractor     → embodied presence
 * - presence-extractor   → quality of being here
 * - leisure-extractor    → non-productive living
 * - awe-extractor        → the expansive quality that makes living more vivid and memorable
 */

export interface AweItem {
  item: string;
  type?: 'nature' | 'scale' | 'beauty' | 'mystery' | 'human' | 'unknown';
  intensity?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface AweResult {
  awes: AweItem[];
  gaps: string[];
}

export async function runAweExtractor(input: string): Promise<AweResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract awe signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const awePatterns = [
      /\b(awe|awesome|wonder|wonderful|magnificent|vast|infinite|expansive|breathtaking|sublime)\b/i,
      /\b(nature|sky|stars|ocean|mountain|forest|sunrise|sunset|universe|cosmos)\b/i,
      /\b(beauty|beautiful|gorgeous|stunning|majestic|grand|epic)\b/i,
      /\b(mystery|unknown|beyond|bigger than|perspective|small|humble)\b/i,
    ];

    const natureHints = /\b(nature|sky|stars|ocean|mountain|forest|tree|river|sunset|sunrise|wildlife)\b/i;
    const scaleHints = /\b(vast|infinite|universe|cosmos|scale|bigger|small|perspective)\b/i;
    const beautyHints = /\b(beauty|beautiful|gorgeous|stunning|art|music|design)\b/i;
    const mysteryHints = /\b(mystery|unknown|wonder|curious|beyond|awe)\b/i;
    const humanHints = /\b(people|human|kindness|courage|love|connection|story)\b/i;
    const highHints = /\b(deep|profound|overwhelming|completely|totally|left me)\b/i;
    const lowHints = /\b(a bit|somewhat|small|brief|momentary)\b/i;
    const gapHints = /\b(no time|too busy|never stop|always working|no wonder|can't slow)\b/i;

    const awes: AweItem[] = [];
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

      if (awePatterns.some(p => p.test(cleaned))) {
        let type: AweItem['type'] = 'unknown';
        if (natureHints.test(cleaned)) type = 'nature';
        else if (scaleHints.test(cleaned)) type = 'scale';
        else if (beautyHints.test(cleaned)) type = 'beauty';
        else if (mysteryHints.test(cleaned)) type = 'mystery';
        else if (humanHints.test(cleaned)) type = 'human';

        let intensity: AweItem['intensity'] = 'medium';
        if (highHints.test(cleaned)) intensity = 'high';
        else if (lowHints.test(cleaned)) intensity = 'low';

        if (!awes.some(a => a.item === cleaned)) {
          awes.push({
            item: cleaned,
            type,
            intensity,
            note:
              type === 'nature'
                ? 'Natural awe — let reclaimed capacity meet the living world'
                : type === 'scale'
                  ? 'Scale that restores perspective — use it to shrink residual work mode'
                  : type === 'beauty'
                    ? 'Beauty to inhabit — invest presence here instead of scrolling past'
                    : type === 'mystery'
                      ? 'Mystery that invites wonder — stay with it instead of solving it away'
                      : type === 'human'
                        ? 'Human awe — notice what expands aliveness in people'
                        : 'Awe signal — name it so living more includes expansiveness',
          });
        }
      }
    }

    if (awes.length === 0) {
      gaps.push('No explicit awe or wonder signals found — reclaimed capacity risks staying narrow or productive');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          awes.push({
            item: line,
            type: 'unknown',
            intensity: 'low',
            note: 'Candidate for awe — what here could expand if you slowed into it?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'awe-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { awes, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'awe-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
