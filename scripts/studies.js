const topics = require('../data/studies.json');
const { projects } = require('../data/content.json');

module.exports = function studies({ t, lang, base, out, esc }) {
  const visible = topics.filter(topic => topic.public === true).sort((a, b) => a.order - b.order);
  const tracks = Object.entries(t.tracks).filter(([key]) => visible.some(item => item.category === key));
  if (!tracks.length) return '';

  function topic(item) {
    const links = [...(item.links || []), ...(item.documentation || [])]
      .map(link => {
        if (new URL(link.url).protocol !== 'https:') throw Error('Invalid study link: ' + item.id);
        return out(esc(link.url), esc(link.label[lang]));
      });
    if (item.project && projects[item.project]) {
      links.push(`<a href="${base}projects/${item.project}/">${t.related} · ${esc(projects[item.project].name)} →</a>`);
    }
    if (!t.states[item.status]) throw Error('Invalid study status: ' + item.id);
    return `<details id="study-${esc(item.id)}" class="topic">
      <summary><span>${esc(item.title[lang])}<small>${item.logo ? `<img src="/assets/marks/${esc(item.logo)}" width="19" height="19" alt="">` : ''}${esc(item.institution)}</small></span>
      <span class="state ${item.status}">${t.states[item.status]}</span></summary>
      <p>${esc(item.description[lang])}</p>
      ${item.completedAt ? `<time datetime="${esc(item.completedAt)}">${esc(item.completedAt)}</time>` : ''}
      <div>${links.join('')}</div>
    </details>`;
  }
  return `<section id="studies"><h2>${t.roadmap}</h2>
    <div class="tracks" hidden role="group" aria-label="${t.studies}">
      ${tracks.map(([key,label]) => `<button aria-controls="track-${key}">${label}</button>`).join('')}
    </div>
    ${tracks.map(([key,label]) => `<div id="track-${key}" class="track">
      <h3>${label}</h3>${visible.filter(item => item.category === key).map(topic).join('')}
    </div>`).join('')}
  </section>`;
};
