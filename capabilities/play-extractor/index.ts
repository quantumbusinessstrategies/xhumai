import { logUsage } from '../../backend/utils/logger';

/**
 * Play Extractor Capability
 * Surfaces opportunities for play, curiosity, non-productive engagement, and joyful experimentation
 * so reclaimed capacity is invested in actual living more rather than only optimized or recovered work capacity.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - savor-extractor      → lingering in moments
 * - delight-extractor    → sources of delight
 * - flow-extractor       → immersive engagement
 * - recovery-extractor   → restoration so play is possible
 */

export interface PlayItem {
  item: string;
  type?: 'curiosity' | 'game' | 'experiment' | 'joy' | 'unknown';
  note?: string;
}

export interface PlayResult {
  plays: PlayItem[];
  gaps: string[];
}

export async function runPlayExtractor(input: string): Promise<PlayResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract play signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const playPatterns = [
      /\b(play|playing|game|fun|curious|curiosity|experiment|tinker|explore|wonder|joy|laugh)\b/i,
      /\b(hobby|creative|make|build for fun|no goal|just because|unstructured)\b/i,
      /\b(too serious|all work|no fun|no play|always productive|no time to play)\b/i,
    ];

    const curiosityHints = /\b(curious|wonder|explore|question|what if)\b/i;
    const gameHints = /\b(game|play|fun|laugh|silly)\b/i;
    const experimentHints = /\b(experiment|tinker|try|prototype|make)\b/i;
    const joyHints = /\b(joy|delight|happy|smile|light)\b/i;
    const gapHints = /\b(no play|too serious|all work|no fun|no time to play|always productive)\b/i;

    const plays: PlayItem[] = [];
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

      if (playPatterns.some(p => p.test(cleaned))) {
        let type: PlayItem['type'] = 'unknown';
        if (curiosityHints.test(cleaned)) type = 'curiosity';
        else if (gameHints.test(cleaned)) type = 'game';
        else if (experimentHints.test(cleaned)) type = 'experiment';
        else if (joyHints.test(cleaned)) type = 'joy';

        if (!plays.some(p => p.item === cleaned)) {
          plays.push({
            item: cleaned,
            type,
            note:
              type === 'curiosity'
                ? 'Curiosity to follow — protect unstructured time so living more includes wonder'
                : type === 'game'
                  ? 'Play opportunity — schedule non-goal time so capacity is not only recovered or optimized'
                  : type === 'experiment'
                    ? 'Low-stakes experiment — name it so reclaimed hours become lived exploration'
                    : type === 'joy'
                      ? 'Joy signal — surface it so living more is not deferred to after all the work'
                      : 'Play signal — surface the chance for non-productive engagement so life is more than capacity management',
          });
        }
      }
    }

    if (plays.length === 0) {
      gaps.push('No explicit play or curiosity signals found — reclaimed capacity may stay in recovery or work mode');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          plays.push({
            item: line,
            type: 'unknown',
            note: 'Candidate for play review — check whether this can become unstructured engagement rather than more optimization',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'play-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { plays, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'play-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
