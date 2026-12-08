const gallery = document.querySelector('.gallery');
const slides = Array.from(gallery.querySelectorAll('.gallery-slide'));
const toggle = gallery.querySelector('.gallery-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const rotationInterval = 1000;
let current = 0;
let timer;
let playing = !reducedMotion.matches;
let inView = false;

function advance() {
  slides[current].hidden = true;
  current = (current + 1) % slides.length;
  slides[current].hidden = false;
}

function syncRotation() {
  window.clearInterval(timer);
  toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  if (playing && inView && !document.hidden) {
    timer = window.setInterval(advance, rotationInterval);
  }
}

toggle.addEventListener('click', () => {
  playing = !playing;
  syncRotation();
});
document.addEventListener('visibilitychange', syncRotation);
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    playing = false;
    syncRotation();
  }
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  syncRotation();
}).observe(gallery);

toggle.hidden = false;
syncRotation();
