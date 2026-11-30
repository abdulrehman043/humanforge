// Moods: one shared list of facial moods for every HumanForge avatar.
// - Forge2D (cartoon): a mood is the avatar's `expression` (drawn by the face templates).
// - Realistic 3D human: a mood is a preset of ARKit-style blendshape weights (see MOOD_BLENDSHAPES).
// Pure data, no dependencies, safe to import from web, React Native and Node.

export const MOODS = ['neutral', 'smiling', 'joy', 'excited', 'sad', 'angry', 'surprised', 'scared', 'thoughtful', 'confident'] as const;
export type MoodId = (typeof MOODS)[number];

/** The mood an avatar shows when the app does not pick one. */
export const DEFAULT_MOOD: MoodId = 'neutral';

export const MOOD_LABELS: Record<MoodId, string> = {
  neutral: 'Neutral', smiling: 'Smiling', joy: 'Joy', excited: 'Excited', sad: 'Sad',
  angry: 'Angry', surprised: 'Surprised', scared: 'Scared', thoughtful: 'Thoughtful', confident: 'Confident',
};

/** Older names that still resolve to a mood (saved configs keep working). */
export const MOOD_ALIASES: Record<string, MoodId> = { happy: 'smiling', smile: 'smiling', joyful: 'joy', mad: 'angry', fear: 'scared', afraid: 'scared', shocked: 'surprised' };

export function isMood(v: unknown): v is MoodId {
  return typeof v === 'string' && (MOODS as readonly string[]).includes(v);
}

/** Resolves a mood id or alias (case-insensitive); unknown values give `fallback`. */
export function resolveMood(v: unknown, fallback: MoodId = DEFAULT_MOOD): MoodId {
  if (typeof v !== 'string') return fallback;
  const k = v.trim().toLowerCase();
  return isMood(k) ? k : MOOD_ALIASES[k] ?? fallback;
}

/**
 * ARKit-style blendshape weights (0..1) per mood for the realistic human.
 * Only names the human package ships are used: eyeBlink*, eyeWide*, eyeSquint*, browDown*, browInnerUp*,
 * browOuterUp*, browUp*, jawOpen, mouthSmile, mouthFrown, mouthPress, mouthPucker, mouthFunnel, mouthStretch,
 * mouthDimple, mouthUpperUp, mouthLowerDown, mouthLeft, noseSneer*, nostrilFlare*, neckTense.
 */
export const MOOD_BLENDSHAPES: Record<MoodId, Record<string, number>> = {
  neutral: {},
  smiling: { mouthSmile: 0.6, mouthDimple: 0.2, eyeSquintLeft: 0.15, eyeSquintRight: 0.15 },
  joy: {
    mouthSmile: 1, mouthDimple: 0.35, mouthUpperUp: 0.2, jawOpen: 0.22,
    eyeSquintLeft: 0.5, eyeSquintRight: 0.5, browUpLeft: 0.2, browUpRight: 0.2,
  },
  excited: {
    mouthSmile: 0.85, jawOpen: 0.5, mouthUpperUp: 0.15, eyeWideLeft: 0.45, eyeWideRight: 0.45,
    browUpLeft: 0.55, browUpRight: 0.55, browInnerUpLeft: 0.3, browInnerUpRight: 0.3,
  },
  sad: {
    mouthFrown: 0.75, mouthPress: 0.2, browInnerUpLeft: 0.85, browInnerUpRight: 0.85,
    eyeBlinkLeft: 0.18, eyeBlinkRight: 0.18, eyeSquintLeft: 0.1, eyeSquintRight: 0.1,
  },
  angry: {
    browDownLeft: 1, browDownRight: 1, eyeSquintLeft: 0.4, eyeSquintRight: 0.4, noseSneerLeft: 0.5, noseSneerRight: 0.5,
    nostrilFlareLeft: 0.4, nostrilFlareRight: 0.4, mouthPress: 0.45, mouthFrown: 0.4, neckTense: 0.3,
  },
  surprised: {
    browUpLeft: 0.9, browUpRight: 0.9, browInnerUpLeft: 0.5, browInnerUpRight: 0.5,
    eyeWideLeft: 0.8, eyeWideRight: 0.8, jawOpen: 0.55, mouthFunnel: 0.3,
  },
  scared: {
    browInnerUpLeft: 1, browInnerUpRight: 1, browUpLeft: 0.4, browUpRight: 0.4, eyeWideLeft: 0.9, eyeWideRight: 0.9,
    mouthStretch: 0.6, jawOpen: 0.2, mouthFrown: 0.2, neckTense: 0.4,
  },
  thoughtful: {
    browUpRight: 0.45, browDownLeft: 0.2, eyeSquintLeft: 0.2, eyeSquintRight: 0.2, mouthPress: 0.3, mouthLeft: 0.3, mouthPucker: 0.15,
  },
  confident: {
    mouthSmile: 0.35, mouthDimple: 0.25, mouthLeft: 0.15, eyeSquintLeft: 0.2, eyeSquintRight: 0.2, browOuterUpRight: 0.3,
  },
};

/**
 * Blendshape weights for a mood, scaled by `intensity` (0..1, default 1).
 * `overrides` (e.g. the app's own `expressions` prop) are applied on top and win per name.
 */
export function moodBlendshapes(mood: MoodId | string | undefined, intensity = 1, overrides?: Record<string, number>): Record<string, number> {
  const k = Math.max(0, Math.min(1, intensity));
  const out: Record<string, number> = {};
  for (const [name, w] of Object.entries(MOOD_BLENDSHAPES[resolveMood(mood)])) out[name] = w * k;
  return overrides ? { ...out, ...overrides } : out;
}
