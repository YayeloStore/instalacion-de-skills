---
name: gsap
description: Official GSAP (GreenSock) knowledge for web animation - tweens, easing and stagger, timelines, ScrollTrigger (scrub, pin, parallax), SplitText, Flip, Draggable and the other plugins, gsap.utils, React/Vue/Svelte cleanup, and performance. Use when the user names GSAP, ScrollTrigger or SplitText, or asks for a sequenced or scroll-linked animation that plain CSS cannot do cleanly.
license: MIT
---

# GSAP

Eight official guides by GreenSock, kept as written in `references/`. Read only the ones the task needs.

| Task | Read |
|---|---|
| A tween, easing, stagger, responsive or reduced-motion setup | [gsap-core](references/gsap-core.md) |
| Several steps in order | [gsap-timeline](references/gsap-timeline.md) |
| Motion tied to scroll, pinning, parallax | [gsap-scrolltrigger](references/gsap-scrolltrigger.md) |
| SplitText, Flip, Draggable, ScrollTo, SVG, CustomEase | [gsap-plugins](references/gsap-plugins.md) |
| clamp, mapRange, snap, random, wrap | [gsap-utils](references/gsap-utils.md) |
| React or Next.js | [gsap-react](references/gsap-react.md) |
| Vue, Svelte, Nuxt | [gsap-frameworks](references/gsap-frameworks.md) |
| Jank, low FPS | [gsap-performance](references/gsap-performance.md) |

Where a guide mentions another by name (for example "see gsap-core"), it is the file of that name here.

Before adding GSAP, check that CSS transitions, keyframes or `animation-timeline` cannot do the job. It is about 70 KB before plugins, which matters on a store page. Always wrap motion in `gsap.matchMedia()` with a `(prefers-reduced-motion: no-preference)` condition, and keep content visible if the script never loads.

Source: https://github.com/greensock/gsap-skills (`aed9cfd`, MIT).
