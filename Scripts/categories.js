
const categoriesGrid = document.getElementById('categories-grid');

categoriesGrid.innerHTML = CATEGORIES
  .map(cat => categoryCardHTML(cat, countInCategory(cat.name), true))
  .join('');