// Frases ninja estáticas. Sirven a las Misiones 3 (SSG) y 4 (ISR).
// Úsalas para verificar que el contenido se congela en build (SSG) o se regenera cada 30s (ISR).
export const frasesNinja: string[] = [
  "El verdadero ninja no busca la victoria, busca no perder.",
  "La paciencia es el arma más afilada del shinobi.",
  "Un kunai sin intención es solo metal frío.",
  "El jutsu más poderoso es el que nunca necesitas usar.",
  "Quien domina la sombra, domina el campo de batalla.",
];

// Función con delay artificial (simula I/O asíncrono)
export async function getFraseAleatoria(): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = Math.floor(Math.random() * frasesNinja.length);
  return frasesNinja[index];
}
