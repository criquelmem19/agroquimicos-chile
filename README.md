# Agroquímicos CRM

Catálogo de agroquímicos de Chile construido desde las etiquetas oficiales del SAG:

- **Buscador de productos** por nombre, ingrediente activo, empresa, cultivo, plaga, enfermedad o maleza, o código de
  modo de acción (FRAC, IRAC, HRAC), agrupado por modo de acción.
- **Inicio** que explica qué son FRAC, IRAC y HRAC y por qué se rota el código y no la marca.
- **Mezclas**: en qué orden va cada producto al estanque según su formulación y qué dice su etiqueta.
- **Ficha de cada producto** con sus usos, dosis y carencia citadas de la etiqueta, seguridad y el PDF oficial.
- **Plan de aplicaciones** que avisa si se repite el modo de acción, si se pasa el máximo o el intervalo de la etiqueta
  o si no alcanza la carencia antes de cosechar.
- **Cuentas**: con correo y contraseña se pueden guardar productos y ver los planes desde cualquier equipo.

**Sitio:** https://criquelmem19.github.io/agroquimicos-chile/

> ⚠️ Los datos se extrajeron automáticamente de etiquetas en PDF y pueden tener errores.
> La carencia está en el 90 % de las líneas de uso, cada una con su cita de la etiqueta, pero
> casi ninguna ha sido revisada por una persona. Antes de aplicar, lee siempre la etiqueta oficial del producto.
> Este sitio informa; no prescribe.

## Cómo funciona

- Sitio estático (HTML, CSS y JavaScript, sin paso de compilación) publicado con GitHub Pages
  desde la rama `main`.
- Los datos viven en Supabase y el sitio los lee en vivo con
  [supabase-js](https://github.com/supabase/supabase-js) (versión fija, cargada desde un CDN con
  huella SRI). Lo que se carga en la base aparece en el sitio sin volver a publicarlo.
- En el navegador solo va la llave pública (*publishable*): con ella se lee el catálogo y nada más. Lo de cada
  persona (productos guardados, planes) lo protege la base con su sesión.
- Un flujo de GitHub Actions (`.github/workflows/mantener-activo.yml`) consulta la base dos veces al
  día para que el plan gratis de Supabase no la pause.

## Estructura

```
index.html                 Página única del sitio
assets/css/app.css         Estilos
assets/js/                 app.js (navegación), db.js (datos), ui.js (piezas compartidas), buscador.js,
                           moa.js (modos de acción), plan.js y planNube.js (plan de aplicaciones),
                           cuenta.js y guardar.js (cuentas y productos guardados)
assets/js/vistas/          Una vista por sección
supabase/migrations/       Cambios a la base hechos desde este repositorio
scripts/                   Herramientas locales: servidor de prueba; recopilador/ (carga de las etiquetas del SAG);
                           fase2/ (primera lectura de carencias); moa/ (códigos de modo de acción);
                           planes/ (planilla Excel → plan de aplicaciones)
datos/fase2/               Lo que se leyó de las etiquetas en la Fase 2 (con cita y página), tal como se cargó
docs/                      Diseño de las cuentas, historia del proyecto y estado del recopilador
CLAUDE.md                  Contexto, reglas y decisiones del proyecto
```

## Probar en tu computador

```bash
python scripts/servidor_local.py
```

y abrir http://127.0.0.1:8765
