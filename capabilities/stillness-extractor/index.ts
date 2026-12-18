import { logUsage } from '../../backend/utils/logger';

/**
 * Stillness Extractor Capability
 * Surfaces intentional stillness, quiet, non-doing, and spaces free of input
 * so reclaimed capacity is not immediately refilled with more work, stimulation,
 * or residual mental activity and can actually be lived.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - breath-extractor    → physiological resets
 * - rest-extractor      → protected recovery time
 * - margin-extractor    → slack that makes stillness possible
 * - senses-extractor    → embodied presence
 * - stillness-extractor → the deliberate absence that returns capacity to living
 */

export interface StillnessItem {
  item: string;
  type?: 'quiet' | 'non-doing' | 'space' | 'practice' | 'unknown';
  depth?: 'deep' | 'micro' | 'ambient';
  note?: string;
}

export interface StillnessResult {
  stillnesses: StillnessItem[];
  gaps: string[];
}

export async function runStillnessExtractor(input: string): Promise<StillnessResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract stillness signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const stillnessPatterns = [
      /\b(still|quiet|silence|empty|nothing|pause|rest|sit|breathe|alone|no input|no screen|offline)\b/i,
      /\b(do nothing|just be|non-doing|unplug|log off|close eyes|sit still|empty space)\b/i,
      /\b(no notifications|airplane mode|deep rest|true rest|not productive)\b/i,
    ];

    const quietHints = /\b(quiet|silence|silent|calm|peaceful|no noise)\b/i;
    const nonDoingHints = /\b(do nothing|non-doing|just sit|just be|nothing to do)\b/i;
    const spaceHints = /\b(space|gap|margin|unscheduled|open|empty calendar|buffer)\b/i;
    const practiceHints = /\b(practice|daily|habit|ritual|meditation|sitting)\b/i;
    const deepHints = /\b(deep|long|hours|true|real|complete)\b/i;
    const microHints = /\b(moment|minute|breath|micro|quick)\b/i;
    const gapHints = /\b(always on|never stop|constant|can't sit|fill every|no quiet|always something)\b/i;

    const stillnesses: StillnessItem[] = [];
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

      if (stillnessPatterns.some(p => p.test(cleaned))) {
        let type: StillnessItem['type'] = 'unknown';
        if (nonDoingHints.test(cleaned)) type = 'non-doing';
        else if (quietHints.test(cleaned)) type = 'quiet';
        else if (spaceHints.test(cleaned)) type = 'space';
        else if (practiceHints.test(cleaned)) type = 'practice';

        let depth: StillnessItem['depth'] = 'ambient';
        if (deepHints.test(cleaned)) depth = 'deep';
        else if (microHints.test(cleaned)) depth = 'micro';

        if (!stillnesses.some(s => s.item === cleaned)) {
          stillnesses.push({
            item: cleaned,
            type,
            depth,
            note:
              type === 'non-doing'
                ? 'Non-doing — protect it so capacity is not immediately refilled'
                : type === 'quiet'
                  ? 'Quiet — the absence of input that lets living more actually arrive'
                  : type === 'space'
                    ? 'Open space — keep it from being colonized by the next task'
                    : type === 'practice'
                      ? 'Stillness practice — the repeatable return of capacity to life'
                      : 'Stillness signal — name it so residual work does not claim the reclaimed hours',
          });
        }
      }
    }

    if (stillnesses.length === 0) {
      gaps.push('No explicit stillness or non-doing signals found — reclaimed capacity may be immediately refilled');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          stillnesses.push({
            item: line,
            type: 'unknown',
            depth: 'micro',
            note: 'Candidate for stillness — what would one intentional period of non-doing change here?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'stillness-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { stillnesses, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'stillness-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
