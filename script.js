// Год в футере
document.getElementById('year').textContent = new Date().getFullYear();

// Плавное появление блоков при скролле
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 90}ms`;
  observer.observe(el);
});

// Переключение вкладок лора
const tabs = document.querySelectorAll('.lore-tab');
const panels = document.querySelectorAll('.lore-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));

    tab.classList.add('active');
    const targetId = tab.dataset.target;
    document.getElementById(targetId).classList.add('active');
  });
});

// Легкий 3D-параллакс для карточек маскотов при движении мыши
const tiltCards = document.querySelectorAll('.tilt');
document.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 35;
  const y = (window.innerHeight / 2 - e.clientY) / 35;

  tiltCards.forEach((card) => {
    const speed = parseFloat(card.dataset.speed) || 0.04;
    const moveX = x * speed * 10;
    const moveY = y * speed * 10;
    card.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
  });
});
