(() => {
  const loader = document.querySelector('.loader');
  document.body.classList.add('loading');
  const started = performance.now();
  const count = document.querySelector('.load-number');
  const animateCount = () => {
    const progress = Math.min(100, Math.round(((performance.now() - started) / 1450) * 100));
    if (count) count.textContent = `${String(progress).padStart(2, '0')}%`;
    if (progress < 100) requestAnimationFrame(animateCount);
  };
  requestAnimationFrame(animateCount);
  window.addEventListener('load', () => setTimeout(() => {
    loader.classList.add('is-gone');
    document.body.classList.remove('loading');
  }, Math.max(200, 1650 - (performance.now() - started))), { once: true });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const range = document.querySelector('.ba-range');
  const frame = document.querySelector('.ba-frame');
  const before = document.querySelector('.ba-before-wrap');
  const handle = document.querySelector('.ba-handle');
  range?.addEventListener('input', () => {
    const value = range.value;
    frame.dataset.position = value;
    before.style.width = `${value}%`;
    handle.style.left = `${value}%`;
  });

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  document.querySelector('#quote-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Roofing quote request: ${data.get('service')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\n${data.get('message') || ''}`);
    const status = form.querySelector('.form-message');
    status.textContent = 'Opening your email app with your quote request…';
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
})();
