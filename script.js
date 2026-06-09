/* ================================================================
   script.js — Minimal JavaScript
   · Mobile navigation toggle (hamburger menu)
   · Active nav-link highlighting based on scroll position
   ================================================================ */

/* ---- Mobile navigation toggle ---- */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

/* Close the mobile menu when any link is clicked */
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});


/* ---- Highlight active nav link on scroll ---- */
const sections   = document.querySelectorAll('section[id], header[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let currentId = '';

  sections.forEach(section => {
    /* Mark a section active when its top edge reaches 80px below viewport top */
    if (window.scrollY >= section.offsetTop - 80) {
      currentId = section.id;
    }
  });

  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav(); /* run once on page load */
