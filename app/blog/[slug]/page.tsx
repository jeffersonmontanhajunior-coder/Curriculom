import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { articles, getArticleBySlug } from "@/lib/articles";

export function generateStaticParams() {
  return articles.map((art) => ({ slug: art.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const art = getArticleBySlug(params.slug);
  if (!art) return {};
  return {
    title: art.title,
    description: art.description,
    openGraph: {
      title: art.title,
      description: art.description,
      type: "article",
    },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const art = getArticleBySlug(params.slug);
  if (!art) return notFound();

  return (
    <div>
      <Nav />
      <article className="max-w-2xl mx-auto px-6 py-16">
        <Link href="/blog" className="text-xs text-warm hover:text-vinho tracking-wide uppercase transition-colors">
          ← Voltar ao blog
        </Link>
        <div className="mt-6 mb-4">
          <span className="text-[10px] font-semibold vinho bg-pessego/20 px-2.5 py-1 rounded-full tracking-wide">
            {art.tag}
          </span>
        </div>
        <h1 className="font-serif font-bold text-3xl text-grafite mb-8 leading-snug">
          {art.title}
        </h1>
        <div
          className="text-sm text-warm space-y-3 leading-relaxed [&_strong]:text-grafite"
          dangerouslySetInnerHTML={{ __html: art.content }}
        />
        <div className="mt-12 pt-8 border-t border-vinho-light text-center">
          <p className="text-sm text-warm mb-4">Pronto para colocar essas dicas em prática?</p>
          <Link
            href="/editor"
            className="btn-primary inline-block px-8 py-3 rounded-lg text-white font-medium text-sm tracking-wide transition-all duration-300"
          >
            Criar Meu Currículo
          </Link>
        </div>
      </article>
      <Footer />
    </div>
  );
}
