import { logUsage } from '../../backend/utils/logger';

/**
 * System Extractor Capability
 * Surfaces tasks, recurring work, manual processes, and one-off efforts that can be turned into durable systems,
 * automations, templates, or self-running processes so the work continues after the human stops.
 * Directly serves the manifesto: "We believe software should continue working after we stop."
 * "Build systems. Not tasks." Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - automation-extractor → what can be automated
 * - leverage-extractor   → high-return moves
 * - freedom-extractor    → permanent capacity return
 * - ease-extractor       → low-resistance paths
 * - system-extractor     → the conversion of tasks into systems that compound without ongoing human effort
 */

export interface SystemItem {
  item: string;
  type?: 'task' | 'recurring' | 'manual' | 'process' | 'unknown';
  potential?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface SystemResult {
  systems: SystemItem[];
  gaps: string[];
}

export async function runSystemExtractor(input: string): Promise<SystemResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract system signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const systemPatterns = [
      /\b(every time|each time|always have to|keep doing|manual|from scratch|reinvent|repeat)\b/i,
      /\b(system|process|template|automation|workflow|routine that|runs itself|self-running)\b/i,
      /\b(one-off|ad hoc|fire drill|context switch|rebuild)\b/i,
    ];

    const taskHints = /\b(task|todo|do this|need to|have to)\b/i;
    const recurringHints = /\b(every|weekly|daily|monthly|recurring|always|keep)\b/i;
    const manualHints = /\b(manual|by hand|copy paste|retype|from scratch|reinvent)\b/i;
    const processHints = /\b(process|workflow|steps|sequence|procedure)\b/i;
    const highHints = /\b(every time|always|weekly|daily|hours|painful|must)\b/i;
    const lowHints = /\b(once|sometimes|rare|occasional)\b/i;
    const gapHints = /\b(no system|from scratch|manual every|reinvent the wheel|keep rebuilding|no template)\b/i;

    const systems: SystemItem[] = [];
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

      if (systemPatterns.some(p => p.test(cleaned))) {
        let type: SystemItem['type'] = 'unknown';
        if (taskHints.test(cleaned)) type = 'task';
        else if (recurringHints.test(cleaned)) type = 'recurring';
        else if (manualHints.test(cleaned)) type = 'manual';
        else if (processHints.test(cleaned)) type = 'process';

        let potential: SystemItem['potential'] = 'medium';
        if (highHints.test(cleaned)) potential = 'high';
        else if (lowHints.test(cleaned)) potential = 'low';

        if (!systems.some(s => s.item === cleaned)) {
          systems.push({
            item: cleaned,
            type,
            potential,
            note:
              type === 'task'
                ? 'Task that can become a system — convert once so it no longer requires human initiation'
                : type === 'recurring'
                  ? 'Recurring work — systemize so it continues without repeated human effort'
                  : type === 'manual'
                    ? 'Manual process — template or automate so capacity is not consumed by repetition'
                    : type === 'process'
                      ? 'Process candidate — make it self-running or low-maintenance so work continues after you stop'
                      : 'System opportunity — turn the task into something that compounds without ongoing attention',
          });
        }
      }
    }

    if (systems.length === 0) {
      gaps.push('No explicit system or recurring-task signals found — work may still be tasks instead of systems that continue after you stop');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          systems.push({
            item: line,
            type: 'unknown',
            potential: 'medium',
            note: 'Candidate for systemization — convert the task so capacity returns permanently to living more',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'system-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { systems, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'system-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
