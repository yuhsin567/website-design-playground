(() => {
  const sites = window.PLAYGROUND_SITES || [];
  const cards = document.querySelector('#cards');
  const indexView = document.querySelector('#index-view');
  const search = document.querySelector('#search');
  const clearSearch = document.querySelector('#clear-search');
  const moodFilter = document.querySelector('#mood-filter');
  const craftFilter = document.querySelector('#craft-filter');
  const resultCount = document.querySelector('#result-count');
  const emptyState = document.querySelector('#empty-state');
  const dialog = document.querySelector('#peek-dialog');
  const frame = document.querySelector('#site-frame');
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const pad = (id) => String(id).padStart(3, '0');
  let mode = 'bento';
  let currentSite = null;
  const craftFor = (site) => {
    const all = site.techniques.join(' ').toLowerCase();
    return {
      'canvas-3d': /canvas|3d|three-dimensional|topographic|wave simulation|particle/.test(all),
      audio: /web audio|audio api|synth|sound|playable strings|chime/.test(all),
      configurator: /configur|customiz|switcher|builder|composer|selector|picker/.test(all),
      data: /calculator|simulator|chart|curve|gauge|radar|scrubber|estimator|timeline|filter/.test(all),
      editorial: /type|typographic|glyph|editorial|book|reading|specimen|print/.test(all)
    };
  };
  const luminance = (hex) => {
    const rgb = hex.replace('#', '').match(/.{2}/g).map((part) => parseInt(part, 16) / 255).map((value) => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
    return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
  };
  const moodFor = (site) => luminance(site.palette.bg) < .16 ? 'dark' : (luminance(site.palette.bg) > .55 ? 'light' : 'chromatic');
  const featured = (id) => [1, 8, 11, 33].includes(id) || id % 9 === 0;
  function wireframe(site) {
    const p = site.palette;
    const words = site.name.split(/\s+/).slice(0, 3).map(esc).join('<br>');
    return `<div class="wireframe" aria-hidden="true" style="--site-bg:${esc(p.bg)};--site-surface:${esc(p.surface)};--site-ink:${esc(p.ink)};--site-muted:${esc(p.muted)};--site-accent:${esc(p.accent)}"><div class="wire-top"><i></i><i></i><i></i><span>${esc(site.slug)}</span><b>Menu</b></div><div class="wire-body"><div class="wire-copy"><span>${esc(site.scene)}</span><strong>${words}</strong><p>${esc(site.summary)}</p><i></i></div><div class="wire-art"><div class="wire-shape"></div><div class="wire-shape small"></div><span>${pad(site.id)}</span></div></div><div class="wire-bottom"><span>${esc(site.style)}</span><span>${esc(site.techniques[0])}</span></div></div>`;
  }
  function card(site) {
    const p = site.palette;
    const wide = mode === 'bento' && featured(site.id);
    return `<article class="site-card${wide ? ' is-featured' : ''}" style="--site-bg:${esc(p.bg)};--site-surface:${esc(p.surface)};--site-ink:${esc(p.ink)};--site-muted:${esc(p.muted)};--site-accent:${esc(p.accent)}"><div class="stage"><a class="stage-link" href="${esc(site.file)}" aria-label="Open ${esc(site.name)}"><div class="browser-bar" aria-hidden="true"><span></span><span></span><span></span><i>${esc(site.slug)}.studio</i><b>${pad(site.id)}</b></div><div class="preview"><div class="fallback">${wireframe(site)}</div><img class="site-thumb" src="assets/thumbs/${pad(site.id)}.jpg" alt="${esc(site.name)}, ${esc(site.scene)} preview" loading="lazy" decoding="async" width="720" height="450"></div></a><button type="button" class="quick-button" data-peek="${site.id}">Quick peek</button></div><a class="card-caption" href="${esc(site.file)}"><span class="card-number">${pad(site.id)}</span><div><h2>${esc(site.name)}</h2><p>${esc(site.scene)}</p></div><span class="caption-arrow" aria-hidden="true">↗</span></a></article>`;
  }
  function row(site) {
    return `<div class="index-row" role="button" tabindex="0" data-peek="${site.id}" style="--site-bg:${esc(site.palette.bg)}"><span class="index-number">${pad(site.id)}</span><span class="index-name">${esc(site.name)}</span><span>${esc(site.scene)}</span><span>${esc(site.style)}</span><span>${esc(site.techniques[0])}</span><span class="index-open">Quick peek ↗</span><img class="row-thumb" src="assets/thumbs/${pad(site.id)}.jpg" alt="" loading="lazy" decoding="async" width="360" height="225"></div>`;
  }
  function visibleSites() {
    const query = search.value.trim().toLocaleLowerCase();
    const mood = moodFilter.value;
    const craft = craftFilter.value;
    return sites.filter((site) => {
      const searchable = [site.name, site.scene, site.style, site.summary, ...site.techniques].join(' ').toLocaleLowerCase();
      return searchable.includes(query) && (mood === 'all' || moodFor(site) === mood) && (craft === 'all' || craftFor(site)[craft]);
    });
  }
  function render() {
    const visible = visibleSites();
    resultCount.textContent = `${visible.length} of ${sites.length} sites`;
    clearSearch.hidden = !search.value;
    emptyState.hidden = visible.length > 0;
    cards.hidden = mode === 'index';
    indexView.hidden = mode !== 'index';
    cards.className = `site-grid mode-${mode}`;
    cards.innerHTML = mode === 'index' ? '' : visible.map(card).join('');
    if (mode === 'index') {
      indexView.innerHTML = `<div class="index-head"><span>No.</span><span>Website name</span><span>Real-world scene</span><span>Aesthetic style</span><span>Signature web craft</span><span>Preview</span></div>${visible.map(row).join('')}`;
      indexView.querySelectorAll('.row-thumb').forEach((img) => img.addEventListener('error', () => img.remove(), { once: true }));
    }
    cards.querySelectorAll('.site-thumb').forEach((img) => img.addEventListener('error', () => img.remove(), { once: true }));
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.querySelectorAll('.stage').forEach((stage) => {
        stage.addEventListener('pointermove', (event) => {
          const rect = stage.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          stage.style.setProperty('--tilt-x', `${((.5 - y) * 5).toFixed(2)}deg`);
          stage.style.setProperty('--tilt-y', `${((x - .5) * 5).toFixed(2)}deg`);
          stage.style.setProperty('--light-x', `${(x * 100).toFixed(1)}%`);
          stage.style.setProperty('--light-y', `${(y * 100).toFixed(1)}%`);
        });
        stage.addEventListener('pointerleave', () => {
          stage.style.setProperty('--tilt-x', '0deg');
          stage.style.setProperty('--tilt-y', '0deg');
          stage.style.setProperty('--light-x', '50%');
          stage.style.setProperty('--light-y', '50%');
        });
      });
    }
  }
  function openPeek(id) {
    currentSite = sites.find((site) => site.id === Number(id));
    if (!currentSite) return;
    document.querySelector('#peek-title').textContent = currentSite.name;
    document.querySelector('#peek-meta').textContent = `${currentSite.scene} · ${currentSite.style}`;
    document.querySelector('#full-link').href = currentSite.file;
    document.querySelector('#peek-techniques').textContent = currentSite.techniques.slice(0, 3).join('  ·  ');
    document.querySelector('#peek-swatches').innerHTML = Object.entries(currentSite.palette).map(([name, color]) => `<button type="button" class="swatch" style="--swatch:${esc(color)}" data-copy="${esc(color)}" aria-label="Copy ${esc(name)} color ${esc(color)}" title="${esc(name)} ${esc(color)}"></button>`).join('');
    frame.src = currentSite.file;
    dialog.showModal();
  }
  function stepSite(direction) {
    if (!currentSite) return;
    const next = (currentSite.id - 1 + direction + sites.length) % sites.length;
    openPeek(sites[next].id);
  }
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-peek]');
    if (trigger) openPeek(trigger.dataset.peek);
  });
  indexView.addEventListener('keydown', (event) => {
    const target = event.target.closest('.index-row');
    if (target && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openPeek(target.dataset.peek); }
  });
  [search, moodFilter, craftFilter].forEach((control) => control.addEventListener(control === search ? 'input' : 'change', render));
  clearSearch.addEventListener('click', () => { search.value = ''; search.focus(); render(); });
  document.querySelectorAll('[data-mode]').forEach((button) => button.addEventListener('click', () => {
    mode = button.dataset.mode;
    document.querySelectorAll('[data-mode]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    render();
  }));
  document.querySelectorAll('[data-surface]').forEach((button) => button.addEventListener('click', () => {
    document.body.dataset.surface = button.dataset.surface;
    document.querySelectorAll('[data-surface]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  }));
  document.querySelector('#surprise').addEventListener('click', () => {
    const visible = visibleSites();
    if (visible.length) openPeek(visible[Math.floor(Math.random() * visible.length)].id);
  });
  document.querySelector('#prev-site').addEventListener('click', () => stepSite(-1));
  document.querySelector('#next-site').addEventListener('click', () => stepSite(1));
  document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
  document.querySelectorAll('[data-viewport]').forEach((button) => button.addEventListener('click', () => {
    frame.classList.toggle('is-mobile', button.dataset.viewport === 'mobile');
    document.querySelectorAll('[data-viewport]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  }));
  document.querySelector('#peek-swatches').addEventListener('click', async (event) => {
    const swatch = event.target.closest('[data-copy]');
    if (!swatch || !navigator.clipboard) return;
    try { await navigator.clipboard.writeText(swatch.dataset.copy); swatch.dataset.copied = 'true'; setTimeout(() => delete swatch.dataset.copied, 900); } catch (_) { swatch.title = `Select and copy ${swatch.dataset.copy}`; }
  });
  document.addEventListener('keydown', (event) => {
    if (dialog.open && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) { event.preventDefault(); stepSite(event.key === 'ArrowLeft' ? -1 : 1); }
    if (!dialog.open && event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { event.preventDefault(); search.focus(); }
  });
  dialog.addEventListener('close', () => { frame.removeAttribute('src'); frame.classList.remove('is-mobile'); document.querySelectorAll('[data-viewport]').forEach((item, index) => item.setAttribute('aria-pressed', String(index === 0))); });
  render();
})();
