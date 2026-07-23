import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-grafite text-warm/60 py-14">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-vinho rounded-lg flex items-center justify-center text-pessego font-serif font-bold text-sm">
              C
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-pessego/90 text-sm leading-none">
                urrículom
              </span>
              <span className="text-[8px] text-warm/40 tracking-[2px] uppercase">
                Curriculum Vitae
              </span>
            </div>
          </div>
          <div className="flex gap-6 text-xs tracking-wide">
            <Link href="/sobre" className="hover:text-pessego cursor-pointer transition-colors">Sobre</Link>
            <Link href="/blog" className="hover:text-pessego cursor-pointer transition-colors">Blog</Link>
            <Link href="/privacidade" className="hover:text-pessego cursor-pointer transition-colors">Privacidade</Link>
            <Link href="/termos" className="hover:text-pessego cursor-pointer transition-colors">Termos</Link>
            <Link href="/contato" className="hover:text-pessego cursor-pointer transition-colors">Contato</Link>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-warm/10 text-center">
          <p className="text-[10px] text-warm/30">
            © 2026 Currículom. Feito com cuidado para quem leva a carreira a sério.
          </p>
        </div>
      </div>
    </footer>
  );
}
