"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import CVPreview, {
  CVData,
  Experience,
  Education,
  LanguageItem,
  TemplateKey,
} from "@/components/CVPreview";
import { trackEvent } from "@/lib/analytics";

const defaultData: CVData = {
  nome: "João da Silva",
  email: "joao.silva@email.com",
  telefone: "(11) 98765-4321",
  cidade: "São Paulo, SP",
  linkedin: "linkedin.com/in/joaosilva",
  resumo:
    "Profissional dedicado com 3 anos de experiência em marketing digital. Especialista em gestão de campanhas, análise de métricas e criação de conteúdo. Busco oportunidades para crescer e agregar valor à equipe.",
  experiences: [
    {
      cargo: "Analista de Marketing Digital",
      empresa: "Empresa XYZ Ltda",
      inicio: "2022",
      fim: "Presente",
      descricao:
        "Gestão de campanhas no Google Ads e Meta Ads. Aumento de 40% no ROI das campanhas em 6 meses. Análise de métricas e relatórios semanais para diretoria.",
    },
  ],
  educations: [
    {
      curso: "Bacharelado em Marketing",
      instituicao: "Universidade de São Paulo",
      inicio: "2018",
      fim: "2022",
    },
  ],
  skills: ["Marketing Digital", "Google Ads", "Meta Ads", "Excel Avançado", "Copywriting", "Análise de Dados"],
  languages: [
    { idioma: "Português", nivel: "Nativo" },
    { idioma: "Inglês", nivel: "Avançado" },
  ],
};

const templateNames: Record<TemplateKey, string> = {
  classico: "Clássico",
  moderno: "Moderno",
  executivo: "Executivo",
  criativo: "Criativo",
  minimalista: "Minimalista",
};

const nivelOptions = ["Básico", "Intermediário", "Avançado", "Fluente", "Nativo"];

