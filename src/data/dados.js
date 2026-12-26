// configuracao do Google Forms usado no formulario de contato
export const GOOGLE_FORMS_CONFIG = {
  actionUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfLRZBiY8kXqHOJQJNcmPhTWvpEaZfg9jwqr5m1Y2PHX7kM-g/formResponse",
  campos: {
    nome: "entry.832996572",
    interesse: "entry.1852416695",
    mensagem: "entry.571550086",
  },
};

// arquivo central com os dados publicos da creche e textos da pagina
// se algum campo de contato ficar vazio (""), a tela oculta ele sozinha
export const dados = {
  nomeCurto: "Creche São Jerônimo",
  nomeInstituicao: "Creche São Jerônimo Emiliani (AAE Jardim Santo André)",
  entidadeMantenedora: "Associação Assistencial e Educacional Jardim Santo André",
  siteOficial: "https://aaejardimsantoandre.wixsite.com/crechesaojeronimo",
  bairroCidade: "Santo André, SP",

  avisoRodape:
    "Página informativa dedicada à divulgação da Creche São Jerônimo Emiliani (AAE Jardim Santo André). Doações, matrículas e voluntariado são tratados diretamente pelos canais oficiais da instituição.",

  navLinks: [
    { label: "Quem Somos", href: "#quem-somos" },
    { label: "Ações", href: "#acoes" },
    { label: "Atuação", href: "#atuacao" },
    { label: "Como Apoiar", href: "#como-apoiar" },
    { label: "Contato", href: "#contato" },
  ],

  // imagens de fundo (Unsplash)
  // se ficar sem internet, as secoes usam a cor escura da paleta normalmente
  imagens: {
    hero: "https://images.unsplash.com/photo-1560859251-d563a49c5e4a?auto=format&fit=crop&w=1920&q=80",
    atuacao: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1920&q=80",
    cta: "https://images.unsplash.com/photo-1520014443023-9fb2b7860d1c?auto=format&fit=crop&w=1920&q=80",
  },

  hero: {
    etiqueta: "Jardim Santo André, SP",
    titulo: "Apoie crianças da primeira infância com acolhimento e educação",
    descricao:
      "Desde 1983, a Creche São Jerônimo Emiliani acolhe crianças de 0 a 3 anos e 11 meses com educação infantil e três refeições diárias. Conheça esse trabalho e saiba como ajudar.",
  },

  quemSomos: {
    titulo: "Quem Somos",
    subtitulo: "Cuidado, acolhimento e educação infantil desde 1983",
    marcos: [
      {
        numero: "1983",
        rotulo: "Fundação",
        descricao: "Criada pelos padres Somascos no Salão Paroquial da Igreja São Jerônimo.",
      },
      {
        numero: "1988",
        rotulo: "Sede própria",
        descricao: "Conquistada por concessão pública para ampliar o atendimento no bairro.",
      },
      {
        numero: "0 a 3a 11m",
        rotulo: "Primeira infância",
        descricao: "Educação infantil na modalidade creche com três refeições diárias.",
      },
    ],
    paragrafos: [
      "A Creche São Jerônimo Emiliani é mantida pela Associação Assistencial e Educacional Jardim Santo André, uma entidade filantrópica sem fins lucrativos dedicada a apoiar famílias da região.",
      "O trabalho diário é mantido por convênio com a Secretaria de Educação de Santo André, somado a doações da comunidade, eventos beneficentes e voluntariado, com balanços e prestação de contas publicados no site oficial.",
    ],
  },

  acoes: [
    {
      id: "educacao-infantil",
      icone: "BookOpen",
      titulo: "Educação Infantil (Creche)",
      descricao:
        "Atendimento na modalidade creche voltado a crianças de 0 a 3 anos e 11 meses, com acompanhamento pedagógico na primeira infância.",
    },
    {
      id: "alimentacao",
      icone: "Utensils",
      titulo: "Alimentação Diária",
      descricao:
        "Três refeições diárias preparadas para contribuir com a nutrição e o bem-estar das crianças durante o período na creche.",
    },
    {
      id: "acolhimento",
      icone: "HeartHandshake",
      titulo: "Apoio às Famílias",
      descricao:
        "Um espaço seguro e acolhedor para o cuidado das crianças enquanto mães, pais e responsáveis trabalham.",
    },
    {
      id: "transparencia",
      icone: "FileCheck2",
      titulo: "Convênio e Transparência",
      descricao:
        "Atuação filantrópica sem fins lucrativos em parceria com a Secretaria de Educação de Santo André, com prestação de contas aberta no site oficial.",
    },
  ],

  atuacaoLocal: {
    titulo: "Atuação no Bairro",
    subtitulo:
      "O impacto do trabalho da Creche São Jerônimo no dia a dia das famílias da região",
    blocos: [
      {
        icone: "History",
        titulo: "Presença desde os anos 80",
        texto:
          "Atuando há mais de quatro décadas no bairro, a entidade acompanha gerações de famílias com foco em acolhimento e educação.",
      },
      {
        icone: "Baby",
        titulo: "Cuidado na primeira infância",
        texto:
          "O acompanhamento educativo e alimentar entre 0 e 3 anos e 11 meses faz diferença direta no desenvolvimento das crianças e na rotina das famílias.",
      },
      {
        icone: "HandHeart",
        titulo: "Apoio da comunidade",
        texto:
          "Além do convênio com a prefeitura, a manutenção das atividades conta com doações, trabalho voluntário e eventos beneficentes ao longo do ano.",
      },
    ],
  },

  formasApoio: [
    {
      icone: "HeartHandshake",
      titulo: "Doação Financeira",
      descricao:
        "Contribuições direto com a creche ajudam a manter as refeições diárias e a estrutura de atendimento.",
    },
    {
      icone: "Package",
      titulo: "Alimentos e Itens",
      descricao:
        "Alimentos, fraldas, produtos de higiene e materiais pedagógicos que apoiam a rotina das turmas.",
    },
    {
      icone: "CalendarHeart",
      titulo: "Eventos Solidários",
      descricao:
        "Participe das campanhas e eventos beneficentes divulgados pela instituição ao longo do ano.",
    },
    {
      icone: "Users",
      titulo: "Voluntariado",
      descricao:
        "Doe seu tempo e suas habilidades para fortalecer o cuidado e as atividades com as crianças.",
    },
  ],

  // dados publicos tirados do site oficial da creche
  // se algum campo ficar vazio (""), nao aparece na tela
  contato: {
    endereco: "Rua Maronitas, 271 - Jardim Santo André, Santo André/SP - CEP 09132-550",
    telefone: "(11) 4972-3814",
    whatsapp: "(11) 98952-2611",
    whatsappLink: "https://wa.me/5511989522611",
    email: "aaejardimsantoandre@gmail.com",
    emailSecundario: "crechesaojeronimo271@gmail.com",
    instagram: "",
    facebook: "https://www.facebook.com/creche.saojeronimo",
  },
};
