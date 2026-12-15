# Atualizar os estudos

Edite `data/studies.json`. Copie o objeto abaixo para a lista e substitua os textos e os materiais antes de torná-lo público.

```json
{
  "id": "exemplo-local",
  "category": "infrastructure",
  "order": 1,
  "status": "planned",
  "institution": "Estudo independente",
  "public": false,
  "title": { "pt": "Tema de exemplo", "en": "Sample topic" },
  "description": { "pt": "O que vou estudar.", "en": "What I plan to study." },
  "links": [],
  "documentation": [
    {
      "url": "https://docs.docker.com/",
      "label": { "pt": "Documentação do Docker", "en": "Docker documentation" }
    }
  ]
}
```

Use um identificador único sem espaços. A categoria pode ser `development`, `engineering` ou `infrastructure`. A ordem é numérica dentro de cada trilha. A primeira atividade pública faz a trilha aparecer.

Para atualizar o progresso, altere apenas `status` para `planned` (planejado), `studying` (estudando), `completed` (concluído) ou `reviewing` (revisando). Quando houver data confirmada, acrescente `completedAt` no formato AAAA-MM-DD. Para relacionar um projeto, acrescente `project` com a chave dele em `data/content.json`. Os campos `links` e `documentation` recebem listas de links HTTPS no mesmo formato.

Só itens com `public` igual a `true` entram no HTML. O JSON fica no repositório, então não inclua dados privados. Rode `npm run build` e confira `/#studies` e `/en/#studies`.
