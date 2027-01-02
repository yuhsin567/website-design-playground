(() => {
  const sites = window.PLAYGROUND_SITES || [];
  const cards = document.querySelector('#cards');
  const search = document.querySelector('#search');
  const moodFilter = document.querySelector('#mood-filter');
  const craftFilter = document.querySelector('#craft-filter');
  const resultCount = document.querySelector('#result-count');
  const emptyState = document.querySelector('#empty-state');
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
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
  function motif(site, index) {
    const scene = site.scene.toLowerCase();
    const accent = site.palette.accent, ink = site.palette.ink, muted = site.palette.muted;
    const common = `fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
    const line = (x1,y1,x2,y2,w=1) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${muted}" stroke-width="${w}" opacity=".62"/>`;
    const circle = (cx,cy,r,fill='none',stroke=accent,w=2) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
    let art;
    if (/vinyl|listening bar/.test(scene)) art = `${circle(115,73,48,site.palette.surface)}${circle(115,73,39)}${circle(115,73,29)}${circle(115,73,5,accent)}<path ${common} d="M153 39l24 10-28 30"/>`;
    else if (/keyboard/.test(scene)) art = `<rect x="39" y="42" width="153" height="65" rx="8" fill="${site.palette.surface}" stroke="${muted}"/>` + Array.from({length:5},(_,r)=>Array.from({length:10},(_,c)=>`<rect x="${47+c*14}" y="${50+r*10}" width="10" height="7" rx="1" fill="${(r+c+index)%7===0?accent:ink}" opacity=".78"/>`).join('')).join('');
    else if (/ramen|noodle|broth/.test(scene)) art = `<path d="M55 68h120c-4 37-24 52-60 52S59 105 55 68Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><ellipse cx="115" cy="68" rx="60" ry="14" fill="${site.palette.bg}" stroke="${muted}"/><path ${common} d="M78 65q18 16 37 0t38 0M89 84q20 11 42 0"/>${circle(102,66,7,accent,accent,1)}${circle(133,65,6,muted,muted,1)}`;
    else if (/watch|horolog|mechanical/.test(scene)) art = `${circle(115,75,48,site.palette.surface)}${circle(115,75,38,'none',muted,1)}${Array.from({length:12},(_,n)=>{const a=n*Math.PI/6;return line(115+Math.sin(a)*32,75-Math.cos(a)*32,115+Math.sin(a)*37,75-Math.cos(a)*37,2)}).join('')}<path ${common} d="M115 75l-2-24m2 24 22 10"/>${circle(115,75,3,accent,accent,1)}`;
    else if (/surf|tide|coast/.test(scene)) art = `${line(40,106,192,106)}<path d="M37 82c20-27 34 24 55-2s35 27 56 0 34 9 47-4" ${common}/><path d="M39 65c21-15 31 15 51-2s36 16 54 0 37 9 50-1" stroke="${muted}" fill="none" stroke-width="1.5"/><circle cx="153" cy="43" r="10" fill="${accent}" opacity=".85"/>`;
    else if (/bike|bicycle|cycling|framebuilder/.test(scene)) art = `${circle(73,91,31)}${circle(163,91,31)}<path ${common} d="M73 91l34-39 24 39H73l49-17 41 17m-57-39h24m-6-8 9 8m28 0h12m-45 39-12-26"/>`;
    else if (/ceramic|pottery|kiln/.test(scene)) art = `<path d="M89 38q26 7 52 0l-7 15q23 12 19 47-3 20-38 20T77 100q-4-35 18-47Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path ${common} d="M83 82q31 12 61 0m-59 12q30 12 57 0"/>`;
    else if (/coffee|espresso|roast/.test(scene)) art = `<path d="M75 50h72v50q-7 22-36 22t-36-22Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path ${common} d="M147 61h15q22 4 8 25h-23M86 41q-8-12 1-20m20 20q-8-12 1-20m20 20q-8-12 1-20"/>`;
    else if (/train|rail/.test(scene)) art = `<rect x="76" y="30" width="79" height="88" rx="18" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path d="M87 44h57v30H87z" fill="${site.palette.bg}" stroke="${muted}"/><path ${common} d="M86 91h59m-50 27-10 13m52-13 10 13"/>${circle(96,103,5,accent,accent,1)}${circle(136,103,5,accent,accent,1)}`;
    else if (/guitar|luthier/.test(scene)) art = `<path d="M110 37c-24-18-42 6-29 27-22 6-22 41 0 47 4 26 38 27 48 4 20-6 20-32 3-42 9-17-1-35-22-36Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/>${circle(112,77,11,'none',muted,1)}<path ${common} d="M112 77l53-46m-48 50 52-46m-48 51 52-46"/>`;
    else if (/chess/.test(scene)) art = Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>`<rect x="67" y="29" width="12" height="12" transform="translate(${c*12} ${r*12})" fill="${(r+c)%2?site.palette.surface:accent}" opacity="${(r+c)%2?.78:.48}"/>`).join('')).join('') + `<path ${common} d="M89 90h20l-3-30h-14l-3 30Zm3-34h14l-2-8h-10z"/>`;
    else if (/boba|tea|matcha/.test(scene)) art = `<path d="M79 49h69l-8 69H87Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path ${common} d="M111 48l22-28m-44 44h48"/>${[96,109,122,135].map((x)=>circle(x,105,4,accent,accent,1)).join('')}`;
    else if (/flower|botanical|plant|conservatory|herbarium/.test(scene)) art = `<path ${common} d="M115 117V70m0 23q-32 1-34-23 28-8 34 23m0-10q27 3 32-24-26-7-32 24m0-10q-22-17-8-38 22 14 8 38"/>${circle(115,46,9,accent,accent,1)}`;
    else if (/orbital|space|planet|astronomy/.test(scene)) art = `${circle(115,74,18,accent,accent,1)}<ellipse cx="115" cy="74" rx="67" ry="25" transform="rotate(-24 115 74)" ${common}/>${circle(168,48,5,site.palette.ink,site.palette.ink,1)}${circle(69,104,3,accent,accent,1)}`;
    else if (/topograph|trail|running|hiking/.test(scene)) art = [0,1,2,3,4,5].map((n)=>`<path d="M28 ${45+n*10}q35 -30 68 0t94 0" fill="none" stroke="${n%2?muted:accent}" stroke-width="${n===2?2:1}" opacity="${.55+n*.06}"/>`).join('') + `<path ${common} d="M120 36l-9 34 13-3-11 35 32-49-15 4 11-21z"/>`;
    else if (/book|publisher|press|library/.test(scene)) art = `<path d="M59 39q31-12 56 5v74q-25-17-56-5Zm112 0q-31-12-56 5v74q25-17 56-5Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path ${common} d="M71 56h31m-31 10h27m39-10h25m-25 10h21"/>`;
    else if (/perfume|fragrance/.test(scene)) art = `<path d="M91 48h48v67q-24 13-48 0Zm10-15h28v15h-28Zm7-9h14v9h-14Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path ${common} d="M100 83h30m-25 9h20"/>`;
    else if (/architecture|concrete/.test(scene)) art = `<path d="M45 112V69l35-24 35 24v43Zm70 0V55l39-24 40 24v57Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path ${common} d="M57 78h12v14H57zm25 0h12v14H82zm48-5h15v17h-15zm29 0h15v17h-15z"/>`;
    else if (/film|cinema|darkroom/.test(scene)) art = `<rect x="58" y="35" width="114" height="78" rx="4" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path d="M67 45h95v56H67z" fill="${site.palette.bg}"/><path ${common} d="M85 82l20-19 13 12 15-13 15 20"/>${[70,85,100,115,130,145,160].map((x)=>`<circle cx="${x}" cy="41" r="2" fill="${muted}"/>`).join('')}`;
    else if (/keyboard|comput|arcade|game/.test(scene)) art = `<rect x="57" y="32" width="116" height="83" rx="5" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><rect x="67" y="42" width="96" height="51" fill="${site.palette.bg}"/>${line(76,81,92,65,2)}${line(92,65,112,77,2)}${line(112,77,131,54,2)}${line(131,54,154,68,2)}<path ${common} d="M88 103h52"/>`;
    else if (/olive|farm|vineyard/.test(scene)) art = `<path ${common} d="M115 119V53m0 38q-35-8-32-36 27-3 32 36m0-12q34-8 34-34-27-3-34 34"/>${circle(115,45,13,accent,accent,1)}<path d="M50 119q65-20 130 0" stroke="${muted}" fill="none"/>`;
    else if (/paper|origami|stationery/.test(scene)) art = `<path d="M115 30l46 28-12 57-60 3-22-52Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/><path d="M115 30v51l34 34m-34-34L67 66m48 15-26 37" fill="none" stroke="${muted}" stroke-width="1.5"/><path ${common} d="M115 30l-28 59 62-31"/>`;
    else {
      const n = index % 4;
      art = n === 0 ? `<path ${common} d="M42 104q22-66 45 0t45 0 45 0"/><circle cx="${85+(index*17)%75}" cy="${44+(index*11)%38}" r="8" fill="${accent}"/>` : n === 1 ? `${circle(115,74,42,site.palette.surface)}<path ${common} d="M115 32v84m-42-42h84m-72-29 60 60m0-60-60 60"/>` : n === 2 ? `<path d="M60 111V73h28V51h28V35h28v76Z" fill="${site.palette.surface}" stroke="${accent}" stroke-width="2"/>${line(71,84,79,84,3)}${line(98,64,106,64,3)}${line(126,49,134,49,3)}` : `<path ${common} d="M51 106l31-55 31 55 31-55 31 55"/><circle cx="113" cy="51" r="17" fill="${site.palette.surface}" stroke="${muted}"/>`;
    }
    return `<svg class="scene-art" viewBox="0 0 230 145" role="img" aria-label="${esc(site.scene)} miniature illustration" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
  }
  function card(site) {
    const p = site.palette;
    return `<article class="site-card"><a class="card-link" href="${esc(site.file)}" aria-label="${esc(site.name)}, ${esc(site.scene)}. Open live preview"><div class="preview" style="--site-bg:${esc(p.bg)};--site-surface:${esc(p.surface)};--site-ink:${esc(p.ink)};--site-muted:${esc(p.muted)};--site-accent:${esc(p.accent)}">${motif(site,site.id)}<span class="preview-index">${String(site.id).padStart(3,'0')}</span><span class="preview-title">${esc(site.name)}</span></div><div class="card-copy"><div><h2>${esc(site.name)}</h2><p>${esc(site.scene)}</p></div><span class="open-mark" aria-hidden="true">↗</span></div><span class="live-link">Live preview <span aria-hidden="true">↗</span></span></a></article>`;
  }
  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const mood = moodFilter.value, craft = craftFilter.value;
    const visible = sites.filter((site) => {
      const matchesText = [site.name,site.scene,site.style,...site.techniques].join(' ').toLocaleLowerCase().includes(query);
      const matchesMood = mood === 'all' || moodFor(site) === mood;
      const matchesCraft = craft === 'all' || craftFor(site)[craft];
      return matchesText && matchesMood && matchesCraft;
    });
    resultCount.textContent = String(visible.length).padStart(3,'0');
    emptyState.hidden = visible.length > 0;
    cards.innerHTML = visible.map(card).join('');
  }
  [search,moodFilter,craftFilter].forEach((control) => control.addEventListener(control === search ? 'input' : 'change', render));
  document.querySelectorAll('[data-surface]').forEach((button) => button.addEventListener('click', () => {
    document.body.dataset.surface = button.dataset.surface;
    document.querySelectorAll('[data-surface]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  }));
  document.querySelector('#surprise').addEventListener('click', () => {
    const visible = [...cards.querySelectorAll('.card-link')];
    const target = visible[Math.floor(Math.random() * visible.length)];
    if (target) window.location.href = target.getAttribute('href');
  });
  render();
})();
