const d = require('../data/content.json');
const marks = require('../data/technology-icons.json');

const photos = require('../data/photos.json');
const studies = require('./studies');

function preview(slug, lang) {
  const project = d.projects[slug];
  if (!project.alt) return '';
  const file = '/assets/work/' + slug;
  return `<div class="preview"><img src="${file}.webp"
    srcset="${file}-small.webp 720w, ${file}.webp 1024w"
    sizes="${'(min-width: 1200px) 540px, (min-width: 760px) 44vw, 92vw'}"
    alt="${project.alt[lang]}" width="1024" height="576" ${slug === 'aquaflora' ? 'fetchpriority="high"' : 'loading="lazy"'}></div>`;
}

function portraits(lang, esc, t) {
  const images = photos.map((photo,i) => `<img src="/assets/profile/${esc(photo.file)}"
    ${photo.small ? `srcset="/assets/profile/${esc(photo.small)} 360w, /assets/profile/${esc(photo.file)} 780w" sizes="(min-width: 760px) 254px, 28vw"` : ''}
    width="600" height="660" alt="${esc(photo[lang])}" ${i ? 'aria-hidden="true" fetchpriority="low"' : 'fetchpriority="high"'}>`).join('');
  return `<div class="portrait">${images}${photos.length > 1 ?
    `<button hidden aria-label="${t.nextPhoto}" title="${t.nextPhoto}"></button><span class="sr" role="status"></span>` : ''}</div>`;
}

function experiencePhotos(key,lang,esc) {
  return (d.experiencePhotos[key] || []).slice(0,2).map(photo =>
    `<img class="workplace" src="/assets/profile/photos/${esc(photo.file)}" loading="lazy" alt="${esc(photo[lang])}">`).join('');
}

function home({ t, lang, base, pdf, icon, esc, out }) {
  const en = lang === 'en';
  const jobs = t.roles.map(([dates, description], i) => `<div class="job">
    <h4>${i ? 'Web Developer' : d.role}</h4><span>${dates}</span><p>${description}</p>
  </div>`).join('\n');
  const work = Object.entries(d.projects).filter(([, p]) => p.alt).map(([slug, p]) =>
    `<a class="work" href="${base}projects/${slug}/">
    ${preview(slug, lang)}
    <h3>${esc(p.name)} ${icon('arrow')}</h3>
    <p>${esc(p[lang][0])}</p><span>${esc(p.stack)}</span></a>`).join('\n');
  const tools = d.tools.map((group, i) => `<div><h3>${['Backend','Frontend',t.infra][i]}</h3>
    <ul>${group.map(slug => {
      const mark = marks[slug];
      return `<li><svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24">
      <path fill="${mark.color}" d="${mark.path}"/></svg>${mark.name}</li>`;
    }).join('')}</ul></div>`).join('\n');
  return `
<section class="intro" id="home">
  <div id="about"><h1>${d.name}<span>.</span></h1>
    <div class="byline"><p class="role" lang="en">${d.role}</p>
    <p class="location">${icon('pin')}${d.location}${en?', Brazil':''}</p></div>
  </div>
  ${portraits(lang, esc, t)}
  <div class="bio"><p>${esc(d.age ? t.greeting.replace('{age}',d.age) : t.noAge)}</p>
    <p>${esc(t.interests)}</p></div>
  <div class="links">
    <a class="resume" href="${pdf}" target="_blank" rel="noopener">${t.resume} ${icon('out')}</a>
    <a href="${d.github}">${icon('github')}GitHub</a>
    <a href="${d.linkedin}">${icon('linkedin')}LinkedIn</a>
    <a href="mailto:${d.email}">${icon('mail')}${t.email}</a>
  </div>
</section>
<section id="projects"><h2>${t.selected}</h2><div class="gallery">${work}</div></section>
<section id="servicos" class="history">
  <h2>${t.experience}</h2>
  <div class="company">
    <img src="/assets/marks/aquaflora.webp" width="64" height="64" alt="" loading="lazy">
    <div><h3><a href="${base}projects/aquaflora/">${d.employer} ${icon('arrow')}</a></h3><p>${t.contract}</p>${jobs}${experiencePhotos('aquaflora',lang,esc)}</div>
  </div>
  <div class="company">
    <img src="/assets/marks/bragacode.webp" width="64" height="64" alt="" loading="lazy">
    <div><h3><a href="${base}projects/bragacode/">BragaCode ${icon('arrow')}</a></h3>
    <p>${t.independent}</p>
    <div class="job"><h4>${t.founder}</h4><p>${t.businessText}</p></div>${experiencePhotos('bragacode',lang,esc)}</div>
  </div>
</section>
${studies({ t, lang, base, out, esc })}
<section id="skills"><h2>${t.tools}</h2><div class="tools">${tools}</div></section>
<section id="education">
  <h2>${t.education}</h2>
  <div class="degree"><img src="/assets/marks/univesp.webp" width="52" height="52" loading="lazy" alt="">
  <div><h3>${t.degree} · UNIVESP</h3><p>${t.study} · ${t.graduation}</p></div></div>
  <a class="degree" href="${d.certificate}"><img src="/assets/icons/EF_SET_logo.svg" width="68" height="32" alt="EF SET" loading="lazy">
  ${t.english} ${icon('out')}</a>
</section>`;
}

module.exports = { home };
