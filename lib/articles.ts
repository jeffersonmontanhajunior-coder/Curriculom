export interface Article {
  slug: string;
  tag: string;
  emoji: string;
  title: string;
  excerpt: string;
  description: string;
  content: string;
}

export const articles: Article[] = [
  {
    slug: "primeiro-emprego-sem-experiencia",
    tag: "Primeiro Emprego",
    emoji: "🎯",
    title: "Como Fazer um Currículo Sem Experiência",
    excerpt: "Guia completo para quem está começando e não sabe o que colocar.",
    description:
      "Aprenda a montar um currículo de primeiro emprego mesmo sem experiência formal, destacando projetos, voluntariado e habilidades transferíveis.",
    content: `
      <p>Conseguir o primeiro emprego é um desafio, mas não é impossível. O segredo está em como você apresenta suas qualificações.</p>
      <p><strong>1. Destaque projetos e voluntariados</strong><br>Mesmo sem experiência formal, projetos acadêmicos, trabalhos voluntários ou iniciativas pessoais contam muito.</p>
      <p><strong>2. Foque em habilidades transferíveis</strong><br>Comunicação, trabalho em equipe, organização e proatividade são altamente valorizadas.</p>
      <p><strong>3. Use o formato funcional</strong><br>Em vez de listar experiências, organize por competências e habilidades.</p>
      <p><strong>4. Inclua cursos e certificações</strong><br>Plataformas como Coursera, Udemy e LinkedIn Learning oferecem cursos gratuitos.</p>
      <p><strong>5. Seja honesto</strong><br>Nunca invente experiências. Recrutadores percebem.</p>
    `,
  },
  {
    slug: "curriculo-ats-como-passar-no-robo-do-rh",
    tag: "Tecnologia",
    emoji: "🤖",
    title: "O que é Currículo ATS e Como Passar no Robô do RH",
    excerpt: "90% das empresas usam. Aprenda a vencer o sistema.",
    description:
      "Entenda o que é um sistema ATS (Applicant Tracking System) e veja dicas práticas para formatar seu currículo e passar no filtro automático do RH.",
    content: `
      <p>ATS (Applicant Tracking System) é o software que 90% das grandes empresas usam para filtrar currículos antes que um humano os veja.</p>
      <p><strong>Como funciona?</strong><br>O sistema lê seu currículo, extrai palavras-chave e compara com a descrição da vaga. Se não houver correspondência, você é eliminado.</p>
      <p><strong>Dicas para passar:</strong></p>
      <p>• Use palavras-chave da vaga no seu currículo<br>• Evite tabelas, gráficos e colunas complexas<br>• Use fontes padrão (Arial, Calibri, Times New Roman)<br>• Salve em PDF ou DOCX<br>• Não use cabeçalhos e rodapés<br>• Evite imagens e ícones</p>
      <p>O Currículom já otimiza seus templates para passar nos principais ATS do mercado.</p>
    `,
  },
  {
    slug: "curriculo-em-ingles-guia-completo",
    tag: "Internacional",
    emoji: "🌍",
    title: "Como Fazer Currículo em Inglês: Guia Completo",
    excerpt: "Guia completo com traduções e modelos prontos.",
    description:
      "Veja a estrutura ideal de um currículo em inglês (resume), com dicas de verbos de ação, métricas e erros comuns de tradução para evitar.",
    content: `
      <p>Um currículo em inglês bem feito pode abrir portas para oportunidades internacionais e empresas multinacionais.</p>
      <p><strong>Estrutura recomendada:</strong></p>
      <p>• <strong>Contact Information:</strong> Nome, e-mail, telefone com código do país, LinkedIn<br>• <strong>Professional Summary:</strong> Resumo de 3-4 linhas sobre sua carreira<br>• <strong>Work Experience:</strong> Use verbos de ação (managed, developed, increased)<br>• <strong>Education:</strong> Formação acadêmica<br>• <strong>Skills:</strong> Habilidades técnicas e comportamentais</p>
      <p><strong>Dicas importantes:</strong></p>
      <p>• Nunca traduza literalmente do português<br>• Use métricas e números (increased sales by 40%)<br>• Mantenha em uma página se tiver menos de 10 anos de experiência<br>• Use inglês americano ou britânico de forma consistente</p>
    `,
  },
  {
    slug: "10-erros-que-descartam-seu-curriculo",
    tag: "Boas Práticas",
    emoji: "⚠️",
    title: "10 Erros que Fazem seu Currículo Ser Descartado em 6 Segundos",
    excerpt: "Os deslizes mais comuns e como evitá-los.",
    description:
      "Recrutadores levam poucos segundos para decidir se seguem lendo seu currículo. Veja os 10 erros mais comuns que fazem ele ser descartado na hora.",
    content: `
      <p>Recrutadores levam em média 6 a 7 segundos na primeira leitura de um currículo. Nesse tempo, alguns erros são suficientes para você ser descartado.</p>
      <p><strong>Os erros mais comuns:</strong></p>
      <p>• Foto de festa, praia ou selfie<br>• E-mail pouco profissional<br>• Currículo com mais de 2 páginas para quem tem pouca experiência<br>• Fonte difícil de ler ou cores chamativas demais<br>• Erros de português e acentuação<br>• Objetivo genérico ("busco crescimento profissional")<br>• Falta de números e resultados nas experiências<br>• Informações desatualizadas (telefone, e-mail antigo)<br>• Currículo igual para todas as vagas<br>• Arquivo salvo como "Currículo Final Final 2.docx"</p>
      <p>Revisar esses pontos antes de enviar aumenta muito suas chances de avançar para a próxima etapa.</p>
    `,
  },
  {
    slug: "resumo-profissional-que-chama-atencao",
    tag: "Escrita",
    emoji: "✍️",
    title: "Como Escrever um Resumo Profissional que Chama Atenção",
    excerpt: "A fórmula de 3 partes que todo recrutador lê primeiro.",
    description:
      "Aprenda a estrutura de 3 partes para escrever um resumo profissional forte no topo do seu currículo, com exemplo prático.",
    content: `
      <p>O resumo profissional é o primeiro parágrafo do seu currículo — e muitas vezes o único que o recrutador lê com atenção.</p>
      <p><strong>Estrutura em 3 partes:</strong></p>
      <p>• <strong>Quem você é:</strong> cargo ou área + anos de experiência<br>• <strong>O que você entrega:</strong> suas principais competências e resultados<br>• <strong>Onde quer chegar:</strong> o tipo de oportunidade que você busca</p>
      <p><strong>Exemplo:</strong><br>"Analista de Marketing com 3 anos de experiência em campanhas digitais e gestão de redes sociais. Já aumentei o engajamento de clientes em até 35% através de estratégias de conteúdo orientadas por dados. Busco uma posição para liderar iniciativas de marketing digital."</p>
      <p><strong>Evite:</strong><br>• Frases genéricas como "proativo e dinâmico"<br>• Resumos com mais de 4 linhas<br>• Repetir o que já está na experiência profissional</p>
    `,
  },
  {
    slug: "linkedin-ou-curriculo-como-alinhar",
    tag: "Carreira",
    emoji: "🔗",
    title: "LinkedIn ou Currículo: Como Alinhar os Dois Sem Contradições",
    excerpt: "Evite contradições que pesam contra você.",
    description:
      "Veja o que precisa estar sempre alinhado entre seu currículo e seu perfil do LinkedIn, e o que pode (e deve) ser diferente entre eles.",
    content: `
      <p>Muitos recrutadores comparam seu currículo com seu perfil do LinkedIn antes da entrevista. Divergências passam a impressão de descuido ou até de informação inventada.</p>
      <p><strong>O que precisa estar alinhado:</strong></p>
      <p>• Datas de início e fim de cada experiência<br>• Nomes de cargos e empresas<br>• Formação acadêmica e certificações</p>
      <p><strong>O que pode ser diferente:</strong></p>
      <p>• O currículo pode ser mais direto e resumido<br>• O LinkedIn permite mais contexto, recomendações e projetos visuais<br>• O resumo do LinkedIn pode ter um tom mais pessoal</p>
      <p>Dica: sempre que atualizar um dos dois, reserve 5 minutos para revisar o outro.</p>
    `,
  },
  {
    slug: "pretensao-salarial-como-responder",
    tag: "Entrevista",
    emoji: "💰",
    title: "Pretensão Salarial: Como Responder Sem Se Prejudicar",
    excerpt: "O jeito certo de negociar sem se prejudicar.",
    description:
      "Veja como pesquisar sua faixa salarial e formular uma resposta segura para a pergunta sobre pretensão salarial em entrevistas.",
    content: `
      <p>A pergunta sobre pretensão salarial assusta muita gente, mas responder bem pode ser decisivo no processo seletivo.</p>
      <p><strong>Antes de responder:</strong></p>
      <p>• Pesquise a faixa salarial do cargo na região (sites como Glassdoor e Catho ajudam)<br>• Considere seu custo de vida e experiência<br>• Defina um valor mínimo aceitável e um valor ideal</p>
      <p><strong>Como formular a resposta:</strong><br>"Com base na minha experiência e na pesquisa de mercado para esse cargo, minha expectativa está entre R$ X e R$ Y, mas estou aberto(a) a negociar considerando o pacote completo de benefícios."</p>
      <p><strong>Evite:</strong><br>• Dizer um número muito abaixo do mercado por medo de perder a vaga<br>• Responder "qualquer valor serve"<br>• Fechar-se em um número único e rígido</p>
    `,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
