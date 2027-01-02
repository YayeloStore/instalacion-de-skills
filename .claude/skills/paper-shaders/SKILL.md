---
name: paper-shaders
description: Add animated shader backgrounds and effects with Paper Shaders (@paper-design/shaders) - mesh gradient, grain, liquid metal, god rays, smoke ring, dithering, halftone, water and more - to websites, React apps or code-made videos. Use for "paper shaders", "fondo animado", "degradado en movimiento", "metal líquido" or shader textures.
---

# Paper Shaders

Guide written for this repository. The library is by Paper (github.com/paper-design/shaders, Apache 2.0). Nothing is bundled here except this guide; install it from npm in the project that needs it.

1. Pick one shader from [references/shaders.md](references/shaders.md). One per screen is usually enough.
2. Install with the version pinned, because 0.0.x releases can break: `npm i @paper-design/shaders@0.0.84`, or `@paper-design/shaders-react@0.0.84` for React.
3. React: `<MeshGradient colors={[...]} speed={0.5} style={{width: '100%', height: '100%'}} />`. Plain HTML: start from [example.js](example.js), bundle it, and give `#shader` a real width and height.
4. For another shader import its `...FragmentShader`. Some need a noise texture (`u_noiseTexture: getShaderNoiseTexture()`, loaded before mounting) or an image (`u_image`). Copy the exact uniforms from that shader's component in the React package.

Rules:

- Keep text readable: put it over a calm area or a solid layer and check contrast.
- Set a matching CSS background colour, so the page still works without WebGL2.
- Stop movement for `prefers-reduced-motion`.
- On phones lower `maxPixelCount` (eighth argument of `ShaderMount`) and keep one canvas.
- For video use speed 0 and `setFrame(ms)`, so every render is the same.
- Do not use a shader to show what a real product does. It is decoration.