export default function EditorClient({ initialTemplate }: { initialTemplate: TemplateKey }) {
  const [template, setTemplate] = useState<TemplateKey>(initialTemplate);
  const [step, setStep] = useState<"editor" | "download">("editor");
  const [mobilePreview, setMobilePreview] = useState(false);
  const [data, setData] = useState<CVData>(defaultData);
  const [adRunning, setAdRunning] = useState(false);
  const [adSeconds, setAdSeconds] = useState(15);
  const previewRef = useRef<HTMLDivElement>(null);

  function update<K extends keyof CVData>(key: K, value: CVData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  // --- Experiências ---
  function addExperience() {
    update("experiences", [...data.experiences, { cargo: "", empresa: "", inicio: "", fim: "", descricao: "" }]);
  }
  function updateExperience(i: number, field: keyof Experience, value: string) {
    const next = [...data.experiences];
    next[i] = { ...next[i], [field]: value };
    update("experiences", next);
  }
  function removeExperience(i: number) {
    update("experiences", data.experiences.filter((_, idx) => idx !== i));
  }

  // --- Formação ---
  function addEducation() {
    update("educations", [...data.educations, { curso: "", instituicao: "", inicio: "", fim: "" }]);
  }
  function updateEducation(i: number, field: keyof Education, value: string) {
    const next = [...data.educations];
    next[i] = { ...next[i], [field]: value };
    update("educations", next);
  }
  function removeEducation(i: number) {
    update("educations", data.educations.filter((_, idx) => idx !== i));
  }

  // --- Habilidades ---
  const [skillInput, setSkillInput] = useState("");
  function addSkill() {
    if (skillInput.trim()) {
      update("skills", [...data.skills, skillInput.trim()]);
      setSkillInput("");
    }
  }
  function removeSkill(i: number) {
    update("skills", data.skills.filter((_, idx) => idx !== i));
  }

  // --- Idiomas ---
  function addLanguage() {
    update("languages", [...data.languages, { idioma: "", nivel: "Básico" }]);
  }
  function updateLanguage(i: number, field: keyof LanguageItem, value: string) {
    const next = [...data.languages];
    next[i] = { ...next[i], [field]: value };
    update("languages", next);
  }
  function removeLanguage(i: number) {
    update("languages", data.languages.filter((_, idx) => idx !== i));
  }

  // --- Exportação ---
  function fileBaseName() {
    return (data.nome || "curriculo").toLowerCase().replace(/\s+/g, "-");
  }

  function generateTXTContent() {
    let txt = `${(data.nome || "SEU NOME").toUpperCase()}\n`;
    txt += `${data.email} | ${data.telefone}\n`;
    txt += `${data.cidade}${data.linkedin ? " | " + data.linkedin : ""}\n\n${"=".repeat(50)}\n\n`;
    if (data.resumo) txt += `RESUMO PROFISSIONAL\n${data.resumo}\n\n`;
    if (data.experiences.length > 0) {
      txt += `EXPERIÊNCIA PROFISSIONAL\n${"-".repeat(30)}\n`;
      data.experiences.forEach((exp) => {
        txt += `\n${exp.cargo}\n${exp.empresa} | ${exp.inicio} - ${exp.fim}\n${exp.descricao}\n`;
      });
      txt += `\n`;
    }
    if (data.educations.length > 0) {
      txt += `FORMAÇÃO ACADÊMICA\n${"-".repeat(30)}\n`;
      data.educations.forEach((edu) => {
        txt += `\n${edu.curso}\n${edu.instituicao} | ${edu.inicio} - ${edu.fim}\n`;
      });
      txt += `\n`;
    }
    if (data.skills.length > 0) txt += `HABILIDADES\n${data.skills.join(", ")}\n\n`;
    if (data.languages.length > 0) {
      txt += `IDIOMAS\n`;
      data.languages.forEach((lang) => (txt += `${lang.idioma}: ${lang.nivel}\n`));
    }
    txt += `\n${"=".repeat(50)}\nGerado por Currículom - curriculom.com.br\n`;
    return txt;
  }

  function downloadTXT() {
    trackEvent("download_txt", { template });
    const blob = new Blob([generateTXTContent()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `curriculo-${fileBaseName()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function generatePDF() {
    const element = previewRef.current;
    if (!element) return;
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");
      const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const ratio = Math.min(pdfWidth / canvas.width, pdfHeight / canvas.height);
      const imgX = (pdfWidth - canvas.width * ratio) / 2;
      pdf.addImage(imgData, "PNG", imgX, 10, canvas.width * ratio, canvas.height * ratio);
      pdf.save(`curriculo-${fileBaseName()}.pdf`);
    } catch (e) {
      console.error(e);
      alert("Erro ao gerar PDF. Tente novamente.");
    }
  }

  function watchAd() {
    trackEvent("ad_watch_start", { template });
    setAdRunning(true);
    setAdSeconds(15);
    const interval = setInterval(() => {
      setAdSeconds((s) => {
        if (s <= 1) {
          clearInterval(interval);
          setAdRunning(false);
          generatePDF();
          trackEvent("download_pdf_gratis", { template });
          // TODO: substituir por chamada real ao Google AdSense (Rewarded/Anchor ad).
          alert(
            "✅ Anúncio concluído! Seu PDF está sendo baixado.\n\n💰 Você acabou de gerar receita de aproximadamente R$ 0,15 para o Currículom!"
          );
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  }

  const [checkoutLoading, setCheckoutLoading] = useState(false);

  async function downloadPremium() {
    trackEvent("premium_checkout_iniciado", { template });
    setCheckoutLoading(true);
    try {
      // Salva os dados do currículo no navegador para recuperá-los quando
      // o Stripe redirecionar de volta após o pagamento.
      sessionStorage.setItem("curriculom_cv_data", JSON.stringify(data));
      sessionStorage.setItem("curriculom_template", template);

      const res = await fetch("/api/checkout", { method: "POST" });
      const json = await res.json();
      if (json.url) {
        window.location.href = json.url;
      } else {
        alert("Não foi possível iniciar o pagamento. Tente novamente em instantes.");
        setCheckoutLoading(false);
      }
    } catch (e) {
      console.error(e);
      alert("Erro ao conectar com o pagamento. Tente novamente.");
      setCheckoutLoading(false);
    }
  }

  const previewNode = <CVPreview ref={previewRef} template={template} data={data} />;

  if (step === "download") {
    return (
      <div className="min-h-screen bg-papel flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl border border-vinho/5 vintage-shadow overflow-hidden">
            <div className="bg-vinho p-6 text-center">
              <div className="text-3xl mb-2">🎉</div>
              <h3 className="font-serif font-bold text-xl text-pessego">Seu currículo está pronto</h3>
              <p className="text-pessego/60 text-xs mt-1 tracking-wide">Escolha a opção que funciona para você</p>
            </div>
            <div className="p-5 space-y-3">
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
                <button
                  onClick={downloadPremium}
                  disabled={checkoutLoading}
                  className="mt-3 w-full py-2.5 bg-vinho text-pessego rounded-xl font-medium text-sm tracking-wide hover:bg-vinho-claro transition-colors disabled:opacity-60"
                >
                  {checkoutLoading ? "Conectando com pagamento..." : "Quero Premium"}
                </button>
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
                <button
                  onClick={watchAd}
                  className="mt-3 w-full py-2.5 bg-pessego text-vinho rounded-xl font-medium text-sm tracking-wide hover:bg-pessego/80 transition-colors"
                >
                  Assistir Anúncio e Baixar
                </button>
              </div>
              <div className="border border-vinho/5 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-creme rounded-xl flex items-center justify-center text-lg shrink-0">📄</div>
                  <div className="flex-1">
                    <h4 className="font-serif font-bold text-grafite text-sm">TXT Simples — Grátis</h4>
                    <p className="text-[11px] text-warm mt-1">Formato básico, sem formatação.</p>
                  </div>
                </div>
                <button
                  onClick={downloadTXT}
                  className="mt-3 w-full py-2.5 bg-creme text-warm rounded-xl font-medium text-sm tracking-wide hover:bg-papel transition-colors border border-vinho/8"
                >
                  Baixar em TXT
                </button>
              </div>
            </div>
            <div className="px-5 pb-4">
              <button
                onClick={() => setStep("editor")}
                className="w-full py-2 text-warm/50 text-xs hover:text-warm transition-colors tracking-wide"
              >
                ← Voltar ao editor
              </button>
            </div>
          </div>
        </div>
        {/* elemento oculto usado apenas para gerar o PDF com o template correto */}
        <div style={{ position: "fixed", top: 0, left: "-9999px", zIndex: -1 }}>{previewNode}</div>

        {adRunning && (
          <div className="fixed inset-0 bg-grafite z-50 flex items-center justify-center">
            <div className="text-center text-pessego max-w-sm px-6">
              <div className="text-5xl mb-5">📺</div>
              <h3 className="font-serif font-bold text-2xl mb-2">Anúncio em andamento</h3>
              <p className="text-warm/60 text-sm mb-8">Assista para liberar seu download gratuito</p>
              <div className="w-56 h-1.5 bg-warm/20 rounded-full mx-auto mb-6 overflow-hidden">
                <div
                  className="h-full bg-pessego rounded-full transition-all duration-1000"
                  style={{ width: `${((15 - adSeconds) / 15) * 100}%` }}
                />
              </div>
              <p className="font-serif font-bold text-4xl text-pessego ad-countdown">
                <span>{adSeconds}</span>
                <span className="text-lg text-warm/40">s</span>
              </p>
              <p className="text-[10px] text-warm/30 mt-6 tracking-wide">Você está apoiando o Currículom</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <nav className="bg-creme/90 backdrop-blur-md border-b border-vinho-light sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <div className="w-8 h-8 bg-vinho rounded-lg flex items-center justify-center text-pessego font-serif font-bold text-sm">C</div>
            <span className="font-serif font-bold vinho text-sm">urrículom</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-pessego/20 vinho text-[11px] rounded-full font-medium tracking-wide">
              {templateNames[template]}
            </span>
            <button
              onClick={() => {
                trackEvent("cv_finalizado", { template });
                setStep("download");
              }}
              className="px-4 py-2 bg-vinho text-pessego rounded-lg text-xs font-medium tracking-wide hover:bg-vinho-claro transition-colors"
            >
              Finalizar
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row min-h-screen">
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto" style={{ maxHeight: "calc(100vh - 56px)" }}>
          <div className="mb-6">
            <p className="vinho text-[10px] font-medium tracking-[3px] uppercase mb-1">Editor</p>
            <h2 className="font-serif font-bold text-2xl text-grafite">Preencha seus dados</h2>
          </div>

          {/* Dados pessoais */}
          <div className="bg-white rounded-2xl border border-vinho/5 p-5 mb-4 vintage-shadow">
            <h3 className="font-serif font-bold text-grafite text-sm mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-pessego/30 rounded-lg flex items-center justify-center text-xs">👤</span>Dados Pessoais
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="text-[11px] text-warm font-medium tracking-wide uppercase">Nome Completo</label>
                <input
                  className="w-full mt-1.5 px-4 py-2.5 bg-creme border border-vinho/8 rounded-xl text-sm text-grafite placeholder-warm/50 transition-all"
                  placeholder="João da Silva"
                  value={data.nome}
                  onChange={(e) => update("nome", e.target.value)}
                />
              </div>
              <div>
                <label className="text-[11px] text-warm font-medium tracking-wide uppercase">E-mail</label>
                <input
                  type="email"
                  className="w-full mt-1.5 px-4 py-2.5 bg-creme border border-vinho/8 rounded-xl text-sm text-grafite placeholder-warm/50 transition-all"
                  placeholder="joao@email.com"
                  value={data.email}
                  onChange={(e) => update("email", e.target.value)}
                />
              </div>
              <div>
                <label className="text-[11px] text-warm font-medium tracking-wide uppercase">Telefone</label>
                <input
                  className="w-full mt-1.5 px-4 py-2.5 bg-creme border border-vinho/8 rounded-xl text-sm text-grafite placeholder-warm/50 transition-all"
                  placeholder="(11) 98765-4321"
                  value={data.telefone}
                  onChange={(e) => update("telefone", e.target.value)}
                />
              </div>
              <div className="col-span-2">
                <label className="text-[11px] text-warm font-medium tracking-wide uppercase">Cidade / Estado</label>
                <input
                  className="w-full mt-1.5 px-4 py-2.5 bg-creme border border-vinho/8 rounded-xl text-sm text-grafite placeholder-warm/50 transition-all"
                  placeholder="São Paulo, SP"
                  value={data.cidade}
                  onChange={(e) => update("cidade", e.target.value)}
                />
              </div>
              <div className="col-span-2">
                <label className="text-[11px] text-warm font-medium tracking-wide uppercase">
                  LinkedIn <span className="text-warm/40">(opcional)</span>
                </label>
                <input
                  className="w-full mt-1.5 px-4 py-2.5 bg-creme border border-vinho/8 rounded-xl text-sm text-grafite placeholder-warm/50 transition-all"
                  placeholder="linkedin.com/in/joao-silva"
                  value={data.linkedin}
                  onChange={(e) => update("linkedin", e.target.value)}
                />
              </div>
              <div className="col-span-2">
                <label className="text-[11px] text-warm font-medium tracking-wide uppercase">Resumo Profissional</label>
                <textarea
                  rows={3}
                  className="w-full mt-1.5 px-4 py-2.5 bg-creme border border-vinho/8 rounded-xl text-sm text-grafite placeholder-warm/50 resize-none transition-all"
                  placeholder="Breve resumo sobre você e seus objetivos..."
                  value={data.resumo}
                  onChange={(e) => update("resumo", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Experiência */}
          <div className="bg-white rounded-2xl border border-vinho/5 p-5 mb-4 vintage-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif font-bold text-grafite text-sm flex items-center gap-2">
                <span className="w-6 h-6 bg-pessego/30 rounded-lg flex items-center justify-center text-xs">💼</span>Experiência Profissional
              </h3>
              <button onClick={addExperience} className="text-xs text-vinho font-medium hover:text-vinho-claro transition-colors tracking-wide">
                + Adicionar
              </button>
            </div>
            {data.experiences.map((exp, i) => (
              <div className="bg-creme rounded-xl p-3.5 mb-2.5 border border-vinho/5" key={i}>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="col-span-2">
                    <input
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                      placeholder="Cargo"
                      value={exp.cargo}
                      onChange={(e) => updateExperience(i, "cargo", e.target.value)}
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                      placeholder="Empresa"
                      value={exp.empresa}
                      onChange={(e) => updateExperience(i, "empresa", e.target.value)}
                    />
                  </div>
                  <div>
                    <input
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                      placeholder="Início"
                      value={exp.inicio}
                      onChange={(e) => updateExperience(i, "inicio", e.target.value)}
                    />
                  </div>
                  <div>
                    <input
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                      placeholder="Fim"
                      value={exp.fim}
                      onChange={(e) => updateExperience(i, "fim", e.target.value)}
                    />
                  </div>
                  <div className="col-span-2">
                    <textarea
                      rows={2}
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40 resize-none"
                      placeholder="Descrição das atividades..."
                      value={exp.descricao}
                      onChange={(e) => updateExperience(i, "descricao", e.target.value)}
                    />
                  </div>
                </div>
                <button
                  onClick={() => removeExperience(i)}
                  className="mt-1 text-[10px] text-vinho/60 hover:text-vinho transition-colors tracking-wide"
                >
                  Remover
                </button>
              </div>
            ))}
          </div>

          {/* Formação */}
          <div className="bg-white rounded-2xl border border-vinho/5 p-5 mb-4 vintage-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif font-bold text-grafite text-sm flex items-center gap-2">
                <span className="w-6 h-6 bg-pessego/30 rounded-lg flex items-center justify-center text-xs">🎓</span>Formação Acadêmica
              </h3>
              <button onClick={addEducation} className="text-xs text-vinho font-medium hover:text-vinho-claro transition-colors tracking-wide">
                + Adicionar
              </button>
            </div>
            {data.educations.map((edu, i) => (
              <div className="bg-creme rounded-xl p-3.5 mb-2.5 border border-vinho/5" key={i}>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="col-span-2">
                    <input
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                      placeholder="Curso"
                      value={edu.curso}
                      onChange={(e) => updateEducation(i, "curso", e.target.value)}
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                      placeholder="Instituição"
                      value={edu.instituicao}
                      onChange={(e) => updateEducation(i, "instituicao", e.target.value)}
                    />
                  </div>
                  <div>
                    <input
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                      placeholder="Início"
                      value={edu.inicio}
                      onChange={(e) => updateEducation(i, "inicio", e.target.value)}
                    />
                  </div>
                  <div>
                    <input
                      className="w-full px-3 py-2 bg-white border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                      placeholder="Fim"
                      value={edu.fim}
                      onChange={(e) => updateEducation(i, "fim", e.target.value)}
                    />
                  </div>
                </div>
                <button
                  onClick={() => removeEducation(i)}
                  className="mt-1 text-[10px] text-vinho/60 hover:text-vinho transition-colors tracking-wide"
                >
                  Remover
                </button>
              </div>
            ))}
          </div>

          {/* Habilidades */}
          <div className="bg-white rounded-2xl border border-vinho/5 p-5 mb-4 vintage-shadow">
            <h3 className="font-serif font-bold text-grafite text-sm mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-pessego/30 rounded-lg flex items-center justify-center text-xs">⭐</span>Habilidades
            </h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {data.skills.map((s, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-pessego/20 text-vinho rounded-lg text-[11px] font-medium tracking-wide"
                >
                  {s}
                  <button onClick={() => removeSkill(i)} className="hover:text-vinho-claro ml-0.5">
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                className="flex-1 px-4 py-2.5 bg-creme border border-vinho/8 rounded-xl text-sm text-grafite placeholder-warm/50 transition-all"
                placeholder="Ex: Excel, Inglês, Liderança..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addSkill()}
              />
              <button
                onClick={addSkill}
                className="px-5 py-2.5 bg-vinho text-pessego rounded-xl text-xs font-medium tracking-wide hover:bg-vinho-claro transition-colors"
              >
                Adicionar
              </button>
            </div>
          </div>

          {/* Idiomas */}
          <div className="bg-white rounded-2xl border border-vinho/5 p-5 mb-8 vintage-shadow">
            <h3 className="font-serif font-bold text-grafite text-sm mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-pessego/30 rounded-lg flex items-center justify-center text-xs">🌐</span>Idiomas
            </h3>
            <div className="space-y-2">
              {data.languages.map((lang, i) => (
                <div className="flex gap-2 items-center" key={i}>
                  <input
                    className="flex-1 px-3 py-2 bg-creme border border-vinho/5 rounded-lg text-xs text-grafite placeholder-warm/40"
                    placeholder="Idioma"
                    value={lang.idioma}
                    onChange={(e) => updateLanguage(i, "idioma", e.target.value)}
                  />
                  <select
                    className="px-3 py-2 bg-creme border border-vinho/5 rounded-lg text-xs text-grafite"
                    value={lang.nivel}
                    onChange={(e) => updateLanguage(i, "nivel", e.target.value)}
                  >
                    {nivelOptions.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                  <button onClick={() => removeLanguage(i)} className="text-vinho/40 hover:text-vinho text-xs transition-colors px-1">
                    ×
                  </button>
                </div>
              ))}
            </div>
            <button onClick={addLanguage} className="mt-3 text-xs text-vinho font-medium hover:text-vinho-claro transition-colors tracking-wide">
              + Adicionar idioma
            </button>
          </div>
        </div>

        {/* Preview desktop */}
        <div
          className="hidden lg:block w-[420px] bg-papel border-l border-vinho/5 p-6 sticky top-14"
          style={{ height: "calc(100vh - 56px)", overflowY: "auto" }}
        >
          <div className="text-[10px] text-warm mb-3 text-center tracking-[2px] uppercase font-medium">Preview ao vivo</div>
          <div className="bg-white rounded-xl overflow-hidden vintage-shadow">{previewNode}</div>
          <div className="mt-4 p-4 bg-pessego/10 border border-vinho/5 rounded-xl">
            <p className="text-[10px] text-vinho/60 text-center tracking-wide uppercase font-medium mb-2">Anúncio</p>
            <div className="h-14 bg-pessego/20 rounded-lg flex items-center justify-center text-warm/40 text-xs">300 x 250</div>
          </div>
        </div>
      </div>

      {/* Botão preview mobile */}
      <button
        onClick={() => setMobilePreview(true)}
        className="lg:hidden fixed bottom-5 right-5 w-12 h-12 bg-vinho text-pessego rounded-full shadow-lg flex items-center justify-center z-50 hover:bg-vinho-claro transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
      </button>

      {mobilePreview && (
        <div
          className="lg:hidden fixed inset-0 bg-grafite/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setMobilePreview(false)}
        >
          <div className="bg-white rounded-2xl max-w-sm w-full max-h-[85vh] overflow-y-auto p-5">
            <div className="flex justify-between items-center mb-4">
              <span className="font-serif font-bold text-grafite text-sm">Preview</span>
              <button onClick={() => setMobilePreview(false)} className="text-warm hover:text-grafite transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {previewNode}
          </div>
        </div>
      )}
    </div>
  );
}
