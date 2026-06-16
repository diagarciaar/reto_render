# 🍃 Misión 4 — Hokage · ISR

**Construye:** la ruta `/mision-4` — la misma frase ninja, pero que se **renueve sola cada 30 segundos**, sin re-deploy.

## Pasos
1. Copia tu Misión 3 a `app/mision-4/page.tsx`
2. Reemplaza la configuración estática por **una sola línea** con el número `30`
3. Agrega también la hora de generación para observar el fenómeno
4. `npm run build && npm start`

## Pista mínima
La palabra que buscas significa "revalidar" en inglés.

## ✅ Verificación (el experimento Hokage)
- [ ] Recargas varias veces seguidas → frase y hora **congeladas** (como SSG)
- [ ] Esperas 35 s y recargas → todavía ves la versión **vieja** 🤔
- [ ] Recargas una vez más → ¡ahora sí cambió!

> 🧠 Pregunta final: ¿por qué la primera recarga después de los 30s mostró la versión vieja? Explica *stale-while-revalidate* con tus palabras y serás Hokage.
