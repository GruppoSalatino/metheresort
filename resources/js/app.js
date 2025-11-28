import './bootstrap';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../css/app.css'; // CSS personalizzato principale
import '../css/Navbar.css';
import '../css/Hero.css';
import '../css/About.css';

// resources/js/app.js
document.addEventListener('DOMContentLoaded', function () {
  const mobile = document.getElementById('navbar-mobile');
  const openBtn = document.getElementById('hamburger-open');
  const closeBtn = document.getElementById('hamburger-close');
  const mobileVilletteToggle = document.getElementById('mobile-villette-toggle');
  const mobileVilletteMenu = document.getElementById('mobile-villette-menu');

  if (openBtn && mobile) {
    openBtn.addEventListener('click', () => {
      mobile.classList.add('show');
      mobile.setAttribute('aria-hidden', 'false');
    });
  }
  if (closeBtn && mobile) {
    closeBtn.addEventListener('click', () => {
      mobile.classList.remove('show');
      mobile.setAttribute('aria-hidden', 'true');
    });
  }

  if (mobileVilletteToggle && mobileVilletteMenu) {
    mobileVilletteToggle.addEventListener('click', () => {
      mobileVilletteMenu.classList.toggle('show');
    });
  }

  // Effetto scroll per cambiare classe header
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 50) header.classList.add('header-scrolled');
    else header.classList.remove('header-scrolled');
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();
});
