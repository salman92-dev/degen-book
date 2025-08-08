/* Data: Minimal demo dataset (Al-Fatihah 1-3) */
const demoAyahs = [
  {
    surah: 'Al-Fātiḥah',
    number: 1,
    arabic: [
      { w: 'بِسْمِ', t: 'bismi', m: 'In the name' },
      { w: 'ٱللَّهِ', t: 'Allāhi', m: 'of Allah' },
      { w: 'ٱلرَّحْمَٰنِ', t: 'ar-Raḥmāni', m: 'the Entirely Merciful' },
      { w: 'ٱلرَّحِيمِ', t: 'ar-Raḥīmi', m: 'the Especially Merciful' },
    ],
    transliteration: 'Bismi llāhi r-raḥmāni r-raḥīm',
    translation: 'In the Name of Allah—the Most Compassionate, Most Merciful.',
  },
  {
    surah: 'Al-Fātiḥah',
    number: 2,
    arabic: [
      { w: 'ٱلْحَمْدُ', t: 'al-ḥamdu', m: 'All praise' },
      { w: 'لِلَّهِ', t: 'lillāhi', m: 'is for Allah' },
      { w: 'رَبِّ', t: 'rabbi', m: 'Lord' },
      { w: 'ٱلْعَٰلَمِينَ', t: 'al-ʿālamīn', m: 'of the worlds' },
    ],
    transliteration: 'Al-ḥamdu lillāhi rabbi l-ʿālamīn',
    translation: 'All praise is for Allah—Lord of all worlds.',
  },
  {
    surah: 'Al-Fātiḥah',
    number: 3,
    arabic: [
      { w: 'ٱلرَّحْمَٰنِ', t: 'ar-Raḥmāni', m: 'the Entirely Merciful' },
      { w: 'ٱلرَّحِيمِ', t: 'ar-Raḥīmi', m: 'the Especially Merciful' },
    ],
    transliteration: 'Ar-Raḥmāni r-Raḥīm',
    translation: 'the Most Compassionate, Most Merciful.',
  },
];

/* Elements */
const arabicEl = document.getElementById('ayah-arabic');
const transliterationEl = document.getElementById('ayah-transliteration');
const translationEl = document.getElementById('ayah-translation');
const surahMetaEl = document.getElementById('meta-surah');
const ayahNumberBinder = document.querySelector('[data-bind="ayahNumber"]');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnRandom = document.getElementById('btn-random');
const toggleThemeBtn = document.getElementById('toggle-theme');

const toggleTransliteration = document.getElementById('toggle-transliteration');
const toggleTranslation = document.getElementById('toggle-translation');
const toggleReveal = document.getElementById('toggle-reveal');

/* State */
let index = 0;

function renderAyah() {
  const ayah = demoAyahs[index];
  surahMetaEl.textContent = ayah.surah;
  ayahNumberBinder.textContent = String(ayah.number);

  // Arabic words with hover tooltips
  arabicEl.innerHTML = ayah.arabic
    .map(({ w, t, m }, i) => `
      <span class="word" tabindex="0" data-idx="${i}" aria-label="${t} — ${m}">
        ${w}
        <span class="tooltip">
          <strong>${t}</strong>
          <span class="small">${m}</span>
        </span>
      </span>
    `)
    .join(' ');

  transliterationEl.textContent = ayah.transliteration;
  translationEl.textContent = ayah.translation;
}

function focusWord(idx) {
  document.querySelectorAll('.arabic .word').forEach((el, i) => {
    if (i === idx) el.classList.add('focus');
    else el.classList.remove('focus');
  });
}

function attachWordEvents() {
  arabicEl.addEventListener('mouseover', (e) => {
    const word = e.target.closest('.word');
    if (!word) return;
    focusWord(Number(word.dataset.idx));
  });
  arabicEl.addEventListener('focusin', (e) => {
    const word = e.target.closest('.word');
    if (!word) return;
    focusWord(Number(word.dataset.idx));
  });
  arabicEl.addEventListener('mouseleave', () => focusWord(-1));
  arabicEl.addEventListener('focusout', () => focusWord(-1));
}

function attachControlEvents() {
  btnPrev.addEventListener('click', () => {
    index = (index - 1 + demoAyahs.length) % demoAyahs.length;
    renderAyah();
  });
  btnNext.addEventListener('click', () => {
    index = (index + 1) % demoAyahs.length;
    renderAyah();
  });
  btnRandom.addEventListener('click', () => {
    const next = Math.floor(Math.random() * demoAyahs.length);
    index = next;
    renderAyah();
  });
}

function attachToggleEvents() {
  toggleTransliteration.addEventListener('change', () => {
    transliterationEl.style.display = toggleTransliteration.checked ? '' : 'none';
  });
  toggleTranslation.addEventListener('change', () => {
    translationEl.style.display = toggleTranslation.checked ? '' : 'none';
  });
  toggleReveal.addEventListener('change', () => {
    if (toggleReveal.checked) startReveal(); else stopReveal();
  });
}

/* Theme toggle */
function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light') document.documentElement.classList.add('light');
  toggleThemeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    toggleThemeBtn.setAttribute('aria-pressed', String(isLight));
  });
}

/* Reveal on scroll */
let observer;
function startReveal() {
  const toReveal = document.querySelectorAll('.reveal');
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    }
  }, { threshold: 0.12 });
  toReveal.forEach(el => observer.observe(el));
}
function stopReveal() {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  if (observer) observer.disconnect();
}

/* Stars canvas */
function initStars() {
  const canvas = document.getElementById('starsCanvas');
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, stars = [];

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    const count = Math.floor((width * height) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 0.9 + 0.2,
      a: Math.random() * 0.6 + 0.2,
      s: Math.random() * 0.4 + 0.1,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      star.a += (Math.random() - 0.5) * 0.08;
      star.a = Math.max(0.1, Math.min(0.8, star.a));
      ctx.globalAlpha = star.a;
      ctx.fillStyle = '#b7e1ff';
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(tick);
}

/* Init */
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderAyah();
  attachWordEvents();
  attachControlEvents();
  attachToggleEvents();
  initStars();
  startReveal();
});