// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Nav scroll-spy
const navLinks = Array.from(document.querySelectorAll('.section-nav a'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

// Account for wrapped links, font loading and zoom.
const sectionNav = document.querySelector('.section-nav');
function updateNavOffset() {
  const top = parseFloat(getComputedStyle(sectionNav).top);
  const height = sectionNav.offsetHeight + top;
  const sticky = height < window.innerHeight * 0.35;
  sectionNav.style.setProperty('--nav-position', sticky ? 'sticky' : 'static');
  document.documentElement.style.scrollPaddingTop = (sticky ? height + 16 : 16) + 'px';
}
updateNavOffset();
window.addEventListener('resize', updateNavOffset);
if ('ResizeObserver' in window) {
  new ResizeObserver(updateNavOffset).observe(sectionNav);
}

// Scroll progress bar, nav shadow, and back-to-top visibility
// (single rAF-throttled handler)
const progressBar = document.querySelector('.scroll-progress');
const toTop = document.querySelector('.to-top');
let scrollTicking = false;

function onScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  if (progressBar) {
    const progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;
    progressBar.style.setProperty('--progress', progress.toFixed(4));
  }
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  let current = -1;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= offset + 1) current = index;
  });
  if (scrollTop >= maxScroll - 1) current = sections.length - 1;
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });

  if (sectionNav) {
    sectionNav.classList.toggle('is-scrolled', scrollTop > 40);
  }
  if (toTop) {
    toTop.classList.toggle('is-visible', scrollTop > window.innerHeight * 0.8);
  }
  scrollTicking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true }
);
onScroll();
