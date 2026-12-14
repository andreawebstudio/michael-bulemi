/* Michael Bulemì — Mental & Fitness Coach · interazioni */
(function () {
  'use strict';

  var INSTAGRAM_URL = 'https://www.instagram.com/mike_mental.fitness.coach/';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Anno nel footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header: bordo allo scroll ---------- */
  var header = document.getElementById('site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    var chi = document.getElementById('chi-sono');
    if (chi && chi.getBoundingClientRect().top > window.innerHeight * 0.5) {
      document.querySelectorAll('.main-nav a.is-active').forEach(function (a) {
        a.classList.remove('is-active');
        a.removeAttribute('aria-current');
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');
  var mqDesktop = window.matchMedia('(min-width: 1024px)');

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    nav.classList.toggle('is-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    var onMq = function () { if (mqDesktop.matches) setMenu(false); };
    if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', onMq);
    else if (mqDesktop.addListener) mqDesktop.addListener(onMq);
  }

  /* ---------- Voce di menu attiva ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]:not(.btn)'));
  var sectionIds = navLinks.map(function (a) { return a.getAttribute('href').slice(1); });
  if ('IntersectionObserver' in window && navLinks.length) {
    var activeObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) activeObs.observe(el);
    });
  }

  /* ---------- Animazioni di comparsa ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { revealObs.observe(el); });
  }
  // Se si arriva tramite ancora, mostra subito il contenuto di destinazione
  window.addEventListener('hashchange', function () {
    var t = location.hash && document.getElementById(location.hash.slice(1));
    if (t) t.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    if (t && t.classList.contains('reveal')) t.classList.add('is-visible');
  });

  /* ---------- FAQ accordion ---------- */
  var triggers = Array.prototype.slice.call(document.querySelectorAll('.acc-trigger'));
  triggers.forEach(function (btn, i) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var item = btn.closest('.acc-item');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      if (panel) panel.classList.toggle('is-open', open);
      if (item) item.classList.toggle('is-open', open);
    });
    btn.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown') next = triggers[(i + 1) % triggers.length];
      else if (e.key === 'ArrowUp') next = triggers[(i - 1 + triggers.length) % triggers.length];
      else if (e.key === 'Home') next = triggers[0];
      else if (e.key === 'End') next = triggers[triggers.length - 1];
      if (next) { e.preventDefault(); next.focus(); }
    });
  });

  /* ---------- Servizi: "Scopri di più" ---------- */
  document.querySelectorAll('.more-toggle').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var label = btn.querySelector('.more-label');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      if (panel) panel.classList.toggle('is-open', open);
      if (label) label.textContent = open ? 'Mostra meno' : 'Scopri di più';
    });
  });

  /* Card dei servizi della stessa altezza da chiuse: uniforma l'altezza delle descrizioni */
  (function () {
    var descs = Array.prototype.slice.call(document.querySelectorAll('.service-desc'));
    var heads = Array.prototype.slice.call(document.querySelectorAll('.service-body'));
    if (!descs.length) return;
    function equalize() {
      descs.forEach(function (d) { d.style.minHeight = ''; });
      heads.forEach(function (h) { h.style.minHeight = ''; });
      var max = 0;
      descs.forEach(function (d) { max = Math.max(max, d.getBoundingClientRect().height); });
      descs.forEach(function (d) { d.style.minHeight = Math.ceil(max) + 'px'; });
    }
    equalize();
    window.addEventListener('resize', equalize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(equalize);
  })();

  /* ---------- Come funziona: timeline animata allo scroll ---------- */
  (function () {
    var wrap = document.getElementById('timeline-wrap');
    if (!wrap) return;
    var track = wrap.querySelector('.timeline-track');
    var steps = Array.prototype.slice.call(wrap.querySelectorAll('.step'));
    var dots = steps.map(function (s) { return s.querySelector('.step-dot'); });
    var mqVertical = window.matchMedia('(max-width: 1023px)');
    var n = steps.length;
    var ticking = false;

    function layout() {
      var w = wrap.getBoundingClientRect();
      var first = dots[0].getBoundingClientRect();
      var last = dots[n - 1].getBoundingClientRect();
      var vertical = mqVertical.matches;
      wrap.classList.toggle('is-vertical', vertical);
      if (vertical) {
        track.style.left = (first.left - w.left + first.width / 2 - 0.75) + 'px';
        track.style.top = (first.top - w.top + first.height / 2) + 'px';
        track.style.width = '1.5px';
        track.style.height = (last.top - first.top) + 'px';
      } else {
        track.style.left = (first.left - w.left + first.width / 2) + 'px';
        track.style.top = (first.top - w.top + first.height / 2 - 0.75) + 'px';
        track.style.width = (last.left - first.left) + 'px';
        track.style.height = '1.5px';
      }
      wrap.classList.add('is-ready');
    }

    function update() {
      ticking = false;
      var vh = window.innerHeight;
      var p;
      if (reduceMotion) {
        p = 1;
      } else if (mqVertical.matches) {
        var f = dots[0].getBoundingClientRect();
        var l = dots[n - 1].getBoundingClientRect();
        var span = (l.top - f.top) || 1;
        p = (vh * 0.65 - (f.top + f.height / 2)) / span;
      } else {
        var r = wrap.getBoundingClientRect();
        p = (vh * 0.85 - r.top) / (vh * 0.45);
      }
      p = Math.max(0, Math.min(1, p));
      wrap.style.setProperty('--progress', p.toFixed(3));
      var current = -1;
      steps.forEach(function (s, i) {
        var active = i === 0 ? p > 0 : p >= (i / (n - 1)) - 0.001;
        s.classList.toggle('is-active', active);
        if (active) current = i;
      });
      steps.forEach(function (s, i) { s.classList.toggle('is-current', i === current); });
    }

    function onScrollTimeline() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }

    layout();
    update();
    window.addEventListener('scroll', onScrollTimeline, { passive: true });
    window.addEventListener('resize', function () { layout(); update(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); update(); });
  })();

  /* ---------- Form contatti ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var statusBox = document.getElementById('form-status');
  var submitBtn = document.getElementById('f-submit');
  var submitLabel = submitBtn ? submitBtn.textContent : '';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^[+()\d\s.-]{6,20}$/;

  var rules = {
    'f-name': function (v) {
      if (!v.trim()) return 'Inserisci il tuo nome e cognome.';
      if (v.trim().length < 3) return 'Il nome inserito è troppo breve.';
      return '';
    },
    'f-email': function (v) {
      if (!v.trim()) return 'Inserisci il tuo indirizzo email.';
      if (!EMAIL_RE.test(v.trim())) return 'Inserisci un indirizzo email valido (es. nome@dominio.it).';
      return '';
    },
    'f-phone': function (v) {
      if (v.trim() && !PHONE_RE.test(v.trim())) return 'Inserisci un numero di telefono valido oppure lascia il campo vuoto.';
      return '';
    },
    'f-path': function (v) { return v ? '' : 'Seleziona il percorso che ti interessa.'; },
    'f-msg': function (v) {
      if (!v.trim()) return 'Scrivi un breve messaggio.';
      if (v.trim().length < 10) return 'Il messaggio è troppo breve: raccontami qualcosa in più.';
      return '';
    },
    'f-privacy': function (v, el) { return el.checked ? '' : 'Per procedere è necessario prendere visione dell\'informativa privacy.'; }
  };

  function validateField(id) {
    var el = document.getElementById(id);
    var err = document.getElementById(id + '-err');
    var msg = rules[id](el.value, el);
    el.classList.toggle('is-invalid', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg;
    return !msg;
  }

  Object.keys(rules).forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var evt = (el.type === 'checkbox' || el.tagName === 'SELECT') ? 'change' : 'blur';
    el.addEventListener(evt, function () { validateField(id); });
    el.addEventListener('input', function () {
      if (el.getAttribute('aria-invalid') === 'true') validateField(id);
    });
  });

  function showStatus(html, isError) {
    statusBox.innerHTML = '<div class="msg' + (isError ? ' msg--error' : '') + '">' + html + '</div>';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    statusBox.innerHTML = '';

    var firstInvalid = null;
    Object.keys(rules).forEach(function (id) {
      if (!validateField(id) && !firstInvalid) firstInvalid = document.getElementById(id);
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var endpoint = (form.getAttribute('data-endpoint') || '').trim();

    // Nessuna destinazione configurata: non simulare l'invio, indirizza a Instagram Direct.
    if (!endpoint) {
      showStatus(
        'Il modulo online è in fase di attivazione e la richiesta <strong>non è stata inviata</strong>. ' +
        'Per fissare ora la tua consulenza di coaching, <a href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener">scrivimi su Instagram</a>.',
        true
      );
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Invio in corso…';

    fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        Object.keys(rules).forEach(function (id) {
          var el = document.getElementById(id);
          el.classList.remove('is-invalid');
          el.removeAttribute('aria-invalid');
        });
        showStatus('Grazie, la tua richiesta è stata inviata correttamente. Ti risponderò il prima possibile per organizzare la tua consulenza.', false);
      })
      .catch(function () {
        showStatus(
          'Non è stato possibile inviare la richiesta. Riprova tra qualche istante oppure ' +
          '<a href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener">scrivimi su Instagram</a>.',
          true
        );
      })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = submitLabel;
      });
  });
})();
