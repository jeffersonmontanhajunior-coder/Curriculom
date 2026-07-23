import type { Metadata } from "next";
import EditorClient from "./EditorClient";
import type { TemplateKey } from "@/components/CVPreview";

export const metadata: Metadata = {
  title: "Editor de Currículo",
  description: "Preencha seus dados e monte seu currículo em minutos.",
  robots: { index: false }, // página de app, não precisa ser indexada
};

export default function EditorPage({
  searchParams,
}: {
  searchParams: { template?: string };
}) {
  const valid: TemplateKey[] = ["classico", "moderno", "executivo", "criativo", "minimalista"];
  const template = valid.includes(searchParams.template as TemplateKey)
    ? (searchParams.template as TemplateKey)
    : "classico";

  return <EditorClient initialTemplate={template} />;
}
