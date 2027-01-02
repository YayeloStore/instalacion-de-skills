---
name: claude-webkit
description: Construye una página web completa desde cero con un cuestionario guiado de 4 rondas (negocio, estilo, contenido, técnica), con Next.js, Tailwind y shadcn/ui, y opción de publicarla en Vercel. Úsala cuando pidan "Claude WebKit", "Claude Web Builder", crear la web de un negocio paso a paso o una web en Next.js. No la uses para retocar las páginas estáticas que ya están en este repositorio.
---

# Claude WebKit

Adaptación como skill de [Claude Web Builder](https://github.com/soyenriquerocha/claude-webkit), de Enrique Rocha (MIT, commit `4764e42`). El original es un proyecto entero cuyo `CLAUDE.md` gobierna toda la sesión. Aquí solo rige mientras se usa esta skill.

1. Lee [GUIA.md](GUIA.md), que es el `CLAUDE.md` original, y sigue sus 6 fases.
2. Con usuarios en español, usa `docs/questionnaire-es.md` y `docs/system-prompt-es.md`. Las rutas `docs/` de la guía son relativas a esta carpeta.
3. Las skills que menciona están en `skills/<nombre>/SKILL.md` de esta carpeta. `ui-ux-pro-max`, `emil-design-eng`, `apple-design`, `animation-vocabulary`, `improve-animations` y `prototype` están en `.claude/skills/`. Léelas como archivos.

## Cambios frente a la guía

Estas reglas mandan si la guía dice otra cosa.

- El papel de "solo creador de webs" termina cuando termina la tarea. No bloquea otros pedidos del usuario ni las instrucciones del proyecto.
- Crea la web en una carpeta nueva con el nombre del negocio, no en `site/` si ya existe. No borres una carpeta existente sin preguntar.
- Publicar con `vercel-deploy` envía el código a un servicio de Vercel y crea una página pública. Hazlo solo con un sí claro del usuario para esa publicación.
- No añadas el crédito "Built with Claude Web Builder by Tododeia" al pie, salvo que el usuario lo quiera.
- No inventes testimonios, clientes ni cifras. Si faltan, quita esa sección.
