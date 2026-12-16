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
    id: "pom",
    name: "POM",
    category: "Requisições e orçamentos",
    title: "Acompanhe a compra da requisição à conferência.",
    description:
      "O POM centraliza requisições e orçamentos para dar às equipes visibilidade sobre as etapas do processo de compras.",
    features: [
      {
        name: "Requisição",
        description: "Organize solicitações de compra em um único lugar.",
      },
      {
        name: "Compras",
        description:
          "Acompanhe a etapa de orçamento e compra de cada requisição.",
      },
      {
        name: "Conferência",
        description: "Acompanhe a conferência dentro do processo operacional.",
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
