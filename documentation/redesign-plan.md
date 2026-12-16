# Reprojeto do site institucional Bluelt

## Diagnóstico inicial

- O build inicial compilou com React 18, TypeScript 5.6, Vite 6, Tailwind 3 e Biome 1.9 disponíveis. O `index.html`, porém, servia uma landing page estática centrada em ODP com CSS e JavaScript embutidos. A aplicação de `src/App.tsx` não era montada na página entregue e duplicava parte do conteúdo.
- A página estática tinha introdução, demonstração de ODP, clientes, links comerciais e documentos. A implementação React reunia os quatro produtos e o suporte, mas também concentrava navegação, estado global de clique, conteúdo e estilos em um único arquivo.
- A landing anterior exibia porcentagens e depoimentos sem evidências de atribuição no material auditado. A comunicação conserva benefícios sustentados pelas funcionalidades e reutiliza os logotipos já publicados dentro de Sobre a Bluelt.
- O manifesto inclui ferramentas de lint e formatação legadas. O Biome é o verificador configurado para o código-fonte. O reprojeto usa as APIs de mídia e rolagem do navegador e dispensa uma dependência de animação.
- As âncoras anteriores, URL canônica, sitemap, arquivos públicos, políticas de privacidade, e-mail, telefone, WhatsApp e portal de suporte são pontos de continuidade. Não há formulário ativo nem backend de contato. As decisões registradas sobre analytics e as configurações de hospedagem são respeitadas.
- O vídeo fornecido está em `public/1215.mp4`, tem cerca de 12 MB, 9,75 s e quadros 1920 × 1080 a 30 fps. O fundo usa uma cópia otimizada e exibe a imagem de abertura enquanto a mídia carrega.
- O Git Universe foi consultado como referência de profundidade e demonstrações interativas. O endereço direto do Warm Gyeoul Coffee não ficou acessível pela ferramenta de navegação. O relato público da autora e o briefing descrevem o vídeo acionado pela rolagem com legendas HTML independentes. [Git Universe](https://gituniverse-tech.com/) · [Relato da autora do Warm Gyeoul Coffee](https://pt.linkedin.com/posts/luciene-freitas_warm-gyeoul-coffee-activity-7536928616752902144-eeFt)

## Arquitetura e direção visual

A entrada do Vite monta a composição React e o build pré-renderiza o conteúdo principal para preservar HTML rastreável. `src/components` reúne layout, animações, produtos e seções. `src/data` e `src/config` concentram conteúdos, links e ativos. A identidade parte de azul-marinho, acentos ciano, tipografia editorial, uma faixa visual contínua e imagens do material já disponível. Os tokens CSS alimentam o Tailwind e as folhas por área.

Tecnologia para operações, Benefícios operacionais, Como funciona, Gestão de compras e Recebimento e conferência compartilham um fundo fixo. A rolagem nativa determina a posição do vídeo. O último quadro aparece na seção de recebimento e permanece visível até a transição para Soluções Bluelt. A cópia para rolagem é H.264 de 720p, com um quadro-chave a cada seis quadros, sem áudio e com metadados no início. A imagem de abertura aparece durante o carregamento, com movimento reduzido ou quando a mídia falha. Os produtos têm navegação por teclado, detalhes e demonstrações identificadas quando usam dados ilustrativos.

O botão fixo do header leva à seção de contato, onde o WhatsApp e o e-mail têm rótulos explícitos.

## Implementação e aceitação

1. Consolidar a entrada React, manter contratos de navegação e centralizar conteúdo.
2. Apresentar Tecnologia para operações, Benefícios operacionais, Como funciona, Gestão de compras e Recebimento e conferência sobre o mesmo fundo sincronizado com a rolagem.
3. Seguir com Soluções Bluelt, Sobre a Bluelt, Contato comercial e rodapé. Dentro de Sobre a Bluelt, conservar clientes e segmentos.
4. Validar compilação, Biome, links, responsividade em 320, 375, 768, 1024, 1440 e 1920 px, navegação por teclado, movimento reduzido e avanço e retrocesso do vídeo de fundo.

O aceite requer uma página navegável e legível sem animações, CTAs com destinos válidos, ausência de rolagem horizontal, nenhuma regressão conhecida nas políticas ou âncoras, metadados de produção preservados e build compatível com Netlify.

## Validação do redesign inicial

- O build de produção, o TypeScript e o Biome passaram. O HTML pré-renderizado contém a proposta principal e a URL canônica. Foram verificadas as âncoras, as duas políticas com e sem extensão, o favicon, o sitemap e o `robots.txt` em servidor local.
- Edge e Chrome headless foram testados em 320, 375, 768, 1024, 1440 e 1920 px, sem rolagem horizontal. Foram verificados o menu com teclado, as quatro abas de produtos, a seleção de destaques e a leitura estática quando o vídeo falha ou o usuário prefere movimento reduzido. O axe não apontou violações nas verificações WCAG A e AA executadas.
- O filme ficou fixo durante a rolagem, avançou e retrocedeu entre capítulos e liberou a transição para a próxima seção. A versão de 720p ocupa 3,2 MB, ante 12,0 MB do original. O build gerou aproximadamente 53,4 kB de JavaScript e 6,9 kB de CSS com gzip, excluindo imagens e vídeo.
- Os testes foram locais e usaram emulação para telas menores. A validação em Safari, aparelhos físicos e ambiente publicado permanece pendente.

## Validação do fundo na nova ordem

- O build e o lint passaram. No Edge, a nova ordem e os links internos foram conferidos em 320, 375, 768, 1024, 1440 e 1920 px, sem rolagem horizontal.
- Em desktop e na emulação mobile, o vídeo acompanhou a rolagem pelas primeiras seções. No desktop foi verificado também o retrocesso. O fundo sai da tela em Soluções Bluelt. Movimento reduzido e falha de mídia exibem a imagem de abertura.
