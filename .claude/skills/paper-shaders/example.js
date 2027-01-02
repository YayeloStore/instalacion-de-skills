// Mesh gradient without React. Bundle with: npx esbuild example.js --bundle --outfile=shader.js
import {ShaderMount, meshGradientFragmentShader, getShaderColorFromString, defaultObjectSizing, ShaderFitOptions} from '@paper-design/shaders';

const sizing = {...defaultObjectSizing, fit: 'cover'};
const uniforms = {
  u_colors: ['#11131f', '#4a18ff', '#ff1fb0', '#16d9a8'].map(getShaderColorFromString),
  u_colorsCount: 4,
  u_distortion: 0.8,
  u_swirl: 0.3,
  u_grainMixer: 0,
  u_grainOverlay: 0,
};
for (const [k, v] of Object.entries(sizing)) uniforms['u_' + k] = k === 'fit' ? ShaderFitOptions[v] : v;

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
window.shader = new ShaderMount(document.getElementById('shader'), meshGradientFragmentShader, uniforms, undefined, still ? 0 : 0.5);
// Video: pass speed 0 and call shader.setFrame(milliseconds) for each frame.
