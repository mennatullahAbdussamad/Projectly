if (!getUser()) location.replace('auth.html?next=submit');
const form = document.getElementById('submit-form');
const preview = document.getElementById('preview');
let image = sampleCovers[0];
preview.src = image;
let sample = 0;
let tech = [];
const techInput = document.getElementById('tech-input');
const chips = document.getElementById('chips');

function renderChips() {
  chips.innerHTML = tech.map((t, i) => `<button type="button" class="badge" data-i="${i}" aria-label="Remove ${esc(t)}">${esc(t)} ✕</button>`).join('');
}
function addTech() {
  const value = techInput.value.trim();
  const message = !value ? 'Type a tool name first'
    : !/\p{L}/u.test(value) ? 'Tool name must contain letters'
    : value.length > 25 ? 'Tool name must be 25 characters or fewer'
      : tech.some(t => t.toLowerCase() === value.toLowerCase()) ? 'This tool is already added'
        : tech.length >= 10 ? 'You can add up to 10 tools' : '';
  showError(techInput, message);
  if (message) return;
  tech.push(value);
  techInput.value = '';
  renderChips();
}
document.getElementById('add-tech').onclick = addTech;
techInput.name = 'tech';
techInput.oninput = () => showError(techInput, '');
techInput.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addTech(); } };
chips.onclick = e => { if (e.target.dataset.i) { tech.splice(e.target.dataset.i, 1); renderChips(); } };
document.getElementById('sample').onclick = () => {
  sample = (sample + 1) % sampleCovers.length;
  image = preview.src = sampleCovers[sample];
};
renderChips();

document.getElementById('category').innerHTML = CATEGORIES
  .map(c => `<option>${esc(c.name)}</option>`).join('');

const coverInput = document.getElementById('cover');
coverInput.name = 'cover';

function loadCover(file) {
  if (!file) return;
  const message = imageError(file);
  showError(coverInput, message);
  if (message) return;
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.min(800, img.width);
    canvas.height = img.height * canvas.width / img.width;
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    image = preview.src = canvas.toDataURL('image/jpeg', 0.8);
    URL.revokeObjectURL(img.src);
  };
  img.onerror = () => showError(coverInput, 'This file is not a readable image');
  img.src = URL.createObjectURL(file);
}
coverInput.onchange = e => loadCover(e.target.files[0]);
const drop = document.getElementById('drop');
drop.ondragover = e => { e.preventDefault(); drop.style.borderColor = 'var(--primary)'; };
drop.ondragleave = () => { drop.style.borderColor = ''; };
drop.ondrop = e => { e.preventDefault(); drop.style.borderColor = ''; loadCover(e.dataTransfer.files[0]); };

addCounter(form.elements.title, 80);
addCounter(form.elements.short, 160);
form.elements.url.maxLength = 200;
form.elements.github.maxLength = 200;
addCounter(form.elements.desc, 2000);
const validateProject = liveValidate(form, {
  title: v => !startsWithLetter(v) ? 'Project name must start with a letter'
    : v.length < 3 ? 'Project name must be at least 3 characters'
    : getProjects().some(p => p.title.toLowerCase() === v.toLowerCase()) ? 'A project with this name already exists' : '',
  category: v => CATEGORIES.some(c => c.name === v) ? '' : 'Choose a category',
  short: v => v.length >= 10 && hasWords(v) ? '' : 'Write at least 10 characters, including words',
  desc: v => v.length >= 20 && hasWords(v) ? '' : 'Write at least 20 characters, including words',
  url: v => isWebUrl(v) ? '' : 'Enter a valid URL starting with https://',
  github: v => !v || /^https?:\/\/(www\.)?github\.com\/[^\s]+$/i.test(v) ? '' : 'Enter a link like https://github.com/username'
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!validateProject()) return;
  if (!tech.length) {
    showError(techInput, 'Add at least one tool');
    techInput.focus();
    return;
  }
  const data = {};
  ['title', 'category', 'short', 'desc', 'url', 'github'].forEach(n => { data[n] = form.elements[n].value.trim(); });
  const user = getUser();
  const project = {
    ...data,
    id: 'proj-' + Date.now(),
    tech,
    handle: user.handle,
    gallery: [image],
    creator: user.name,
    owner: user.email,
    likes: 0,
    date: new Date().toISOString().slice(0, 10),
    featured: false,
    image
  };
  try {
    addProject(project);
    sessionStorage.setItem('flash', 'Project published to Projectly!');
    location.href = 'project.html?id=' + project.id;
  } catch (err) {
    showToast('Storage is full. Use a smaller image.');
  }
});
