// Interruptor de luz y cambio de color desde el lente. El resto lo mueve scrollcraft.js.
{
const $ = (id) => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const vertical = matchMedia('(orientation: portrait)');
const cuarto = $('cuarto');
const colores = $('colores');

const TONOS = [
  ['Rosa, rojo y verde', '#ff1f5a', '#16d9a8'],
  ['Azul y verde', '#0a46ff', '#14f0a0'],
  ['Rojo y amarillo', '#ff1c0c', '#ff9a0a'],
  ['Verde', '#00b84a', '#2cffa0'],
  ['Azul', '#0aa0ff', '#3a3bff'],
  ['Rosa y violeta', '#ff1fb0', '#8a3bff'],
];
// Posición del lente dentro de cada imagen (fracción del ancho y del alto).
const LENTE = { h: [0.6115, 0.7208], v: [0.5345, 0.4924] };

const video = cuarto.querySelector('video');
video.dataset.scSrc = `media/cuarto-${vertical.matches ? 'v' : 'h'}.mp4`;
if (quieto) { cuarto.dataset.scSpan = '1.8'; colores.dataset.scSpan = '1.6'; }

$('capas').innerHTML = TONOS.map((_, i) => `<picture><source srcset="media/e${i}-v.webp" media="(orientation:portrait)"><img src="media/e${i}-h.webp" alt="" loading="lazy"></picture>`).join('');
const capas = [...$('capas').children];
const muestras = colores.querySelector('.muestras');
muestras.innerHTML = TONOS.map(([n, a, b]) => `<button type="button" aria-label="${n}" aria-pressed="false"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i></button>`).join('');
const botones = [...muestras.children];

ScrollCraft.mount(document.body);

const avance = (el) => {
  const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
};
const irA = (el, p) => {
  const r = el.getBoundingClientRect();
  scrollTo({ top: scrollY + r.top + p * (r.height - innerHeight), behavior: quieto ? 'auto' : 'smooth' });
};

// La luz: encendida al inicio y en la zona de compra; apagada en lo demás.
const claras = [...document.querySelectorAll('.claro')];
let luz = null;
function revisarLuz() {
  const p = avance(cuarto);
  const enCuarto = cuarto.getBoundingClientRect().bottom > 40;
  const tienda = claras.some((s) => {
    const r = s.getBoundingClientRect();
    return r.top <= 40 && r.bottom > 40;
  });
  const si = enCuarto ? p < 0.26 : tienda;
  document.body.classList.toggle('tienda', tienda);
  document.body.classList.toggle('noche-fija', p > 0.26);
  if (si === luz) return;
  luz = si;
  document.body.classList.toggle('luz', si);
  $('interruptor').setAttribute('aria-pressed', si);
}
$('interruptor').addEventListener('click', () => irA(cuarto, luz ? 0.86 : 0));

// Cada color se abre como un círculo que nace en el lente.
let fija = -1;
let elegido = null;
const suave = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
function revisarColor() {
  const caja = $('capas').getBoundingClientRect();
  if (caja.bottom < 0 || caja.top > innerHeight) return;
  const v = vertical.matches;
  const [fw, fh] = v ? [900, 1600] : [1920, 1080];
  const esc = Math.max(caja.width / fw, caja.height / fh);
  const [lx, ly] = v ? LENTE.v : LENTE.h;
  const x = caja.width / 2 + (lx - 0.5) * fw * esc;
  const y = caja.height / 2 + (ly - 0.5) * fh * esc;
  const radio = Math.hypot(Math.max(x, caja.width - x), Math.max(y, caja.height - y)) + 2;
  const q = quieto ? (elegido ?? 0) : avance(colores) * 5.5;
  let actual = 0;
  capas.forEach((c, i) => {
    const k = i === 0 ? 1 : quieto ? +(i === q) : suave((q - (i - 1) - 0.25) / 0.7);
    c.style.clipPath = k >= 1 ? 'none' : `circle(${(k * k * radio).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
    c.style.visibility = k > 0 ? 'visible' : 'hidden';
    if (k > 0.5) actual = i;
  });
  if (actual === fija) return;
  fija = actual;
  botones.forEach((b, i) => b.setAttribute('aria-pressed', i === actual));
  $('nombre').textContent = TONOS[actual][0];
}
botones.forEach((b, i) => b.addEventListener('click', () => {
  if (quieto) { elegido = i; revisarColor(); } else irA(colores, i / 5.5);
}));

let pedido = 0;
const pintar = () => { pedido = 0; revisarLuz(); revisarColor(); };
const pedir = () => { pedido ||= requestAnimationFrame(pintar); };
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
pintar();
}
