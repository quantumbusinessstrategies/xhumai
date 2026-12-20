import { logUsage } from '../../backend/utils/logger';

/**
 * Leisure Extractor Capability
 * Surfaces intentional leisure, play, recreation, rest-beyond-stillness, and non-productive activities
 * that invest reclaimed capacity in actual living so hours are not immediately refilled with more work,
 * deferred productivity, or residual optimization.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - savor-extractor      → lingering in moments
 * - inhabit-extractor    → filling open space concretely
 * - stillness-extractor  → non-doing and quiet
 * - presence-extractor   → aliveness conditions
 * - leisure-extractor    → active, chosen non-work that is the living itself
 */

export interface LeisureItem {
  item: string;
  type?: 'play' | 'recreation' | 'rest' | 'hobby' | 'social' | 'unknown';
  intentional?: boolean;
  note?: string;
}

export interface LeisureResult {
  leisures: LeisureItem[];
  gaps: string[];
}

export async function runLeisureExtractor(input: string): Promise<LeisureResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract leisure signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const leisurePatterns = [
      /\b(leisure|play|playful|recreation|hobby|fun|enjoy|rest beyond|vacation|day off|weekend|unwind|recreate)\b/i,
      /\b(game|sport|walk in nature|music|art|read for pleasure|cook for joy|dance|explore)\b/i,
      /\b(intentional free time|chosen non-work|living time|actually living)\b/i,
    ];

    const playHints = /\b(play|game|playful|toy|sport|fun)\b/i;
    const recreationHints = /\b(recreation|recreate|hobby|explore|adventure|nature)\b/i;
    const restHints = /\b(rest|nap|sleep|recover|unwind|nothing)\b/i;
    const hobbyHints = /\b(hobby|craft|make for pleasure|garden|paint|music)\b/i;
    const socialHints = /\b(friends|family|social|gather|together|conversation for joy)\b/i;
    const intentionalHints = /\b(intentional|chose|chosen|planned|protected|scheduled for living)\b/i;
    const gapHints = /\b(no time|too busy|always working|guilt about rest|productivity hangover|should be working)\b/i;

    const leisures: LeisureItem[] = [];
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

      if (leisurePatterns.some(p => p.test(cleaned))) {
        let type: LeisureItem['type'] = 'unknown';
        if (playHints.test(cleaned)) type = 'play';
        else if (recreationHints.test(cleaned)) type = 'recreation';
        else if (restHints.test(cleaned)) type = 'rest';
        else if (hobbyHints.test(cleaned)) type = 'hobby';
        else if (socialHints.test(cleaned)) type = 'social';

        const intentional = intentionalHints.test(cleaned);

        if (!leisures.some(e => e.item === cleaned)) {
          leisures.push({
            item: cleaned,
            type,
            intentional,
            note:
              type === 'play'
                ? 'Play signal — protect it so reclaimed capacity becomes actual living, not deferred work'
                : type === 'recreation'
                  ? 'Recreation — treat as the point, not recovery for more productivity'
                  : type === 'rest'
                    ? 'Rest beyond stillness — allow it without residual work-mode guilt'
                    : type === 'hobby'
                      ? 'Hobby for its own sake — keep it free of optimization'
                      : type === 'social'
                        ? 'Social leisure — invest capacity in presence with others'
                        : 'Leisure signal — name and protect so hours return to living more',
          });
        }
      }
    }

    if (leisures.length === 0) {
      gaps.push('No explicit leisure / play / non-work living signals found — capacity may still be oriented toward productivity by default');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          leisures.push({
            item: line,
            type: 'unknown',
            intentional: false,
            note: 'Candidate for leisure — reframe or protect as living rather than residual work',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'leisure-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { leisures, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'leisure-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
