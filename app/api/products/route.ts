import { NextResponse } from "next/server";
import { products } from "@/lib/products";

// API de EJEMPLO. Úsala como molde para crear app/api/numero/route.ts (Misión 1).
// Devuelve siempre un `generatedAt` para que veas EN QUÉ MOMENTO se generó la respuesta.
export async function GET() {
  return NextResponse.json({
    products,
    generatedAt: new Date().toISOString(),
  });
}
