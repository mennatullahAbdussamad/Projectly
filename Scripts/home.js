const featuredGrid = document.getElementById('featured-grid');
const featuredProjects = getProjects()
  .filter(p => p.featured)
  .slice(0, 3);
featuredGrid.innerHTML = featuredProjects.map(projectCardHTML).join('');

const latestGrid = document.getElementById('latest-grid');
const latestProjects = [...getProjects()]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 4);
latestGrid.innerHTML = latestProjects.map(latestCardHTML).join('');

const categoriesGrid = document.getElementById('categories-grid');
categoriesGrid.innerHTML = CATEGORIES
  .map(cat => categoryCardHTML(cat, countInCategory(cat.name)))
  .join('');