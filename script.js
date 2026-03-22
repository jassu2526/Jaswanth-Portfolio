const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}
document.querySelectorAll('.nav a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  const saved = localStorage.getItem('theme');
  if (saved === 'light') document.body.classList.add('light');
  function setThemeIcon() {
    const light = document.body.classList.contains('light');
    themeToggle.textContent = light ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  }
  setThemeIcon();
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
    setThemeIcon();
  });
}
const typingEl = document.getElementById('typing');
if (typingEl) {
  const words = ['Computer Science Student', 'Data Analytics', 'Machine Learning'];
  let i = 0, j = 0, del = false;
  function type() {
    const w = words[i];
    typingEl.textContent = w.substring(0, del ? j-- : j++);
    if (!del && j === w.length) { del = true; setTimeout(type, 700); return; }
    if (del && j === 0) { del = false; i = (i + 1) % words.length; }
    setTimeout(type, del ? 40 : 80);
  }
  type();
}
const canvas = document.getElementById('particles');
if (canvas) {
  const ctx = canvas.getContext('2d');
  function size() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  }
  size();
  window.addEventListener('resize', size);
  const count = 120;
  const parts = [];
  for (let i = 0; i < count; i++) {
    parts.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 1.6 + 0.6
    });
  }
  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(step);
  }
    requestAnimationFrame(step);
}
const swirls = document.getElementById('swirls');
if (swirls) {
  const ctx = swirls.getContext('2d');
  let t = 0;
  function resize() {
    const r = swirls.getBoundingClientRect();
    swirls.width = r.width;
    swirls.height = r.height;
  }
  resize();
  window.addEventListener('resize', resize);
  function draw() {
    ctx.clearRect(0,0,swirls.width, swirls.height);
    ctx.save();
    ctx.translate(swirls.width/2, swirls.height/2);
    const lines = 24;
    for (let i=0;i<lines;i++) {
      const hue = 270 + i*1.2;
      ctx.strokeStyle = `hsla(${hue},70%,65%,0.28)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      let first = true;
      for (let a=0; a<Math.PI*4; a+=0.05) {
        const r = (0.8 + i*0.06) * a*18;
        const x = Math.cos(a + t*0.5 + i*0.1) * r * 0.06;
        const y = Math.sin(a + t*0.5 + i*0.1) * r * 0.06;
        if (first) { ctx.moveTo(x,y); first=false; } else { ctx.lineTo(x,y); }
      }
      ctx.stroke();
    }
    ctx.restore();
    t += 0.004;
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
const scene = document.querySelector('.scene');
const card3d = document.querySelector('.card3d');
if (scene && card3d) {
  let rect;
  function updateRect() { rect = scene.getBoundingClientRect(); }
  updateRect();
  window.addEventListener('resize', updateRect);
  scene.addEventListener('mousemove', e => {
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 16;
    const ry = (x - 0.5) * 16;
    card3d.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  scene.addEventListener('mouseleave', () => {
    card3d.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

const io = new IntersectionObserver((entries) => {
  for (const ent of entries) {
    if (ent.isIntersecting) ent.target.classList.add('revealed');
  }
}, { threshold: 0.25 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
const portfolio = document.querySelector('.portfolio-section');
if (portfolio) {
  portfolio.addEventListener('mousemove', e => {
    const rect = portfolio.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    portfolio.style.setProperty('--parallax-x', cx.toFixed(3));
    portfolio.style.setProperty('--parallax-y', cy.toFixed(3));
  });
}
const glassCards = document.querySelectorAll('.glass-card');
function tiltCard(e, card) {
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  const rx = (-y * 10).toFixed(2);
  const ry = (x * 12).toFixed(2);
  const mx = ((x + 0.5) * 100).toFixed(1) + '%';
  const my = ((y + 0.5) * 100).toFixed(1) + '%';
  card.style.setProperty('--rx', rx + 'deg');
  card.style.setProperty('--ry', ry + 'deg');
  card.style.setProperty('--mx', mx);
  card.style.setProperty('--my', my);
  card.style.setProperty('--s', '1.08');
}
function resetCard(card) {
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
  card.style.setProperty('--s', '1');
}
glassCards.forEach(card => {
  card.addEventListener('mousemove', e => tiltCard(e, card));
  card.addEventListener('mouseenter', e => tiltCard(e, card));
  card.addEventListener('mouseleave', () => resetCard(card));
});
function onScrollParallax() {
  const vh = window.innerHeight;
  glassCards.forEach(card => {
    const r = card.getBoundingClientRect();
    const center = r.top + r.height / 2;
    const delta = (center - vh / 2) * 0.06;
    card.style.setProperty('--scroll', delta.toFixed(2));
  });
}
onScrollParallax();
window.addEventListener('scroll', onScrollParallax, { passive: true });

const cmForm = document.getElementById('contactme-form');
if (cmForm) {
  cmForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = (document.getElementById('cm-name') || {}).value || '';
    const email = (document.getElementById('cm-email') || {}).value || '';
    const message = (document.getElementById('cm-message') || {}).value || '';
    const to = 'jaswanthkumar259@gmail.com';
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}
