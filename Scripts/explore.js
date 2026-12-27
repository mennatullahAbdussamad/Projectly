
const PAGE_SIZE = 6;

const grid = document.getElementById('explore-grid');
const countText = document.getElementById('results-count');
const emptyBox = document.getElementById('explore-empty');
const loadMoreWrap = document.getElementById('load-more-wrap');
const loadMoreBtn = document.getElementById('load-more-btn');
const resetBtn = document.getElementById('reset-btn');
const searchInput = document.getElementById('explore-search');
const searchForm = searchInput.closest('form');
const sortSelect = document.getElementById('sort-select');
const filtersBox = document.getElementById('explore-filters');

const state = {
  category: 'all',
  query: '',
  sort: 'newest',
  visible: PAGE_SIZE
};

const params = new URLSearchParams(window.location.search);
if (params.get('q')) {
  state.query = params.get('q').trim().slice(0, 60).toLowerCase();
  searchInput.value = params.get('q').trim().slice(0, 60);
}
if (CATEGORIES.some(c => c.name === params.get('category'))) {
  state.category = params.get('category');
}

function getResults() {
  const list = getProjects().filter(p => {
    const matchCategory = state.category === 'all' || p.category === state.category;

    const text = `${p.title} ${p.short} ${p.creator} ${p.category} ${(p.tech || []).join(' ')}`.toLowerCase();
    const matchQuery = text.includes(state.query);

    return matchCategory && matchQuery;
  });

  if (state.sort === 'newest') list.sort((a, b) => b.date.localeCompare(a.date));
  if (state.sort === 'oldest') list.sort((a, b) => a.date.localeCompare(b.date));
  if (state.sort === 'popular') list.sort((a, b) => b.likes - a.likes);

  return list;
}

function render() {
  const results = getResults();
  const shown = results.slice(0, state.visible);

  grid.innerHTML = shown.map(projectCardHTML).join('');

  countText.textContent = `Showing ${shown.length} of ${results.length} ${results.length === 1 ? 'project' : 'projects'}`;

  const noResults = results.length === 0;
  emptyBox.hidden = !noResults;
  grid.hidden = noResults;
  loadMoreWrap.hidden = shown.length >= results.length;

  filtersBox.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.category === state.category);
  });
}

searchInput.addEventListener('input', () => {
  state.query = searchInput.value.trim().toLowerCase();
  state.visible = PAGE_SIZE;
  render();
});

searchForm.addEventListener('submit', event => event.preventDefault());

filtersBox.addEventListener('click', event => {
  const btn = event.target.closest('.filter-btn');
  if (!btn) return;
  state.category = btn.dataset.category;
  state.visible = PAGE_SIZE;
  render();
});

sortSelect.addEventListener('change', () => {
  if (!['newest', 'oldest', 'popular'].includes(sortSelect.value)) sortSelect.value = 'newest';
  state.sort = sortSelect.value;
  state.visible = PAGE_SIZE;
  render();
});

loadMoreBtn.addEventListener('click', () => {
  state.visible += PAGE_SIZE;
  render();
});

resetBtn.addEventListener('click', () => {
  state.category = 'all';
  state.query = '';
  state.sort = 'newest';
  state.visible = PAGE_SIZE;
  searchInput.value = '';
  sortSelect.value = 'newest';
  render();
});

render();