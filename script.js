const menuButton = document.querySelector('.hamburger');
const introScreen = document.getElementById('intro-screen');
const introVideo = introScreen.querySelector('video');
let introTimer;
const closeIntro = () => {
  introScreen.classList.add('closed');
  introVideo.pause();
  window.clearTimeout(introTimer);
};
document.getElementById('skip-intro').addEventListener('click', closeIntro);
introScreen.addEventListener('wheel', closeIntro, { passive: true });
let touchStartY = null;
introScreen.addEventListener('touchstart', (event) => {
  touchStartY = event.touches[0]?.clientY ?? null;
}, { passive: true });
introScreen.addEventListener('touchmove', (event) => {
  if (touchStartY !== null && Math.abs(event.touches[0].clientY - touchStartY) > 25) closeIntro();
}, { passive: true });
window.addEventListener('keydown', (event) => {
  if (!introScreen.classList.contains('closed') && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' '].includes(event.key)) closeIntro();
});
introVideo.addEventListener('ended', closeIntro);
// Keep a way forward if the browser cannot play video.
introVideo.addEventListener('error', () => { introTimer = window.setTimeout(closeIntro, 3000); });
introTimer = window.setTimeout(() => {
  if (introVideo.paused && introVideo.currentTime === 0) closeIntro();
}, 12000);
document.getElementById('watch-intro').addEventListener('click', () => {
  introScreen.classList.remove('closed');
  introVideo.currentTime = 0;
  introVideo.play().catch(() => { introTimer = window.setTimeout(closeIntro, 3000); });
});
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
