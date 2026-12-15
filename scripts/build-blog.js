const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');

const ROOT = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT, 'blog');
const POSTS_DIR = path.join(BLOG_DIR, 'posts');
const SITE_URL = 'https://pedrobragabes.com';
const SITE_NAME = 'Pedro Braga - Blog técnico';
const SITE_DESCRIPTION = 'Artigos técnicos sobre infraestrutura, automação, backend e engenharia de software.';
let buildDate;

function resolveBuildDate(posts) {
  if (process.env.SOURCE_DATE_EPOCH) {
    const epochDate = new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000);
    if (!Number.isNaN(epochDate.getTime())) {
      return epochDate;
    }
  }

  const latestDate = posts.reduce((latest, post) => {
    const candidate = post.updated || post.date;
    return candidate > latest ? candidate : latest;
  }, '1970-01-01');

  return new Date(`${latestDate}T00:00:00Z`);
}

marked.setOptions({
  gfm: true,
  breaks: true,
  headerIds: true,
  mangle: false
});

function readPosts() {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs.readdirSync(POSTS_DIR).filter((file) => file.endsWith('.md'));

  const posts = files.map((file) => {
    const fullPath = path.join(POSTS_DIR, file);
    const raw = fs.readFileSync(fullPath, 'utf-8');
    const { data, content } = matter(raw);

    const fallbackSlug = file.replace(/\.md$/i, '');
    const slug = slugify(data.slug || fallbackSlug);
    const title = (data.title || slug).toString().trim();
    const description = (data.description || '').toString().trim();
    const date = normalizeDate(data.date);
    const updated = normalizeDate(data.updated || data.date || new Date());
    const tags = normalizeTags(data.tags);

    return {
      slug,
      title,
      description,
      date,
      updated,
      tags,
      content,
      html: marked.parse(content),
      excerpt: description || createExcerpt(content)
    };
  });

  posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  return posts;
}

function slugify(value) {
  return value
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'post';
}

function normalizeDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }
  return date.toISOString().slice(0, 10);
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags.map((tag) => tag.toString().trim()).filter(Boolean);
  }
  if (typeof tags === 'string' && tags.trim()) {
    return tags.split(',').map((tag) => tag.trim()).filter(Boolean);
  }
  return [];
}

function createExcerpt(content) {
  const plain = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/#+\s+/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  if (plain.length <= 180) {
    return plain;
  }
  return `${plain.slice(0, 177)}...`;
}

function escapeHtml(value = '') {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value = '') {
  return escapeHtml(value);
}

function buildRss(posts) {
  const items = posts
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.slug}/`;
      return `<item>
  <title>${escapeXml(post.title)}</title>
  <link>${escapeXml(link)}</link>
  <guid>${escapeXml(link)}</guid>
  <description>${escapeXml(post.description || post.excerpt)}</description>
  <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
</item>`;
    })
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${escapeXml(SITE_NAME)}</title>
  <link>${SITE_URL}/blog/</link>
  <description>${escapeXml(SITE_DESCRIPTION)}</description>
  <language>pt-BR</language>
  <lastBuildDate>${buildDate.toUTCString()}</lastBuildDate>
  ${items}
</channel>
</rss>`;

  fs.writeFileSync(path.join(BLOG_DIR, 'rss.xml'), rss, 'utf-8');
}


const generate = require('./pages');
const posts = readPosts();
if (!posts.length) throw new Error('No articles');
for (const post of posts) {
  const source = matter.read(path.join(POSTS_DIR, 'en', post.slug + '.md'));
  post.en = { ...source.data, html: marked.parse(source.content) };
}
buildDate = resolveBuildDate(posts);
buildRss(posts);
const urls = [...generate('pt', posts), ...generate('en', posts)];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(url => '  <url><loc>' + escapeXml(url) + '</loc></url>'),
  '</urlset>', ''
].join('\n'));
