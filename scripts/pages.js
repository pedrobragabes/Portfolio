const fs = require('node:fs');
const path = require('node:path');
const projectPage = require('./project');
const { home } = require('./home');
const d = require('../data/content.json');
const translations = require('../data/translations.json');
const site = 'https://pedrobragabes.com';
const share = site + '/assets/profile/share.png';
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

const paths = {
  copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
  check: 'M4 12l5 5L20 6',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1116 0M15 10a3 3 0 11-6 0 3 3 0 016 0',
  mail: 'M2 5h20v14H2z M2 6l10 7 10-7',
  github: 'M9 22v-3c-4 1-4-2-6-2m12 5v-4a4 4 0 00-1-3c4-.5 7-2 7-7 0-1.5-.6-2.8-1.5-3.7.2-1 .2-2-.1-3.1-1 0-2.5.5-4.1 1.6a13 13 0 00-6.6 0C7 1.7 5.5 1.2 4.5 1.2c-.3 1-.3 2.1-.1 3.1C3.5 5.2 3 6.5 3 8c0 5 3 6.5 7 7a4 4 0 00-1 3v1',
  linkedin:'M3 3h18v18H3z M7 10v7M7 7h.01M11 10v7m0-4a3 3 0 016 0v4',
  sun:'M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon:'M21 13A9 9 0 1111 3a8 8 0 0010 10Z',
  arrow:'M4 12h16m-7-7 7 7-7 7',
  out:'M5 19 19 5M6 5h13v13',
  download:'M12 3v12m-5-5 5 5 5-5M3 16v4h18v-4',
  globe:'M22 12a10 10 0 11-20 0 10 10 0 0120 0M2 12h20M12 2q-8 10 0 20 8-10 0-20'
};
const icon = name => `<svg aria-hidden="true" class="${name}" width="18" height="18" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const out = (href,label) => `<a href="${href}">${label} ${icon('out')}</a>`;

function generate(lang, posts) {
  const t = translations[lang];
  const en = lang === 'en';
  const base = en ? '/en/' : '/';
  const pdf = '/assets/resume/' + d.resume[lang];
  const urls = [];
  function page(route, title, description, content, schema) {
    const url = base + route;
    const error = route === '404.html';
    if (!error) urls.push(site + url);
    const file = path.join(__dirname, '..', url, error ? '' : 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const fullTitle = esc(title + (route ? ' — ' + d.name : ''));
    const summary = esc(description);
    const html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${summary}">
${error ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${site + url}">
<link rel="alternate" hreflang="pt-BR" href="${site}/${route}">
<link rel="alternate" hreflang="en" href="${site}/en/${route}">
<link rel="alternate" hreflang="x-default" href="${site}/${route}">
<meta property="og:type" content="${schema?.['@type'] === 'BlogPosting' ? 'article' : 'website'}">
<meta property="og:locale" content="${en ? 'en_US' : 'pt_BR'}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${summary}">
<meta property="og:url" content="${site + url}">
<meta property="og:image" content="${share}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${fullTitle}">
<meta name="twitter:description" content="${summary}">
<meta name="twitter:image" content="${share}">`}
${schema ? `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',url:site+url,...schema}).replaceAll('<','\\u003c')}</script>` : ''}
<link rel="icon" href="/assets/favicon/pb.svg">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<script src="/js/theme-bootstrap.min.js?v=3"></script>
<link rel="stylesheet" href="/css/style.min.css?v=3">
<script defer src="/js/main.min.js?v=3"></script>
${!route ? '<script defer src="/js/analytics.min.js?v=3"></script>' : ''}
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header><nav aria-label="${t.nav}">
<a class="brand" href="${base}"><img src="/assets/favicon/pb.svg" width="54" height="36" alt="${d.name}"></a>
<a class="jump" href="${base}#projects">${t.projects}</a>
<a class="experience" href="${base}#servicos">${t.experience}</a>
<a class="navlink" href="${base}#studies">${t.studies}</a>
<a class="lang" href="${en ? '/' : '/en/'}${route}" lang="${en?'pt-BR':'en'}" aria-label="${en?'PT':'EN'} · ${t.switch}">${icon('globe')}${en?'PT':'EN'}</a>
<button hidden aria-label="${t.theme}" aria-pressed="false">${icon('sun')}${icon('moon')}</button>
</nav></header>
<main id="main" tabindex="-1">${content}</main>
<footer id="contact"><div class="address"><a href="mailto:${d.email}">${icon('mail')} ${d.email}</a>
<button hidden class="copy" aria-label="${t.copy}" title="${t.copy}" data-done="${t.copied}" data-error="${t.failed}">${icon('copy')}${icon('check')}</button>
<span role="status"></span></div>
<span>${t.commercial} · ${out(d.business,'BragaCode')}</span>
<small>© <span id="year">2026</span> ${d.name}</small></footer>
</body>
</html>
`;
    fs.writeFileSync(file, html.replace(/[ \t]+$/gm, ''));
  }

  const projects = Object.entries(d.projects);
  page('', d.name+' — '+d.role, t.intro, home({ t, lang, base, pdf, icon, esc, out }),
    {'@type':'Person',name:d.name,jobTitle:d.role,image:site+'/assets/profile/photos/casual.webp',sameAs:[d.github,d.linkedin],affiliation:{'@type':'Organization',name:'BragaCode',url:d.business}});

  const back = `<a class="back" href="${base}">← ${t.back}</a>`;
  page('404.html',t.error,t.missing,`<article>${back}<h1>404 · ${t.error}</h1><p>${t.missing}</p></article>`);
  for (const [slug,p] of projects) {
    page('projects/'+slug+'/',p.name,p[lang][0], projectPage(slug,p,{ lang,t,base,esc,out }));
  }
  const listing = posts.map(post=>{
    const {title,description,html} = en ? post.en : post;
    const date = new Date(post.date).toLocaleDateString(t.lang,{dateStyle:'long',timeZone:'UTC'});
    const route = 'blog/'+post.slug+'/';
    page(route,title,description,`<article><a class="back" href="${base}blog/">← Blog</a>
<h1>${esc(title)}</h1><time datetime="${post.date}">${date}</time>${html}</article>`,
      {'@type':'BlogPosting',headline:title,description,author:{'@type':'Person',name:d.name},datePublished:post.date,dateModified:post.updated,image:share});
    return `<a class="row" href="${base+route}"><h2>${esc(title)}</h2>${icon('arrow')}<p>${esc(description)}</p><time>${date}</time></a>`;
  }).join('\n');
  page('blog/','Blog',t.blog,`<article>${back}<h1>Blog</h1>${listing}<a href="/blog/rss.xml">RSS (PT)</a></article>`);
  return urls;
}
module.exports = generate;
