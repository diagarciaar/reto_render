import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import * as routeModule from "./route";
import { GET } from "./route";

/**
 * **Validates: Requirements 1.1, 1.2, 1.3**
 *
 * Property 1: Invariante de respuesta de la API
 *
 * Para cualquier invocación GET a /api/numero, la respuesta debe tener:
 * - status 200
 * - content-type application/json
 * - `numero` entero en [1, 100] inclusive
 * - `generatedAt` parseable como fecha ISO 8601 UTC válida
 */
describe("Property 1: Invariante de respuesta de la API", () => {
  it("GET always returns status 200, JSON with numero in [1,100] and valid ISO 8601 generatedAt", async () => {
    await fc.assert(
      fc.asyncProperty(fc.constant(null), async () => {
        const response = await GET();

        // Status 200
        expect(response.status).toBe(200);

        // Content-type JSON (NextResponse.json sets this automatically)
        const contentType = response.headers.get("content-type");
        expect(contentType).toContain("application/json");

        // Parse body
        const body = await response.json();

        // `numero` is an integer between 1 and 100 inclusive
        expect(typeof body.numero).toBe("number");
        expect(Number.isInteger(body.numero)).toBe(true);
        expect(body.numero).toBeGreaterThanOrEqual(1);
        expect(body.numero).toBeLessThanOrEqual(100);

        // `generatedAt` is a valid ISO 8601 date string
        expect(typeof body.generatedAt).toBe("string");
        const parsedDate = new Date(body.generatedAt);
        expect(parsedDate.getTime()).not.toBeNaN();
        // Verify it round-trips as ISO 8601
        expect(body.generatedAt).toBe(parsedDate.toISOString());
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * **Validates: Requirements 1.5**
 *
 * Property 2: Rechazo de métodos no-GET
 *
 * En Next.js 15 App Router, cuando un route file solo exporta `GET`,
 * el framework automáticamente retorna 405 para cualquier otro método HTTP.
 * Este test verifica estáticamente que el módulo SOLO exporta `GET`,
 * garantizando el comportamiento 405 para métodos no permitidos.
 */
describe("Property 2: Rechazo de métodos no-GET", () => {
  it("route module only exports GET, ensuring 405 for other methods", () => {
    const httpMethods = [
      "POST",
      "PUT",
      "DELETE",
      "PATCH",
      "HEAD",
      "OPTIONS",
    ] as const;

    fc.assert(
      fc.property(fc.constantFrom(...httpMethods), (method) => {
        // Verify the method handler does NOT exist in the module
        expect(
          (routeModule as Record<string, unknown>)[method]
        ).toBeUndefined();
      }),
      { numRuns: 100 }
    );

    // Verify GET DOES exist
    expect(routeModule.GET).toBeDefined();
    expect(typeof routeModule.GET).toBe("function");
  });
});
