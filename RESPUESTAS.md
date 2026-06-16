# 🥷 Respuestas a Preguntas — Reto del Renderizado

## Misión 2 — Pregunta de rango

> La hora cambia al recargar igual que en la Misión 1… entonces ¿cuál es la diferencia? (Pista: ¿quién hizo el trabajo y qué vio el "crawler"?)

**Respuesta:**

En la Misión 1 (CSR), el **navegador** hace el trabajo: el HTML llega vacío, JavaScript se ejecuta, hace un `fetch` y pinta el resultado. Un crawler o bot que no ejecute JS no ve nada.

En la Misión 2 (SSR), el **servidor** hace el trabajo: genera el HTML completo con la hora antes de enviarlo al navegador. El crawler ve el contenido directamente en el HTML sin necesidad de ejecutar JS.

Ambas muestran datos "frescos" en cada recarga, pero la diferencia es **quién** renderiza (servidor vs navegador) y **qué ve el crawler** (contenido completo vs HTML vacío).

---

## Misión 3 — Trampa del rango

> Agrega `const c = cookies()` (import de `next/headers`) a tu página y corre el build. Observa qué pasa, entiende por qué, y bórralo. Acabas de ver un **contrato** en acción.

**Respuesta:**

Al agregar `cookies()`, Next.js detecta que la página necesita información dinámica (las cookies solo existen en runtime, no en build time). Esto **rompe el contrato estático**: la página deja de ser `○ (Static)` y pasa a `ƒ (Dynamic)`, forzando SSR en cada request.

Es un "contrato implícito" — Next.js analiza qué APIs usas y decide automáticamente si la página puede ser estática o debe ser dinámica. `cookies()`, `headers()` y `searchParams` son señales que invalidan SSG.

---

## Misión 3 — ¿Por qué importar directo y no fetch a una API propia?

> ¿Por qué importar directo y no hacer fetch a una API propia? Si no lo recuerdas, intenta hacerlo con fetch y saluda a ECONNREFUSED de nuestra parte.

**Respuesta:**

Durante `next build`, el servidor HTTP de Next.js NO está corriendo. Si haces `fetch('http://localhost:3000/api/frases')` en una página estática, el build intenta conectar a un servidor que no existe → `ECONNREFUSED`. Por eso en SSG se importa directo del módulo (`lib/frases.ts`): el código se ejecuta en el mismo proceso de Node que hace el build, sin necesidad de un servidor HTTP activo.

---

## Misión 4 — Pregunta final de rango

> ¿Por qué la primera recarga después de los 30s mostró la versión vieja?

**Respuesta:**

Porque ISR usa el patrón **stale-while-revalidate**: cuando pasan más de 30 segundos, el primer usuario que llega sigue recibiendo la versión cacheada (stale) porque Next.js prioriza la velocidad de respuesta. Pero en ese momento dispara una regeneración en segundo plano (revalidate). El **siguiente** request ya recibe la versión nueva.

Nadie espera — el render siempre es instantáneo porque se sirve del caché, y la actualización es invisible para el usuario que la disparó.

---

## Misión secreta — El examen del Hokage

> Sin escribir código: asigna la estrategia correcta (CSR / SSR / SSG / ISR) a cada caso y justifica en una frase.

| # | Caso | Estrategia | Justificación |
|---|------|-----------|---------------|
| 1 | Página de términos y condiciones | **SSG** | Nunca cambia, máxima velocidad, cero costo de servidor. |
| 2 | Dashboard de métricas internas tras login | **CSR** | Sin SEO en juego, interactividad total. Los datos son privados por usuario, se cargan después del login con JavaScript. |
| 3 | Página de producto de e-commerce con 50.000 productos | **ISR** | Pre-generar 50k en build es eterno; se generan los top productos en build + on-demand para el resto + revalidate para frescura. |
| 4 | Carrito de compras con el saldo del usuario | **SSR o CSR** | Dato por usuario: imposible cachear compartido. SSR si importa el primer pintado (SEO, velocidad percibida), CSR si ya está dentro de la app. |
| 5 | Feed de noticias que publica cada 10 minutos | **ISR** | ISR con revalidate corto (60s) — frescura razonable sin pagar un render por cada visita. |
| 6 | Catálogo + stock en vivo + botón de compra | **Las tres a la vez** | Catálogo SSG/ISR + stock SSR (dato en tiempo real) + botón de compra como isla CSR (interactividad). La decisión es **por componente**, no por página. |

---

## La pregunta que deja todo claro

> ¿Quién pagó el render — y cuándo?

| Misión | Estrategia | ¿Quién pagó el render? | ¿Cuándo? |
|--------|-----------|----------------------|----------|
| 1 | CSR | **El navegador** (CPU del usuario) | En cada visita, después de cargar el JS y hacer el fetch a `/api/numero` |
| 2 | SSR | **El servidor** (Node.js) | En cada request HTTP, antes de enviar el HTML al navegador |
| 3 | SSG | **El servidor** (Node.js) | Una sola vez, durante `next build`. Después solo sirve HTML estático del disco |
| 4 | ISR | **El servidor** (Node.js) | Una vez en build + una vez cada ~30s en background cuando alguien visita con caché expirado |
