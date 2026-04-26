# Gate image playlists

Drop rotation images here when they are ready. Recommended specs:

- **Format:** JPG or WebP, sRGB, 85 quality.
- **Dimensions:** 2400 × 3000 (portrait) or 3000 × 2400 (landscape). They cover
  half-viewport, so we need extra headroom for the scale-up on hover.
- **Weight:** under 260 KB per file (hero pair is already in the critical path).
- **Tone:**
  - `poster-*.jpg` — warm, natural light, interior context, a poster visible
    somewhere in the frame. Think editorial lookbook, not product photography.
  - `model-*.jpg` — charcoal/studio setting, single diecast model, hard side
    light, close focus on detail. Think watch-brand still life.

File naming:
```
poster-1.jpg
poster-2.jpg
poster-3.jpg
model-1.jpg
model-2.jpg
model-3.jpg
```

After adding files, register them in `components/gate/Gate.tsx` in the
`POSTER_IMAGES` and `MODEL_IMAGES` arrays. No other code changes required.
