const themeToggle = document.getElementById('themeToggle');
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? 'light' : 'dark';
}

function loadTheme() {
  const savedTheme = localStorage.getItem('preferredTheme');
  const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initialTheme);
}

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  const nextTheme = isDark ? 'dark' : 'light';
  localStorage.setItem('preferredTheme', nextTheme);
  themeToggle.textContent = nextTheme === 'dark' ? 'light' : 'dark';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.name.value.trim();

  if (!name || !form.email.value.trim() || !form.message.value.trim()) {
    formSuccess.textContent = 'Please complete all fields before sending.';
    formSuccess.style.color = '#b91c1c';
    return;
  }

  formSuccess.textContent = `Thanks, ${name}! Your message was received.`;
  formSuccess.style.color = '#16a34a';
  form.reset();
});

document.addEventListener('DOMContentLoaded', loadTheme);