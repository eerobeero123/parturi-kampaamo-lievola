// HAMBURGER MENU TOGGLE
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  // Simple span animation to cross
  const spans = hamburger.querySelectorAll('span');
  spans.forEach((span, idx) => {
    if (navLinks.classList.contains('active')) {
      if (idx === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
      if (idx === 1) span.style.opacity = '0';
      if (idx === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
      spans.forEach(s => {
        s.style.transform = 'none';
        s.style.opacity = '1';
      });
    }
  });
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Optionally close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      // reset hamburger spans
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(s => {
        s.style.transform = 'none';
        s.style.opacity = '1';
      });
    }
  });
});