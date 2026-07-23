import Stripe from "stripe";

// A chave secreta NUNCA deve ir para o código do frontend — ela vive só aqui,
// lida de uma variável de ambiente (configurada no Vercel / .env.local).
if (!process.env.STRIPE_SECRET_KEY) {
  console.warn(
    "⚠️ STRIPE_SECRET_KEY não configurada. Crie uma conta em stripe.com e defina a variável de ambiente."
  );
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-06-20",
});

export const PREMIUM_PRICE_BRL_CENTS = 990; // R$ 9,90
