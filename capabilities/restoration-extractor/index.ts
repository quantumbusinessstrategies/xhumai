import { logUsage } from '../../backend/utils/logger';

/**
 * Restoration Extractor Capability
 * Surfaces practices, environments, relationships, and sequences that restore the person
 * so that reclaimed capacity is not merely empty hours but actually renewed energy, presence, and aliveness.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - energy-extractor     → what restores vs drains
 * - nourishment-extractor → sources of replenishment
 * - rest-extractor        → deliberate non-doing
 * - vitality-extractor    → life-force signals
 * - restoration-extractor → the active return of capacity so living more is sustainable
 */

export interface RestorationItem {
  item: string;
  type?: 'practice' | 'environment' | 'relationship' | 'sequence' | 'unknown';
  depth?: 'surface' | 'deep' | 'unknown';
  note?: string;
}

export interface RestorationResult {
  restorations: RestorationItem[];
  gaps: string[];
}

export async function runRestorationExtractor(input: string): Promise<RestorationResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract restoration signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const restorationPatterns = [
      /\b(restore|restoration|renew|renewed|recover|recovery|recharge|recharged|replenish|refill|rebuild)\b/i,
      /\b(after work|weekend|vacation|time off|unplug|offline|nature|walk|sleep|nap|quiet|solitude)\b/i,
      /\b(feel better|feel alive|energy returns|back to myself|reset|clear head|lighter)\b/i,
    ];

    const practiceHints = /\b(practice|habit|routine|ritual|exercise|meditation|journal|stretch)\b/i;
    const environmentHints = /\b(place|space|environment|room|outside|nature|forest|ocean|home|quiet)\b/i;
    const relationshipHints = /\b(friend|family|partner|conversation|connection|call|visit|together)\b/i;
    const sequenceHints = /\b(after|then|when I|sequence|process|followed by|leads to)\b/i;
    const deepHints = /\b(deep|real|actually|truly|finally|completely|full)\b/i;
    const gapHints = /\b(drained|exhausted|burned out|never recover|always tired|no time to|can't rest|still tired)\b/i;

    const restorations: RestorationItem[] = [];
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

      if (restorationPatterns.some(p => p.test(cleaned))) {
        let type: RestorationItem['type'] = 'unknown';
        if (practiceHints.test(cleaned)) type = 'practice';
        else if (environmentHints.test(cleaned)) type = 'environment';
        else if (relationshipHints.test(cleaned)) type = 'relationship';
        else if (sequenceHints.test(cleaned)) type = 'sequence';

        let depth: RestorationItem['depth'] = 'surface';
        if (deepHints.test(cleaned)) depth = 'deep';

        if (!restorations.some(r => r.item === cleaned)) {
          restorations.push({
            item: cleaned,
            type,
            depth,
            note:
              type === 'practice'
                ? 'Restoration practice — protect and schedule it so capacity is actually renewed'
                : type === 'environment'
                  ? 'Restorative environment — return to it so recovery is not accidental'
                  : type === 'relationship'
                    ? 'Restorative connection — invest reclaimed time here so living more compounds'
                    : type === 'sequence'
                      ? 'Restoration sequence — codify it so recovery becomes reliable instead of hoped-for'
                      : 'Restoration signal — name it so reclaimed hours become renewed capacity rather than residual fatigue',
          });
        }
      }
    }

    if (restorations.length === 0) {
      gaps.push('No explicit restoration signals found — reclaimed capacity may still land in residual drain rather than renewal');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          restorations.push({
            item: line,
            type: 'unknown',
            depth: 'unknown',
            note: 'Candidate for restoration — redesign so recovery is intentional and capacity returns for living more',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'restoration-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { restorations, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'restoration-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
