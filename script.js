// Год
document.getElementById('year').textContent = new Date().getFullYear();

// Пиксельный градиент прогресс-бара (фиолетовый -> коралл -> оранжевый -> жёлтый)
const progressBar = document.getElementById('scrollProgress');

const progressGradientStops = [
  [0.0,  [138, 79, 255]],   // #8a4fff — фиолетовый
  [0.25, [157, 101, 255]],  // #9d65ff — аметист
  [0.5,  [198, 98, 255]],   // #c662ff — фиолетово-розовый
  [0.68, [245, 105, 210]],  // #f569d2 — маджента
  [0.82, [255, 125, 105]],  // #ff7d69 — кораллово-оранжевый
  [0.92, [255, 158, 35]],   // #ff9e23 — оранжевый
  [1.0,  [255, 209, 0]]     // #ffd100 — жёлтый
];

function getPixelGradientColor(t) {
  t = Math.max(0, Math.min(1, t));
  for (let i = 0; i < progressGradientStops.length - 1; i++) {
    const [t0, c0] = progressGradientStops[i];
    const [t1, c1] = progressGradientStops[i + 1];
    if (t >= t0 && t <= t1) {
      const localT = (t - t0) / (t1 - t0 || 1);
      const r = Math.round(c0[0] + (c1[0] - c0[0]) * localT);
      const g = Math.round(c0[1] + (c1[1] - c0[1]) * localT);
      const b = Math.round(c0[2] + (c1[2] - c0[2]) * localT);
      return `rgb(${r},${g},${b})`;
    }
  }
  return '#ffd100';
}

let lastBlockCount = -1;

function updatePixelProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = percent + '%';

  const filledPx = Math.floor((window.innerWidth * percent) / 100);
  if (filledPx <= 0) {
    progressBar.style.backgroundImage = 'none';
    lastBlockCount = 0;
    return;
  }

  const pitch = 12; // 10px пиксель + 2px тёмный зазор
  const blockCount = Math.max(1, Math.floor(filledPx / pitch));

  if (blockCount === lastBlockCount) return;
  lastBlockCount = blockCount;

  const stops = [];
  for (let i = 0; i < blockCount; i++) {
    const t = blockCount > 1 ? i / (blockCount - 1) : 0;
    const color = getPixelGradientColor(t);
    const start = i * pitch;
    const pixelEnd = start + 10;
    const gapEnd = start + pitch;
    stops.push(`${color} ${start}px ${pixelEnd}px`, `#140d24 ${pixelEnd}px ${gapEnd}px`);
  }

  // Второй слой разрезает полосу по горизонтали на два ряда пикселей (4px + 1px зазор + 4px + 1px)
  const rowGrid = 'repeating-linear-gradient(to bottom, transparent 0 4px, #140d24 4px 5px, transparent 5px 9px, #140d24 9px 10px)';
  const colorGradient = `linear-gradient(90deg, ${stops.join(', ')})`;

  progressBar.style.backgroundImage = `${rowGrid}, ${colorGradient}`;
}

window.addEventListener('scroll', updatePixelProgress);
window.addEventListener('resize', () => {
  lastBlockCount = -1;
  updatePixelProgress();
});
updatePixelProgress();

// Появление блоков при скролле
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

// Кнопка "Читать дальше" для лора
const loreCollapsible = document.getElementById('loreCollapsible');
const loreToggleBtn = document.getElementById('loreToggleBtn');

loreToggleBtn.addEventListener('click', () => {
  const expanded = loreCollapsible.classList.toggle('expanded');
  loreToggleBtn.textContent = expanded ? 'Свернуть ▴' : 'Читать дальше ▾';
});

// Вкладки лора
const tabs = document.querySelectorAll('.lore-tab');
const panels = document.querySelectorAll('.lore-panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});

// 3D-наклон карточек + движение фоновых пятен
const tiltCards = document.querySelectorAll('.tilt');
const orbPurple = document.querySelector('.orb-purple');
const orbYellow = document.querySelector('.orb-yellow');

document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  tiltCards.forEach((card) => {
    const rotY = dx * 7;
    const rotX = -dy * 7;
    card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });

  if (orbPurple) orbPurple.style.transform = `translate(${dx * 35}px, ${dy * 35}px)`;
  if (orbYellow) orbYellow.style.transform = `translate(${-dx * 35}px, ${-dy * 35}px)`;
});

// Лайтбокс для работ
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.work-card img').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.add('open');
  });
});
lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') lightbox.classList.remove('open');
});

// Клик-истерки по маскотам
const cardGolem = document.getElementById('cardGolem');
const cardBee = document.getElementById('cardBee');

function mascotBurst(card, color) {
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
  const rect = card.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, color, 26);
}

if (cardGolem) cardGolem.addEventListener('click', () => mascotBurst(cardGolem, '#9d65ff'));
if (cardBee) cardBee.addEventListener('click', () => mascotBurst(cardBee, '#ffd100'));

// Пиксельные частицы
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let W, H;
function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const particles = [];
const colors = ['#9d65ff', '#ffd100', '#c197ff', '#ffe066'];

function spawnBurst(x, y, color = null, count = 18) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 4.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 3 + Math.random() * 4,
      life: 1,
      decay: 0.018 + Math.random() * 0.02,
      color: color || colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

for (let i = 0; i < 28; i++) {
  particles.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    size: 3 + Math.random() * 4,
    life: 0.35 + Math.random() * 0.4,
    decay: 0,
    ambient: true,
    color: colors[Math.floor(Math.random() * colors.length)]
  });
}

document.addEventListener('click', (e) => {
  if (e.target.closest('a, button, .work-card, .mascot-card')) return;
  spawnBurst(e.clientX, e.clientY, null, 14);
});

let lastTrail = 0;
document.addEventListener('mousemove', (e) => {
  const now = performance.now();
  if (now - lastTrail > 55) {
    lastTrail = now;
    particles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: 2 + Math.random() * 3,
      life: 0.8,
      decay: 0.035,
      color: Math.random() > 0.5 ? '#9d65ff' : '#ffd100'
    });
  }
});

function animate() {
  ctx.clearRect(0, 0, W, H);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (!p.ambient) {
      p.vy += 0.04;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
    } else {
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    }

    ctx.globalAlpha = p.ambient ? p.life * 0.5 : Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
animate();
