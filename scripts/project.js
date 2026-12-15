function gallery(slug, project, { lang, t, esc }) {
  const images = [
    { src: '/assets/work/' + slug + '.webp', label: project.alt[lang] },
    ...project.gallery.map(item => ({
      src: '/assets/work/gallery/' + item.file + '.webp',
      label: item[lang], mobile: item.mobile
    }))
  ];
  return `<section class="showcase" aria-label="${t.gallery}">
    <figure>
      <a class="enlarge" href="${images[0].src}" aria-label="${t.zoom}">
        <img src="${images[0].src}" alt="${esc(images[0].label)}" fetchpriority="high">
        <span>⤢ ${t.zoom}</span>
      </a>
      <figcaption aria-live="polite">${esc(images[0].label)}</figcaption>
    </figure>
    <div class="thumbs">${images.map((image, i) =>
      `<a href="${image.src}" aria-current="${i === 0}" class="${image.mobile ? 'phone' : 'desktop'}">
      <img src="${image.src}" alt="${esc(image.label)}"></a>`).join('')}</div>
    <dialog aria-label="${t.gallery}">
      <div class="light-tools"><a href="${images[0].src}" target="_blank" rel="noopener">${t.full} ↗</a>
      <button class="close" aria-label="${t.close}" autofocus>×</button></div>
      <img class="large" src="${images[0].src}" alt="${esc(images[0].label)}">
      <div class="light-nav"><button aria-label="${t.prev}">←</button>
      <span aria-live="polite"></span><button aria-label="${t.next}">→</button></div>
    </dialog>
  </section>`;
}

module.exports = function projectPage(slug, p, ctx) {
  const { lang, t, base, esc, out } = ctx;
  const [intro,...body] = p[lang];
  const back = `<a class="back" href="${base}#projects">← ${t.all}</a>`;
  const prose = (values, heading="h3") => values.map((s,i)=>i%2 ? `<p>${esc(s)}</p>` : `<${heading}>${esc(s)}</${heading}>`).join('\n');
  if (!p.alt) {
    return `<article>${back}<h1>${esc(p.name)}</h1><p>${esc(intro)}</p><span>${esc(p.stack)}</span>
      ${prose(body, 'h2')}<a href="${base}blog/${p.article}/">${t.read} →</a></article>`;
  }
  const split = (p.contributions || 1) * 2;
  return `<div class="project">
    ${back}
    <div class="project-head"><div><h1>${esc(p.name)}</h1><p>${esc(intro)}</p></div>
      ${p.url ? out(p.url,t.visit) : ''}</div>
    ${gallery(slug,p,ctx)}
    <section class="contribution"><h2>${t.work}</h2><div>${prose(body.slice(0,split))}</div></section>
    <details class="technical"><summary>${t.technical}</summary>
      <p>${esc(p.technicalStack || p.stack)}</p>${prose(body.slice(split))}
    </details>
    ${back}
  </div>`;
};
