import { forwardRef } from "react";

export interface Experience {
  cargo: string;
  empresa: string;
  inicio: string;
  fim: string;
  descricao: string;
}

export interface Education {
  curso: string;
  instituicao: string;
  inicio: string;
  fim: string;
}

export interface LanguageItem {
  idioma: string;
  nivel: string;
}

export interface CVData {
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  linkedin: string;
  resumo: string;
  experiences: Experience[];
  educations: Education[];
  skills: string[];
  languages: LanguageItem[];
}

export type TemplateKey = "classico" | "moderno" | "executivo" | "criativo" | "minimalista";

interface Props {
  template: TemplateKey;
  data: CVData;
}

const CVPreview = forwardRef<HTMLDivElement, Props>(({ template, data }, ref) => {
  const { nome, email, telefone, cidade, linkedin, resumo, experiences, educations, skills, languages } = data;
  const displayName = nome || "Seu Nome";
  const contactInfo = [email, telefone, cidade, linkedin].filter(Boolean).join(" · ");
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  if (template === "criativo") {
    return (
      <div ref={ref} className="cv-criativo">
        <div className="cv-sidebar">
          <div className="cv-avatar">{initials}</div>
          <div className="cv-name">{displayName}</div>
          <div className="cv-contact">
            {[email, telefone, cidade, linkedin].filter(Boolean).map((c, i) => (
              <div key={i}>{c}</div>
            ))}
          </div>
          {skills.length > 0 && (
            <>
              <div className="cv-section">Habilidades</div>
              {skills.map((s, i) => (
                <div className="cv-skill" key={i}>{s}</div>
              ))}
            </>
          )}
          {languages.length > 0 && (
            <>
              <div className="cv-section">Idiomas</div>
              {languages.map(
                (lang, i) =>
                  lang.idioma && (
                    <div key={i} style={{ marginBottom: 8 }}>
                      <div className="cv-item-title">{lang.idioma}</div>
                      <div className="cv-item-sub">{lang.nivel}</div>
                    </div>
                  )
              )}
            </>
          )}
        </div>
        <div className="cv-main">
          {resumo && (
            <>
              <div className="cv-section">Resumo Profissional</div>
              <div className="cv-resumo">{resumo}</div>
            </>
          )}
          {experiences.length > 0 && (
            <>
              <div className="cv-section">Experiência Profissional</div>
              {experiences.map(
                (exp, i) =>
                  (exp.cargo || exp.empresa) && (
                    <div className="cv-item" key={i}>
                      <div className="cv-item-title">
                        {exp.cargo}
                        {exp.empresa ? ` — ${exp.empresa}` : ""}
                      </div>
                      <div className="cv-item-sub">
                        {exp.inicio}
                        {exp.fim ? ` — ${exp.fim}` : ""}
                      </div>
                      {exp.descricao && <div className="cv-item-desc">{exp.descricao}</div>}
                    </div>
                  )
              )}
            </>
          )}
          {educations.length > 0 && (
            <>
              <div className="cv-section">Formação Acadêmica</div>
              {educations.map(
                (edu, i) =>
                  (edu.curso || edu.instituicao) && (
                    <div className="cv-item" key={i}>
                      <div className="cv-item-title">
                        {edu.curso}
                        {edu.instituicao ? ` — ${edu.instituicao}` : ""}
                      </div>
                      <div className="cv-item-sub">
                        {edu.inicio}
                        {edu.fim ? ` — ${edu.fim}` : ""}
                      </div>
                    </div>
                  )
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={`cv-${template}`}>
      {template === "moderno" ? (
        <div className="cv-header">
          <div className="cv-avatar">{initials}</div>
          <div>
            <div className="cv-name">{displayName}</div>
            <div className="cv-contact">{contactInfo}</div>
          </div>
        </div>
      ) : (
        <div className={template === "executivo" ? "cv-header" : ""}>
          <div className="cv-name">{displayName}</div>
          <div className="cv-contact">{contactInfo}</div>
        </div>
      )}

      {resumo && (
        <>
          <div className="cv-section">Resumo Profissional</div>
          <div className="cv-resumo">{resumo}</div>
        </>
      )}

      {experiences.length > 0 && (
        <>
          <div className="cv-section">Experiência Profissional</div>
          {experiences.map(
            (exp, i) =>
              (exp.cargo || exp.empresa) && (
                <div className="cv-item" key={i}>
                  <div className="cv-item-title">
                    {exp.cargo}
                    {exp.empresa ? ` — ${exp.empresa}` : ""}
                  </div>
                  <div className="cv-item-sub">
                    {exp.inicio}
                    {exp.fim ? ` — ${exp.fim}` : ""}
                  </div>
                  {exp.descricao && <div className="cv-item-desc">{exp.descricao}</div>}
                </div>
              )
          )}
        </>
      )}

      {educations.length > 0 && (
        <>
          <div className="cv-section">Formação Acadêmica</div>
          {educations.map(
            (edu, i) =>
              (edu.curso || edu.instituicao) && (
                <div className="cv-item" key={i}>
                  <div className="cv-item-title">
                    {edu.curso}
                    {edu.instituicao ? ` — ${edu.instituicao}` : ""}
                  </div>
                  <div className="cv-item-sub">
                    {edu.inicio}
                    {edu.fim ? ` — ${edu.fim}` : ""}
                  </div>
                </div>
              )
          )}
        </>
      )}

      {skills.length > 0 && (
        <>
          <div className="cv-section">Habilidades</div>
          <div>
            {skills.map((s, i) => (
              <span className="cv-skill" key={i}>
                {s}
              </span>
            ))}
          </div>
        </>
      )}

      {languages.length > 0 && (
        <>
          <div className="cv-section">Idiomas</div>
          {languages.map(
            (lang, i) =>
              lang.idioma && (
                <div className="cv-item" key={i}>
                  <div className="cv-item-title">
                    {lang.idioma} — {lang.nivel}
                  </div>
                </div>
              )
          )}
        </>
      )}
    </div>
  );
});

CVPreview.displayName = "CVPreview";
export default CVPreview;
