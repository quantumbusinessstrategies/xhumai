import { logUsage } from '../../backend/utils/logger';

/**
 * Spontaneity Extractor Capability
 * Surfaces opportunities for spontaneous, unplanned living, serendipity, open windows, and resistance to over-scheduling
 * so reclaimed capacity becomes actual living more instead of optimized or pre-filled time.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - margin-extractor     → slack and unclaimed time
 * - stillness-extractor  → deliberate pause and non-doing
 * - play-extractor       → joy and non-productive pleasure
 * - inhabit-extractor    → concrete presence in freed space
 */

export interface SpontaneityItem {
  item: string;
  type?: 'window' | 'resistance' | 'invitation' | 'condition' | 'unknown';
  note?: string;
}

export interface SpontaneityResult {
  spontaneities: SpontaneityItem[];
  gaps: string[];
}

export async function runSpontaneityExtractor(input: string): Promise<SpontaneityResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract spontaneity signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const spontaneityPatterns = [
      /\b(spontaneous|unplanned|serendipity|open window|free afternoon|nothing scheduled|drop everything|impulse|whim)\b/i,
      /\b(leave open|leave blank|don't plan|unscheduled|room for|space for whatever)\b/i,
      /\b(just go|wander|see what happens|follow the moment)\b/i,
    ];

    const windowHints = /\b(window|afternoon|evening|weekend|hour|slot|gap)\b/i;
    const resistanceHints = /\b(over-scheduled|packed|no room|always planned|can't deviate|too rigid)\b/i;
    const invitationHints = /\b(invitation|come over|join|adventure|explore|try)\b/i;
    const conditionHints = /\b(when free|if nothing|empty calendar|open day)\b/i;
    const gapHints = /\b(over-planned|no free time|always scheduled|packed calendar|no room for|can't be spontaneous)\b/i;

    const spontaneities: SpontaneityItem[] = [];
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

      if (spontaneityPatterns.some(p => p.test(cleaned))) {
        let type: SpontaneityItem['type'] = 'unknown';
        if (windowHints.test(cleaned)) type = 'window';
        else if (resistanceHints.test(cleaned)) type = 'resistance';
        else if (invitationHints.test(cleaned)) type = 'invitation';
        else if (conditionHints.test(cleaned)) type = 'condition';

        if (!spontaneities.some(e => e.item === cleaned)) {
          spontaneities.push({
            item: cleaned,
            type,
            note:
              type === 'window'
                ? 'Open window — protect it from being filled so living more can arise spontaneously'
                : type === 'resistance'
                  ? 'Resistance to over-scheduling — lean into it so capacity stays available for the unplanned'
                  : type === 'invitation'
                    ? 'Invitation to spontaneity — accept it so reclaimed time becomes actual living'
                    : type === 'condition'
                      ? 'Condition that enables spontaneity — recreate it deliberately'
                      : 'Spontaneity signal — name it so reclaimed capacity is not immediately optimized away',
          });
        }
      }
    }

    if (spontaneities.length === 0) {
      gaps.push('No explicit spontaneity / unplanned-living signals found — reclaimed capacity may still default to scheduled or productive filling');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          spontaneities.push({
            item: line,
            type: 'unknown',
            note: 'Candidate for spontaneity — leave space unfilled so living more can emerge instead of being planned',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'spontaneity-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { spontaneities, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'spontaneity-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
