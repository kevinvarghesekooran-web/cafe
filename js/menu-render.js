// Renders filtered menu cards with hover video preview, Customize & Add actions
function renderMenu() {
  const menuGrid = document.getElementById('menuGrid');
  const noResults = document.getElementById('noResults');
  if (!menuGrid || !noResults) return;

  const category = getActiveCategory();
  const query = getSearchQuery();

  const filtered = cafeMenuItems.filter(item => {
    const matchesCategory = category === 'all' || item.category === category;
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';
  menuGrid.innerHTML = filtered.map(item => {
    const videoTag = item.video
      ? `<video class="food-video" src="${item.video}" muted loop playsinline preload="none" poster="${item.image}"></video>`
      : '';
    return `
      <div class="food-card">
        <div class="food-media">
          <img src="${item.image}" alt="${item.name}" />
          ${videoTag}
        </div>
        <div class="food-info">
          <span class="food-cat">${item.category}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div class="food-footer">
            <span class="price">${formatPrice(item.price)}</span>
            <div class="card-actions">
              <button class="customize-btn" data-id="${item.id}" type="button">Customize</button>
              <button class="add-btn" data-id="${item.id}" type="button">Add</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function initMenuEvents() {
  const menuGrid = document.getElementById('menuGrid');
  if (!menuGrid) return;

  // Click delegation for Customize & Add buttons
  menuGrid.addEventListener('click', (e) => {
    const id = Number(e.target.dataset.id);
    if (!id) return;
    const selected = cafeMenuItems.find(d => d.id === id);
    if (!selected) return;

    if (e.target.classList.contains('customize-btn')) {
      openCustomizeModal(selected);
    } else if (e.target.classList.contains('add-btn')) {
      const defaultChoices = (selected.customizations || [])
        .filter(g => g.type === 'single' && g.choices.length > 0)
        .map(g => g.choices[0].name);
      const summary = defaultChoices.join(' • ');
      addToCart({
        ...selected,
        cartKey: `${selected.id}::${summary}`,
        customSummary: summary
      });
    }
  });
}
