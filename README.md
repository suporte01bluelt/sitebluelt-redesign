# sitebluelt-redesign

Redesign do site da Bluelt para add os novos sistemas.

## Executar localmente

```sh
npm install
npm run dev
```

## Compilar e validar

```sh
npm exec -- biome check src
npm run build
npm run preview
```

O build usa TypeScript e Vite, gera `dist/` e pré-renderiza a página inicial para que a proposta de valor, os contatos e o conteúdo institucional estejam disponíveis no HTML. O React hidrata essa página no navegador. A publicação no Netlify continua usando `dist/` e as regras de `public/_redirects`.

## Organização

| Caminho | Conteúdo |
| --- | --- |
| `src/components/` | Layout, seções, animação do vídeo e demonstrações de produtos |
| `src/config/site.ts` | Contatos, navegação e links institucionais |
| `src/data/` | Produtos, clientes, fluxo, benefícios e configuração do vídeo de fundo |
| `src/styles/` | Tokens, layout, fundo das primeiras seções e estilos dos demais módulos |
| `public/assets/` | Logotipos, imagens de demonstração do ODP e do P.O. e imagem de compartilhamento |
| `public/videos/` | Vídeo para navegação por rolagem e imagens extraídas do original |
| `public/1215.mp4` | Arquivo institucional original |
| `documentation/redesign-plan.md` | Diagnóstico, plano e critérios de aceitação |

## Atualizar o vídeo

Preserve o arquivo original e exporte uma cópia H.264 em MP4, sem áudio, com metadados no início e quadros-chave curtos. A cópia atual usa 720p e um quadro-chave a cada seis quadros a 30 fps. Atualize os caminhos do vídeo e da imagem de abertura em `src/data/operations-video.ts` e o pré-carregamento da imagem em `index.html`.

O fundo é compartilhado por Tecnologia para operações, Benefícios operacionais, Como funciona, Gestão de compras e Recebimento e conferência. A rolagem dentro desse grupo ajusta `currentTime`. O último quadro permanece visível no fim de Recebimento e conferência, antes da transição para Soluções Bluelt. Em caso de falha do vídeo ou preferência por movimento reduzido, o fundo exibe a imagem de abertura.

## Manutenção do conteúdo

Ao atualizar produtos e clientes, use conteúdo confirmado e dados de demonstração identificados. Preserve os destinos públicos e mantenha os metadados de `index.html`, o sitemap e os redirecionamentos alinhados com o domínio oficial.
