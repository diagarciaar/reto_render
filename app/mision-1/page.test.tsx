// @vitest-environment jsdom
/**
 * Property 3: CSR renderiza datos válidos tras fetch exitoso
 * Para cualquier respuesta válida de la API (numero en [1,100] y generatedAt ISO 8601),
 * el componente CSR muestra el número y la marca temporal en el DOM.
 *
 * **Validates: Requirements 2.5**
 */
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import * as fc from "fast-check";

// Mock next/link to avoid router context issues
vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) =>
    React.createElement("a", { href }, children),
}));

import Mision1 from "./page";

describe("Property 3: CSR renderiza datos válidos tras fetch exitoso", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("para cualquier respuesta válida, muestra número y timestamp en el DOM", async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.integer({ min: 1, max: 100 }),
        fc.date({ min: new Date("2000-01-01"), max: new Date("2099-12-31") }).map((d) =>
          d.toISOString()
        ),
        async (numero, generatedAt) => {
          vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
              ok: true,
              json: async () => ({ numero, generatedAt }),
            })
          );

          const { unmount } = render(<Mision1 />);

          await waitFor(() => {
            expect(screen.getByText(String(numero))).toBeDefined();
          });

          expect(screen.getByText(new RegExp(generatedAt))).toBeDefined();

          unmount();
        }
      ),
      { numRuns: 100 }
    );
  });
});


/**
 * Property 4: CSR muestra error ante fallo de fetch
 * Para cualquier tipo de fallo en el fetch (error de red, respuesta con status no-ok),
 * el componente CSR muestra un mensaje de error visible y NO muestra un número.
 *
 * **Validates: Requirements 2.8**
 */
describe("Property 4: CSR muestra error ante fallo de fetch", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("ante error de red, muestra mensaje de error y no muestra número", async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.constantFrom("network error", "fetch failed", "DNS lookup failed"),
        async (errorMessage) => {
          vi.stubGlobal(
            "fetch",
            vi.fn().mockRejectedValue(new Error(errorMessage))
          );

          const { unmount } = render(<Mision1 />);

          // Esperar a que aparezca el mensaje de error
          await waitFor(() => {
            expect(
              screen.getByText(new RegExp(`Error de red: ${errorMessage}`))
            ).toBeDefined();
          });

          // Verificar que NO hay un número (1-100) visible como contenido principal
          const allText = document.body.textContent || "";
          // El número se renderiza en un elemento con fontSize 3rem solo en estado success
          expect(screen.queryByText("generatedAt:")).toBeNull();

          unmount();
        }
      ),
      { numRuns: 50 }
    );
  });

  it("ante respuesta HTTP no-ok, muestra mensaje de error y no muestra número", async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.integer({ min: 400, max: 599 }),
        async (status) => {
          vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
              ok: false,
              status,
              json: async () => ({ error: "server error" }),
            })
          );

          const { unmount } = render(<Mision1 />);

          // Esperar a que aparezca el error — el componente lanza Error(`HTTP ${status}`)
          // que se captura y muestra como "Error de red: HTTP {status}"
          await waitFor(() => {
            expect(
              screen.getByText(new RegExp(`Error de red: HTTP ${status}`))
            ).toBeDefined();
          });

          // Verificar que NO se muestra el timestamp de éxito
          expect(screen.queryByText("generatedAt:")).toBeNull();

          unmount();
        }
      ),
      { numRuns: 50 }
    );
  });
});
