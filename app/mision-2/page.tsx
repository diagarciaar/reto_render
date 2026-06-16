import Nav from "@/components/Nav";

export const dynamic = "force-dynamic";

export default async function Mision2() {
  const hora = new Date().toLocaleTimeString("es-CO", {
    timeZone: "America/Bogota",
  });

  return (
    <>
      <Nav tag="Misión 2 · SSR" />
      <main className="page">
        <p className="page__eyebrow">Server-Side Rendering</p>
        <h1 className="page__title">⚡ Misión 2 — Hora del servidor en cada visita</h1>
        <p className="page__lead">
          El servidor genera HTML fresco en <b>cada petición</b>. No hay caché estática: la
          hora cambia cada vez que recargas porque el HTML se computa en el momento.
        </p>

        <div className="panel">
          <p className="panel__label">Hora generada en el servidor</p>
          <p className="stamp">hora: {hora}</p>
        </div>

        <div className="callout callout--info">
          <b>Compruébalo tú mismo</b>
          <ul>
            <li>
              <span className="kbd">Ctrl+U</span> (View Source): la hora <b>SÍ</b> está en
              el HTML.
            </li>
            <li>
              Recarga varias veces → la hora <b>cambia</b> en cada request.
            </li>
            <li>
              En la salida de <code>next build</code> esta ruta aparece con{" "}
              <code>ƒ (Dynamic)</code>.
            </li>
            <li>
              No hay <code>useEffect</code>, ni <code>useState</code>, ni{" "}
              <code>fetch</code> del lado del cliente.
            </li>
          </ul>
        </div>
      </main>
    </>
  );
}
