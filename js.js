const menu = document.querySelector('#menu');
const toggle = document.querySelector('.nav-toggle');

function setMenu(open) {
  menu.classList.toggle('active', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
menu.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));
