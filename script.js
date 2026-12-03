document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('.slides');
  const slides = Array.from(track.children);
  const dots = carousel.querySelector('.dots');
  let index = 0;
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ver imagen ${i + 1}`);
    dot.addEventListener('click', () => go(i));
    dots.appendChild(dot);
  });
  const dotButtons = Array.from(dots.children);
  function go(next) {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dotButtons.forEach((dot, i) => dot.classList.toggle('active', i === index));
  }
  carousel.querySelector('.prev').addEventListener('click', () => go(index - 1));
  carousel.querySelector('.next').addEventListener('click', () => go(index + 1));
  let startX = 0;
  carousel.addEventListener('touchstart', e => { startX = e.changedTouches[0].clientX; }, {passive:true});
  carousel.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  }, {passive:true});
  go(0);
});

const links = window.ARGOSY_LINKS || {};
[['instagram-link','instagram'],['tiktok-link','tiktok'],['whatsapp-link','whatsapp']].forEach(([id,key]) => {
  const a = document.getElementById(id);
  if (a && links[key]) {
    a.href = links[key];
    if (links[key].includes('TU_USUARIO') || links[key].includes('57XXXXXXXXXX')) {
      a.classList.add('needs-setup');
      a.title = 'Configura este enlace en config.js';
    }
  }
});