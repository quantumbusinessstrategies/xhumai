import { logUsage } from '../../backend/utils/logger';

/**
 * Silence Extractor Capability
 * Surfaces intentional silence, non-stimulation, quiet intervals, and absence of input
 * that create space for living more instead of filling every reclaimed minute with more content, work, or noise.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - stillness-extractor   → empty space that lets living occur
 * - rest-extractor        → protected non-work time
 * - margin-extractor      → slack that makes silence possible
 * - senses-extractor      → embodied presence that silence can deepen
 * - silence-extractor     → the absence that returns capacity to actual living
 */

export interface SilenceItem {
  item: string;
  type?: 'quiet' | 'interval' | 'absence' | 'non-stimulation' | 'unknown';
  accessibility?: 'immediate' | 'scheduled' | 'conditional';
  note?: string;
}

export interface SilenceResult {
  silences: SilenceItem[];
  gaps: string[];
}

export async function runSilenceExtractor(input: string): Promise<SilenceResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract silence signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const silencePatterns = [
      /\b(silence|silent|quiet|stillness|pause|nothing|empty|absence)\b/i,
      /\b(no input|no screen|no notification|unplug|offline|alone with)\b/i,
      /\b(between|before|after|morning quiet|evening quiet|walk without)\b/i,
      /\b(noise|constant|always on|filled|stimulation|content)\b/i,
    ];

    const quietHints = /\b(quiet|silence|still|peaceful|calm)\b/i;
    const intervalHints = /\b(pause|break|between|window|interval|moment)\b/i;
    const absenceHints = /\b(nothing|empty|absence|void|blank)\b/i;
    const nonStimHints = /\b(no screen|no phone|offline|unplug|no input|no notification)\b/i;
    const immediateHints = /\b(now|anytime|always available|one minute|close the)\b/i;
    const gapHints = /\b(no quiet|can't stop|always on|constant noise|filled every|no space)\b/i;

    const silences: SilenceItem[] = [];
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

      if (silencePatterns.some(p => p.test(cleaned))) {
        let type: SilenceItem['type'] = 'unknown';
        if (quietHints.test(cleaned)) type = 'quiet';
        else if (intervalHints.test(cleaned)) type = 'interval';
        else if (absenceHints.test(cleaned)) type = 'absence';
        else if (nonStimHints.test(cleaned)) type = 'non-stimulation';

        let accessibility: SilenceItem['accessibility'] = 'scheduled';
        if (immediateHints.test(cleaned) || type === 'quiet') accessibility = 'immediate';

        if (!silences.some(s => s.item === cleaned)) {
          silences.push({
            item: cleaned,
            type,
            accessibility,
            note:
              type === 'quiet'
                ? 'Intentional quiet — protect it so reclaimed capacity lands in living, not more input'
                : type === 'interval'
                  ? 'Silence interval — insert it before the next automatic fill'
                  : type === 'absence'
                    ? 'Absence of input — the space that lets living more become actual'
                    : type === 'non-stimulation'
                      ? 'Non-stimulation — remove the default fill so capacity returns to presence'
                      : 'Silence signal — name the quiet so hours return to living more',
          });
        }
      }
    }

    if (silences.length === 0) {
      gaps.push('No explicit silence or non-stimulation signals found — reclaimed capacity risks being refilled with noise');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          silences.push({
            item: line,
            type: 'unknown',
            accessibility: 'immediate',
            note: 'Candidate for intentional silence — what would one minute of non-stimulation change here?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'silence-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { silences, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'silence-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
