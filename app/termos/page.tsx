import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Regras de uso do Currículom, incluindo pagamento Premium e política de reembolso.",
};

export default function TermosPage() {
  return (
    <div>
      <Nav />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Legal</p>
        <h1 className="font-serif font-bold text-3xl text-grafite mb-2">Termos de Uso</h1>
        <p className="text-warm text-xs mb-10">Última atualização: 20 de julho de 2026</p>
        <div className="space-y-8 text-sm text-warm leading-relaxed">
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">1. Aceitação</h2>
            <p>Ao usar o Currículom, você concorda com estes Termos de Uso. Se não concordar, não utilize o serviço.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">2. Descrição do serviço</h2>
            <p>O Currículom oferece um editor gratuito de currículos com templates prontos. O download pode ser feito em três modalidades: TXT gratuito, PDF gratuito após assistir a um anúncio, ou PDF Premium mediante pagamento único de R$ 9,90, sem anúncios e com acesso a todos os templates.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">3. Pagamentos e reembolso</h2>
            <p>O valor de R$ 9,90 refere-se à liberação avulsa do PDF Premium para o currículo gerado. Por se tratar de conteúdo digital entregue de forma imediata, o reembolso pode ser solicitado em até 7 dias caso o arquivo ainda não tenha sido baixado, conforme o Código de Defesa do Consumidor. Após o download, o produto é considerado entregue.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">4. Seus dados e conteúdo</h2>
            <p>As informações inseridas no editor (nome, experiências, formação etc.) são de sua responsabilidade e permanecem de sua propriedade. Você declara que os dados fornecidos são verdadeiros.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">5. Uso aceitável</h2>
            <p>É proibido usar o Currículom para gerar documentos com informações falsas destinadas a fraude, conteúdo ilegal, discriminatório ou que viole direitos de terceiros.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">6. Anúncios de terceiros</h2>
            <p>O site exibe anúncios via Google AdSense para manter o serviço gratuito. Não nos responsabilizamos pelo conteúdo de sites de terceiros acessados a partir desses anúncios.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">7. Isenção de responsabilidade</h2>
            <p>O Currículom é uma ferramenta de formatação e edição. Não garantimos contratação, entrevistas ou qualquer resultado profissional decorrente do uso do currículo gerado.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">8. Alterações</h2>
            <p>Podemos alterar estes termos a qualquer momento. O uso contínuo do site após alterações implica aceitação dos novos termos.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">9. Contato</h2>
            <p>Dúvidas sobre estes termos: <span className="vinho font-medium">0808.jeffersonm@gmail.com</span></p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
