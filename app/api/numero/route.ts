import { NextResponse } from "next/server";

// Endpoint de Misión 1: genera un número aleatorio entre 1 y 100.
export async function GET() {
  return NextResponse.json({
    numero: Math.floor(Math.random() * 100) + 1,
    generatedAt: new Date().toISOString(),
  });
}
