if (!getUser()) location.replace('auth.html');
const user = { ...(getUser() || DEMO_ACCOUNT) };
document.getElementById('p-handle').textContent = user.handle;
document.getElementById('logout-btn').onclick = () => {
  localStorage.removeItem(USER_KEY);
  location.href = 'auth.html';
};

const editForm = document.getElementById('edit-form');
const grid = document.getElementById('profile-grid');
let tab = 'mine';

function render() {
  const isDemo = user.email === DEMO_ACCOUNT.email;
  const mine = getProjects()
    .filter(p => p.owner === user.email || (isDemo && (p.owner === 'guest' || (!p.owner && p.handle === '@mayalin'))))
    .map(p => p.id);
  const ids = tab === 'mine' ? mine : savedIds();
  const list = getProjects().filter(p => ids.includes(p.id));
  document.getElementById('p-avatar').src = avatarFor(user);
  document.getElementById('p-name').textContent = user.name;
  document.getElementById('p-bio').textContent = user.bio || 'No bio yet.';
  document.getElementById('p-count').textContent = `Submitted projects: ${mine.length}`;
  grid.innerHTML = list.map(projectCardHTML).join('') || (tab === 'mine' ? '<p>No submitted projects yet.</p>'
    : '<p>No saved projects yet. Click Save on any project to bookmark it here.</p>');
  document.querySelectorAll('[data-tab]').forEach(b =>
    b.classList.toggle('is-active', b.dataset.tab === tab));
}
document.querySelectorAll('[data-tab]').forEach(b =>
  b.addEventListener('click', () => { tab = b.dataset.tab; render(); }));
const updateBioCount = addCounter(editForm.elements.bio, 160);
const validateProfile = liveValidate(editForm, {
  name: nameRule,
  bio: v => !v || (v.length <= 160 && hasWords(v)) ? '' : 'Write words, up to 160 characters',
  photo: (v, field) => imageError(field.files[0])
});

function readPhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 200;
      canvas.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 200, 200);
      URL.revokeObjectURL(img.src);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
document.getElementById('edit-btn').addEventListener('click', () => {
  editForm.hidden = !editForm.hidden;
  editForm.elements.name.value = user.name;
  editForm.elements.bio.value = user.bio;
  editForm.elements.photo.value = '';
  clearErrors(editForm);
  updateBioCount();
});
document.getElementById('cancel-edit').onclick = () => { editForm.hidden = true; };
editForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!validateProfile()) return;
  const file = editForm.elements.photo.files[0];
  try {
    if (file) user.avatar = await readPhoto(file);
    user.name = editForm.elements.name.value.trim();
    user.bio = editForm.elements.bio.value.trim();
    saveAccount(user);
  } catch (err) {
    showToast('Could not save. Try another image.');
    return;
  }
  editForm.hidden = true;
  render();
  renderHeader();
  showToast('Profile updated');
});
render();
