import { logUsage } from '../../backend/utils/logger';

/**
 * Stillness Extractor Capability
 * Surfaces opportunities for stillness, silence, non-doing, and deliberate pause
 * so reclaimed capacity is invested in actual rest and presence rather than residual activity or deferred living.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - breath-extractor    → physiological resets
 * - presence-extractor  → moments of aliveness
 * - ritual-extractor    → transitions that separate work from life
 * - margin-extractor    → buffers that make space
 * - stillness-extractor → the quiet that lets living happen
 */

export interface StillnessItem {
  item: string;
  type?: 'silence' | 'pause' | 'non-doing' | 'space' | 'unknown';
  depth?: 'deep' | 'medium' | 'light';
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
      /\b(still|stillness|silence|quiet|pause|rest|nothing|do nothing|non-doing|space|empty|unhurried)\b/i,
      /\b(sit|be|just be|not doing|no agenda|slow|slow down|breathe)\b/i,
      /\b(morning quiet|evening quiet|no phone|offline|unplugged)\b/i,
    ];

    const silenceHints = /\b(silence|quiet|no sound|hush)\b/i;
    const pauseHints = /\b(pause|stop|break|interlude|moment)\b/i;
    const nonDoingHints = /\b(do nothing|nothing|non-doing|just sit|be)\b/i;
    const spaceHints = /\b(space|room|empty|open|margin)\b/i;
    const deepHints = /\b(deep|long|hours|extended|true)\b/i;
    const lightHints = /\b(brief|quick|moment|short)\b/i;
    const gapHints = /\b(always busy|no time|can't stop|constant|never quiet|no pause)\b/i;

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
        if (silenceHints.test(cleaned)) type = 'silence';
        else if (nonDoingHints.test(cleaned)) type = 'non-doing';
        else if (pauseHints.test(cleaned)) type = 'pause';
        else if (spaceHints.test(cleaned)) type = 'space';

        let depth: StillnessItem['depth'] = 'medium';
        if (deepHints.test(cleaned)) depth = 'deep';
        else if (lightHints.test(cleaned)) depth = 'light';

        if (!stillnesses.some(s => s.item === cleaned)) {
          stillnesses.push({
            item: cleaned,
            type,
            depth,
            note:
              type === 'silence'
                ? 'Silence — protect it so presence can arrive'
                : type === 'non-doing'
                  ? 'Non-doing — the capacity that lets living more happen'
                  : type === 'pause'
                    ? 'Deliberate pause — edge that stops residual work'
                    : type === 'space'
                      ? 'Open space — room for living rather than filling'
                      : 'Stillness signal — let the quiet be the point',
          });
        }
      }
    }

    if (stillnesses.length === 0) {
      gaps.push('No explicit stillness signals found — capacity remains filled by default');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          stillnesses.push({
            item: line,
            type: 'unknown',
            depth: 'medium',
            note: 'Candidate for stillness — what can be left unfilled?',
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
