import { logUsage } from '../../backend/utils/logger';

/**
 * Vitality Extractor Capability
 * Surfaces sources of vitality, life-force, bodily aliveness, and practices that generate genuine vigor
 * so reclaimed capacity is invested in living more from a place of strength rather than residual depletion.
 * Directly serves the creed: Work Less. Live More.
 * Stub for now; later becomes real AI.
 *
 * Complements:
 * - aliveness-extractor  → felt sense of being fully alive
 * - restoration-extractor → practices that restore
 * - energy-extractor     → what restores vs drains
 * - breath-extractor     → physiological resets
 * - vitality-extractor   → the sources that make living more sustainable and vigorous
 */

export interface VitalityItem {
  item: string;
  type?: 'practice' | 'environment' | 'relationship' | 'body' | 'unknown';
  strength?: 'high' | 'medium' | 'low';
  note?: string;
}

export interface VitalityResult {
  vitalities: VitalityItem[];
  gaps: string[];
}

export async function runVitalityExtractor(input: string): Promise<VitalityResult> {
  const start = Date.now();

  try {
    if (!input || input.trim().length < 20) {
      throw new Error('Text is too short to extract vitality signals');
    }

    const lines = input
      .split(/[\n.!?;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    const vitalityPatterns = [
      /\b(vitality|vital|vigor|energy|strength|alive|aliveness|spark|sparkle|life-force)\b/i,
      /\b(exercise|walk|run|yoga|sleep|rest|nature|sun|outdoors|movement|dance)\b/i,
      /\b(nourished|replenished|restored|refreshed|energized|charged)\b/i,
    ];

    const practiceHints = /\b(practice|habit|routine|daily|exercise|walk|yoga|sleep)\b/i;
    const environmentHints = /\b(nature|outdoors|sun|park|beach|mountain|fresh air|environment)\b/i;
    const relationshipHints = /\b(with|together|people|friend|family|partner|community|connection)\b/i;
    const bodyHints = /\b(body|sleep|food|nutrition|movement|breath|physical)\b/i;
    const highHints = /\b(always|every|must|essential|core|deep|full|completely|non-negotiable)\b/i;
    const lowHints = /\b(sometimes|maybe|if time|wish|once|almost|rarely|when I can)\b/i;
    const gapHints = /\b(depleted|exhausted|burnout|numb|empty|no energy|tired all the time|always working|no time to)\b/i;

    const vitalities: VitalityItem[] = [];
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

      if (vitalityPatterns.some(p => p.test(cleaned))) {
        let type: VitalityItem['type'] = 'unknown';
        if (practiceHints.test(cleaned)) type = 'practice';
        else if (environmentHints.test(cleaned)) type = 'environment';
        else if (relationshipHints.test(cleaned)) type = 'relationship';
        else if (bodyHints.test(cleaned)) type = 'body';

        let strength: VitalityItem['strength'] = 'medium';
        if (highHints.test(cleaned)) strength = 'high';
        else if (lowHints.test(cleaned)) strength = 'low';

        if (!vitalities.some(v => v.item === cleaned)) {
          vitalities.push({
            item: cleaned,
            type,
            strength,
            note:
              type === 'practice'
                ? 'Practice that generates vitality — make it non-negotiable so living more compounds from strength'
                : type === 'environment'
                  ? 'Environment that restores vitality — protect access so capacity is not residual depletion'
                  : type === 'relationship'
                    ? 'Relational source of vitality — capacity invested here multiplies living more'
                    : type === 'body'
                      ? 'Bodily source of vitality — protect sleep, movement, and nourishment so living is sustainable'
                      : 'Vitality signal — name it so reclaimed capacity has a direction toward vigorous living more',
          });
        }
      }
    }

    if (vitalities.length === 0) {
      gaps.push('No explicit vitality / life-force / vigor signals found — reclaimed capacity may stay depleted');
      for (const line of lines.slice(0, 2)) {
        if (line.length < 140) {
          vitalities.push({
            item: line,
            type: 'unknown',
            strength: 'low',
            note: 'Candidate for vitality — name what generates genuine vigor or living more stays a slogan',
          });
        }
      }
    }

    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'vitality-extractor',
      success: true,
      durationMs: duration,
      inputSize: input.length,
    });

    return { vitalities, gaps };
  } catch (error: any) {
    const duration = Date.now() - start;
    logUsage({
      capabilityId: 'vitality-extractor',
      success: false,
      durationMs: duration,
      error: error.message,
      inputSize: input?.length || 0,
    });
    throw error;
  }
}
