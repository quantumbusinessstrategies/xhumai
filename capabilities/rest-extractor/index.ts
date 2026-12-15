import { logUsage } from '../../backend/utils/logger';

/**
 * Rest Extractor Capability
 * Surfaces protected non-work time, recovery windows, intentional rest, and boundaries that restore capacity
 * so reclaimed hours can actually be lived rather than immediately refilled with more work.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - margin-extractor    → slack and unused capacity
 * - energy-extractor    → what drains vs restores
 * - breath-extractor    → immediate physiological resets
 * - presence-extractor  → quality of being here during rest
 * - rest-extractor      → the deliberate protection of recovery so living more is sustainable
 */

export interface RestItem {
  item: string;
  type?: 'window' | 'boundary' | 'practice' | 'signal' | 'unknown';
  protection?: 'strong' | 'weak' | 'absent';
  note?: string;
}

export interface RestResult {
  rests: RestItem[];
  gaps: string[];
}

export async function runRestExtractor(input: string): Promise<RestResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract rest signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const restPatterns = [
      /\b(rest|recover|recovery|sleep|nap|break|day off|weekend|vacation|unplug)\b/i,
      /\b(protected time|no meetings|boundaries|after hours|evening free)\b/i,
      /\b(tired|exhausted|burnout|need a break|can't keep going)\b/i,
      /\b(recharge|restore|refill|capacity|energy return)\b/i,
    ];

    const windowHints = /\b(window|block|slot|evening|morning|weekend|day off)\b/i;
    const boundaryHints = /\b(boundary|protect|no work|off limits|after 6|weekends off)\b/i;
    const practiceHints = /\b(practice|routine|habit|daily rest|wind down)\b/i;
    const strongHints = /\b(always|protected|non-negotiable|sacred|never work)\b/i;
    const gapHints = /\b(no rest|never stop|always on|no boundaries|work every day|can't rest)\b/i;

    const rests: RestItem[] = [];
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

      if (restPatterns.some(p => p.test(cleaned))) {
        let type: RestItem['type'] = 'unknown';
        if (windowHints.test(cleaned)) type = 'window';
        else if (boundaryHints.test(cleaned)) type = 'boundary';
        else if (practiceHints.test(cleaned)) type = 'practice';
        else type = 'signal';

        let protection: RestItem['protection'] = 'weak';
        if (strongHints.test(cleaned)) protection = 'strong';
        else if (gapHints.test(cleaned)) protection = 'absent';

        if (!rests.some(r => r.item === cleaned)) {
          rests.push({
            item: cleaned,
            type,
            protection,
            note:
              type === 'window'
                ? 'Recovery window — protect it so capacity can actually return'
                : type === 'boundary'
                  ? 'Rest boundary — treat as non-negotiable so work does not consume everything'
                  : type === 'practice'
                    ? 'Rest practice — make recovery habitual instead of residual'
                    : 'Rest signal — listen before residual depletion becomes the default',
          });
        }
      }
    }

    if (rests.length === 0) {
      gaps.push('No explicit rest or recovery signals found — capacity may be treated as infinite instead of renewable');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          rests.push({
            item: line,
            type: 'unknown',
            protection: 'absent',
            note: 'Candidate for protected rest — what would change if this had a recovery boundary?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'rest-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { rests, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'rest-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
