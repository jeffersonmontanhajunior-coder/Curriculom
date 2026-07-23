import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.curriculom.com.br"),
  title: {
    default: "Currículom — Crie seu Currículo Grátis e Profissional",
    template: "%s | Currículom",
  },
  description:
    "Monte seu currículo em minutos com templates elegantes, editor intuitivo e download em PDF. 100% gratuito, otimizado para passar nos filtros de ATS do RH.",
  keywords: [
    "currículo online",
    "criar currículo grátis",
    "modelo de currículo",
    "currículo ATS",
    "currículo em PDF",
  ],
  openGraph: {
    title: "Currículom — Crie seu Currículo Grátis e Profissional",
    description:
      "Templates elegantes, editor intuitivo e download em PDF. Sem assinaturas escondidas.",
    url: "https://www.curriculom.com.br",
    siteName: "Currículom",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Currículom — Crie seu Currículo Grátis e Profissional",
    description:
      "Templates elegantes, editor intuitivo e download em PDF. Sem assinaturas escondidas.",
  },
  // Cole aqui o código que o Google Search Console te der (método "tag HTML"),
  // OU configure a variável de ambiente NEXT_PUBLIC_GOOGLE_VERIFICATION no Vercel.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="pt-BR">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-creme text-grafite">
        {children}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
