# 🏯 Misión 3 — Jōnin · SSG

**Construye:** la ruta `/mision-3` que muestre una frase ninja aleatoria… elegida **una sola vez, en el build**.

## Archivos a crear
- `lib/frases.ts` → array de 5 frases + `getFraseAleatoria()` (ponle un `await` con delay de 500ms para sentir el costo)
- `app/mision-3/page.tsx` → estática, que la **importe directo** de `lib/`

Verifícala con `npm run build && npm start`.

## Pista mínima
¿Por qué importar directo y no hacer fetch a una API propia? Si no lo recuerdas, intenta con fetch y saluda a `ECONNREFUSED` de nuestra parte.

## ✅ Verificación
- [ ] En `next build` tu ruta aparece con `○ (Static)`
- [ ] View Source: la frase está en el HTML completo
- [ ] Recargas 10 veces → la frase **NUNCA** cambia
- [ ] Corres `npm run build` otra vez → ahora sí puede salir otra frase

> ⚠️ La trampa del rango: agrega `const c = cookies()` (de `next/headers`) y corre el build. Observa qué pasa, entiende por qué, y bórralo. Acabas de ver un **contrato** en acción.

📎 Referencia viva: abre **/ssg** y lee el código.
