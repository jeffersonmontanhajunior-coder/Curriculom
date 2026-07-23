import Link from "next/link";

export default function Nav() {
  return (
    <nav className="bg-creme/90 backdrop-blur-md border-b border-vinho-light sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 cursor-pointer">
          <div
            className="w-10 h-10 bg-vinho rounded-lg flex items-center justify-center text-pessego font-serif font-bold text-xl"
            style={{ boxShadow: "0 2px 8px rgba(116,26,47,0.2)" }}
          >
            C
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-xl vinho leading-none tracking-tight">
              urrículom
            </span>
            <span className="text-[9px] text-warm tracking-[3px] uppercase font-medium mt-0.5">
              Curriculum Vitae
            </span>
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-warm">
          <Link
            href="/#templates-section"
            className="hover:text-vinho transition-colors duration-300 tracking-wide text-xs uppercase"
          >
            Templates
          </Link>
          <Link
            href="/#como-funciona"
            className="hover:text-vinho transition-colors duration-300 tracking-wide text-xs uppercase"
          >
            Como Funciona
          </Link>
          <Link
            href="/blog"
            className="hover:text-vinho transition-colors duration-300 tracking-wide text-xs uppercase"
          >
            Blog
          </Link>
        </div>
      </div>
    </nav>
  );
}
