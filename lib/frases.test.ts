import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import { getFraseAleatoria, frasesNinja } from './frases';

/**
 * **Validates: Requirements 4.2**
 *
 * Property 5: getFraseAleatoria retorna un miembro del array
 *
 * Para cualquier invocación de getFraseAleatoria(), el valor resuelto
 * de la promesa SHALL ser exactamente igual a uno de los elementos
 * del array frasesNinja.
 */
describe('Property 5: getFraseAleatoria retorna un miembro del array', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return a value that belongs to frasesNinja for any invocation', async () => {
    await fc.assert(
      fc.asyncProperty(fc.constant(null), async () => {
        const promise = getFraseAleatoria();
        vi.advanceTimersByTime(500);
        const result = await promise;
        expect(frasesNinja).toContain(result);
      }),
      { numRuns: 100 },
    );
  });
});

/**
 * **Validates: Requirements 4.3**
 *
 * Property 6: Delay de getFraseAleatoria entre 450-550ms
 *
 * Para cualquier invocación de getFraseAleatoria(), el tiempo transcurrido
 * entre la invocación y la resolución de la promesa SHALL estar entre
 * 450ms y 550ms (500ms ± 50ms de tolerancia).
 */
describe('Property 6: Delay de getFraseAleatoria entre 450-550ms', () => {
  it('should resolve within 450-550ms for any invocation (real timers)', async () => {
    await fc.assert(
      fc.asyncProperty(fc.constant(null), async () => {
        const start = performance.now();
        await getFraseAleatoria();
        const elapsed = performance.now() - start;

        expect(elapsed).toBeGreaterThanOrEqual(450);
        expect(elapsed).toBeLessThanOrEqual(550);
      }),
      { numRuns: 5 },
    );
  }, 10000);
});
