const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const progressBar = document.querySelector('.page-progress span');
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

document.querySelectorAll('[data-delay]').forEach((element) => {
  element.style.setProperty('--delay', `${element.dataset.delay}ms`);
});

const wordmark = document.querySelector('[data-wordmark]');
if (wordmark) {
  const wordmarkLinks = [...wordmark.querySelectorAll('[data-member]')];
  const wordmarkName = wordmark.querySelector('.wordmark-name');

  const selectMember = (selectedLink) => {
    wordmarkLinks.forEach((link) => {
      const isSelected = link === selectedLink;
      link.classList.toggle('active', isSelected);
      if (isSelected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    wordmarkName.textContent = selectedLink.dataset.member;
  };

  const clearMember = () => {
    wordmarkLinks.forEach((link) => {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    });
    wordmarkName.textContent = '';
  };

  wordmarkLinks.forEach((link) => {
    link.addEventListener('pointerenter', () => selectMember(link));
    link.addEventListener('focus', () => selectMember(link));
    link.addEventListener('click', () => selectMember(link));
  });

  wordmark.addEventListener('pointerleave', clearMember);
  wordmark.addEventListener('focusout', () => {
    window.setTimeout(() => {
      if (!wordmark.contains(document.activeElement)) clearMember();
    }, 0);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));

// İçerik, görünürlük gözlemcisi desteklenmese veya gecikse bile erişilebilir kalır.
window.setTimeout(() => {
  document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'));
}, 900);

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  menuButton.querySelector('.sr-only').textContent = open ? 'Menüyü kapat' : 'Menüyü aç';
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

const sections = [...document.querySelectorAll('main section[id]')];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: '-30% 0px -60% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.transform = `scaleX(${progress})`;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

if (window.location.hash) {
  window.setTimeout(() => {
    const target = document.querySelector(window.location.hash);
    if (target) target.scrollIntoView({ block: 'start' });
  }, 120);
}

document.querySelector('[data-year]').textContent = new Date().getFullYear();
