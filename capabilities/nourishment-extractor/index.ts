import { logUsage } from '../../backend/utils/logger';

/**
 * Nourishment Extractor Capability
 * Surfaces what nourishes the person — relationships, nature, creative acts,
 * beauty, rest, food, movement, and other sources of genuine replenishment —
 * so reclaimed capacity is invested in actual living more rather than default
 * activity or residual work mode.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - energy-extractor     → what drains vs restores
 * - rest-extractor       → protected non-work time
 * - presence-extractor   → quality of being here
 * - savor-extractor      → moments to slow into
 * - delight-extractor    → small pleasures
 * - nourishment-extractor → the deeper replenishment that makes living sustainable
 */

export interface NourishmentItem {
  item: string;
  type?: 'relationship' | 'nature' | 'creative' | 'body' | 'beauty' | 'rest' | 'unknown';
  frequency?: 'daily' | 'weekly' | 'occasional' | 'missing';
  note?: string;
}

export interface NourishmentResult {
  nourishments: NourishmentItem[];
  gaps: string[];
}

export async function runNourishmentExtractor(input: string): Promise<NourishmentResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract nourishment signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const nourishmentPatterns = [
      /\b(nourish|nourishing|replenish|restore|feed|feed me|sustain)\b/i,
      /\b(friend|family|partner|kids|connection|conversation|dinner with)\b/i,
      /\b(walk|nature|outside|sun|garden|ocean|trees|hike)\b/i,
      /\b(create|draw|write|music|cook|make something)\b/i,
      /\b(sleep|rest|nap|slow morning|body|movement|yoga|stretch)\b/i,
      /\b(beauty|art|music|book|film|quiet time)\b/i,
    ];

    const relationshipHints = /\b(friend|family|partner|kids|people|call|visit|dinner)\b/i;
    const natureHints = /\b(nature|outside|walk|sun|garden|trees|ocean|hike|fresh air)\b/i;
    const creativeHints = /\b(create|draw|write|music|cook|make|art|project)\b/i;
    const bodyHints = /\b(body|sleep|rest|movement|yoga|exercise|stretch|nourish the body)\b/i;
    const beautyHints = /\b(beauty|art|music|book|film|aesthetic|pretty)\b/i;
    const gapHints = /\b(no time for|haven't|missing|starved|depleted|running on empty|only work)\b/i;

    const nourishments: NourishmentItem[] = [];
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

      if (nourishmentPatterns.some(p => p.test(cleaned))) {
        let type: NourishmentItem['type'] = 'unknown';
        if (relationshipHints.test(cleaned)) type = 'relationship';
        else if (natureHints.test(cleaned)) type = 'nature';
        else if (creativeHints.test(cleaned)) type = 'creative';
        else if (bodyHints.test(cleaned)) type = 'body';
        else if (beautyHints.test(cleaned)) type = 'beauty';
        else type = 'rest';

        let frequency: NourishmentItem['frequency'] = 'occasional';
        if (/\b(daily|every day|morning|evening)\b/i.test(cleaned)) frequency = 'daily';
        else if (/\b(weekly|weekend|sunday)\b/i.test(cleaned)) frequency = 'weekly';
        else if (gapHints.test(cleaned)) frequency = 'missing';

        if (!nourishments.some(n => n.item === cleaned)) {
          nourishments.push({
            item: cleaned,
            type,
            frequency,
            note:
              type === 'relationship'
                ? 'Human connection — the primary nourishment that work cannot replace'
                : type === 'nature'
                  ? 'Natural world — restores nervous system without requiring productivity'
                  : type === 'creative'
                    ? 'Creative act — living more through making, not only consuming or optimizing'
                    : type === 'body'
                      ? 'Body care — capacity starts here; without it, living is residual'
                      : type === 'beauty'
                        ? 'Beauty and art — attention directed toward what already is good'
                        : 'Rest and replenishment — the baseline that makes everything else livable',
          });
        }
      }
    }

    if (nourishments.length === 0) {
      gaps.push('No explicit nourishment signals found — capacity is likely being spent without replenishment');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          nourishments.push({
            item: line,
            type: 'unknown',
            frequency: 'missing',
            note: 'Candidate for nourishment review — what would actually feed this instead of more work?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'nourishment-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { nourishments, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'nourishment-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
