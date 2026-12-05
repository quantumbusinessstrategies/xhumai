import { logUsage } from '../../backend/utils/logger';

/**
 * Stillness Extractor Capability
 * Surfaces opportunities for intentional stillness, quiet, and non-doing
 * so that reclaimed capacity is not immediately refilled with more activity,
 * and living more includes the space between rather than constant motion.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - breath-extractor    → physiological pause
 * - rest-extractor      → protected non-work time
 * - margin-extractor    → slack that makes stillness possible
 * - inhabit-extractor   → how to occupy the open space
 * - stillness-extractor → the quality of not-filling the space
 */

export interface StillnessItem {
  item: string;
  type?: 'quiet' | 'non-doing' | 'space' | 'practice' | 'unknown';
  duration?: 'micro' | 'session' | 'extended';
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
      /\b(still|stillness|quiet|silence|empty|nothing|just be|non-doing|do nothing)\b/i,
      /\b(space between|open space|unscheduled|blank|margin|pause without)\b/i,
      /\b(sit|walk without|gaze|listen without|no agenda|no phone)\b/i,
    ];

    const quietHints = /\b(quiet|silence|hush|calm|peaceful)\b/i;
    const nonDoingHints = /\b(nothing|non-doing|do nothing|just sit|no task)\b/i;
    const spaceHints = /\b(space|gap|between|unfilled|open|blank)\b/i;
    const practiceHints = /\b(practice|daily|habit|ritual|meditation)\b/i;
    const microHints = /\b(moment|minute|breath|brief)\b/i;
    const extendedHints = /\b(hour|morning|evening|day|weekend)\b/i;
    const gapHints = /\b(always doing|fill every|can't sit still|no empty|busy busy|no silence)\b/i;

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
        if (quietHints.test(cleaned)) type = 'quiet';
        else if (nonDoingHints.test(cleaned)) type = 'non-doing';
        else if (spaceHints.test(cleaned)) type = 'space';
        else if (practiceHints.test(cleaned)) type = 'practice';

        let duration: StillnessItem['duration'] = 'session';
        if (microHints.test(cleaned)) duration = 'micro';
        else if (extendedHints.test(cleaned)) duration = 'extended';

        if (!stillnesses.some(s => s.item === cleaned)) {
          stillnesses.push({
            item: cleaned,
            type,
            duration,
            note:
              type === 'quiet'
                ? 'Quiet — protect it so reclaimed capacity is not immediately filled with noise'
                : type === 'non-doing'
                  ? 'Non-doing — the purest form of living more; do not schedule a task into it'
                  : type === 'space'
                    ? 'Open space — leave it unfilled so living more has room to arrive'
                    : type === 'practice'
                      ? 'Stillness practice — make it habitual so motion is not the default'
                      : 'Stillness signal — name it so capacity is not automatically re-occupied',
          });
        }
      }
    }

    if (stillnesses.length === 0) {
      gaps.push('No explicit stillness or non-doing signals found — reclaimed time may still be filled by default');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          stillnesses.push({
            item: line,
            type: 'unknown',
            duration: 'micro',
            note: 'Candidate for stillness — what would happen if this space stayed empty for a moment?',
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
