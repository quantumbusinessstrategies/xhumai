import { logUsage } from '../../backend/utils/logger';

/**
 * Laughter Extractor Capability
 * Surfaces moments of laughter, humor, lightness, shared joy, and playful irreverence
 * so reclaimed capacity is invested in actual aliveness rather than residual seriousness or work mode.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - play-extractor       → non-productive pleasure
 * - delight-extractor    → sources of delight
 * - presence-extractor   → moments of aliveness
 * - wonder-extractor     → quality of attention
 * - savor-extractor      → lingering in good moments
 */

export interface LaughterItem {
  item: string;
  type?: 'humor' | 'shared' | 'lightness' | 'irreverence' | 'unknown';
  intensity?: 'deep' | 'medium' | 'light';
  note?: string;
}

export interface LaughterResult {
  laughters: LaughterItem[];
  gaps: string[];
}

export async function runLaughterExtractor(input: string): Promise<LaughterResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract laughter signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const laughterPatterns = [
      /\b(laugh|laughter|humor|humour|funny|joke|silly|playful|lightness|giggle|chuckle|smile)\b/i,
      /\b(shared joy|cracking up|couldn't stop|ridiculous|absurd|light-hearted)\b/i,
      /\b(friends laughing|family joke|inside joke|memes|comedy)\b/i,
    ];

    const humorHints = /\b(humor|humour|joke|funny|comedy|witty)\b/i;
    const sharedHints = /\b(shared|together|with friends|with family|we laughed)\b/i;
    const lightnessHints = /\b(lightness|light-hearted|not serious|easy)\b/i;
    const irreverenceHints = /\b(irreverent|absurd|ridiculous|silly|mock)\b/i;
    const deepHints = /\b(deep|couldn't stop|tears|hours|belly)\b/i;
    const lightHints = /\b(brief|quick|moment|chuckle|smile)\b/i;
    const gapHints = /\b(too serious|no time to laugh|always working|no humor|dead serious|can't relax)\b/i;

    const laughters: LaughterItem[] = [];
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

      if (laughterPatterns.some(p => p.test(cleaned))) {
        let type: LaughterItem['type'] = 'unknown';
        if (humorHints.test(cleaned)) type = 'humor';
        else if (sharedHints.test(cleaned)) type = 'shared';
        else if (lightnessHints.test(cleaned)) type = 'lightness';
        else if (irreverenceHints.test(cleaned)) type = 'irreverence';

        let intensity: LaughterItem['intensity'] = 'medium';
        if (deepHints.test(cleaned)) intensity = 'deep';
        else if (lightHints.test(cleaned)) intensity = 'light';

        if (!laughters.some(l => l.item === cleaned)) {
          laughters.push({
            item: cleaned,
            type,
            intensity,
            note:
              type === 'humor'
                ? 'Humor — protect the lightness so capacity returns to living'
                : type === 'shared'
                  ? 'Shared laughter — connection that compounds aliveness'
                  : type === 'lightness'
                    ? 'Lightness — the edge that dissolves residual work mode'
                    : type === 'irreverence'
                      ? 'Irreverence — permission to not take everything so seriously'
                      : 'Laughter signal — invest reclaimed hours in actual joy',
          });
        }
      }
    }

    if (laughters.length === 0) {
      gaps.push('No explicit laughter signals found — capacity remains serious by default');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          laughters.push({
            item: line,
            type: 'unknown',
            intensity: 'medium',
            note: 'Candidate for laughter — where can lightness enter?',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'laughter-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { laughters, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'laughter-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
