const menuButton = document.querySelector('.hamburger');
const introScreen = document.getElementById('intro-screen');
const closeIntro = () => { introScreen.classList.add('closed'); window.setTimeout(() => introScreen.remove(), 700); };
document.getElementById('skip-intro').addEventListener('click', closeIntro);
window.setTimeout(closeIntro, 6500);
const navLinks = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuButton.textContent = open ? '×' : '☰';
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  menuButton.textContent = '☰';
}));
document.querySelectorAll('.filters button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(item => item.classList.toggle('active', item === button));
  document.querySelectorAll('.food-card').forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
}));
const sipRow = document.getElementById('sip-row');
document.getElementById('sip-prev').addEventListener('click', () => sipRow.scrollBy({left:-250,behavior:'smooth'}));
document.getElementById('sip-next').addEventListener('click', () => sipRow.scrollBy({left:250,behavior:'smooth'}));
