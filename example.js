(() => {
  const params = new URLSearchParams(window.location.search);
  const requested = Number(params.get('id')) || 1;
  const item = window.PLAYGROUND_EXAMPLES.find((entry) => entry.id === requested) || window.PLAYGROUND_EXAMPLES[0];
  document.title = `${item.name} — Playground`;
  document.documentElement.style.setProperty('--surface', item.tone);
  document.documentElement.style.setProperty('--foreground', item.deep);
  document.documentElement.style.setProperty('--accent', item.accent);
  document.documentElement.style.setProperty('--subtle', item.deep + 'b8');
  document.querySelector('#category-label').textContent = `${item.category} · A DESIGN STUDY`;
  document.querySelector('#example-title').textContent = item.name;
  document.querySelector('#example-description').textContent = item.description;
  document.querySelector('#number-label').textContent = `№ ${String(item.id).padStart(3,'0')}`;
  document.querySelector('#theme-name').textContent = item.name;
  document.querySelector('#study-number').textContent = String(item.id).padStart(2,'0');
  const panel = document.querySelector('#demo-panel');
  panel.dataset.layout = item.layout;
  const decoration = document.querySelector('.example-decoration');
  decoration.style.setProperty('--round', item.shape);
  const names = {
    Lifestyle:['A slower kind of day','Take a breath','Save a soft moment for later.'], Nightlife:['Turn the feeling up','Switch the mood','A little color goes a long way after dark.'], Editorial:['Keep this thought','Add a margin note','Good ideas like a place to land.'], Food:['Set one more place','Save this recipe','There is always room for one more good thing.'], Culture:['Follow the small wonder','Open the collection','Curiosity is a lovely way to get lost.'], Product:['Make room for focus','Start a tiny timer','One small step is still a step forward.'], Music:['Find your frequency','Save this station','A sound for the space you are in.'], Commerce:['Put a little joy in the bag','Add a favorite','Thoughtful things find their people.'], Travel:['Pick a direction','Pin this place','The long way around is sometimes the best.']
  }[item.category];
  document.querySelector('#demo-caption').textContent = `${item.glyph}  ${item.category} / INTERACTION`;
  document.querySelector('#demo-heading').textContent = names[0];
  document.querySelector('#demo-body').textContent = names[2];
  const control = document.querySelector('#demo-control');
  const kind = item.id % 4;
  if (kind === 0) control.innerHTML = `<label><input class="demo-toggle" type="checkbox" aria-label="${names[1]}"><span class="demo-status"> OFF</span></label>`;
  else if (kind === 1) control.innerHTML = `<input class="demo-input" type="text" maxlength="40" aria-label="Your note" placeholder="Write a little note"><button class="demo-button" type="button">${names[1]} ↗</button>`;
  else if (kind === 2) control.innerHTML = `<button class="demo-button" type="button">${names[1]} ↗</button><span class="demo-status">just for you ✳</span>`;
  else control.innerHTML = `<button class="demo-button" type="button" aria-pressed="false">${names[1]} ♡</button><span class="demo-status">0 saved</span>`;
  const colors = ['#b6e75a','#ff8065','#8dd4d6','#d0a6f5','#f5c563','#f4d9c7'];
  document.querySelector('#theme-grid').innerHTML = colors.map((color, index) => `<button class="theme-swatch" style="--swatch:${color}" type="button" aria-label="Try accent color ${index + 1}" aria-pressed="${color === item.accent}"></button>`).join('');
  const toast = document.querySelector('#toast'); let toastTimer;
  function showToast(message) { toast.textContent = message; toast.classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('visible'), 1900); }
  control.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) { if (button.hasAttribute('aria-pressed')) { const next = button.getAttribute('aria-pressed') !== 'true'; button.setAttribute('aria-pressed', String(next)); button.textContent = next ? `${names[1]} ♥` : `${names[1]} ♡`; control.querySelector('.demo-status').textContent = next ? '1 saved' : '0 saved'; } else { const input = control.querySelector('input[type="text"]'); showToast(input && input.value.trim() ? `Saved: “${input.value.trim()}”` : `${names[1]} — saved for later ✳`); } }
  });
  control.addEventListener('change', (event) => { if (event.target.matches('.demo-toggle')) control.querySelector('.demo-status').textContent = event.target.checked ? ' ON' : ' OFF'; });
  document.querySelector('#theme-grid').addEventListener('click', (event) => { const button = event.target.closest('.theme-swatch'); if (!button) return; document.querySelectorAll('.theme-swatch').forEach((swatch) => swatch.setAttribute('aria-pressed', String(swatch === button))); document.documentElement.style.setProperty('--accent', getComputedStyle(button).getPropertyValue('--swatch').trim()); });
})();
