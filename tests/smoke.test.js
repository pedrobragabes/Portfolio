const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function resolveLocalReference(htmlFile, reference) {
    const cleanReference = decodeURIComponent(reference.split('#')[0].split('?')[0]);
    if (!cleanReference) return null;

    const relativePath = cleanReference.startsWith('/')
        ? cleanReference.slice(1)
        : path.join(path.dirname(htmlFile), cleanReference);

    const candidate = path.join(root, relativePath);
    if (cleanReference.endsWith('/') || cleanReference === '/') {
        return path.join(candidate, 'index.html');
    }

    return candidate;
}

function assertLocalReferencesExist(htmlFile) {
    const html = read(htmlFile);
    const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);

    references.forEach((reference) => {
        if (/^(?:https?:|mailto:|tel:|data:|#)/.test(reference)) return;
        const target = resolveLocalReference(htmlFile, reference);
        assert.equal(fs.existsSync(target), true, `${htmlFile}: referência ausente ${reference}`);
    });
}

const indexHtml = read('index.html');
const notFoundHtml = read('404.html');
const htaccess = read('.htaccess');
const workflow = read('.github/workflows/deploy-hostinger.yml');
const packageJson = JSON.parse(read('package.json'));
const vercelConfig = JSON.parse(read('vercel.json'));

const content = JSON.parse(read('data/content.json'));
assert.match(indexHtml, /theme-bootstrap.min.js/);
assert.doesNotMatch(indexHtml, /<form|wa[.]me|lightbox|href="#"|src=""|formsubmit/i);
assert.match(notFoundHtml, /noindex/);
for (const match of read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)) {
    const file = new URL(match[1]).pathname.slice(1) + 'index.html';
    assertLocalReferencesExist(file);
    const html = read(file);
    assert.equal(html.match(/<h1>/g)?.length, 1, file);
    assert.ok(html.includes('lang="' + (file.startsWith('en/') ? 'en' : 'pt-BR') + '"'));
    assert.ok(html.includes('rel="canonical" href="' + match[1] + '"'));
    assert.match(html, /hreflang="en"/);
}
for (const lang of ['pt', 'en']) {
    const prefix = lang === 'en' ? 'en/' : '';
    const home = read(prefix + 'index.html');
    assert.ok(home.includes(content.resume[lang]));
    assert.doesNotMatch(home, /\/blog\/|homelab|proxmox-guia/i);
    assert.doesNotMatch(home.split('id="projects"')[0].split('<main')[1], /AquaFlora|BragaCode|PromoGames|JoysticKnights/i);
    assert.ok(home.includes('id="studies"'));
    for (const topic of JSON.parse(read('data/studies.json'))) {
        assert.equal(home.includes('id="study-' + topic.id + '"'), topic.public === true);
    }
    assert.ok(home.indexOf('id="projects"') < home.indexOf('id="servicos"'));
    assert.ok(home.includes('class="copy"'));
    for (const [slug, project] of Object.entries(content.projects)) {
        if (project.alt) {
            assert.ok(home.includes('alt="' + project.alt[lang] + '"'));
            assert.ok(fs.existsSync(path.join(root, 'assets/work', slug + '-small.webp')));
        }
        assert.equal(home.includes('/projects/' + slug + '/'), Boolean(project.alt));
        assert.ok(read(prefix + 'projects/' + slug + '/index.html').includes(project[lang][0]));
    }
    assertLocalReferencesExist(prefix + '404.html');
}
assert.match(htaccess, /RewriteRule \^archive\(\?:\/\|\$\) - \[F,L,NC\]/);
assert.match(htaccess, /RewriteRule \^backend\(\?:\/\|\$\) - \[F,L,NC\]/);
assert.match(htaccess, /RewriteRule \^default\\\.php\$ - \[F,L,NC\]/);
assert.match(htaccess, /AddType application\/javascript \.js/);
assert.match(htaccess, /Header set Cache-Control "public, max-age=3600, must-revalidate"/);
assert.doesNotMatch(workflow, /\*\*\/(?:archive|backend)\/\*\*|\*\*\/default\\\.php/);
assert.equal(fs.existsSync(path.join(root, '.vercelignore')), true);
// Local historical files may exist, but must never be versioned or deployed.
const { execFileSync } = require('node:child_process');
assert.equal(execFileSync('git', ['ls-files', 'archive', 'default.php'], { cwd: root, encoding: 'utf8' }).trim(), '');

assert.equal(packageJson.license, 'MIT');
assert.equal(Array.isArray(vercelConfig.headers), true);
assert.equal(fs.existsSync(path.join(root, 'js/theme-bootstrap.min.js')), true);

[
    'index.html',
    '404.html',
    'blog/index.html',
    'blog/deploy-automatico-github-actions-hostinger/index.html',
    'blog/homelab-proxmox-guia-pratico/index.html'
].forEach(assertLocalReferencesExist);

console.log('Smoke tests passed.');
