# ⚔️ Misión 2 — Chūnin · SSR

**Construye:** la ruta `/mision-2` que muestre la hora exacta del servidor en cada visita.

## Pasos
1. Crea `app/mision-2/page.tsx` como componente `async` (**sin** `'use client'`)
2. Fuerza el render por request con **una sola línea** de configuración
3. Muestra `new Date().toLocaleTimeString()` generada **en el servidor**

## Pista mínima
La línea que buscas es prima hermana de `force-static`… pero al revés.

## ✅ Verificación
- [ ] View Source: la hora **SÍ** está en el HTML (a diferencia de la Misión 1)
- [ ] Recargas 3 veces → la hora **cambia** en cada recarga
- [ ] No hay spinner, no hay `useEffect`, no hay fetch en Network

> 🧠 Pregunta de rango: la hora cambia al recargar igual que en la Misión 1… ¿cuál es la diferencia? (¿quién hizo el trabajo y qué vio el "crawler"?)
