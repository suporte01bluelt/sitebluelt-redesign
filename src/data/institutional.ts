export const workflow = [
  {
    label: "Operação",
    title: "Registre o que acontece no estoque",
    description:
      "As movimentações das unidades fazem parte da rotina registrada no ERP.",
  },
  {
    label: "Informação",
    title: "Consulte os dados da operação",
    description:
      "O ODP usa informações como saldo, histórico e demanda para avaliar necessidades de reposição.",
  },
  {
    label: "Inteligência",
    title: "Compare as recomendações",
    description:
      "O comprador pode analisar sugestões de compra e remanejamento entre filiais.",
  },
  {
    label: "Decisão",
    title: "Aprove a ação adequada",
    description:
      "A equipe avalia as sugestões e decide o que comprar ou transferir.",
  },
] as const;

export const benefits = [
  {
    title: "Compras mais organizadas",
    description: "Centralize requisições e acompanhe o andamento das compras.",
  },
  {
    title: "Visibilidade do estoque",
    description:
      "Avalie disponibilidade e necessidades de reposição entre unidades.",
  },
  {
    title: "Decisões com mais contexto",
    description:
      "Consulte indicadores e recomendações antes de definir prioridades.",
  },
  {
    title: "Leitura do resultado financeiro",
    description: "Acompanhe movimentações e analise os resultados com a DRE.",
  },
] as const;

export const clients = [
  { name: "Agromaster", image: "agromaster.jpg" },
  { name: "Elis", image: "elis.png" },
  { name: "Fazenda Cavalo Branco", image: "faz-cavalo-branco.jpg" },
  { name: "Jato Brazzil", image: "jato-brazzil.jpg" },
  { name: "Leão Gôndolas", image: "leao-gondolas.png" },
  { name: "MAGP", image: "magp.png" },
  { name: "Paranátrator", image: "paranatrator.jpg" },
  { name: "PG Corp", image: "pgcorp.png" },
  { name: "Usimec", image: "usimec.jpg" },
] as const;

export const segments = [
  "Concessionárias agrícolas",
  "Distribuidores",
  "Materiais de construção",
  "Autopeças",
  "Atacadistas",
  "Redes varejistas",
] as const;
