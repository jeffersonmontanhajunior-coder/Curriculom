import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Blog — Dicas de Currículo e Carreira",
  description:
    "Artigos práticos sobre como montar um currículo profissional, passar em filtros ATS, escrever resumo profissional e se preparar para entrevistas.",
};

export default function BlogPage() {
  return (
    <div>
      <Nav />
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="vinho text-xs font-medium tracking-[3px] uppercase mb-3">Conteúdo</p>
          <h1 className="font-serif font-bold text-3xl text-grafite">Dicas para sua carreira</h1>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <Link
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="bg-white rounded-2xl border border-vinho/5 overflow-hidden hover:shadow-lg transition-all duration-500 group block"
            >
              <div className="h-36 bg-pessego/30 flex items-center justify-center text-3xl group-hover:scale-105 transition-transform duration-500">
                {art.emoji}
              </div>
              <div className="p-5">
                <span className="text-[10px] font-semibold vinho bg-pessego/20 px-2.5 py-1 rounded-full tracking-wide">
                  {art.tag}
                </span>
                <h2 className="font-serif font-bold text-grafite text-sm mt-3 leading-snug">
                  {art.title}
                </h2>
                <p className="text-xs text-warm mt-2 leading-relaxed">{art.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
