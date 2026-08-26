// Tab switching
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

function activateTab(name) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    panels.forEach(p => p.classList.toggle('active', p.id === name));
    history.replaceState(null, '', '#' + name);
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
});

const initial = window.location.hash.replace('#', '');
if (initial && document.getElementById(initial)) {
    activateTab(initial);
}

// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const iconSun = document.getElementById('iconSun');
const iconMoon = document.getElementById('iconMoon');

function applyTheme(theme) {
    if (theme === 'dark') {
          root.setAttribute('data-theme', 'dark');
          iconSun.style.display = 'none';
          iconMoon.style.display = 'block';
    } else {
          root.setAttribute('data-theme', 'light');
          iconSun.style.display = 'block';
          iconMoon.style.display = 'none';
    }
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(saved || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
