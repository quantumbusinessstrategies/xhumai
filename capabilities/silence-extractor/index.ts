import { logUsage } from '../../backend/utils/logger';

/**
 * Silence Extractor Capability
 * Surfaces spaces of silence, quiet, non-stimulation, and absence of input
 * so reclaimed capacity can be inhabited without immediately filling it with more content, work, or noise.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - stillness-extractor   → conditions of quiet non-doing
 * - presence-extractor    → aliveness in the now
 * - rest-extractor        → protected non-work time
 * - margin-extractor      → unscheduled space
 * - silence-extractor     → the absence that lets living more actually arrive
 */

export interface SilenceItem {
  item: string;
  type?: 'quiet' | 'solitude' | 'non-input' | 'pause' | 'nature' | 'unknown';
  depth?: 'high' | 'medium' | 'low';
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
      /\b(silence|quiet|still|solitude|alone time|no input|unplugged|offline|no phone|no notifications)\b/i,
      /\b(pause|stop|nothing|empty|space|gap|breath|just be|not doing)\b/i,
      /\b(nature|walk|sit|meditate|listen|notice without)\b/i,
    ];

    const quietHints = /\b(quiet|silence|still|peaceful|calm)\b/i;
    const solitudeHints = /\b(alone|solitude|by myself|no one)\b/i;
    const nonInputHints = /\b(no input|unplugged|offline|no phone|no screen|notifications off)\b/i;
    const pauseHints = /\b(pause|stop|rest|gap|space between)\b/i;
    const natureHints = /\b(nature|outside|walk|garden|forest|sky)\b/i;
    const highHints = /\b(deep|full|complete|all day|hours|morning)\b/i;
    const lowHints = /\b(brief|quick|moment|minute)\b/i;
    const gapHints = /\b(always on|never quiet|constant|noise|busy|no space)\b/i;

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
        else if (solitudeHints.test(cleaned)) type = 'solitude';
        else if (nonInputHints.test(cleaned)) type = 'non-input';
        else if (pauseHints.test(cleaned)) type = 'pause';
        else if (natureHints.test(cleaned)) type = 'nature';

        let depth: SilenceItem['depth'] = 'medium';
        if (highHints.test(cleaned)) depth = 'high';
        else if (lowHints.test(cleaned)) depth = 'low';

        if (!silences.some(s => s.item === cleaned)) {
          silences.push({
            item: cleaned,
            type,
            depth,
            note:
              type === 'quiet'
                ? 'Quiet space — protect so capacity is not immediately refilled'
                : type === 'solitude'
                  ? 'Solitude — the room where living more can arrive without audience'
                  : type === 'non-input'
                    ? 'Non-input — absence of stimulation so presence can surface'
                    : type === 'pause'
                      ? 'Intentional pause — the gap that returns capacity to life'
                      : 'Silence candidate — leave it unfilled',
          });
        }
      }
    }

    if (silences.length === 0) {
      gaps.push('No explicit silence signals found — quiet remains unclaimed');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          silences.push({
            item: line,
            type: 'unknown',
            depth: 'medium',
            note: 'Candidate for silence review — where can the input stop?',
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
