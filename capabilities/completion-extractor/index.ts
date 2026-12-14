import { logUsage } from '../../backend/utils/logger';

/**
 * Completion Extractor Capability
 * Surfaces open loops, unfinished commitments, dangling threads, and incomplete cycles
 * so they stop taxing attention and capacity can return to living more.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - follow-up-extractor → closed loops that were pending
 * - commitment-extractor → what was promised
 * - decision-extractor  → what still needs deciding
 * - completion-extractor → the open loops that can be finished or released
 */

export interface CompletionItem {
  item: string;
  type?: 'open-loop' | 'unfinished' | 'dangling' | 'cycle' | 'unknown';
  urgency?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface CompletionResult {
  completions: CompletionItem[];
  gaps: string[];
}

export async function runCompletionExtractor(input: string): Promise<CompletionResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract completion signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const completionPatterns = [
      /\b(open loop|unfinished|incomplete|pending|still need|haven't finished|waiting on|dangling|left hanging)\b/i,
      /\b(complete|finish|close|wrap up|done with|resolve|ship)\b/i,
      /\b(todo|to-do|backlog|inbox|follow.?up)\b/i,
    ];

    const openLoopHints = /\b(open|unfinished|incomplete|pending|dangling|hanging)\b/i;
    const unfinishedHints = /\b(haven't|didn't|need to finish|still working)\b/i;
    const danglingHints = /\b(waiting|on hold|paused|stalled)\b/i;
    const cycleHints = /\b(cycle|iteration|sprint|review)\b/i;
    const highHints = /\b(urgent|asap|blocking|critical|every day)\b/i;
    const lowHints = /\b(someday|maybe|low priority|optional)\b/i;
    const gapHints = /\b(nothing open|all done|no loops|clear)\b/i;

    const completions: CompletionItem[] = [];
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

      if (completionPatterns.some(p => p.test(cleaned))) {
        let type: CompletionItem['type'] = 'unknown';
        if (openLoopHints.test(cleaned)) type = 'open-loop';
        else if (unfinishedHints.test(cleaned)) type = 'unfinished';
        else if (danglingHints.test(cleaned)) type = 'dangling';
        else if (cycleHints.test(cleaned)) type = 'cycle';

        let urgency: CompletionItem['urgency'] = 'medium';
        if (highHints.test(cleaned)) urgency = 'high';
        else if (lowHints.test(cleaned)) urgency = 'low';

        if (!completions.some(c => c.item === cleaned)) {
          completions.push({
            item: cleaned,
            type,
            urgency,
            note:
              type === 'open-loop'
                ? 'Open loop — finish or explicitly release so attention returns'
                : type === 'unfinished'
                  ? 'Unfinished work — complete the cycle or drop it'
                  : type === 'dangling'
                    ? 'Dangling thread — close or park with a clear next step'
                    : type === 'cycle'
                      ? 'Incomplete cycle — close the loop to free capacity'
                      : 'Completion candidate — what would make this done?',
          });
        }
      }
    }

    if (completions.length === 0) {
      gaps.push('No explicit completion signals found — open loops remain invisible');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          completions.push({
            item: line,
            type: 'unknown',
            urgency: 'medium',
            note: 'Candidate for completion review — is this still open?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'completion-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { completions, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'completion-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
