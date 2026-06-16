"use client";

import { useEffect, useState } from "react";
import Nav from "@/components/Nav";

type ApiState =
  | { status: "loading" }
  | { status: "success"; numero: number; generatedAt: string }
  | { status: "error"; message: string };

export default function Mision1() {
  const [state, setState] = useState<ApiState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    (async () => {
      try {
        const res = await fetch("/api/numero", { signal: controller.signal });
        clearTimeout(timeout);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setState({ status: "success", numero: data.numero, generatedAt: data.generatedAt });
      } catch (err) {
        clearTimeout(timeout);
        const message =
          err instanceof DOMException && err.name === "AbortError"
            ? "Timeout: la API no respondió en 5 segundos"
            : err instanceof Error
              ? `Error de red: ${err.message}`
              : "No se pudo obtener el número";
        setState({ status: "error", message });
      }
    })();

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return (
    <>
      <Nav tag="Misión 1 · CSR" />
      <main className="page">
        <p className="page__eyebrow">Client-Side Rendering</p>
        <h1 className="page__title">🎯 Misión 1 — Número aleatorio desde el cliente</h1>
        <p className="page__lead">
          El navegador ejecuta JavaScript, llama a <code>/api/numero</code> y pinta el
          resultado. El HTML inicial llega sin el número.
        </p>

        <div className="panel">
          <p className="panel__label">Respuesta de la API</p>
          {state.status === "loading" && (
            <p className="loading">🎲 Lanzando…</p>
          )}
          {state.status === "success" && (
            <>
              <p className="stamp">generatedAt: {state.generatedAt}</p>
              <p className="page__title" style={{ fontSize: "3rem" }}>
                {state.numero}
              </p>
            </>
          )}
          {state.status === "error" && (
            <p className="loading" style={{ color: "red" }}>
              ❌ {state.message}
            </p>
          )}
        </div>

        <div className="callout callout--info">
          <b>Compruébalo tú mismo</b>
          <ul>
            <li>
              <span className="kbd">Ctrl+U</span> (View Source): el número <b>NO</b> está
              en el HTML.
            </li>
            <li>
              <b>Network</b>: ves el documento → el JS → y luego el <code>fetch</code> a{" "}
              <code>/api/numero</code>.
            </li>
            <li>Recarga 3 veces: verás números diferentes cada vez.</li>
          </ul>
        </div>
      </main>
    </>
  );
}
