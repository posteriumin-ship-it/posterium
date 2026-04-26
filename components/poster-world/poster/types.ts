/**
 * Visual phases of the central poster across the landing journey.
 *
 * Each phase corresponds to one of the provided production layers
 * (01..07) under /public/poster/layers/. The rule is strictly
 * cumulative — each phase reveals one additional layer on top of
 * the previous ones, never repositions, never substitutes:
 *
 *   raw       → only 01-background is visible
 *   typed     → + 02-bg-title
 *   hero      → + 03-car
 *   mark      → + 04-f40
 *   specs     → + 05-specs
 *   editorial → + 06-description
 *   final     → + 07-top-label (matches 08-full-poster reference)
 *
 * PosterFrame consumes this union directly and fades each layer in
 * by index — so introducing a new phase is a one-line change here
 * plus one entry in LAYERS.
 */
export type PosterPhase =
  | "raw"
  | "typed"
  | "hero"
  | "mark"
  | "specs"
  | "editorial"
  | "final";

/**
 * Canonical phase order — also acts as the reveal order for layers.
 * Exported so other components can reason about phase progression
 * without duplicating the list.
 */
export const PHASE_ORDER: readonly PosterPhase[] = [
  "raw",
  "typed",
  "hero",
  "mark",
  "specs",
  "editorial",
  "final",
] as const;
