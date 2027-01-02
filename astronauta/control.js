// Control remoto de prueba y barra de compra en celular.
const $ = (id) => document.getElementById(id);

const colores = [
  ['agua', 'Azul y verde'],
  ['fuego', 'Rojo y amarillo'],
  ['aurora', 'Rosa, rojo y verde'],
  ['azul', 'Azul'],
  ['rosa', 'Rosa y violeta'],
  ['verde', 'Verde'],
  ['rojo', 'Rojo'],
];
const ruta = (i) => `img/n-${colores[i][0]}.webp`;
const escena = $('escena');
const nebulosa = $('nebulosa');
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const estado = { luz: true, estrellas: true, color: 0, brillo: 3, velocidad: 2 };
const ritmo = { 1: 0.5, 2: 1.4, 3: 3.5 };
let turno = 0;

function pintar() {
  const { luz, estrellas, color, brillo, velocidad } = estado;
  escena.classList.toggle('apagado', !luz);
  escena.classList.toggle('sin-estrellas', !estrellas);
  escena.dataset.brillo = brillo;
  $('t-luz').setAttribute('aria-pressed', luz);
  $('t-estrellas').setAttribute('aria-pressed', luz && estrellas);
  $('t-brillo-mas').setAttribute('aria-disabled', brillo === 3);
  $('t-brillo-menos').setAttribute('aria-disabled', brillo === 1);
  $('t-rapido').setAttribute('aria-disabled', velocidad === 3);
  $('t-lento').setAttribute('aria-disabled', velocidad === 1);
  nebulosa.getAnimations().forEach((a) => {
    if (a.animationName === 'deriva') a.updatePlaybackRate(ritmo[velocidad]);
  });
  $('estado').textContent = luz
    ? `${colores[color][1]}${estrellas ? '' : ', sin estrellas'}. Brillo ${brillo} de 3, velocidad ${velocidad} de 3.`
    : 'Proyector apagado. Pulsa Encendido para verlo otra vez.';
}

async function cambiarColor() {
  estado.color = (estado.color + 1) % colores.length;
  const mio = ++turno;
  const src = ruta(estado.color);
  pintar();
  const previa = new Image();
  previa.src = src;
  escena.classList.add('cambia');
  await Promise.all([
    previa.decode().catch(() => {}),
    new Promise((r) => setTimeout(r, quieto.matches ? 0 : 260)),
  ]);
  if (mio !== turno) return; // hubo otra pulsación
  nebulosa.src = src;
  escena.classList.remove('cambia');
}

// Cualquier tecla que no sea Encendido también enciende el proyector.
const tecla = (id, accion) => $(id).addEventListener('click', () => {
  if (id !== 't-luz') estado.luz = true;
  accion();
  pintar();
});
const ajustar = (clave, paso) => () => {
  estado[clave] = Math.min(3, Math.max(1, estado[clave] + paso));
};
tecla('t-luz', () => { estado.luz = !estado.luz; });
$('t-estrellas').addEventListener('click', () => {
  estado.estrellas = estado.luz ? !estado.estrellas : true;
  estado.luz = true;
  pintar();
});
tecla('t-color', cambiarColor);
tecla('t-brillo-mas', ajustar('brillo', 1));
tecla('t-brillo-menos', ajustar('brillo', -1));
tecla('t-rapido', ajustar('velocidad', 1));
tecla('t-lento', ajustar('velocidad', -1));
pintar();

// La barra fija aparece solo cuando no hay otro botón de compra a la vista.
const fija = $('fija');
const visibles = new Set();
const ojo = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => visibles[e.isIntersecting ? 'add' : 'delete'](e.target));
  const ver = visibles.size === 0;
  fija.classList.toggle('ver', ver);
  fija.inert = !ver;
});
document.querySelectorAll('.portada, .prueba, .modelos, .cierre, footer').forEach((el) => ojo.observe(el));
