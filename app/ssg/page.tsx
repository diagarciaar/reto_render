import Nav from "@/components/Nav";
import { products } from "@/lib/products";

// Página estática: no usa cookies(), headers() ni searchParams,
// así que Next.js la genera UNA vez en el build → ○ (Static).
// `builtAt` queda congelado en ese momento. Ese es el corazón de la Misión 3.

const cop = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export default function SsgReference() {
  const builtAt = new Date().toLocaleString("es-CO", {
    timeZone: "America/Bogota",
  });

  return (
    <>
      <Nav tag="Referencia · SSG" />
      <main className="page">
        <p className="page__eyebrow">Static Site Generation</p>
        <h1 className="page__title">🗿 Congelado en el build</h1>
        <p className="page__lead">
          Esta página se generó <b>una sola vez</b>, al compilar. Todo el HTML ya viene
          listo y no cambia hasta el próximo <code>build</code>. Es tu molde para la{" "}
          <b>Misión 3</b>.
        </p>

        <div className="panel">
          <p className="panel__label">Generado en el build</p>
          <p className="stamp">builtAt: {builtAt}</p>
          <div className="rows">
            {products.map((p) => (
              <div className="row" key={p.id}>
                <span className="row__name">{p.name}</span>
                <span className="row__cat">{p.category}</span>
                <span className="row__price">{cop.format(p.price)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="callout callout--frozen">
          <b>Compruébalo tú mismo</b>
          <ul>
            <li>
              <span className="kbd">Ctrl+U</span> (View Source): los datos <b>SÍ</b> están
              en el HTML completo.
            </li>
            <li>
              Recarga 10 veces → <code>builtAt</code> <b>nunca</b> cambia.
            </li>
            <li>
              En la salida de <code>next build</code> esta ruta aparece con{" "}
              <code>○ (Static)</code>.
            </li>
            <li>
              Corre <code>npm run build</code> otra vez → ahí sí se actualiza.
            </li>
          </ul>
        </div>
      </main>
    </>
  );
}
