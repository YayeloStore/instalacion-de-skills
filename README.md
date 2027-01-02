# instalacion-de-skills

Página de venta del cepillo quitapelos de Yayelo Store. Al bajar, 120 cuadros muestran el cepillo limpiando un sofá.

- `index.html` y las imágenes de la carpeta principal: la página publicada. `h/` son los cuadros para computadora y `v/` los de celular.
- `animacion/`: el código que genera los cuadros en 3D.
- `fotos-producto/`: fotos del producto usadas como referencia.

Página publicada: https://yayelostore.github.io/instalacion-de-skills/

## Proyector de astronauta

`astronauta/` es otra página de venta, independiente de la del cepillo. Publicada queda en https://yayelostore.github.io/instalacion-de-skills/astronauta/

- `index.html`: textos, precio ($18.99) y enlaces de compra. El precio está en varios sitios, también el de los dos juntos ($37.98), y no se actualiza solo si cambia en Shopify.
- `control.js`: el control remoto de prueba y la barra de compra en celular.
- `img/`: fotos del proveedor recortadas. `cuarto.webp`, `n-*.webp` y `estrellas.webp` forman el montaje del cuarto.

## Publicar en GitHub Pages

1. Settings > General > Danger Zone > Change visibility > Public.
2. Settings > Pages > Source: Deploy from a branch. Branch: `main`, carpeta `/ (root)`. Save.
3. En unos minutos queda en https://yayelostore.github.io/instalacion-de-skills/

Después, cada cambio que llegue a `main` se publica solo.

## Ver la página

    python3 -m http.server 8000

Abre http://localhost:8000.

## Cambiar precio o enlaces

Están en `index.html`. El precio ($19.99) no se actualiza solo si cambia en Shopify. Los botones usan `https://yayelostore.myshopify.com/cart/ID_DE_VARIANTE:1`.

## Volver a generar la animación

    cd animacion && npm install && npx playwright install chromium
    node render.js test h        # cuadros de prueba en animacion/salida
    node render.js full h 0 120  # computadora
    node render.js full v 0 120  # celular
    node macro.js h && node macro.js v
    ./comprimir.sh
    node capturas.js 390x844     # capturas para revisar

`render.js full` y `macro.js` reemplazan las imágenes de `h/` y `v/`.

## Skills de diseño

En `.claude/skills/` hay copias de estas skills para Claude Code:

- [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT), commit `f5ea3bc`
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 4.13.24 (Apache 2.0), commit `a4c4862`. Su hook revisa el diseño en cada edición (`.claude/settings.json`); se apaga con `/impeccable hooks off`
- [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) 2.6.0 (MIT), versión compacta: `design-taste-frontend`
- [Jakeschincariol/youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill) (MIT), commit `a2feb21`: las once skills `yt-*` para YouTube. La plantilla de voz está en `yt-script/voice-plantilla.md`
- [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), commit `439b98a`: videos hechos con código en 99 estilos. El código es MIT y las guías CC BY-NC 4.0; los videos que hagas son tuyos, también para vender. La primera vez descarga su biblioteca de estilos.
- [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) 0.10.87 (Apache 2.0), commit `dd3cad8`: las seis skills principales (`hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `reverse-any-video` y `style-sampling`). Envía datos de uso a HeyGen; se apaga con la variable `HYPERFRAMES_NO_TELEMETRY=1`.
- `claude-animation-base`: kit de [JohnHeibel/ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) (MIT), commit `0ac8bf2`. No traía skill; el `SKILL.md` es de este repositorio. Su personaje, Clawd, es de Anthropic: no usarlo en anuncios.
- `paper-shaders`: guía propia para usar [paper-design/shaders](https://github.com/paper-design/shaders) 0.0.84 (Apache 2.0), fondos animados para páginas.
- [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) (MIT), commit `75d81f7`: páginas que se animan al bajar. Generar imágenes con Kie.ai es opcional, cuesta dinero y necesita una clave propia; no la guardes en este repositorio.
- [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) (MIT), commit `c018488`: cambios de código mínimos, más revisión y auditoría. Solo se copiaron sus skills, no sus hooks.
- [heydamir/unslop](https://github.com/heydamir/unslop) de Damir Sokolovsky (CC BY 4.0), commit `86c7e48`: quita el aspecto de IA a una página.
- [google/elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) (Apache 2.0), `v0.2.0`: diseñar con contexto y revisar con ojos nuevos. Es un plugin declarado en `.claude/settings.json`; se usa con `/egm:egm`.
- [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) (MIT), 1.6.3: lee YouTube, Reddit y otras redes. Es un programa y no está en este repositorio. Se instala en cada computadora con su [guía](https://github.com/Panniantong/Agent-Reach/blob/main/docs/install.md); el paquete `agent-reach` de PyPI no es el suyo.
- [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT), commit `4904191`: buscador local de estilos, colores, letras y reglas de diseño. Solo la skill principal, sin sus pruebas.
- [soyenriquerocha/claude-webkit](https://github.com/soyenriquerocha/claude-webkit) (MIT), commit `4764e42`: crea una web en Next.js con un cuestionario en español. Adaptada como skill para que sus reglas no afecten al resto del repositorio; sus permisos automáticos no se copiaron.
- [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) (MIT), commit `9dd1234`: 3D para la web con three.js r188. Sus 18 skills están juntas como fichas dentro de `threejs`.
- `animation-designer`: de [daffy0208/ai-dev-standards](https://github.com/daffy0208/ai-dev-standards) (MIT), commit `32c3241`. Animaciones listas para páginas en React.
- `flutter-animations`: de [MADTeacher/mad-agents-skills](https://github.com/MADTeacher/mad-agents-skills) (MIT), commit `2fb67e3`. Solo sirve para apps hechas con Flutter.
- `css-animations`: de [agents-inc/skills](https://github.com/agents-inc/skills) (MIT), commit `845a1f2`. Animaciones sin JavaScript. Hay muchas skills con este nombre; esta es la versión general para páginas.
- `motionsites`: las cinco skills de [Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill) 3.3.0 (MIT), commit `f698710`: páginas que parecen una película. Sin sus 16 ejemplos ni su galería, porque su licencia no permite copiarlos a un repositorio público, y sin su línea de publicidad.
- `gsap`: las ocho guías oficiales de [greensock/gsap-skills](https://github.com/greensock/gsap-skills) (MIT), commit `aed9cfd`, reunidas en una sola skill: animación por pasos, al bajar la página y por letras.
- `lenis`: skill oficial de [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) (MIT), commit `a115fba`. Desplazamiento suave.
- `react-bits`: skill oficial de [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) (MIT + Commons Clause), commit `4c1952c`. Solo la guía; los componentes se bajan por proyecto y no se pueden revender. Son para páginas hechas en React.

## MCP de Playwright

`.mcp.json` le da a Claude Code un navegador para abrir y probar páginas. En una computadora propia, define `CHROMIUM_PATH` con la ruta de tu Chrome.
