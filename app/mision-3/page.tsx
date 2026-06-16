import Nav from "@/components/Nav";
import { getFraseAleatoria } from "@/lib/frases";

// Página estática (SSG): componente async que resuelve datos en build.
// NO usa dynamic, headers(), cookies() ni searchParams → Next.js la marca como ○ (Static).

export default async function Mision3() {
  const frase = await getFraseAleatoria();
  const builtAt = new Date().toLocaleString("es-CO", {
    timeZone: "America/Bogota",
  });

  return (
    <>
      <Nav tag="Misión 3 · SSG" />
      <main className="page">
        <p className="page__eyebrow">Static Site Generation</p>
        <h1 className="page__title">🗿 Frase ninja congelada en el build</h1>
        <p className="page__lead">
          Esta frase fue elegida <b>una sola vez</b> durante el build. No importa
          cuántas veces recargues, siempre verás la misma hasta que ejecutes un
          nuevo <code>build</code>.
        </p>

        <div className="panel">
          <p className="panel__label">Frase ninja (generada en build)</p>
          <blockquote className="stamp">&ldquo;{frase}&rdquo;</blockquote>
          <p className="stamp">builtAt: {builtAt}</p>
        </div>

        <div className="callout callout--frozen">
          <b>Compruébalo tú mismo</b>
          <ul>
            <li>
              <span className="kbd">Ctrl+U</span> (View Source): la frase{" "}
              <b>SÍ</b> está en el HTML.
            </li>
            <li>
              Recarga varias veces → la frase y <code>builtAt</code>{" "}
              <b>nunca</b> cambian.
            </li>
            <li>
              En la salida de <code>next build</code> esta ruta aparece con{" "}
              <code>○ (Static)</code>.
            </li>
            <li>
              Corre <code>npm run build</code> otra vez → puede aparecer una
              frase diferente.
            </li>
          </ul>
        </div>
      </main>
    </>
  );
}
