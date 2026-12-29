// Category filter button state and logic
let activeCategory = 'all';

function getActiveCategory() {
  return activeCategory;
}

function initFilter() {
  const filterButtons = document.getElementById('filterButtons');
  if (!filterButtons) return;

  filterButtons.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;
    activeCategory = e.target.dataset.category;
    filterButtons.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === activeCategory);
    });
    renderMenu();
  });
}
