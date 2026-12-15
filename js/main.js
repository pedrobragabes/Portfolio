const root = document.documentElement;
const button = document.querySelector('nav button');
const language = document.querySelector('.lang');
const save = (key, value) => {
  try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ }
};
function syncTheme() {
  button.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
}
syncTheme();
button.hidden = false;
button.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  save('theme', root.dataset.theme);
  syncTheme();
});
language.addEventListener('click', () => {
  save('portfolio-language', language.lang.slice(0, 2));
  language.hash = location.hash;
});
document.getElementById('year').textContent = new Date().getFullYear();

const copyButton = document.querySelector('button.copy');
if (navigator.clipboard && window.isSecureContext) {
  const status = document.querySelector('.address [role="status"]');
  let timer;
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const address = document.querySelector('.address a');
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = copyButton.dataset.done;
      copyButton.classList.add('done');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = copyButton.dataset.error;
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      status.textContent = '';
      copyButton.classList.remove('done');
    }, 2300);
  });
}

const portrait = document.querySelector('.portrait');
const turn = portrait?.querySelector('button');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (turn) {
  const photos = [...portrait.querySelectorAll('img')];
  turn.hidden = false;
  turn.addEventListener('click', () => {
    const front = portrait.querySelector('img');
    const animate = !reduced.matches && front.animate;
    const start = animate ? getComputedStyle(front).transform : null;
    front.setAttribute('aria-hidden','true');
    portrait.insertBefore(front,turn);
    const current = portrait.querySelector('img');
    current.removeAttribute('aria-hidden');
    portrait.querySelector('[role=status]').textContent =
      `${photos.indexOf(current)+1} / ${photos.length} · ${current.alt}`;
    if (animate) {
      front.animate([
        { transform: start, opacity: 1, zIndex: 4 },
        { transform: 'translateX(-27%) rotate(-7deg)', opacity: 0, zIndex: 4 }
      ], { duration: 210, easing: 'ease-out' });
    }
  });
}

const tracks = document.querySelector('.tracks');
if (tracks) {
  const buttons = [...tracks.querySelectorAll('button')];
  const select = selected => {
    for (const item of buttons) {
      const active = item === selected;
      item.setAttribute('aria-pressed', String(active));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    }
  };
  tracks.hidden = buttons.length < 2;
  buttons.forEach((item, index) => {
    item.addEventListener('click', () => select(item));
    item.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const next = buttons[(index + (e.key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length];
      select(next);
      next.focus();
    });
  });
  select(buttons[0]);
}

const timeline = document.querySelector('.history');
if (timeline && !reduced.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    timeline.classList.add('seen');
    observer.disconnect();
  });
  observer.observe(timeline);
}

const showcase = document.querySelector('.showcase');
if (showcase && typeof HTMLDialogElement !== 'undefined') {
  const slides = [...showcase.querySelectorAll('.thumbs a')];
  const dialog = showcase.querySelector('dialog');
  const open = showcase.querySelector('.enlarge');
  const caption = showcase.querySelector('figcaption');
  const [prev,next] = dialog.querySelectorAll('.light-nav button');
  let index = 0;
  function display(i) {
    index = (i + slides.length) % slides.length;
    const slide = slides[index];
    const alt = slide.querySelector('img').alt;
    slides.forEach(item => item.setAttribute('aria-current',String(item === slide)));
    for (const img of [open.querySelector('img'),dialog.querySelector('img')]) {
      img.src = slide.href;
      img.alt = alt;
    }
    caption.textContent = alt;
    dialog.querySelector('span').textContent = `${index+1} / ${slides.length} · ${alt}`;
    open.href = dialog.querySelector('a').href = slide.href;
  }
  slides.forEach((slide, i) => {
    slide.addEventListener('click', e => {
      e.preventDefault();
      display(i);
    });
    slide.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      display(i + (e.key === 'ArrowLeft' ? -1 : 1));
      slides[index].focus();
    });
  });
  open.addEventListener('click', e => {
    e.preventDefault();
    display(index);
    dialog.showModal();
  });
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => open.focus({preventScroll:true}));
  prev.onclick = () => display(index-1);
  next.onclick = () => display(index+1);
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') display(index-1);
    if (e.key === 'ArrowRight') display(index+1);
  });
  let start;
  dialog.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; });
  dialog.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.clientY)) {
      display(index + (dx > 0 ? -1 : 1));
    }
    start = null;
  });
}
