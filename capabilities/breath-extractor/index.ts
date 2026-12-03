import { logUsage } from '../../backend/utils/logger';

/**
 * Breath Extractor Capability
 * Surfaces breathing practices, intentional pauses, and physiological resets
 * that restore nervous-system capacity so reclaimed hours can actually be
 * lived rather than spent in residual stress or automatic work mode.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - energy-extractor    → what drains vs restores
 * - rest-extractor      → protected non-work time
 * - presence-extractor  → quality of being here
 * - margin-extractor    → slack that makes pauses possible
 * - breath-extractor    → the fastest, always-available capacity reclaim
 */

export interface BreathItem {
  item: string;
  type?: 'practice' | 'pause' | 'signal' | 'reset' | 'unknown';
  accessibility?: 'immediate' | 'scheduled' | 'conditional';
  note?: string;
}

export interface BreathResult {
  breaths: BreathItem[];
  gaps: string[];
}

export async function runBreathExtractor(input: string): Promise<BreathResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract breath signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const breathPatterns = [
      /\b(breath|breathe|breathing|inhale|exhale|sigh|pause|reset)\b/i,
      /\b(slow down|stop for a moment|take a breath|deep breath|box breath|4-7-8)\b/i,
      /\b(nervous system|calm down|ground|center|regulate)\b/i,
      /\b(between meetings|before starting|after|micro pause)\b/i,
    ];

    const practiceHints = /\b(practice|routine|daily|habit|technique)\b/i;
    const pauseHints = /\b(pause|stop|moment|between|before|after)\b/i;
    const signalHints = /\b(stress|tense|rushed|anxious|tight)\b/i;
    const immediateHints = /\b(now|anytime|always available|one breath)\b/i;
    const gapHints = /\b(no time to breathe|never pause|always rushing|can't stop)\b/i;

    const breaths: BreathItem[] = [];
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

      if (breathPatterns.some(p => p.test(cleaned))) {
        let type: BreathItem['type'] = 'unknown';
        if (practiceHints.test(cleaned)) type = 'practice';
        else if (pauseHints.test(cleaned)) type = 'pause';
        else if (signalHints.test(cleaned)) type = 'signal';
        else type = 'reset';

        let accessibility: BreathItem['accessibility'] = 'scheduled';
        if (immediateHints.test(cleaned) || type === 'pause') accessibility = 'immediate';

        if (!breaths.some(b => b.item === cleaned)) {
          breaths.push({
            item: cleaned,
            type,
            accessibility,
            note:
              type === 'practice'
                ? 'Repeatable breath practice — the lowest-friction capacity reclaim'
                : type === 'pause'
                  ? 'Micro-pause — insert it before the next automatic action'
                  : type === 'signal'
                    ? 'Stress signal — treat as cue to breathe instead of push through'
                    : 'Breath reset — always available, zero setup',
          });
        }
      }
    }

    if (breaths.length === 0) {
      gaps.push('No explicit breath or pause signals found — residual stress keeps capacity from being lived');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          breaths.push({
            item: line,
            type: 'unknown',
            accessibility: 'immediate',
            note: 'Candidate for a breath reset — what would one intentional pause change here?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'breath-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { breaths, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'breath-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
