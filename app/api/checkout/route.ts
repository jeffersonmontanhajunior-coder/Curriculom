import { NextRequest, NextResponse } from "next/server";
import { stripe, PREMIUM_PRICE_BRL_CENTS } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  try {
    const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      // Pix: no Stripe, é liberado por convite para contas brasileiras.
      // Assim que sua conta tiver a capacidade "pix_payments" habilitada,
      // troque a linha acima para: payment_method_types: ["card", "pix"],
      // e descomente o bloco abaixo.
      // payment_method_options: {
      //   pix: { expires_after_seconds: 3600 },
      // },
      line_items: [
        {
          price_data: {
            currency: "brl",
            product_data: {
              name: "Currículom Premium — PDF sem anúncios",
              description: "Download imediato do currículo em PDF, sem marca d'água e sem anúncios.",
            },
            unit_amount: PREMIUM_PRICE_BRL_CENTS,
          },
          quantity: 1,
        },
      ],
      // session_id vai no retorno para conseguirmos confirmar o pagamento na página de sucesso
      success_url: `${origin}/download/sucesso?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/editor`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Erro ao criar sessão do Stripe:", err);
    return NextResponse.json(
      { error: "Não foi possível iniciar o pagamento. Tente novamente." },
      { status: 500 }
    );
  }
}
