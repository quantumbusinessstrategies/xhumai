import { logUsage } from '../../backend/utils/logger';

/**
 * Margin Extractor Capability
 * Surfaces slack, buffers, unclaimed time, and unused capacity so work does not
 * consume every available minute by default. Protecting margin is how reclaimed
 * hours become actual living rather than immediately refilling with more work.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - boundary-extractor   → chosen lines that keep work from eating life
 * - freedom-extractor    → moves that compound into more life
 * - energy-extractor     → what drains vs restores
 * - ease-extractor       → low-resistance paths
 * - release-extractor    → burdens that can be let go
 * - margin-extractor     → the breathing room that makes the creed real
 */

export interface MarginItem {
  item: string;
  type?: 'time' | 'buffer' | 'slack' | 'unclaimed' | 'recovery' | 'unknown';
  size?: 'small' | 'medium' | 'large' | 'missing';
  note?: string;
}

export interface MarginResult {
  margins: MarginItem[];
  gaps: string[];
}

export async function runMarginExtractor(input: string): Promise<MarginResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract margin signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const marginPatterns = [
      /\b(margin|slack|buffer|breathing room|free time|unscheduled|open block|white space)\b/i,
      /\b(between meetings|between calls|after this|before that|gap|break|pause)\b/i,
      /\b(not fully booked|under capacity|room for|space for|available for life)\b/i,
      /\b(recovery|rest window|shutdown time|end of day|weekend off)\b/i,
    ];

    const timeHints = /\b(time|hours|minutes|block|window|day|week)\b/i;
    const bufferHints = /\b(buffer|pad|cushion|extra time|padding)\b/i;
    const slackHints = /\b(slack|loose|not tight|flexible|room)\b/i;
    const unclaimedHints = /\b(unclaimed|unused|open|free|available|idle)\b/i;
    const recoveryHints = /\b(recover|rest|restore|recharge|off|shutdown)\b/i;
    const smallHints = /\b(small|tiny|brief|few minutes|short)\b/i;
    const largeHints = /\b(large|big|half day|full day|open afternoon|whole morning)\b/i;
    const gapHints = /\b(fully booked|back to back|no gap|zero margin|packed|no white space|always on)\b/i;

    const margins: MarginItem[] = [];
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

      if (marginPatterns.some(p => p.test(cleaned))) {
        let type: MarginItem['type'] = 'unknown';
        if (recoveryHints.test(cleaned)) type = 'recovery';
        else if (bufferHints.test(cleaned)) type = 'buffer';
        else if (slackHints.test(cleaned)) type = 'slack';
        else if (unclaimedHints.test(cleaned)) type = 'unclaimed';
        else if (timeHints.test(cleaned)) type = 'time';

        let size: MarginItem['size'] = 'medium';
        if (smallHints.test(cleaned)) size = 'small';
        else if (largeHints.test(cleaned)) size = 'large';

        if (!margins.some(m => m.item === cleaned)) {
          margins.push({
            item: cleaned,
            type,
            size,
            note:
              type === 'time'
                ? 'Time margin — protect it so reclaimed hours do not auto-refill with more work'
                : type === 'buffer'
                  ? 'Buffer — the intentional cushion that keeps the system from operating at the edge'
                  : type === 'slack'
                    ? 'Slack — unused capacity that can be claimed for living or left open'
                    : type === 'unclaimed'
                      ? 'Unclaimed capacity — name it or the default will be more work'
                      : type === 'recovery'
                        ? 'Recovery window — the margin that restores the capacity to live more'
                        : 'Margin signal — hold it open so Work Less. Live More. has somewhere to land',
          });
        }
      }
    }

    if (margins.length === 0) {
      gaps.push('No explicit margin / slack / buffer found — capacity is likely operating at the edge by default');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          margins.push({
            item: line,
            type: 'unknown',
            size: 'missing',
            note: 'Candidate for margin — introduce slack or the creed has no room to be real',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'margin-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { margins, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'margin-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
