"use client";

import { useEffect, useState } from "react";
import Nav from "@/components/Nav";

type ProductsResponse = {
  products: { id: number; name: string; price: number; category: string }[];
  generatedAt: string;
};

const cop = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export default function CsrReference() {
  // Las 3 piezas del CSR: una directiva ('use client'), un estado y un efecto.
  const [data, setData] = useState<ProductsResponse | null>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <>
      <Nav tag="Referencia · CSR" />
      <main className="page">
        <p className="page__eyebrow">Client-Side Rendering</p>
        <h1 className="page__title">🧭 El navegador hace el trabajo</h1>
        <p className="page__lead">
          Esta página llega casi vacía. El <b>navegador</b> ejecuta JS, pide los datos a
          <code> /api/products</code> y recién entonces pinta. Es exactamente el patrón de
          la <b>Misión 1</b>.
        </p>

        <div className="panel">
          <p className="panel__label">Respuesta de la API</p>
          {data ? (
            <>
              <p className="stamp">generatedAt: {data.generatedAt}</p>
              <div className="rows">
                {data.products.map((p) => (
                  <div className="row" key={p.id}>
                    <span className="row__name">{p.name}</span>
                    <span className="row__cat">{p.category}</span>
                    <span className="row__price">{cop.format(p.price)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="loading">🥷 Cargando desde el cliente…</p>
          )}
        </div>

        <div className="callout callout--info">
          <b>Compruébalo tú mismo</b>
          <ul>
            <li>
              <span className="kbd">Ctrl+U</span> (View Source): los productos <b>NO</b>{" "}
              están en el HTML.
            </li>
            <li>
              <b>Network</b>: ves el documento → el JS → y luego el <code>fetch</code> a{" "}
              <code>/api/products</code>.
            </li>
            <li>El primer pintado es un spinner. El SEO no ve estos datos sin ejecutar JS.</li>
          </ul>
        </div>
      </main>
    </>
  );
}
