const detail = document.getElementById('detail');
const id = new URLSearchParams(location.search).get('id');
const link = (url, label, style) => /^https?:\/\//i.test(url || '')
  ? `<a class="btn ${style}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>` : '';
const tags = list => (list || []).map(t => `<span class="badge">${esc(t)}</span>`).join('');

function render() {
  const all = getProjects();
  const p = id ? all.find(x => x.id === id) : all[0];
  if (!p) {
    detail.innerHTML = '<h1 class="page-title">Project not found</h1><a class="btn btn-primary" href="explore.html">Back to Explore</a>';
    return;
  }
  const liked = readStore(likedKey(), []).includes(p.id);
  const saved = savedIds().includes(p.id);
  const cat = encodeURIComponent(p.category);
  document.title = `${p.title} | Projectly`;
  detail.innerHTML = `
    <nav aria-label="Breadcrumb"><a href="explore.html">Explore</a> › <a href="explore.html?category=${cat}">${esc(p.category)}</a> › ${esc(p.title)}</nav>
    <h1 class="page-title">${esc(p.title)}</h1>
    <a href="${getUser() && p.owner === getUser().email ? 'profile.html' : 'explore.html?q=' + encodeURIComponent(p.creator)}"><img class="avatar" src="${esc(p.avatar)}" alt=""> <b>${esc(p.creator)}</b> ${esc(p.handle || '')} · Published ${esc(p.date)}</a>
    <div class="actions">
      <button class="btn btn-ghost" id="like-btn" aria-label="Like (${p.likes})" aria-pressed="${liked}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg> ${p.likes}</button>
      <button class="btn btn-ghost" id="save-btn" aria-pressed="${saved}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" /></svg> ${saved ? 'Saved' : 'Save'}</button>
      ${link(p.github, 'View on GitHub', 'btn-ghost')}${link(p.url, 'Visit Website', 'btn-primary')}
    </div>
    <img class="card-img" src="${esc(p.image)}" alt="${esc(p.title)}">
    <div class="detail-cols"><div>
      <div class="panel"><h2>About This Project</h2><p>${esc(p.desc)}</p></div>
      
    </div><aside>
      <div class="panel"><h2>Technologies &amp; Tools</h2><div class="actions">${tags(p.tech)}</div></div>
      <div class="panel"><h2>Project Information</h2><p>Category: ${esc(p.category)}</p><p>Published: ${esc(p.date)}</p><p>Creator: ${esc(p.creator)}</p>${link(p.url, 'Open Live Project', 'btn-primary')}</div>
    </aside></div>
    <h2>Related Projects</h2>
    <div class="grid grid-3">${all.filter(x => x.id !== p.id).slice(0, 3).map(projectCardHTML).join('')}</div>`;

  document.getElementById('like-btn').onclick = () => {
    if (!getUser()) {
      showToast('Log in to like projects');
      return;
    }
    showToast(toggleInStore(likedKey(), p.id) ? 'Added like to project' : 'Removed like');
    render();
  };
  document.getElementById('save-btn').onclick = () => {
    if (!getUser()) {
      showToast('Log in to save projects');
      return;
    }
    showToast(toggleInStore(savedKey(), p.id) ? 'Saved to your collection' : 'Removed from saved');
    render();
  };
}
render();
