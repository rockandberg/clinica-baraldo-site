/* Clínica Baraldo — interações (sem dependências) */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Cabeçalho compacto ao rolar */
  const header = $('.header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Voltar ao topo */
  const toTop = $('[data-totop]');
  if (toTop) {
    const showTop = () => toTop.classList.toggle('is-on', window.scrollY > Math.max(600, window.innerHeight));
    showTop();
    window.addEventListener('scroll', showTop, { passive: true });
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      $('.brand')?.focus({ preventScroll: true });
    });
  }

  /* Submenus acessíveis (clique/teclado; hover via CSS) */
  $$('.nav__item > button.nav__link').forEach((btn) => {
    const item = btn.parentElement;
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      $$('.nav__item.is-open').forEach((i) => { i.classList.remove('is-open'); i.querySelector('button')?.setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    item.addEventListener('mouseleave', () => { item.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $$('.nav__item.is-open').forEach((i) => { i.classList.remove('is-open'); i.querySelector('button')?.setAttribute('aria-expanded', 'false'); });
    closeMenu();
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav__item')) $$('.nav__item.is-open').forEach((i) => { i.classList.remove('is-open'); i.querySelector('button')?.setAttribute('aria-expanded', 'false'); });
  });

  /* Menu móvel */
  const burger = $('.burger');
  const mnav = $('#mnav');
  function openMenu() {
    mnav.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    $$('.mnav__list > li > a', mnav).forEach((a, i) => { a.style.transitionDelay = `${80 + i * 40}ms`; });
    $('.mnav__close', mnav).focus();
  }
  function closeMenu() {
    if (!mnav || !mnav.classList.contains('is-open')) return;
    mnav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    burger.focus();
  }
  burger?.addEventListener('click', openMenu);
  $('.mnav__close')?.addEventListener('click', closeMenu);
  mnav?.addEventListener('keydown', (e) => { // mantém o foco dentro do menu
    if (e.key !== 'Tab') return;
    const f = $$('a, button', mnav); const first = f[0]; const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* Títulos: divisão em palavras para revelação com máscara */
  $$('[data-split]').forEach((el) => {
    let i = 0;
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
          w.append(inner); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    $$('.w', el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
  });

  /* Revelação ao rolar */
  const targets = $$('[data-reveal], [data-split], [data-mask]');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach((t) => t.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach((t) => io.observe(t));
  }

  /* Parallax muito sutil na imagem do hero */
  const heroImg = $('.hero__media img');
  if (heroImg && !reduce) {
    let ticking = false;
    const update = () => {
      const r = heroImg.parentElement.getBoundingClientRect();
      const p = Math.min(Math.max(-r.top / window.innerHeight, -0.2), 1);
      heroImg.style.transform = `translateY(${p * 6}%) scale(${1.06 + Math.max(p, 0) * 0.04})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* Carrossel de depoimentos */
  $$('[data-reviews]').forEach((root) => {
    const track = $('.reviews__track', root);
    const step = () => (track.querySelector('.review')?.getBoundingClientRect().width || 360) + 18;
    $('[data-prev]', root)?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    $('[data-next]', root)?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  });

  /* Mapa: carrega o iframe do Google apenas quando o bloco se aproxima da tela */
  $$('[data-map]').forEach((box) => {
    const load = () => {
      if (box.querySelector('iframe')) return;
      const f = document.createElement('iframe');
      f.src = box.dataset.map; f.title = 'Mapa: localização da Clínica Baraldo'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      box.append(f);
    };
    if ('IntersectionObserver' in window) {
      const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { load(); o.disconnect(); } }, { rootMargin: '400px' });
      o.observe(box);
    } else load();
  });

  /* Formulário → mensagem pronta no WhatsApp (sem servidor) */
  $$('[data-wa-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = new FormData(form);
      const txt = `Olá! Meu nome é ${d.get('nome')}.\n${d.get('mensagem')}\n\nTelefone para retorno: ${d.get('telefone')}`;
      window.open(`https://wa.me/${form.dataset.waForm}?text=${encodeURIComponent(txt)}`, '_blank', 'noopener');
    });
  });

  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
