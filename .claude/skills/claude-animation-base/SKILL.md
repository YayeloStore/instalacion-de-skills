---
name: claude-animation-base
description: Make hand-painted 2D cartoon videos in code with p5.js and p5.brush - storyboard, character acting, watercolour and ink, MP4 render. Use for "animación pintada a mano", "caricatura", "dibujos animados", a cartoon short, or any request naming Claude Animation Base. Not for editing existing footage.
---

# Claude Animation Base

Wrapper for the starter kit by John Heibel (github.com/JohnHeibel/ClaudeAnimationBase, MIT), copied in `kit/`.

1. Copy `kit/` to a new project folder outside `.claude/`. Never build inside the skill.
2. In the copy run `npm install`. It needs Node, ffmpeg and Chrome or Chromium.
3. Read `ANIMATION_GUIDE.md` in full. It holds the rules, the workflow and the API.
4. Storyboard first, then write scenes in `src/scenes/`, and set length and tempo in `src/config.js`.
5. Check with `node render.mjs --sheet=0.5,1,1.5 --out=out/check/a.jpg` and look at the image.
6. Render with `node render.mjs --clip --out=out/video.mp4`.

Without a GPU add `--soft-gl`. If Chrome is not found pass `--chrome=<path>`; in Claude Code cloud sessions it is `/opt/pw-browsers/chromium`. Watercolour fills are slow without a GPU, so use few.

The bundled character, Clawd, belongs to Anthropic. For a shop or any commercial video, draw an original character instead and use Clawd only as a reference for how the kit works.
