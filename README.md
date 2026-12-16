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
| `src/data/` | Produtos, clientes, fluxo, benefícios e capítulos do filme |
| `src/styles/` | Tokens, layout, experiência cinematográfica e estilos das seções |
| `public/assets/` | Logotipos, tela de demonstração do ODP e imagem de compartilhamento |
| `public/videos/` | Vídeo para navegação por rolagem e imagens extraídas do original |
| `public/1215.mp4` | Arquivo institucional original |
| `documentation/redesign-plan.md` | Diagnóstico, plano e critérios de aceitação |

## Atualizar o vídeo

Preserve o arquivo original e exporte uma cópia H.264 em MP4, sem áudio, com metadados no início e quadros-chave curtos. A cópia atual usa 720p e um quadro-chave a cada seis quadros a 30 fps. Atualize os caminhos e os capítulos em `src/data/film.ts`. Os capítulos usam proporções entre 0 e 1 do vídeo, e não números de quadros.

Atualize as imagens WebP em `public/videos/posters/` se mudar o filme. Caso mude o caminho da imagem de abertura, atualize também seu pré-carregamento em `index.html`. O componente usa `position: sticky` e atualiza `currentTime` a partir da distância rolada, sem capturar eventos de navegação. Com movimento reduzido, tela horizontal baixa ou erro de mídia, a seção oferece o poster e a versão textual.

## Manutenção do conteúdo

Ao atualizar produtos e clientes, use conteúdo confirmado e dados de demonstração identificados. Preserve os destinos públicos e mantenha os metadados de `index.html`, o sitemap e os redirecionamentos alinhados com o domínio oficial.
