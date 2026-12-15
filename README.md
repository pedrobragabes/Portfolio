# Pedro Braga

Portfólio pessoal bilíngue em [pedrobragabes.com](https://pedrobragabes.com). HTML estático, CSS e JavaScript nativo. A hospedagem PHP/HTML serve os arquivos diretamente. O Node.js 22+ é usado apenas para gerar e testar o site.

## Revisar localmente

Na raiz do repositório, execute com npm e Python 3.

```sh
npm ci
npm run build
npm run package:deploy
python -m http.server 8173 --bind 127.0.0.1 --directory dist
```

Abra [PT](http://127.0.0.1:8173/) e [EN](http://127.0.0.1:8173/en/). O servidor simples do Python não interpreta .htaccess. Para revisar os erros, abra /404.html e /en/404.html. O empacotamento só recria dist/ localmente.

## Editar

- Em `data/content.json`, edite o perfil, os links e os nomes dos PDFs em `assets/resume/`. Preserve os nomes para que os links antigos continuem válidos.
- Para um projeto, adicione uma chave curta em `projects`. Use nome, stack e listas `pt` e `en` com resumo seguido de pares de título e parágrafo. Os campos `url` e `article` são opcionais. Para entrar na grade, inclua textos alternativos em `alt.pt` e `alt.en` e as imagens 16∶9 em `assets/work/<slug>.webp` (1024 px) e `<slug>-small.webp` (720 px). A ordem no JSON define a ordem na grade. A rota histórica do HomeLab continua disponível fora da grade.
- Em `data/translations.json`, edite a apresentação, as experiências, a formação e os rótulos nos dois idiomas.
- O blog usa Markdown em `blog/posts/` e traduções de mesmo nome em `blog/posts/en/`. Datas e slug vêm do original. O RSS permanece em português.
- Os modelos de HTML ficam em `scripts/pages.js`, `scripts/home.js`, `scripts/project.js` e `scripts/studies.js`. As fontes e variáveis de tema ficam no início de `css/style.css`. A foto atual fica em `assets/profile/photos/casual.webp` e a imagem social é `assets/profile/share.png`.

Execute `npm run build` após cada alteração. Ele gera HTML, RSS, sitemap e arquivos minificados e roda os testes. Evite editar os artefatos manualmente. Veja [arquitetura](ARCHITECTURE.md) e [publicação](DEPLOY.md).

As marcas de tecnologias em `data/technology-icons.json` são do [Simple Icons](https://simpleicons.org/). As capturas da BragaCode, JoysticKnights e PromoGames são de 15/12/2026. A da AquaFlora vem de `assets/AquaFlora/AquaFlora Home.webp` e mostra uma versão anterior da loja.

### Apresentação e fotos

- Em `data/translations.json`, edite `greeting`, `noAge` e `interests` para cada idioma. O texto `intro` é o resumo usado nos metadados. Em `data/content.json`, defina `age` como número ou use `null` para omitir a idade.
- Coloque retratos autorizados em `assets/profile/photos/` e altere a ordem em `data/photos.json`. O caminho `file` parte de `assets/profile/`. Preencha os textos alternativos `pt` e `en`. Use imagens WebP verticais na proporção 10:11. A chave `small` é opcional. Mantenha pelo menos um retrato. Com apenas um, o controle de troca desaparece.
- Para adicionar fotos ao histórico, inclua até dois objetos com `file`, `pt` e `en` em `experiencePhotos` em `data/content.json`. Nesse campo, use o nome do arquivo dentro de `assets/profile/photos/`. Todo o diretório é publicado.
- Em cada projeto da grade, a primeira imagem vem de `assets/work/` e as adicionais de `assets/work/gallery/`. Em `gallery`, use `file` sem extensão, legendas `pt` e `en` e `mobile: true` para capturas de celular. `contributions` define quantos pares de título e parágrafo ficam visíveis antes das decisões técnicas.

### Estudos

Edite [data/studies.json](data/studies.json) e rode `npm run build`. Consulte o [guia e exemplo](docs/ESTUDOS.md). O visitante só pode consultar os tópicos.

[Critérios para incluir produtos](docs/ADMISSAO-DE-PRODUTOS.md)

O símbolo de Curso.dev vem do [ícone oficial](https://curso.dev/favicon-light.png).
