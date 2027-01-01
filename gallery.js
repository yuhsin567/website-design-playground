(() => {
  const examples = window.PLAYGROUND_EXAMPLES;
  const cards = document.querySelector('#cards');
  const search = document.querySelector('#search');
  const filters = document.querySelector('#filters');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-state');
  const categories = ['All', ...new Set(examples.map((item) => item.category))];
  let active = 'All';
  const categoryLabels = {Lifestyle:'slow living',Nightlife:'night energy',Editorial:'print & words',Food:'good appetite',Culture:'curiosity',Product:'useful things',Music:'sound & feeling',Commerce:'small shops',Travel:'elsewhere'};
  filters.innerHTML = categories.map((category) => `<button class="filter-button" type="button" data-filter="${category}" aria-pressed="${category === 'All'}">${category === 'All' ? 'Everything' : categoryLabels[category]}</button>`).join('');
  function render() {
    const query = search.value.trim().toLowerCase();
    const visible = examples.filter((item) => (active === 'All' || item.category === active) && `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(query));
    count.textContent = visible.length;
    empty.hidden = visible.length !== 0;
    cards.innerHTML = visible.map((item) => `<article class="design-card"><a class="card-link" href="example.html?id=${item.id}" aria-label="Explore ${item.name}, ${item.category} theme"><div class="preview" style="--tone:${item.tone};--deep:${item.deep};--accent:${item.accent};--shape:${item.shape}"><div class="preview-top"><span>№ ${String(item.id).padStart(3,'0')} · ${item.category}</span><span class="preview-symbol" aria-hidden="true">${item.glyph}</span></div><div class="preview-shape" aria-hidden="true"></div><div class="preview-lines"><small>DESIGN STUDY ${String(item.id).padStart(2,'0')}</small>${item.name}</div></div><div class="preview-meta"><div><h3>${item.name}</h3><p>${item.category}</p></div><span class="card-arrow" aria-hidden="true">↗</span></div></a></article>`).join('');
  }
  filters.addEventListener('click', (event) => { const button = event.target.closest('[data-filter]'); if (!button) return; active = button.dataset.filter; filters.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', String(item === button))); render(); });
  search.addEventListener('input', render);
  document.querySelector('#shuffle').addEventListener('click', () => { const item = examples[Math.floor(Math.random() * examples.length)]; window.location.href = `example.html?id=${item.id}`; });
  render();
})();
