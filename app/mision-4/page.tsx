import Nav from "@/components/Nav";
import { getFraseAleatoria } from "@/lib/frases";

// ISR: la página se pre-renderiza como estática pero se regenera en background cada 30 segundos.
// NO usar dynamic = 'force-dynamic' → eso desactivaría ISR y forzaría SSR puro.
export const revalidate = 30;

export default async function Mision4() {
  const frase = await getFraseAleatoria();
  const generatedAt = new Date().toLocaleTimeString("es-CO", {
    timeZone: "America/Bogota",
  });

  return (
    <>
      <Nav tag="Misión 4 · ISR" />
      <main className="page">
        <p className="page__eyebrow">Incremental Static Regeneration</p>
        <h1 className="page__title">♻️ Frase ninja que se renueva cada 30s</h1>
        <p className="page__lead">
          Esta página se genera estáticamente, pero Next.js la{" "}
          <b>regenera en segundo plano</b> cuando han pasado más de 30 segundos
          desde la última generación. Es el patrón{" "}
          <em>stale-while-revalidate</em>.
        </p>

        <div className="panel">
          <p className="panel__label">Frase ninja (regenerada con ISR)</p>
          <blockquote className="stamp">&ldquo;{frase}&rdquo;</blockquote>
          <p className="stamp">Generado a las: {generatedAt}</p>
        </div>

        <div className="callout callout--frozen">
          <b>Compruébalo tú mismo</b>
          <ul>
            <li>
              Recarga varias veces rápido → verás la{" "}
              <b>misma frase y la misma hora</b> (contenido cacheado).
            </li>
            <li>
              Espera más de 30 segundos y recarga → Next.js sirve la versión{" "}
              <em>stale</em> mientras regenera en background.
            </li>
            <li>
              Recarga una vez más → verás una <b>hora diferente</b> (y
              posiblemente otra frase).
            </li>
            <li>
              En la salida de <code>next build</code> esta ruta aparece con{" "}
              <code>○ (Static)</code> — se pre-renderiza con revalidación ISR.
            </li>
            <li>
              <span className="kbd">Ctrl+U</span> (View Source): la frase y la
              hora <b>SÍ</b> están en el HTML.
            </li>
          </ul>
        </div>
      </main>
    </>
  );
}
