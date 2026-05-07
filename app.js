/* ===== More English — app.js ===== */

// ── Unit Filter ──────────────────────────────────────────────
const navBtns = document.querySelectorAll('.nav-btn');
const unitBlocks = document.querySelectorAll('.unit-block');

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const target = btn.dataset.unit;

    unitBlocks.forEach(block => {
      if (target === 'all') {
        block.classList.remove('hidden');
        block.style.animation = 'none';
        block.offsetHeight; // reflow
        block.style.animation = 'fadeUp 0.5s ease both';
      } else {
        const match = block.dataset.unit === target;
        block.classList.toggle('hidden', !match);
        if (match) {
          block.style.animation = 'none';
          block.offsetHeight;
          block.style.animation = 'fadeUp 0.5s ease both';
        }
      }
    });

    // scroll to first visible block
    const first = document.querySelector('.unit-block:not(.hidden)');
    if (first) {
      setTimeout(() => {
        first.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  });
});

// ── Scroll to units ──────────────────────────────────────────
function scrollToUnits() {
  const nav = document.getElementById('units-nav');
  if (nav) nav.scrollIntoView({ behavior: 'smooth' });
}

// ── Back to Top ──────────────────────────────────────────────
const backBtn = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backBtn.classList.add('visible');
  } else {
    backBtn.classList.remove('visible');
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Vocab Flashcard Mode ──────────────────────────────────────
// Double-click a vocab item to flip/hide the Arabic translation
document.querySelectorAll('.vocab-item').forEach(item => {
  const ar = item.querySelector('.ar');
  if (!ar) return;

  item.style.cursor = 'pointer';
  item.title = 'اضغط مرتين لإخفاء الترجمة / Double-click to toggle';

  item.addEventListener('dblclick', () => {
    if (ar.style.opacity === '0') {
      ar.style.opacity = '1';
      ar.style.filter = 'none';
    } else {
      ar.style.opacity = '0';
    }
    ar.style.transition = 'opacity 0.25s';
  });
});

// ── Sticky nav highlight on scroll ───────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const unit = entry.target.dataset.unit;
      navBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.unit === unit);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

unitBlocks.forEach(block => observer.observe(block));

// ── Smooth card entrance on scroll ───────────────────────────
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = (i * 0.05) + 's';
      entry.target.classList.add('visible');
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section-card').forEach(card => {
  cardObserver.observe(card);
});

// ── Keyboard shortcut: press 'T' to scroll to top ────────────
document.addEventListener('keydown', e => {
  if (e.key === 't' || e.key === 'T') {
    scrollToTop();
  }
  // Number keys 7-9 for units
  if (['7','8','9','0'].includes(e.key)) {
    const u = e.key === '0' ? '10' : e.key;
    const btn = document.querySelector(`.nav-btn[data-unit="${u}"]`);
    if (btn) btn.click();
  }
});

// ── Console greeting ─────────────────────────────────────────
console.log('%c More English — المراجعة النهائية ', 
  'background: #0f0e0a; color: #c9a84c; font-size:14px; font-weight:bold; padding:8px 16px; border-radius:4px;');
console.log('%c Double-click any vocab card to test yourself! ', 
  'color: #3d7a5e; font-size:12px;');
