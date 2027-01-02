import { logUsage } from '../../backend/utils/logger';

/**
 * Nature Extractor Capability
 * Surfaces time outdoors, walking, sky, water, trees, weather, and direct
 * contact with the non-human living world so reclaimed capacity is invested
 * in actual living more rather than remaining indoor residual work or screen time.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - senses-extractor     → embodied attention
 * - restoration-extractor → practices that renew
 * - presence-extractor    → actual aliveness
 * - stillness-extractor   → non-doing
 * - nature-extractor      → the living world that is not work
 */

export interface NatureItem {
  item: string;
  type?: 'walk' | 'outdoor' | 'sky' | 'water' | 'trees' | 'weather' | 'unknown';
  frequency?: 'regular' | 'occasional' | 'missing';
  note?: string;
}

export interface NatureResult {
  natures: NatureItem[];
  gaps: string[];
}

export async function runNatureExtractor(input: string): Promise<NatureResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract nature signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const naturePatterns = [
      /\b(nature|outdoors|outside|walk|walking|hike|hiking|park|garden|trail)\b/i,
      /\b(sky|clouds|sun|sunset|sunrise|stars|moon|weather|rain|wind)\b/i,
      /\b(water|river|lake|ocean|sea|beach|stream|trees|forest|woods|mountain)\b/i,
      /\b(fresh air|open air|bird|birds|wildlife|plants|soil)\b/i,
    ];

    const walkHints = /\b(walk|walking|hike|hiking|trail)\b/i;
    const outdoorHints = /\b(outdoors|outside|park|garden)\b/i;
    const skyHints = /\b(sky|clouds|sun|sunset|sunrise|stars)\b/i;
    const waterHints = /\b(water|river|lake|ocean|beach|stream)\b/i;
    const treesHints = /\b(trees|forest|woods|mountain)\b/i;
    const weatherHints = /\b(weather|rain|wind|fresh air)\b/i;
    const regularHints = /\b(daily|every|regular|morning|evening walk)\b/i;
    const occasionalHints = /\b(sometimes|occasionally|when I can|wish)\b/i;
    const gapHints = /\b(no time outside|indoor|screen|never leave|always at desk|no nature)\b/i;

    const natures: NatureItem[] = [];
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

      if (naturePatterns.some(p => p.test(cleaned))) {
        let type: NatureItem['type'] = 'unknown';
        if (walkHints.test(cleaned)) type = 'walk';
        else if (waterHints.test(cleaned)) type = 'water';
        else if (treesHints.test(cleaned)) type = 'trees';
        else if (skyHints.test(cleaned)) type = 'sky';
        else if (weatherHints.test(cleaned)) type = 'weather';
        else if (outdoorHints.test(cleaned)) type = 'outdoor';

        let frequency: NatureItem['frequency'] = 'occasional';
        if (regularHints.test(cleaned)) frequency = 'regular';
        else if (occasionalHints.test(cleaned)) frequency = 'occasional';

        if (!natures.some(n => n.item === cleaned)) {
          natures.push({
            item: cleaned,
            type,
            frequency,
            note:
              type === 'walk'
                ? 'Walk — the simplest return of capacity to living'
                : type === 'outdoor'
                  ? 'Outdoor time — contact that work cannot replace'
                  : type === 'sky'
                    ? 'Sky — scale that shrinks residual urgency'
                    : type === 'water'
                      ? 'Water — presence that is not productive'
                      : 'Nature signal — protect the contact or it disappears',
          });
        }
      }
    }

    if (natures.length === 0) {
      gaps.push('No explicit nature or outdoor contact found — living more is happening entirely indoors');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          natures.push({
            item: line,
            type: 'unknown',
            frequency: 'missing',
            note: 'Candidate for nature — step outside or the capacity stays abstract',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'nature-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { natures, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'nature-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
