import { logUsage } from '../../backend/utils/logger';

/**
 * Ritual Extractor Capability
 * Surfaces personal rituals, transition practices, and intentional non-work markers
 * that cleanly separate work from life so reclaimed capacity returns to living more
 * instead of residual work mode or automatic continuation.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - boundary-extractor   → the lines that protect capacity
 * - rest-extractor       → protected recovery time
 * - breath-extractor     → physiological resets
 * - rhythm-extractor     → patterns of work and life
 * - ritual-extractor     → the intentional markers that make the transition real
 */

export interface RitualItem {
  item: string;
  type?: 'transition' | 'opening' | 'closing' | 'daily' | 'unknown';
  strength?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface RitualResult {
  rituals: RitualItem[];
  gaps: string[];
}

export async function runRitualExtractor(input: string): Promise<RitualResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract ritual signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const ritualPatterns = [
      /\b(ritual|routine|habit|practice|morning|evening|shutdown|start|end|transition|marker|signal)\b/i,
      /\b(coffee|tea|walk|journal|meditate|stretch|music|light|candle|close laptop|log off)\b/i,
      /\b(before|after|when I|every day|daily|weekly|always do)\b/i,
    ];

    const transitionHints = /\b(transition|shift|from work|to life|switch|boundary|close|open)\b/i;
    const openingHints = /\b(morning|start|begin|wake|open|first)\b/i;
    const closingHints = /\b(evening|shutdown|end|close|last|log off|done)\b/i;
    const dailyHints = /\b(daily|every day|always|routine|habit)\b/i;
    const highHints = /\b(essential|must|always|sacred|non-negotiable|core)\b/i;
    const lowHints = /\b(sometimes|if time|wish|try to|occasionally)\b/i;
    const gapHints = /\b(no ritual|just stop|bleed|keep working|no transition|can't switch off|always on)\b/i;

    const rituals: RitualItem[] = [];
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

      if (ritualPatterns.some(p => p.test(cleaned))) {
        let type: RitualItem['type'] = 'unknown';
        if (transitionHints.test(cleaned)) type = 'transition';
        else if (closingHints.test(cleaned)) type = 'closing';
        else if (openingHints.test(cleaned)) type = 'opening';
        else if (dailyHints.test(cleaned)) type = 'daily';

        let strength: RitualItem['strength'] = 'medium';
        if (highHints.test(cleaned)) strength = 'high';
        else if (lowHints.test(cleaned)) strength = 'low';

        if (!rituals.some(r => r.item === cleaned)) {
          rituals.push({
            item: cleaned,
            type,
            strength,
            note:
              type === 'transition'
                ? 'Transition ritual — protect it so work ends cleanly and living more begins'
                : type === 'closing'
                  ? 'Closing ritual — make the end of work explicit so residual mode does not continue'
                  : type === 'opening'
                    ? 'Opening ritual — intentional start that does not default to immediate work'
                    : type === 'daily'
                      ? 'Daily marker — the practice that returns capacity to life by default'
                      : 'Ritual signal — name the marker so the boundary between work and living is real',
          });
        }
      }
    }

    if (rituals.length === 0) {
      gaps.push('No explicit ritual or transition signals found — work may bleed into life by default');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          rituals.push({
            item: line,
            type: 'unknown',
            strength: 'low',
            note: 'Candidate for ritual — what intentional marker would cleanly return capacity to living more?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'ritual-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { rituals, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'ritual-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
