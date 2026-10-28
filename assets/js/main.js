/*! jihwan020.github.io | main.js: marks the section you are reading in the menu */
(function () {
  'use strict';

  var nav = document.querySelector('.nav');
  var list = document.querySelector('.nav-list');
  if (!nav || !list) return;

  var links = Array.prototype.slice.call(list.querySelectorAll('a[href^="#"]'));
  var sections = links.map(function (a) {
    return document.getElementById(a.getAttribute('href').slice(1));
  });
  var current = -2;
  var ticking = false;

  // On phones the menu scrolls sideways; keep the marked item in view.
  function reveal(link) {
    var left = link.offsetLeft - list.offsetLeft;
    var right = left + link.offsetWidth;
    if (left < list.scrollLeft) {
      list.scrollLeft = left;
    } else if (right > list.scrollLeft + list.clientWidth) {
      list.scrollLeft = right - list.clientWidth;
    }
  }

  function update() {
    ticking = false;
    var line = nav.offsetHeight + window.innerHeight * 0.3;
    var active = -1;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].getBoundingClientRect().top <= line) active = i;
    }
    // The last sections are short, so the bottom of the page counts as the last one.
    var doc = document.documentElement;
    if (active !== -1 && window.innerHeight + window.pageYOffset >= doc.scrollHeight - 2) {
      active = sections.length - 1;
    }
    if (active === current) return;
    current = active;
    if (active === -1) list.scrollLeft = 0;
    links.forEach(function (a, i) {
      if (i === active) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'location');
        reveal(a);
      } else {
        a.classList.remove('is-active');
        a.removeAttribute('aria-current');
      }
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
