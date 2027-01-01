(() => {
  const examples = window.PLAYGROUND_EXAMPLES;
  const cards = document.querySelector('#cards');
  const search = document.querySelector('#search');
  const filters = document.querySelector('#filters');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-state');
  const categories = ['All', ...new Set(examples.map((item) => item.category))];
  let active = 'All';
  const scenes = {
    shop: (x) => `<div class="mini-shop"><span class="mini-brand">${x.name}</span><span class="mini-still">◒</span><span class="mini-card">${x.items[0].title}<b>${x.items[0].detail}</b></span></div>`,
    saas: (x) => `<div class="mini-saas"><span class="mini-rail">▦<br>◫<br>◎</span><span class="mini-dash"><b>${x.name}</b><strong>${x.items[0].detail}</strong><i></i><small>WEEKLY OVERVIEW · PROJECTS · PEOPLE</small></span></div>`,
    event: (x) => `<div class="mini-event"><span>✳ &nbsp; ${x.category.toUpperCase()}</span><b>${x.name}</b><small>FRI—SUN · JUL 18—20</small></div>`,
    food: (x) => `<div class="mini-food"><span>${x.name}</span><b>Today’s table</b><small>01 &nbsp; ${x.items[0].title}<br>02 &nbsp; ${x.items[1].title}</small><i>✳</i></div>`,
    travel: (x) => `<div class="mini-map"><b>${x.name}</b><span>◉ ━━━ ◉ ━━━ ◉</span><small>STAY · WANDER · ARRIVE</small></div>`,
    portfolio: (x) => `<div class="mini-folio"><span>${x.name}</span><i>01 &nbsp; 02 &nbsp; 03</i><b></b><b></b><b></b></div>`,
    education: (x) => `<div class="mini-learn"><span>LESSON 01 / NOTICE</span><b>${x.name}</b><small>01 ━━━━━━━ 02 ━━━━━━━ 03</small><i>QUICK CHECK · 3 MIN</i></div>`,
    finance: (x) => `<div class="mini-money"><span>${x.name}</span><b>$2,085</b><small>YOUR MONTH · AT A GLANCE</small><i><u></u><u></u><u></u></i></div>`,
    wellness: (x) => `<div class="mini-well"><span>${x.name}</span><b>soft<br>enough</b><small>CHECK IN · BREATHE · REST</small></div>`,
    service: (x) => `<div class="mini-service"><span>LOCAL DIRECTORY</span><b>${x.name}</b><i>✳</i><small>NEAR YOU · OPEN THIS WEEK</small></div>`
  };
  function scene(item) {
    if (item.id === 55) return `<div class="mini-event mini-audio"><span>INDEPENDENT FREQUENCY</span><b>${item.name}</b><small>NOW PLAYING · SAVE TRACK ♡</small><i>◖ ▏ ▆ ▃ ▇ ▏</i></div>`;
    if (item.id === 57) return `<div class="mini-folio mini-collection"><span>${item.name}</span><b></b><b></b><b></b><i>SEARCH · FILTER · OPEN</i></div>`;
    if (item.id === 60) return `<div class="mini-learn mini-article"><span>8 MIN READ / EDITORIAL</span><b>On keeping a little wonder.</b><small>TYPE SIZE ━━━━━━━</small><i>READING PROGRESS</i></div>`;
    return scenes[item.kind](item);
  }
  filters.innerHTML = categories.map((category) => `<button class="filter-button" type="button" data-filter="${category}" aria-pressed="${category === 'All'}">${category === 'All' ? 'Everything' : category}</button>`).join('');
  function render() {
    const query = search.value.trim().toLowerCase();
    const visible = examples.filter((item) => (active === 'All' || item.category === active) && `${item.name} ${item.category} ${item.audience} ${item.goal} ${item.techniques}`.toLowerCase().includes(query));
    count.textContent = visible.length;
    empty.hidden = visible.length !== 0;
    cards.innerHTML = visible.map((item) => `<article class="design-card"><a class="card-link" href="example.html?id=${item.id}" aria-label="${item.name}. For ${item.audience}. Helps you: ${item.goal}"><div class="preview preview-${item.kind} preview-v${item.variation}" style="--tone:${item.surface};--deep:${item.ink};--accent:${item.accent}">${scene(item)}<span class="preview-index">NO. ${String(item.id).padStart(3,'0')}</span></div><div class="preview-meta"><div><h3>${item.name}</h3><p>${item.category} · ${item.focus}</p></div><span class="card-arrow" aria-hidden="true">↗</span></div><p class="card-purpose"><b>For</b> ${item.audience.split(' — ')[0]}. <b>Helps</b> ${item.goal}</p></a></article>`).join('');
    cards.querySelectorAll('.preview').forEach((preview) => preview.classList.add('mini-scene-motion'));
  }
  filters.addEventListener('click', (event) => { const button = event.target.closest('[data-filter]'); if (!button) return; active = button.dataset.filter; filters.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', String(item === button))); render(); });
  search.addEventListener('input', render);
  document.querySelector('#shuffle').addEventListener('click', () => { const item = examples[Math.floor(Math.random() * examples.length)]; window.location.href = `example.html?id=${item.id}`; });
  render();
})();
