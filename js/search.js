// Search input state and listener
let searchQuery = '';

function getSearchQuery() {
  return searchQuery;
}

function initSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderMenu();
  });
}
