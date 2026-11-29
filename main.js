/* Kruthin Raj — portfolio interactions */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── current year ───────────────────────────────────── */
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ── full-screen menu ───────────────────────────────── */
  var toggle = document.getElementById('navtoggle');
  var menu = document.getElementById('menu');
  var label = toggle && toggle.querySelector('.navtoggle-txt');

  function setMenu(open) {
    document.documentElement.classList.toggle('nav-open', open);
    document.body.classList.toggle('locked', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? label.dataset.open : label.dataset.closed;
    if (open) {
      menu.hidden = false;
    } else {
      // keep it in the DOM until the clip-path transition finishes
      setTimeout(function () {
        if (!document.documentElement.classList.contains('nav-open')) menu.hidden = true;
      }, 620);
    }
  }

  if (toggle && menu) {
    menu.hidden = false; // CSS handles visibility; this keeps anchors focusable-after-open
    menu.hidden = true;
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ── scroll progress ────────────────────────────────── */
  var bar = document.getElementById('progress-bar');
  if (bar) {
    var ticking = false;
    var paint = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(paint); }
    }, { passive: true });
    paint();
  }

  /* ── reveal on scroll ───────────────────────────────── */
  var targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduced) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ── invert the top bar over the dark contact band ──── */
  // #contact and .foot are both dark and run to the end of the document,
  // so one threshold covers them: is the bar's centre line past the band's top?
  var topbar = document.querySelector('.topbar');
  var darkStart = document.getElementById('contact');
  if (topbar && darkStart) {
    var barTicking = false;
    var syncBar = function () {
      barTicking = false;
      var top = darkStart.getBoundingClientRect().top;
      topbar.classList.toggle('on-dark', top <= topbar.offsetHeight / 2);
    };
    window.addEventListener('scroll', function () {
      if (!barTicking) { barTicking = true; requestAnimationFrame(syncBar); }
    }, { passive: true });
    window.addEventListener('resize', syncBar, { passive: true });
    syncBar();
  }

  /* ── portrait fades out as you leave the hero ───────── */
  var portrait = document.querySelector('.hero-art picture');
  if (portrait) {
    var pTicking = false;
    var fadePortrait = function () {
      pTicking = false;
      // fully gone by the time two thirds of a screen has scrolled past
      var t = Math.min(1, window.scrollY / (window.innerHeight * 0.66));
      portrait.style.opacity = (1 - t).toFixed(3);
    };
    window.addEventListener('scroll', function () {
      if (!pTicking) { pTicking = true; requestAnimationFrame(fadePortrait); }
    }, { passive: true });
    fadePortrait();
  }

})();
