import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("session_id");
  if (!sessionId) {
    return NextResponse.json({ paid: false, error: "session_id ausente" }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    // "paid" é o único sinal em que confiamos — nunca liberar o download
    // com base em algo que veio só do navegador do usuário.
    const paid = session.payment_status === "paid";
    return NextResponse.json({ paid });
  } catch (err) {
    console.error("Erro ao verificar pagamento:", err);
    return NextResponse.json({ paid: false, error: "Sessão inválida" }, { status: 400 });
  }
}
