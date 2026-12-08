import { logUsage } from '../../backend/utils/logger';

/**
 * Pace Extractor Capability
 * Surfaces rhythms, speeds, intentional slowing, and sustainable tempos
 * so work does not default to maximum velocity and reclaimed capacity can be lived at a human pace.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - energy-extractor     → what drains vs restores
 * - margin-extractor     → buffers that make pace possible
 * - breath-extractor     → micro-resets of tempo
 * - freedom-extractor    → systems that reduce required speed
 * - pace-extractor       → the tempo at which living more becomes possible
 */

export interface PaceItem {
  item: string;
  type?: 'slowing' | 'rhythm' | 'sustainable' | 'rush' | 'unknown';
  accessibility?: 'immediate' | 'scheduled' | 'conditional';
  note?: string;
}

export interface PaceResult {
  paces: PaceItem[];
  gaps: string[];
}

export async function runPaceExtractor(input: string): Promise<PaceResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract pace signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const pacePatterns = [
      /\b(pace|tempo|speed|slow|rush|hurry|sprint|marathon|sustainable|rhythm)\b/i,
      /\b(slow down|take time|no rush|deliberate|unhurried|human pace)\b/i,
      /\b(always rushing|constant urgency|deadline driven|full speed)\b/i,
      /\b(batch|focus block|deep work|recovery day|lighter day)\b/i,
    ];

    const slowingHints = /\b(slow|slow down|unhurried|deliberate|no rush|take time)\b/i;
    const rhythmHints = /\b(rhythm|tempo|cadence|cycle|pattern)\b/i;
    const sustainableHints = /\b(sustainable|marathon|recovery|lighter|balance)\b/i;
    const rushHints = /\b(rush|hurry|sprint|urgency|full speed|always on)\b/i;
    const immediateHints = /\b(now|this moment|next action|before)\b/i;
    const gapHints = /\b(no time to slow|always rush|can't slow|default speed|max velocity)\b/i;

    const paces: PaceItem[] = [];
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

      if (pacePatterns.some(p => p.test(cleaned))) {
        let type: PaceItem['type'] = 'unknown';
        if (slowingHints.test(cleaned)) type = 'slowing';
        else if (rhythmHints.test(cleaned)) type = 'rhythm';
        else if (sustainableHints.test(cleaned)) type = 'sustainable';
        else if (rushHints.test(cleaned)) type = 'rush';

        let accessibility: PaceItem['accessibility'] = 'scheduled';
        if (immediateHints.test(cleaned) || type === 'slowing') accessibility = 'immediate';

        if (!paces.some(p => p.item === cleaned)) {
          paces.push({
            item: cleaned,
            type,
            accessibility,
            note:
              type === 'slowing'
                ? 'Intentional slowing — protect it so capacity can be lived'
                : type === 'rhythm'
                  ? 'Sustainable rhythm — candidate to make the default'
                  : type === 'sustainable'
                    ? 'Human-pace move — expands the possibility of living more'
                    : type === 'rush'
                      ? 'Rush signal — treat as cue to slow rather than accelerate'
                      : 'Pace signal — name the tempo and choose it deliberately',
          });
        }
      }
    }

    if (paces.length === 0) {
      gaps.push('No explicit pace or slowing signals found — default velocity risks consuming reclaimed capacity');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          paces.push({
            item: line,
            type: 'unknown',
            accessibility: 'immediate',
            note: 'Candidate for pace review — what would a slower tempo change here?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'pace-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { paces, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'pace-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
