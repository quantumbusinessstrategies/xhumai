import { logUsage } from '../../backend/utils/logger';

/**
 * Inhabit Extractor Capability
 * Surfaces ways reclaimed capacity, freed hours, and open space can be inhabited
 * so that "live more" becomes concrete presence rather than an empty calendar or deferred intention.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - reclaim-extractor     → hours returned
 * - stillness-extractor   → conditions of quiet
 * - savor-extractor       → moments to slow into
 * - presence-extractor    → aliveness in the now
 * - margin-extractor      → buffers that can be lived
 */

export interface InhabitItem {
  item: string;
  type?: 'time' | 'space' | 'attention' | 'body' | 'relationship' | 'unknown';
  note?: string;
}

export interface InhabitResult {
  inhabits: InhabitItem[];
  gaps: string[];
}

export async function runInhabitExtractor(input: string): Promise<InhabitResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract inhabit signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const inhabitPatterns = [
      /\b(inhabit|live into|actually do|be in|presence|use the time|spend the hours|what to do with|fill the space)\b/i,
      /\b(freed|reclaimed|open|margin|buffer|empty|available time|hours back)\b/i,
      /\b(instead of|rather than|not just free|actually live|inhabit the)\b/i,
    ];

    const timeHints = /\b(time|hours|day|week|moment|window)\b/i;
    const spaceHints = /\b(space|room|calendar|schedule|gap)\b/i;
    const attentionHints = /\b(attention|focus|mind|notice|present)\b/i;
    const bodyHints = /\b(body|rest|walk|eat|sleep|move|breathe)\b/i;
    const relationshipHints = /\b(people|friend|family|partner|conversation|together)\b/i;
    const gapHints = /\b(don't know what to do|empty|just free|no plan|waste|scroll|default)\b/i;

    const inhabits: InhabitItem[] = [];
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

      if (inhabitPatterns.some(p => p.test(cleaned))) {
        let type: InhabitItem['type'] = 'unknown';
        if (bodyHints.test(cleaned)) type = 'body';
        else if (relationshipHints.test(cleaned)) type = 'relationship';
        else if (attentionHints.test(cleaned)) type = 'attention';
        else if (spaceHints.test(cleaned)) type = 'space';
        else if (timeHints.test(cleaned)) type = 'time';

        if (!inhabits.some(i => i.item === cleaned)) {
          inhabits.push({
            item: cleaned,
            type,
            note:
              type === 'body'
                ? 'Body-level inhabiting — rest, movement, or sensory presence so reclaimed capacity is lived in the organism'
                : type === 'relationship'
                  ? 'Relational inhabiting — time with people that turns freed hours into shared living'
                  : type === 'attention'
                    ? 'Attentional inhabiting — deliberate noticing so open space is not immediately refilled by default stimulus'
                    : type === 'space'
                      ? 'Spatial inhabiting — how the open calendar or room is actually entered rather than left blank'
                      : type === 'time'
                        ? 'Temporal inhabiting — concrete use of the returned hours so living more is not deferred'
                        : 'Inhabit signal — surface how capacity returns to actual living rather than remaining abstract freedom',
          });
        }
      }
    }

    if (inhabits.length === 0) {
      gaps.push('No explicit inhabit signals found — reclaimed capacity may remain abstract or immediately refilled');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          inhabits.push({
            item: line,
            type: 'unknown',
            note: 'Candidate for inhabit review — check whether this can become a concrete way of living the returned capacity',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'inhabit-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { inhabits, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'inhabit-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
