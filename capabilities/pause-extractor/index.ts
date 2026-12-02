import { logUsage } from '../../backend/utils/logger';

/**
 * Pause Extractor Capability
 * Surfaces opportunities, conditions, and defaults around intentional pause
 * so work does not run continuously and reclaimed capacity can become living more
 * rather than immediately being refilled by the next task or stimulus.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - unhurry-extractor     → remove artificial urgency
 * - stillness-extractor   → conditions of quiet
 * - margin-extractor      → buffers and slack
 * - boundary-extractor    → lines that protect capacity
 * - inhabit-extractor     → how open space is actually lived
 */

export interface PauseItem {
  item: string;
  type?: 'default' | 'opportunity' | 'resistance' | 'ritual' | 'unknown';
  note?: string;
}

export interface PauseResult {
  pauses: PauseItem[];
  gaps: string[];
}

export async function runPauseExtractor(input: string): Promise<PauseResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract pause signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const pausePatterns = [
      /\b(pause|stop|break|breathe|still|quiet|wait|slow down|hold|interrupt)\b/i,
      /\b(between|transition|after|before the next|don't immediately|not right away)\b/i,
      /\b(default|habit|always next|keep going|no space|continuous|back to back)\b/i,
    ];

    const defaultHints = /\b(always|habit|default|automatic|immediately|right after|next task)\b/i;
    const opportunityHints = /\b(could|opportunity|chance|between|gap|window|after this)\b/i;
    const resistanceHints = /\b(hard to|can't stop|guilty|waste|should be|productive)\b/i;
    const ritualHints = /\b(ritual|practice|always pause|breath|walk between|micro break)\b/i;
    const gapHints = /\b(no pause|never stop|continuous|back to back|immediately|guilt|waste of time)\b/i;

    const pauses: PauseItem[] = [];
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

      if (pausePatterns.some(p => p.test(cleaned))) {
        let type: PauseItem['type'] = 'unknown';
        if (ritualHints.test(cleaned)) type = 'ritual';
        else if (resistanceHints.test(cleaned)) type = 'resistance';
        else if (opportunityHints.test(cleaned)) type = 'opportunity';
        else if (defaultHints.test(cleaned)) type = 'default';

        if (!pauses.some(p => p.item === cleaned)) {
          pauses.push({
            item: cleaned,
            type,
            note:
              type === 'ritual'
                ? 'Existing pause ritual — protect and expand it so living has edges'
                : type === 'resistance'
                  ? 'Resistance to pause — the belief that stopping is waste; name it so it can be released'
                  : type === 'opportunity'
                    ? 'Natural pause opportunity — a transition or gap that can be entered rather than skipped'
                    : type === 'default'
                      ? 'Default continuity — the automatic next that leaves no room for living more'
                      : 'Pause signal — surface where intentional stopping can return capacity to life',
          });
        }
      }
    }

    if (pauses.length === 0) {
      gaps.push('No explicit pause signals found — work may run continuously by default');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          pauses.push({
            item: line,
            type: 'unknown',
            note: 'Candidate for pause review — check whether an intentional stop here would return capacity to living',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'pause-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { pauses, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'pause-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
