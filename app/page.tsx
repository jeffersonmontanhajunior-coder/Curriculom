import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { articles } from "@/lib/articles";

export default function HomePage() {
  return (
    <div>
      <Nav />

      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pessego/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-vinho/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-24 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-vinho-light rounded-full text-xs font-medium vinho mb-8 tracking-wide">
            <span className="w-1.5 h-1.5 bg-vinho rounded-full animate-pulse" />
            100% Gratuito · Pronto em 5 minutos
          </div>
          <h1 className="font-serif font-bold text-5xl md:text-6xl text-grafite leading-[1.1] mb-6 max-w-3xl mx-auto">
            Seu currículo,<br />
            <span className="vinho italic">como deveria ser.</span>
          </h1>
          <p className="text-warm text-base max-w-md mx-auto mb-10 leading-relaxed font-light">
            Templates elegantes, editor intuitivo e download em PDF. Sem assinaturas escondidas, sem complicação.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
            <Link
              href="/editor?template=classico"
              className="btn-primary px-8 py-3.5 rounded-lg text-white font-medium text-sm tracking-wide transition-all duration-300"
            >
              Criar Meu Currículo
            </Link>
            <a
              href="#templates-section"
              className="btn-secondary px-8 py-3.5 rounded-lg font-medium text-sm tracking-wide transition-all duration-300"
            >
              Ver Templates
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 text-xs text-warm">
            <div className="flex items-center gap-1.5">
              <span className="vinho">★★★★★</span>
              <span className="font-semibold text-grafite">4.9</span>
            </div>
            <span className="text-pessego/30">·</span>
            <span>+50 mil criados</span>
            <span className="text-pessego/30">·</span>
            <span>ATS-friendly</span>
          </div>
        </div>
      </section>

      <div className="divider-vinho" />

      <section id="templates-section" className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Escolha seu estilo</p>
          <h2 className="font-serif font-bold text-3xl text-grafite">
            Templates pensados para<br />passar no filtro do RH
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/editor?template=classico" className="group cursor-pointer block">
            <div className="premium-card rounded-2xl p-5 vintage-shadow transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
              <div className="aspect-[3/4] bg-white rounded-xl mb-5 overflow-hidden relative border border-vinho/5 shadow-inner">
                <div className="cv-classico p-5 scale-[0.35] origin-top-left" style={{ width: "286%", height: "286%" }}>
                  <div className="cv-name" style={{ fontSize: 28 }}>João Silva</div>
                  <div className="cv-contact" style={{ fontSize: 10 }}>joao@email.com · (11) 98765-4321 · São Paulo, SP</div>
                  <div className="cv-section" style={{ fontSize: 10, marginTop: 14, marginBottom: 6 }}>Experiência</div>
                  <div className="cv-item">
                    <div className="cv-item-title" style={{ fontSize: 10 }}>Analista de Marketing</div>
                    <div className="cv-item-sub" style={{ fontSize: 9 }}>Empresa XYZ · 2022 — Presente</div>
                    <div className="cv-item-desc" style={{ fontSize: 9 }}>Gestão de campanhas digitais.</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-grafite">Clássico</h3>
                  <p className="text-xs text-warm mt-0.5">Elegante e atemporal</p>
                </div>
                <span className="tag-free px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide">GRÁTIS</span>
              </div>
            </div>
          </Link>

          <Link href="/editor?template=moderno" className="group cursor-pointer block">
            <div className="premium-card rounded-2xl p-5 vintage-shadow transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
              <div className="aspect-[3/4] bg-white rounded-xl mb-5 overflow-hidden relative border border-vinho/5 shadow-inner">
                <div className="cv-moderno p-5 scale-[0.35] origin-top-left" style={{ width: "286%", height: "286%" }}>
                  <div className="cv-header" style={{ paddingBottom: 12, marginBottom: 16, gap: 14 }}>
                    <div className="cv-avatar" style={{ width: 48, height: 48, fontSize: 18 }}>JS</div>
                    <div>
                      <div className="cv-name" style={{ fontSize: 28 }}>João Silva</div>
                      <div className="cv-contact" style={{ fontSize: 9 }}>joao@email.com · São Paulo, SP</div>
                    </div>
                  </div>
                  <div className="cv-section" style={{ fontSize: 10, marginTop: 12, marginBottom: 6 }}>Experiência</div>
                  <div className="cv-item" style={{ paddingLeft: 10, marginBottom: 8 }}>
                    <div className="cv-item-title" style={{ fontSize: 10 }}>Analista de Marketing</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-grafite">Moderno</h3>
                  <p className="text-xs text-warm mt-0.5">Clean e contemporâneo</p>
                </div>
                <span className="tag-free px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide">GRÁTIS</span>
              </div>
            </div>
          </Link>

          <Link href="/editor?template=executivo" className="group cursor-pointer block">
            <div className="premium-card rounded-2xl p-5 vintage-shadow transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
              <div className="aspect-[3/4] bg-grafite rounded-xl mb-5 overflow-hidden relative border border-vinho/10 shadow-inner">
                <div className="cv-executivo p-5 scale-[0.35] origin-top-left" style={{ width: "286%", height: "286%" }}>
                  <div className="cv-header" style={{ paddingBottom: 14, marginBottom: 14 }}>
                    <div className="cv-name" style={{ fontSize: 32 }}>João Silva</div>
                    <div className="cv-contact" style={{ fontSize: 9 }}>joao@email.com · São Paulo, SP</div>
                  </div>
                  <div className="cv-section" style={{ fontSize: 9, marginTop: 12, marginBottom: 6 }}>Experiência</div>
                  <div className="cv-item" style={{ marginBottom: 8 }}>
                    <div className="cv-item-title" style={{ fontSize: 10 }}>Diretor de Marketing</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-grafite">Executivo</h3>
                  <p className="text-xs text-warm mt-0.5">Para cargos de liderança</p>
                </div>
                <span className="tag-premium px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide">PREMIUM</span>
              </div>
            </div>
          </Link>

          <Link href="/editor?template=criativo" className="group cursor-pointer block">
            <div className="premium-card rounded-2xl p-5 vintage-shadow transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
              <div className="aspect-[3/4] bg-white rounded-xl mb-5 overflow-hidden relative border border-vinho/5 shadow-inner flex">
                <div className="cv-criativo scale-[0.35] origin-top-left" style={{ width: "286%", height: "286%" }}>
                  <div className="cv-sidebar">
                    <div className="cv-avatar" style={{ width: 48, height: 48, fontSize: 18 }}>JS</div>
                    <div className="cv-name" style={{ fontSize: 20 }}>João Silva</div>
                    <div className="cv-contact" style={{ fontSize: 8 }}>joao@email.com</div>
                    <div className="cv-section" style={{ fontSize: 9 }}>Habilidades</div>
                    <div className="cv-skill" style={{ fontSize: 8 }}>Marketing Digital</div>
                  </div>
                  <div className="cv-main">
                    <div className="cv-section" style={{ fontSize: 10, marginTop: 0 }}>Experiência</div>
                    <div className="cv-item">
                      <div className="cv-item-title" style={{ fontSize: 10 }}>Analista de Marketing</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-grafite">Criativo</h3>
                  <p className="text-xs text-warm mt-0.5">2 colunas, visual marcante</p>
                </div>
                <span className="tag-free px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide">GRÁTIS</span>
              </div>
            </div>
          </Link>

          <Link href="/editor?template=minimalista" className="group cursor-pointer block">
            <div className="premium-card rounded-2xl p-5 vintage-shadow transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
              <div className="aspect-[3/4] bg-white rounded-xl mb-5 overflow-hidden relative border border-vinho/5 shadow-inner">
                <div className="cv-minimalista p-5 scale-[0.35] origin-top-left" style={{ width: "286%", height: "286%" }}>
                  <div className="cv-name" style={{ fontSize: 22 }}>João Silva</div>
                  <div className="cv-contact" style={{ fontSize: 9 }}>joao@email.com · São Paulo, SP</div>
                  <div className="cv-section" style={{ fontSize: 9 }}>Experiência</div>
                  <div className="cv-item">
                    <div className="cv-item-title" style={{ fontSize: 10 }}>Analista de Marketing</div>
                    <div className="cv-item-sub" style={{ fontSize: 9 }}>Empresa XYZ, 2022 — Presente</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-grafite">Minimalista</h3>
                  <p className="text-xs text-warm mt-0.5">Enxuto e monocromático</p>
                </div>
                <span className="tag-free px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide">GRÁTIS</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <div className="divider-vinho" />

      <section id="como-funciona" className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Processo</p>
          <h2 className="font-serif font-bold text-3xl text-grafite">Três passos, nenhuma complicação</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-14 h-14 bg-pessego/30 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-vinho/5">
              <span className="font-serif font-bold vinho text-2xl">1</span>
            </div>
            <h3 className="font-serif font-bold text-lg text-grafite mb-2">Preencha</h3>
            <p className="text-warm text-sm leading-relaxed">Editor guiado com campos inteligentes. Não precisa saber design.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-pessego/30 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-vinho/5">
              <span className="font-serif font-bold vinho text-2xl">2</span>
            </div>
            <h3 className="font-serif font-bold text-lg text-grafite mb-2">Visualize</h3>
            <p className="text-warm text-sm leading-relaxed">Seu currículo se forma enquanto você digita. Sem surpresas.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-pessego/30 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-vinho/5">
              <span className="font-serif font-bold vinho text-2xl">3</span>
            </div>
            <h3 className="font-serif font-bold text-lg text-grafite mb-2">Baixe</h3>
            <p className="text-warm text-sm leading-relaxed">PDF premium, anúncio grátis ou TXT simples. Você escolhe.</p>
          </div>
        </div>
      </section>

      <div className="divider-vinho" />

      <section className="max-w-2xl mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Flexibilidade</p>
          <h2 className="font-serif font-bold text-3xl text-grafite">Baixe do seu jeito</h2>
        </div>
        <div className="bg-white rounded-3xl border border-vinho/8 vintage-shadow overflow-hidden">
          <div className="bg-vinho p-8 text-center">
            <div className="text-3xl mb-2">🎉</div>
            <h3 className="font-serif font-bold text-xl text-pessego">Seu currículo está pronto</h3>
            <p className="text-pessego/60 text-xs mt-1 tracking-wide">Escolha a opção que funciona para você</p>
          </div>
          <div className="p-6 space-y-3">
            <div className="border border-vinho/15 bg-pessego-claro/40 rounded-2xl p-4 relative">
              <div className="absolute top-3 right-3 bg-vinho text-pessego text-[10px] font-semibold px-2 py-0.5 rounded tracking-wide">
                RECOMENDADO
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-vinho/10 rounded-xl flex items-center justify-center text-lg shrink-0">💎</div>
                <div className="flex-1">
                  <h4 className="font-serif font-bold text-grafite text-sm">PDF Premium — R$ 9,90</h4>
                  <ul className="text-[11px] text-warm mt-1.5 space-y-0.5">
                    <li className="flex items-center gap-1.5"><span className="vinho text-xs">✓</span> Download instantâneo</li>
                    <li className="flex items-center gap-1.5"><span className="vinho text-xs">✓</span> Sem anúncios para sempre</li>
                    <li className="flex items-center gap-1.5"><span className="vinho text-xs">✓</span> Todos os templates</li>
                  </ul>
                </div>
              </div>
              <Link
                href="/editor"
                className="mt-3 w-full block text-center py-2.5 bg-vinho text-pessego rounded-xl font-medium text-sm tracking-wide hover:bg-vinho-claro transition-colors"
              >
                Quero Premium
              </Link>
            </div>
            <div className="border border-vinho/10 bg-pessego/10 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-pessego/40 rounded-xl flex items-center justify-center text-lg shrink-0">▶️</div>
                <div className="flex-1">
                  <h4 className="font-serif font-bold text-grafite text-sm">Assistir Anúncio — Grátis</h4>
                  <ul className="text-[11px] text-warm mt-1.5 space-y-0.5">
                    <li className="flex items-center gap-1.5"><span className="vinho text-xs">✓</span> PDF profissional completo</li>
                    <li className="flex items-center gap-1.5"><span className="vinho text-xs">✓</span> Apenas 15 segundos</li>
                    <li className="flex items-center gap-1.5"><span className="vinho text-xs">✓</span> Um clique e pronto</li>
                  </ul>
                </div>
              </div>
              <Link
                href="/editor"
                className="mt-3 w-full block text-center py-2.5 bg-pessego text-vinho rounded-xl font-medium text-sm tracking-wide hover:bg-pessego/80 transition-colors"
              >
                Assistir Anúncio e Baixar
              </Link>
            </div>
            <div className="border border-vinho/5 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-creme rounded-xl flex items-center justify-center text-lg shrink-0">📄</div>
                <div className="flex-1">
                  <h4 className="font-serif font-bold text-grafite text-sm">TXT Simples — Grátis</h4>
                  <p className="text-[11px] text-warm mt-1">Formato básico, sem formatação. Ideal para copiar e colar.</p>
                </div>
              </div>
              <Link
                href="/editor"
                className="mt-3 w-full block text-center py-2.5 bg-creme text-warm rounded-xl font-medium text-sm tracking-wide hover:bg-papel transition-colors border border-vinho/8"
              >
                Baixar em TXT
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="divider-vinho" />

      <section id="blog-section" className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Conteúdo</p>
          <h2 className="font-serif font-bold text-3xl text-grafite">Dicas para sua carreira</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map((art) => (
            <Link
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="bg-white rounded-2xl border border-vinho/5 overflow-hidden hover:shadow-lg transition-all duration-500 group block"
            >
              <div className="h-36 bg-pessego/40 flex items-center justify-center text-3xl group-hover:scale-105 transition-transform duration-500">
                {art.emoji}
              </div>
              <div className="p-5">
                <span className="text-[10px] font-semibold vinho bg-pessego/20 px-2.5 py-1 rounded-full tracking-wide">{art.tag}</span>
                <h3 className="font-serif font-bold text-grafite text-sm mt-3 leading-snug">{art.title}</h3>
                <p className="text-xs text-warm mt-2 leading-relaxed">{art.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/blog" className="text-xs vinho font-medium tracking-wide uppercase hover:text-vinho-claro transition-colors">
            Ver todos os artigos →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
