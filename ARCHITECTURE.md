# Arquitetura

O site entrega documentos HTML completos. A página inicial, os projetos e os artigos têm URLs próprias em português e sob `/en/`. Os endereços do blog, os PDFs e as âncoras da navegação anterior foram mantidos.

## Geração

1. `scripts/build-blog.js` lê o Markdown com gray-matter e marked, associa as traduções, gera o RSS e reúne as URLs do sitemap.
2. `scripts/pages.js` combina os dados locais e artigos com o HTML compartilhado. Também gera canonical, hreflang, Open Graph e os dados estruturados.
3. Clean CSS e Terser produzem os arquivos minificados. Os testes verificam referências locais, versões de idioma, projetos e regras do pacote.
4. `scripts/package-deploy.js` copia a seleção pública para dist/ e gera o manifesto de verificação. O conteúdo JSON já está incorporado ao HTML.

## Navegador

A página inicial é montada por `scripts/home.js`. O botão de copiar usa a área de transferência nativa em contextos seguros. O idioma está na URL. O seletor grava a preferência em `portfolio-language` para a próxima visita à raiz. O tema inicial é escuro e a escolha manual continua em `theme`. Com armazenamento bloqueado, os links e controles continuam funcionais durante a visita. Sem JavaScript, os dois idiomas, os PDFs, os projetos e os artigos continuam acessíveis.

O Google Analytics preexistente carrega apenas na página inicial do domínio de produção. Não há dependência de FormSubmit, CDN de ícones ou API para renderizar a página. A configuração de hospedagem mantém o tratamento local de erros em português e inglês.
