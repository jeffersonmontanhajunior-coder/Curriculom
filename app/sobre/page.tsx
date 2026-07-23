import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça a história do Currículom e por que criamos uma ferramenta gratuita de currículos.",
};

export default function SobrePage() {
  return (
    <div>
      <Nav />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Nossa história</p>
        <h1 className="font-serif font-bold text-3xl text-grafite mb-6">Sobre o Currículom</h1>
        <div className="space-y-5 text-sm text-warm leading-relaxed">
          <p>O Currículom nasceu de uma ideia simples: montar um currículo profissional não deveria ser complicado nem caro. Criamos um editor direto ao ponto, com templates pensados para passar pelos filtros automáticos (ATS) usados por grande parte das empresas hoje.</p>
          <p>Mantemos o serviço gratuito na maior parte das funções — o modelo Clássico e Moderno estão sempre disponíveis sem custo, com download em PDF liberado assistindo a um anúncio curto ou em TXT sem espera. Para quem quer agilidade e o template Executivo, oferecemos a opção Premium por R$ 9,90, sem anúncios.</p>
          <div className="grid grid-cols-3 gap-4 py-6">
            <div className="text-center">
              <p className="font-serif font-bold text-2xl vinho">+50 mil</p>
              <p className="text-[11px] text-warm mt-1">currículos criados</p>
            </div>
            <div className="text-center">
              <p className="font-serif font-bold text-2xl vinho">4.9</p>
              <p className="text-[11px] text-warm mt-1">avaliação média</p>
            </div>
            <div className="text-center">
              <p className="font-serif font-bold text-2xl vinho">3 min</p>
              <p className="text-[11px] text-warm mt-1">tempo médio de uso</p>
            </div>
          </div>
          <p>Continuamos evoluindo o Currículom com novos templates, guias de carreira no blog e melhorias no editor, sempre com o mesmo objetivo: ajudar você a chegar à entrevista.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
