# Currículom (Next.js)

Site de criação de currículos, migrado de HTML puro para Next.js (App Router) para permitir SEO real: cada página legal e cada artigo do blog agora tem sua própria URL indexável pelo Google, com `sitemap.xml` e `robots.txt` gerados automaticamente.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Estrutura

- `app/page.tsx` — página inicial
- `app/editor/` — editor do currículo (client component, todo o estado em React)
- `app/blog/` — listagem + páginas individuais de cada artigo (SEO)
- `app/privacidade`, `app/termos`, `app/sobre`, `app/contato` — páginas legais reais
- `app/sitemap.ts`, `app/robots.ts` — SEO técnico
- `components/CVPreview.tsx` — renderiza os 3 templates de currículo
- `lib/articles.ts` — conteúdo dos artigos do blog (fonte única)

## ⚠️ Pendências antes de publicar (não esquecer)

1. **Ativar o Stripe** (veja seção abaixo — o código já está pronto, falta só configurar as chaves)
2. **Domínio real**: troque `https://www.curriculom.com.br` em `app/layout.tsx`, `app/sitemap.ts` e `app/robots.ts` pelo seu domínio de verdade.
3. **Google AdSense real**: `app/editor/EditorClient.tsx`, função `watchAd()` — hoje simula 15s e libera o PDF. Precisa trocar pelo SDK real do AdSense (anúncio recompensado) e pelo bloco `<ins class="adsbygoogle">` nos espaços reservados ("Anúncio 300x250"). Isso só é possível depois do site estar publicado e a conta AdSense aprovada.
4. **Google Analytics** (opcional, mas recomendado): adicionar em `app/layout.tsx`.

## 💳 Configurando o Stripe (pagamento Premium R$ 9,90)

O código já está pronto e integrado: `app/api/checkout/route.ts` (cria a cobrança), `app/api/verify-payment/route.ts` (confirma o pagamento) e `app/api/webhook/route.ts` (registro oficial da venda). O download do PDF Premium só libera **depois** que o Stripe confirma o pagamento — nunca antes.

Passo a passo:

1. Crie uma conta em [stripe.com](https://stripe.com) (aceita empresas e também pessoa física/MEI no Brasil)
2. No painel, vá em **Developers → API keys** e copie a **Secret key** (comece com a de teste, `sk_test_...`)
3. Copie `.env.example` para `.env.local` e cole a chave em `STRIPE_SECRET_KEY`
4. Rode `npm run dev` e teste uma compra usando o cartão de teste do Stripe: `4242 4242 4242 4242`, qualquer data futura e qualquer CVC
5. Quando for publicar de verdade: em **Developers → Webhooks**, clique em "Add endpoint", cole `https://SEU-DOMINIO.com/api/webhook` e selecione o evento `checkout.session.completed`. Copie o "Signing secret" gerado para `STRIPE_WEBHOOK_SECRET`
6. No Vercel, adicione essas mesmas variáveis de ambiente em **Settings → Environment Variables**
7. Quando estiver tudo testado, troque a chave `sk_test_...` pela chave `sk_live_...` (modo produção) no painel do Stripe

## Deploy

Este projeto está pronto para subir direto no [Vercel](https://vercel.com) — basta conectar o repositório Git. Se quiser, no próximo passo posso te dar o tutorial completo com prints de tela.
