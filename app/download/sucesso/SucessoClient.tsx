"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import CVPreview, { CVData, TemplateKey } from "@/components/CVPreview";
import { trackEvent } from "@/lib/analytics";

type Status = "verificando" | "aprovado" | "recusado";

export default function SucessoClient({ sessionId }: { sessionId: string | null }) {
  const [status, setStatus] = useState<Status>("verificando");
  const [cvData, setCvData] = useState<CVData | null>(null);
  const [template, setTemplate] = useState<TemplateKey>("classico");
  const previewRef = useRef<HTMLDivElement>(null);
  const downloadedRef = useRef(false);

  useEffect(() => {
    async function verify() {
      if (!sessionId) {
        setStatus("recusado");
        return;
      }
      try {
        const res = await fetch(`/api/verify-payment?session_id=${sessionId}`);
        const json = await res.json();
        if (json.paid) {
          const savedData = sessionStorage.getItem("curriculom_cv_data");
          const savedTemplate = sessionStorage.getItem("curriculom_template") as TemplateKey | null;
          if (savedData) {
            setCvData(JSON.parse(savedData));
            setTemplate(savedTemplate || "classico");
          }
          setStatus("aprovado");
          // Evento padrão de e-commerce do GA4 — ativa relatórios de receita automaticamente.
          // A flag evita contar a mesma compra duas vezes se o efeito rodar de novo.
          if (!sessionStorage.getItem(`ga_purchase_tracked_${sessionId}`)) {
            trackEvent("purchase", {
              transaction_id: sessionId,
              value: 9.9,
              currency: "BRL",
              items: [{ item_name: "Currículo Premium PDF", price: 9.9, quantity: 1 }],
            });
            sessionStorage.setItem(`ga_purchase_tracked_${sessionId}`, "1");
          }
        } else {
          setStatus("recusado");
        }
      } catch (e) {
        console.error(e);
        setStatus("recusado");
      }
    }
    verify();
  }, [sessionId]);

  useEffect(() => {
    if (status === "aprovado" && cvData && !downloadedRef.current) {
      downloadedRef.current = true;
      // pequeno atraso para garantir que o preview já foi renderizado no DOM
      setTimeout(() => generatePDF(), 400);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, cvData]);

  async function generatePDF() {
    const element = previewRef.current;
    if (!element || !cvData) return;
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
      const name = (cvData.nome || "curriculo").toLowerCase().replace(/\s+/g, "-");
      pdf.save(`curriculo-${name}-premium.pdf`);
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="min-h-screen bg-papel flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-vinho/5 vintage-shadow p-8 text-center">
        {status === "verificando" && (
          <>
            <div className="text-3xl mb-3">⏳</div>
            <h1 className="font-serif font-bold text-xl text-grafite">Confirmando pagamento...</h1>
            <p className="text-warm text-sm mt-2">Só um instante.</p>
          </>
        )}
        {status === "aprovado" && (
          <>
            <div className="text-3xl mb-3">🎉</div>
            <h1 className="font-serif font-bold text-xl text-grafite">Pagamento confirmado!</h1>
            <p className="text-warm text-sm mt-2">Seu PDF Premium está sendo baixado agora.</p>
            <button
              onClick={generatePDF}
              className="mt-6 w-full py-3 bg-vinho text-pessego rounded-xl font-medium text-sm tracking-wide hover:bg-vinho-claro transition-colors"
            >
              Baixar novamente
            </button>
          </>
        )}
        {status === "recusado" && (
          <>
            <div className="text-3xl mb-3">⚠️</div>
            <h1 className="font-serif font-bold text-xl text-grafite">Pagamento não confirmado</h1>
            <p className="text-warm text-sm mt-2">
              Não conseguimos confirmar seu pagamento. Se você foi cobrado, entre em contato pelo e-mail de suporte.
            </p>
            <Link
              href="/editor"
              className="mt-6 inline-block w-full py-3 bg-vinho text-pessego rounded-xl font-medium text-sm tracking-wide hover:bg-vinho-claro transition-colors"
            >
              Voltar ao editor
            </Link>
          </>
        )}
      </div>
      {cvData && (
        <div style={{ position: "fixed", top: 0, left: "-9999px", zIndex: -1 }}>
          <CVPreview ref={previewRef} template={template} data={cvData} />
        </div>
      )}
    </div>
  );
}
