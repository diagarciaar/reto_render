# 🥷 Misión 1 — Genin · CSR

**Construye:** la ruta `/mision-1` que muestre un número aleatorio del 1 al 100, pedido a una API.

## Archivos a crear
- `app/api/numero/route.ts` → responde `{ numero, generatedAt }` (mira `app/api/products/route.ts`)
- `app/mision-1/page.tsx` → lo pide **desde el navegador** y muestra "🎲 Lanzando…" mientras llega

## Pista mínima
Necesitas exactamente tres cosas: **una directiva, un estado y un efecto**.

## ✅ Verificación (las 3 obligatorias)
- [ ] View Source (Ctrl+U): el número **NO** está en el HTML
- [ ] Network: ves el documento → el JS → y luego el fetch a `/api/numero`
- [ ] Recargas 3 veces → el número **cambia** siempre

> ⚠️ La trampa: si ves *"useState only works in a Client Component"*… ya sabes qué línea olvidaste y qué significa.

📎 Referencia viva: abre **/csr** y lee el código. No lo copies — entiéndelo.
