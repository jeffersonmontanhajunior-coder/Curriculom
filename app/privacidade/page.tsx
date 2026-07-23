import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como o Currículom trata seus dados pessoais, cookies e anúncios.",
};

export default function PrivacidadePage() {
  return (
    <div>
      <Nav />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Legal</p>
        <h1 className="font-serif font-bold text-3xl text-grafite mb-2">Política de Privacidade</h1>
        <p className="text-warm text-xs mb-10">Última atualização: 20 de julho de 2026</p>
        <div className="space-y-8 text-sm text-warm leading-relaxed">
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">1. Quem somos</h2>
            <p>O Currículom ("nós") é uma ferramenta online para criação de currículos. Esta política explica como tratamos os dados de quem usa o site, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018).</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">2. Quais dados tratamos</h2>
            <p>Os dados do seu currículo (nome, e-mail, telefone, experiências, formação etc.) são processados diretamente no seu navegador para montar o documento e, por padrão, não são enviados nem armazenados em nossos servidores. Se você optar pela versão Premium, coletamos apenas os dados necessários para o processamento do pagamento, feito por um provedor terceirizado (ex.: Stripe ou PayPal).</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">3. Cookies e anúncios</h2>
            <p>Usamos cookies próprios e de terceiros para manter o funcionamento do site e exibir anúncios através do Google AdSense. O Google e seus parceiros publicitários podem usar cookies para veicular anúncios com base em visitas anteriores. Você pode desativar a personalização de anúncios nas configurações do Google.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">4. Compartilhamento com terceiros</h2>
            <p>Compartilhamos dados apenas com prestadores de serviço essenciais: processador de pagamento (compra Premium) e redes de anúncio/análise (Google AdSense e Google Analytics). Não vendemos dados pessoais a terceiros.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">5. Seus direitos (LGPD)</h2>
            <p>Você pode solicitar a qualquer momento acesso, correção, anonimização ou exclusão dos seus dados, além de informações sobre com quem os compartilhamos. Basta entrar em contato pelo e-mail abaixo.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">6. Segurança</h2>
            <p>Adotamos medidas técnicas razoáveis para proteger os dados tratados, incluindo conexão criptografada (HTTPS) e processadores de pagamento certificados PCI-DSS.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">7. Menores de idade</h2>
            <p>O Currículom não se destina a menores de 16 anos. Não coletamos intencionalmente dados de crianças.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">8. Alterações desta política</h2>
            <p>Podemos atualizar esta política periodicamente. A data no topo desta página indica a versão mais recente.</p>
          </section>
          <section>
            <h2 className="font-serif font-bold text-lg text-grafite mb-2">9. Contato</h2>
            <p>Dúvidas sobre privacidade ou solicitações de dados: <span className="vinho font-medium">0808.jeffersonm@gmail.com</span></p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
