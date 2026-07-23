import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com o suporte do Currículom.",
};

export default function ContatoPage() {
  return (
    <div>
      <Nav />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Fale conosco</p>
        <h1 className="font-serif font-bold text-3xl text-grafite mb-6">Contato</h1>
        <div className="bg-white rounded-3xl border border-vinho/8 vintage-shadow p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-pessego/30 rounded-xl flex items-center justify-center text-lg shrink-0">✉️</div>
            <div>
              <p className="font-serif font-bold text-grafite text-sm">E-mail de suporte</p>
              <p className="text-warm text-sm mt-1">0808.jeffersonm@gmail.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-pessego/30 rounded-xl flex items-center justify-center text-lg shrink-0">⏱️</div>
            <div>
              <p className="font-serif font-bold text-grafite text-sm">Tempo de resposta</p>
              <p className="text-warm text-sm mt-1">Normalmente em até 2 dias úteis.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-pessego/30 rounded-xl flex items-center justify-center text-lg shrink-0">💳</div>
            <div>
              <p className="font-serif font-bold text-grafite text-sm">Dúvidas sobre pagamento</p>
              <p className="text-warm text-sm mt-1">Problemas com a compra Premium são respondidos com prioridade — inclua o e-mail usado na compra.</p>
            </div>
          </div>
          <a
            href="mailto:0808.jeffersonm@gmail.com"
            className="block text-center mt-2 py-3 bg-vinho text-pessego rounded-xl font-medium text-sm tracking-wide hover:bg-vinho-claro transition-colors"
          >
            Enviar E-mail
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
}
