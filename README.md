# RS Assistência Técnica

Site estático (HTML, CSS e JavaScript puro).

## Como visualizar no VS Code
1. Abra a pasta no VS Code (Arquivo > Abrir Pasta).
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Clique com o botão direito em `index.html` > **Open with Live Server**.

Alternativa pelo terminal (precisa do Node.js): `npm start`.

## Estrutura
- `index.html`: conteúdo e SEO
- `css/styles.css`: design tokens e estilos
- `js/main.js`: WhatsApp, diagnóstico interativo, contadores e popup de saída

## Configurações
- Número do WhatsApp: variável `NUM` no início de `js/main.js`.
- Google Tag Manager: adicionar o snippet (GTM-WQ97Q54R, do site atual) no `index.html`. Os cliques já vão para o `dataLayer`.

## Publicação na Vercel
1. Suba a pasta para um repositório no GitHub.
2. Na Vercel: Add New > Project > importe o repositório.
3. Framework Preset: **Other**. Não preencha comando de build.
4. Deploy. Depois aponte o domínio rsassistenciatecnica.com.

## Arquivos de SEO e segurança
`robots.txt`, `sitemap.xml`, `favicon.svg`, `404.html` e `vercel.json` (cabeçalhos de segurança).
Pendente: imagem de compartilhamento (og:image), fotos reais e GTM.
