# 🥷 El Reto del Renderizado — Camino Ninja

Reto práctico de la charla **Estrategias de Renderizado** (Chapter Frontend).
4 misiones, una por estrategia. De **Genin** a **Hokage**.

> Sin atajos, sin copiar-pegar de la IA — el dojo es para entrenar.

## 🚀 Arranque

```bash
npm install
npm run dev      # http://localhost:3000
```

Las **misiones 3 y 4** (SSG e ISR) se miden con build de producción:

```bash
npm run build && npm start
```

> En `dev` todo se renderiza por request — por eso SSG e ISR solo se ven de verdad con `build`.

## 📜 Reglas del dojo

1. Usa este repo como base.
2. Cada misión crea **una ruta nueva** dentro de `app/`. **No toques `/csr` ni `/ssg`** — son tu referencia.
3. Una misión está completa **solo si pasa su verificación**. El código que "parece que funciona" no cuenta.
4. Las misiones 3 y 4 se verifican con `npm run build && npm start`.

## 🗂️ Estructura

```
camino-ninja-renderizado/
├─ app/
│  ├─ api/
│  │  └─ products/route.ts   ← API de EJEMPLO (molde para /api/numero)
│  ├─ csr/page.tsx           ← REFERENCIA CSR · NO TOCAR
│  ├─ ssg/page.tsx           ← REFERENCIA SSG · NO TOCAR
│  ├─ mision-1/              ← Genin · CSR    (crea page.tsx aquí)
│  ├─ mision-2/              ← Chūnin · SSR
│  ├─ mision-3/              ← Jōnin · SSG
│  ├─ mision-4/              ← Hokage · ISR
│  ├─ layout.tsx
│  ├─ page.tsx               ← Dashboard del dojo
│  └─ globals.css
├─ components/               ← UI compartida (MissionCard, Nav)
├─ lib/
│  └─ products.ts            ← datos de ejemplo (molde para lib/frases.ts)
└─ public/
```

Cada carpeta `mision-*/` trae un `README.md` con su brief y su checklist. **No hay soluciones** — solo el camino.

## 🎯 Las 4 misiones

| # | Rango | Estrategia | Construye |
|---|-------|-----------|-----------|
| 1 | 🥷 Genin  | **CSR** | `/mision-1` — número aleatorio 1–100 pedido a una API desde el navegador |
| 2 | ⚔️ Chūnin | **SSR** | `/mision-2` — la hora del servidor en cada visita |
| 3 | 🏯 Jōnin  | **SSG** | `/mision-3` — una frase ninja elegida una sola vez, en el build |
| 4 | 🍃 Hokage | **ISR** | `/mision-4` — la misma frase, renovada sola cada 30 s |

## 🏆 Misión secreta — El examen del Hokage

Sin escribir código: asigna la estrategia correcta (CSR / SSR / SSG / ISR) a cada caso y justifícalo en una frase.

| # | Caso | Tu respuesta |
|---|------|--------------|
| 1 | Página de términos y condiciones | |
| 2 | Dashboard de métricas internas tras login | |
| 3 | Página de producto de un e-commerce con 50.000 productos | |
| 4 | Carrito de compras con el saldo del usuario | |
| 5 | Feed de noticias que publica cada 10 minutos | |
| 6 | Catálogo + stock en vivo + botón de compra | |

<details>
<summary>Ver respuestas (solo después de intentarlo)</summary>

1. **SSG** — nunca cambia, máxima velocidad, cero costo.
2. **CSR** — sin SEO en juego, interactividad total.
3. **ISR** — pre-generar 50k es build eterno; top productos en build + on-demand + revalidate.
4. **SSR o CSR** — dato por usuario, imposible cachear compartido. SSR si importa el primer pintado, CSR si ya estás dentro de la app.
5. **ISR** con `revalidate` corto (60s) — frescura razonable sin pagar un render por visita.
6. **Las tres a la vez** — catálogo SSG/ISR + stock SSR + botón como isla CSR. La decisión es **por componente**.

</details>

## 🧠 La pregunta que deja todo claro

Para cada misión que hiciste:

> **¿Quién pagó el render — y cuándo?**

Si puedes responderla para tus 4 rutas, ya no necesitas la tabla comparativa: la entendiste. 🥷

---

Comparte tu repo en el canal del chapter con el tag `#camino-ninja-renderizado`.
