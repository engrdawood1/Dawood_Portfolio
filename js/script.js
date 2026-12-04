document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;

  /* Year */
  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* Theme (saved) */
  const setTheme = t => {
    root.setAttribute('data-theme', t);
    $$('.theme-btn i').forEach(i => i.className = t === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun');
    const m = $('meta[name="theme-color"]'); if (m) m.content = t === 'dark' ? '#080b12' : '#f5f7fc';
    try { localStorage.setItem('theme', t); } catch (e) {}
  };
  let saved = 'dark';
  try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
  setTheme(saved);
  $$('.theme-btn').forEach(b => b.addEventListener('click', () =>
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')));

  /* Mobile menu */
  const menu = $('#navMenu');
  $('#menuOpen').addEventListener('click', () => menu.classList.add('open'));
  $('#menuClose').addEventListener('click', () => menu.classList.remove('open'));
  $$('.nav-link').forEach(l => l.addEventListener('click', () => menu.classList.remove('open')));

  /* Progress bar + cursor glow (created here) */
  const bar = document.createElement('div'); bar.className = 'progress-bar'; document.body.prepend(bar);
  const glow = document.createElement('div'); glow.className = 'cursor-glow'; document.body.prepend(glow);
  const touch = matchMedia('(hover:none)').matches;
  if (touch) glow.remove();
  else window.addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });

  /* Scroll: header, progress, back to top */
  const header = $('#header'), back = $('#backTop');
  const onScroll = () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('scrolled', y > 40);
    back.classList.toggle('show', y > 500);
    bar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  back.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* Active nav link */
  const links = $$('.nav-menu .nav-link');
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => secObs.observe(s));

  /* Reveal with stagger */
  $$('.reveal').forEach(el => {
    const sibs = $$('.reveal', el.parentElement).filter(x => x.parentElement === el.parentElement);
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 0.12 + 's';
  });
  const revObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); revObs.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => revObs.observe(el));

  /* Cards: spotlight + 3D tilt (desktop only) */
  if (!touch) $$('.skill-card, .project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--mx', x + 'px'); card.style.setProperty('--my', y + 'px');
      card.style.transform = `perspective(900px) rotateX(${(.5 - y / r.height) * 8}deg) rotateY(${(x / r.width - .5) * 8}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });
});