try {
  const root = document.documentElement;
  const theme = localStorage.getItem('theme');
  root.dataset.theme = theme === 'light' ? 'light' : 'dark';
  if (location.pathname === '/' && localStorage.getItem('portfolio-language') === 'en') {
    location.replace('/en/' + location.search + location.hash);
  }
  if (location.pathname.startsWith('/en/') && root.lang === 'pt-BR') {
    location.replace('/en/404.html');
  }
} catch {
  // Static pages also work without storage.
}
