/*
  PORTFÓLIO — mostra os projetos de js/portfolio-data.js
  - Na página portfolio.html: filtros, grelha e ficha de cada projeto (abre por cima da página).
  - Na página inicial: os projetos com featured: true na secção "Trabalhos em destaque".
  Não é preciso mexer aqui para acrescentar projetos: edita só js/portfolio-data.js.
*/
(function () {
  if (typeof PORTFOLIO === 'undefined') return;

  const UI = {
    pt: { all: 'Todos', client: 'Cliente', year: 'Ano', category: 'Categoria', goal: 'Objetivo', play: 'Ver vídeo', video: 'Vídeo', close: 'Fechar', prev: 'Anterior', next: 'Seguinte', photos: 'fotos', personal: 'Projeto pessoal' },
    en: { all: 'All', client: 'Client', year: 'Year', category: 'Category', goal: 'Goal', play: 'Play video', video: 'Video', close: 'Close', prev: 'Previous', next: 'Next', photos: 'photos', personal: 'Personal project' },
  };
  const lang = () => (typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'pt');
  const ui = (k) => UI[lang()][k];
  const txt = (p) => p[lang()] || p.pt;
  const catName = (c) => (PORTFOLIO_CATEGORIES[c] ? PORTFOLIO_CATEGORIES[c][lang()] : c);
  const base = document.body.dataset.pfBase || '';
  const img = (p, name) => `${base}img/portfolio/${p.id}/${name}`;
  const vids = (p) => p.videos || (p.video ? [p.video] : []);
  // '1254205200/abc123' → número e código (para vídeos não listados)
  const vparts = (v) => { const [id, h] = String(v).split('/'); return { id, h }; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // capas e proporções dos vídeos do Vimeo (pedidas ao Vimeo só uma vez)
  const vimeoInfo = {};
  function getVimeo(v) {
    const { id, h } = vparts(v);
    if (!vimeoInfo[v]) {
      vimeoInfo[v] = fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent('https://vimeo.com/' + id + (h ? '/' + h : ''))}&width=1280`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
    }
    return vimeoInfo[v];
  }

  // ---------- cartão de um projeto ----------
  function card(p, href) {
    const t = txt(p);
    const a = document.createElement('a');
    a.className = 'pf-card';
    a.href = href;
    a.dataset.id = p.id;
    a.innerHTML = `
      <div class="pf-card-media">
        ${p.photos ? `<img src="${img(p, 'capa.webp')}" alt="${esc(t.title)}" loading="lazy">` : '<img alt="" loading="lazy">'}
        ${vids(p).length ? `<span class="pf-badge" aria-label="${ui('video')}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>` : ''}
      </div>
      <div class="pf-card-info">
        <span class="pf-card-cat">${esc(catName(p.cat))}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.sub)}</p>
      </div>`;
    if (!p.photos && vids(p).length) {
      getVimeo(vids(p)[0]).then((v) => { if (v && v.thumbnail_url) a.querySelector('img').src = v.thumbnail_url; });
    }
    return a;
  }

  // ---------- PÁGINA INICIAL: trabalhos em destaque ----------
  const featured = document.querySelector('[data-pf-featured]');
  function renderFeatured() {
    if (!featured) return;
    featured.innerHTML = '';
    PORTFOLIO.filter((p) => p.featured).slice(0, 6).forEach((p) => featured.appendChild(card(p, `portfolio.html#${p.id}`)));
  }
  renderFeatured();
  document.addEventListener('languagechange', renderFeatured);

  // ---------- PÁGINA DO PORTFÓLIO ----------
  const grid = document.querySelector('[data-pf-grid]');
  const filtersBox = document.querySelector('[data-pf-filters]');
  if (!grid) return;

  let activeCat = 'all';

  function renderFilters() {
    const cats = ['all', ...Object.keys(PORTFOLIO_CATEGORIES)];
    filtersBox.innerHTML = '';
    cats.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pf-filter' + (c === activeCat ? ' is-active' : '');
      b.textContent = c === 'all' ? ui('all') : catName(c);
      b.setAttribute('aria-pressed', c === activeCat);
      b.addEventListener('click', () => { activeCat = c; renderFilters(); renderGrid(); });
      filtersBox.appendChild(b);
    });
  }

  function renderGrid() {
    grid.innerHTML = '';
    PORTFOLIO
      .filter((p) => activeCat === 'all' || p.cat === activeCat || (p.also || []).includes(activeCat))
      .forEach((p, i) => {
        const c = card(p, `#${p.id}`);
        c.style.animationDelay = `${Math.min(i, 10) * 40}ms`;
        c.addEventListener('click', (e) => { e.preventDefault(); openProject(p.id); });
        grid.appendChild(c);
      });
  }

  // ---------- ficha do projeto ----------
  const modal = document.querySelector('[data-pf-modal]');
  const modalBody = modal.querySelector('.pf-modal-body');
  let openId = null;

  function openProject(id, fromHash) {
    const p = PORTFOLIO.find((x) => x.id === id);
    if (!p) return;
    openId = id;
    const t = txt(p);
    const meta = [
      [ui('client'), p.client || (p.cat === 'retratos' && !p.client ? ui('personal') : '')],
      [ui('year'), p.year || ''],
      [ui('category'), catName(p.cat)],
    ].filter((m) => m[1]);

    modalBody.innerHTML = `
      <header class="pf-head">
        <span class="eyebrow">${esc(catName(p.cat))}</span>
        <h2 id="pf-modal-title">${esc(t.title)}</h2>
        <p class="pf-sub">${esc(t.sub)}</p>
      </header>
      <div class="pf-details">
        ${t.goal ? `<p class="pf-goal"><b>${ui('goal')}</b>${esc(t.goal)}</p>` : ''}
        <dl class="pf-meta">${meta.map((m) => `<div><dt>${m[0]}</dt><dd>${esc(m[1])}</dd></div>`).join('')}</dl>
        <ul class="pf-tags">${t.tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      ${vids(p).length ? `<div class="pf-videos${vids(p).length > 1 ? ' is-multi' : ''}">${vids(p).map((v) => `<div class="pf-video" data-video="${v}"><button type="button" class="pf-play" aria-label="${ui('play')}"><img alt=""><span><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></button></div>`).join('')}</div>` : ''}
      ${p.photos ? `<div class="pf-gallery">${Array.from({ length: p.photos }, (_, i) => {
        const n = String(i + 1).padStart(2, '0');
        return `<button type="button" class="pf-photo" data-index="${i}"><img src="${img(p, n + '.webp')}" alt="${esc(t.title)} – ${i + 1}" loading="lazy"></button>`;
      }).join('')}</div>` : ''}`;

    // vídeos: mostra a capa e só carrega o leitor quando se carrega no ▶
    modalBody.querySelectorAll('.pf-video').forEach((vbox) => {
      const v = vbox.dataset.video;
      const { id, h } = vparts(v);
      const thumb = vbox.querySelector('img');
      if (p.photos) thumb.src = img(p, '01.webp');
      getVimeo(v).then((info) => {
        if (!info) return;
        if (info.thumbnail_url) thumb.src = info.thumbnail_url;
        if (info.width && info.height) vbox.style.aspectRatio = `${info.width} / ${info.height}`;
        if (info.height > info.width) vbox.classList.add('is-vertical');
      });
      vbox.querySelector('.pf-play').addEventListener('click', () => {
        vbox.innerHTML = `<iframe src="https://player.vimeo.com/video/${id}?${h ? 'h=' + h + '&' : ''}autoplay=1&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(t.title)}"></iframe>`;
      });
    });
    modalBody.querySelectorAll('.pf-photo').forEach((b) => b.addEventListener('click', () => openLightbox(p, +b.dataset.index)));

    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    document.documentElement.classList.add('pf-lock');
    if (!fromHash) history.replaceState(null, '', `#${id}`);
  }

  function closeProject() {
    if (modal.open) modal.close();
  }
  modal.addEventListener('close', () => {
    openId = null;
    modalBody.innerHTML = '';
    document.documentElement.classList.remove('pf-lock');
    history.replaceState(null, '', location.pathname + location.search);
  });
  modal.querySelector('.pf-close').addEventListener('click', closeProject);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeProject(); });

  // ---------- fotos em grande (setas e deslizar) ----------
  const lb = document.querySelector('[data-pf-lightbox]');
  const lbImg = lb.querySelector('img');
  let lbProject = null;
  let lbIndex = 0;
  function showLb() {
    const n = String(lbIndex + 1).padStart(2, '0');
    lbImg.src = img(lbProject, n + '.webp');
  }
  function openLightbox(p, i) { lbProject = p; lbIndex = i; showLb(); lb.showModal(); }
  function step(d) { lbIndex = (lbIndex + d + lbProject.photos) % lbProject.photos; showLb(); }
  lb.querySelector('.pf-lb-prev').addEventListener('click', () => step(-1));
  lb.querySelector('.pf-lb-next').addEventListener('click', () => step(1));
  lb.querySelector('.pf-lb-close').addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  // ---------- arranque e troca de língua ----------
  renderFilters();
  renderGrid();
  if (location.hash.length > 1) openProject(decodeURIComponent(location.hash.slice(1)), true);
  window.addEventListener('hashchange', () => { if (location.hash.length > 1) openProject(location.hash.slice(1), true); });
  document.addEventListener('languagechange', () => {
    renderFilters();
    renderGrid();
    if (openId) openProject(openId, true);
  });
})();
