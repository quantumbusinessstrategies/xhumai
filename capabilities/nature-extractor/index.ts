import { logUsage } from '../../backend/utils/logger';

/**
 * Nature Extractor Capability
 * Surfaces opportunities for nature, outdoors, elements, weather, plants, animals,
 * and natural rhythms so reclaimed capacity is invested in actual living more
 * through connection to the living world rather than residual indoor work or
 * default digital stimulation.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - senses-extractor     → embodied attention
 * - awe-extractor        → expansive aliveness
 * - restoration-extractor → practices that renew
 * - stillness-extractor  → non-doing space
 * - nature-extractor     → the living world that makes living more concrete
 */

export interface NatureItem {
  item: string;
  type?: 'outdoor' | 'element' | 'rhythm' | 'living' | 'unknown';
  accessibility?: 'immediate' | 'nearby' | 'planned';
  note?: string;
}

export interface NatureResult {
  natures: NatureItem[];
  gaps: string[];
}

export async function runNatureExtractor(input: string): Promise<NatureResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract nature signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const naturePatterns = [
      /\b(nature|outdoor|outside|walk|hike|park|garden|tree|forest|ocean|river|mountain|sky|sun|rain|wind)\b/i,
      /\b(plant|flower|bird|animal|pet|garden|soil|dirt|fresh air|green)\b/i,
      /\b(sunrise|sunset|dawn|dusk|season|weather|storm|snow|beach)\b/i,
      /\b(no time outside|stuck indoors|too much screen|need fresh air|craving nature)\b/i,
    ];

    const outdoorHints = /\b(walk|hike|park|outside|outdoor|trail|beach)\b/i;
    const elementHints = /\b(sun|rain|wind|sky|weather|storm|air)\b/i;
    const rhythmHints = /\b(sunrise|sunset|season|dawn|dusk|cycle)\b/i;
    const livingHints = /\b(plant|tree|bird|animal|garden|flower|pet)\b/i;
    const immediateHints = /\b(now|today|window|balcony|nearby|step outside)\b/i;
    const gapHints = /\b(no time outside|stuck indoors|too much screen|never go out|craving nature|need fresh air)\b/i;

    const natures: NatureItem[] = [];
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

      if (naturePatterns.some(p => p.test(cleaned))) {
        let type: NatureItem['type'] = 'unknown';
        if (outdoorHints.test(cleaned)) type = 'outdoor';
        else if (elementHints.test(cleaned)) type = 'element';
        else if (rhythmHints.test(cleaned)) type = 'rhythm';
        else if (livingHints.test(cleaned)) type = 'living';

        let accessibility: NatureItem['accessibility'] = 'planned';
        if (immediateHints.test(cleaned)) accessibility = 'immediate';
        else if (/nearby|local|close|short/.test(cleaned)) accessibility = 'nearby';

        if (!natures.some(n => n.item === cleaned)) {
          natures.push({
            item: cleaned,
            type,
            accessibility,
            note:
              type === 'outdoor'
                ? 'Outdoor opportunity — step out so reclaimed capacity meets the living world'
                : type === 'element'
                  ? 'Elemental contact — weather or sky as free living more'
                  : type === 'rhythm'
                    ? 'Natural rhythm — align a window with sunrise, season, or dusk'
                    : type === 'living'
                      ? 'Living thing — plant, animal, or garden as concrete living more'
                      : 'Nature signal — protect or schedule the outdoor contact',
          });
        }
      }
    }

    if (natures.length === 0) {
      gaps.push('No explicit nature or outdoor signals found — reclaimed capacity may stay indoors and digital');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          natures.push({
            item: line,
            type: 'unknown',
            accessibility: 'planned',
            note: 'Candidate for nature contact — what would stepping outside change here?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'nature-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { natures, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'nature-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
