const form = document.getElementById('auth-form');
let isSignup = false;
const nextPage = new URLSearchParams(location.search).get('next') === 'submit' ? 'submit.html' : 'profile.html';
if (getUser()) location.replace(nextPage);

function uniqueHandle(email) {
  const base = '@' + email.split('@')[0];
  const taken = [DEMO_ACCOUNT, ...readStore(ACCOUNTS_KEY, [])].map(a => a.handle);
  let handle = base;
  for (let n = 2; taken.includes(handle); n++) handle = base + n;
  return handle;
}

async function hashPassword(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
}

function setMode(signup) {
  isSignup = signup;
  clearErrors(form);
  document.getElementById('name-wrap').hidden = !signup;
  document.getElementById('forgot').hidden = signup;
  document.getElementById('tab-login').classList.toggle('is-active', !signup);
  document.getElementById('tab-signup').classList.toggle('is-active', signup);
  document.getElementById('auth-title').textContent = signup ? 'Create your account' : 'Welcome back';
  document.getElementById('auth-btn').textContent = signup ? 'Create account' : 'Sign in';
  document.getElementById('auth-sub').textContent = signup
    ? 'Join Projectly to showcase your projects and inspire creators.'
    : 'Sign in to manage your projects and saved collections.';
}

function signIn(target) {
  const account = findAccount(target.email);
  writeStore(USER_KEY, { email: account.email });
  sessionStorage.setItem('flash', 'Signed in as ' + account.name);
  location.href = nextPage;
}

const emailValue = () => form.elements.email.value.trim().toLowerCase();
const validateAuth = liveValidate(form, {
  username: v => isSignup ? nameRule(v) : '',
  email: v => !v ? 'Email is required'
    : !isEmail(v) ? 'Enter a valid email address'
      : isSignup && findAccount(v.toLowerCase()) ? 'This email is already registered. Please log in.'
        : !isSignup && !findAccount(v.toLowerCase()) ? 'No account found with this email. Please sign up.' : '',
  password: (v, field) => !field.value ? 'Password is required'
    : field.value.length < 6 ? 'Password must be at least 6 characters'
      : isSignup && field.value.length > 64 ? 'Password must be 64 characters or fewer'
      : isSignup && /\s/.test(field.value) ? 'Password cannot contain spaces'
        : isSignup && !(/\p{L}/u.test(field.value) && /\d/.test(field.value)) ? 'Use at least one letter and one number' : ''
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!validateAuth()) return;
  const email = emailValue();
  const name = form.elements.username.value.trim();
  const existing = findAccount(email);

  const passwordHash = await hashPassword(form.elements.password.value);
  if (isSignup) {
    const account = { name, email, passwordHash, bio: '', handle: uniqueHandle(email) };
    saveAccount(account);
    signIn(account);
  } else if (!existing.passwordHash) {
    showToast('Use "Continue with Google" for this demo account.');
  } else if (existing.passwordHash === passwordHash) {
    signIn(existing);
  } else {
    showError(form.elements.password, 'Incorrect password');
  }
});

document.getElementById('tab-login').onclick = () => setMode(false);
document.getElementById('tab-signup').onclick = () => setMode(true);
document.getElementById('show-pw').onchange = e => {
  document.getElementById('password').type = e.target.checked ? 'text' : 'password';
};
document.getElementById('google').onclick = () => signIn(DEMO_ACCOUNT);
document.getElementById('forgot').onclick = () => {
  const email = emailValue();
  if (!isEmail(email) || !findAccount(email)) {
    showError(form.elements.email, 'Enter the email of your account first');
    form.elements.email.focus();
    return;
  }
  showToast('Demo only: no email is actually sent.');
};
