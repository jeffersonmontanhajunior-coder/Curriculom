// Dispara um evento pro Google Analytics (GA4), se ele estiver carregado.
// Não quebra nada se o GA não estiver configurado (ex: ambiente local sem NEXT_PUBLIC_GA_ID).
export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
    (window as any).gtag("event", name, params);
  }
}
