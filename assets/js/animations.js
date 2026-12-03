(function() {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  const compactLayout = window.matchMedia('(max-width: 700px)');

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'Close' : 'Menu';
  }

  function updateLayout() {
    menuButton.hidden = !compactLayout.matches;
    setMenu(false);
  }

  updateLayout();
  compactLayout.addEventListener('change', updateLayout);
  menuButton.addEventListener('click', function() {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function(event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  // Mark the current chapter as it crosses the sticky navigation.
  const chapterLinks = nav.querySelectorAll('a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        const link = nav.querySelector('a[href="#' + entry.target.id + '"]');
        if (entry.isIntersecting) {
          chapterLinks.forEach(function(item) { item.removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-12% 0px -68% 0px' });
    chapterLinks.forEach(function(link) {
      observer.observe(document.querySelector(link.hash));
    });
  }

  const controls = document.querySelector('.gallery-controls');
  const buttons = controls.querySelectorAll('button');
  function selectSlide(index) {
    buttons.forEach(function(button, position) {
      const selected = position === index;
      button.setAttribute('aria-pressed', String(selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    });
  }

  buttons.forEach(function(button, index) {
    button.addEventListener('click', function() { selectSlide(index); });
  });
  selectSlide(0);
  controls.hidden = false;

  // Attribute names and labels match the existing Analytics events.
  document.addEventListener('click', function(event) {
    const link = event.target.closest('a[data-event]');
    if (!link || typeof window.gtag !== 'function') return;
    window.gtag('event', link.dataset.event, {
      event_category: link.dataset.event === 'resume_download' ? 'engagement' : 'social',
      event_label: link.dataset.label
    });
  });
})();
