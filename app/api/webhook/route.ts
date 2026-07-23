import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";

// Configure este endpoint no painel do Stripe em:
// Developers → Webhooks → Add endpoint → https://SEU-DOMINIO.com/api/webhook
// Evento a assinar: checkout.session.completed
// Copie o "Signing secret" gerado e coloque em STRIPE_WEBHOOK_SECRET (.env)

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature!, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Assinatura do webhook inválida:", err);
    return NextResponse.json({ error: "Assinatura inválida" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    // TODO: quando o site tiver banco de dados, salve aqui o pagamento confirmado
    // (session.id, session.customer_details?.email, session.amount_total) para
    // ter um registro oficial de vendas, mesmo que o cliente feche a aba antes
    // de voltar para /download/sucesso.
    console.log("✅ Pagamento confirmado via webhook:", session.id, session.amount_total);
  }

  return NextResponse.json({ received: true });
}
