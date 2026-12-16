export const products = [
  {
    id: "odp",
    name: "ODP",
    category: "Compras e estoque",
    title: "Planejamento de estoque com recomendações de compra.",
    description:
      "O ODP usa dados do ERP para apoiar a reposição e avaliar quando comprar ou remanejar estoque entre unidades.",
    features: [
      {
        name: "Demanda",
        description:
          "Consulte a previsão de demanda antes de decidir o que repor.",
      },
      {
        name: "Compras",
        description:
          "Revise as quantidades sugeridas para compra antes de aprovar.",
      },
      {
        name: "Estoque",
        description:
          "Consulte o estoque disponível para avaliar reposição e transferências entre filiais.",
      },
    ],
  },
  {
    id: "po",
    name: "P.O.",
    category: "Requisições e orçamentos",
    title: "Acompanhe a compra da requisição à conferência.",
    description:
      "O P.O. (Purchase Order) reúne requisições, cotações, ordens de compra e conferência de recebimentos para que a equipe acompanhe o processo em um só lugar.",
    features: [
      {
        name: "Requisição",
        description:
          "Acompanhe quais requisições aguardam abertura ou aprovação e quais já estão em andamento.",
        screenshot: {
          src: "/assets/po/po-requisicoes.png",
          width: 1774,
          height: 887,
          alt: "Gestão de Requisições do P.O. com exemplos fictícios de abertura, aprovação e acompanhamento de requisições.",
        },
      },
      {
        name: "Compras",
        description:
          "Consulte cotações e veja quais ordens de compra estão abertas ou finalizadas.",
        screenshot: {
          src: "/assets/po/po-compras.png",
          width: 1786,
          height: 880,
          alt: "Gestão de Compras do P.O. com exemplos fictícios de requisições, cotações e ordens de compra.",
        },
      },
      {
        name: "Conferência",
        description:
          "Acompanhe o recebimento de mercadorias, a conferência dos itens e o lançamento fiscal.",
        screenshot: {
          src: "/assets/po/po-recebimento-conferencia.png",
          width: 1774,
          height: 887,
          alt: "Gestão de Recebimento e Conferência do P.O. com exemplos fictícios de recebimento, conferência e lançamento fiscal.",
        },
      },
    ],
  },
  {
    id: "bi",
    name: "BI",
    category: "Business intelligence",
    title: "Painéis personalizados para cada área.",
    description:
      "O BI Personalizado apresenta dados da operação em painéis interativos para apoiar a análise de indicadores e a tomada de decisões.",
    features: [
      {
        name: "Painéis",
        description: "Reúna indicadores relevantes em painéis interativos.",
      },
      {
        name: "Visão por área",
        description:
          "Adapte as visualizações ao que cada área precisa acompanhar.",
      },
    ],
  },
  {
    id: "financeiro",
    name: "Gestão Financeira",
    category: "Financeiro e DRE",
    title: "Acompanhe entradas, saídas e resultados.",
    description:
      "A Gestão Financeira e de DRE reúne movimentações financeiras e análises para apoiar a leitura dos resultados do negócio.",
    features: [
      {
        name: "Movimentações",
        description: "Acompanhe as entradas e saídas financeiras.",
      },
      {
        name: "DRE",
        description:
          "Consulte a Demonstração do Resultado do Exercício para analisar o resultado do período.",
      },
    ],
  },
] as const;

export type Product = (typeof products)[number];
