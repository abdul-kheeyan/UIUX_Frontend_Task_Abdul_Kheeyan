/* ==========================================================================
   DRONETV — shared interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Sticky header shadow on scroll ---- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.querySelector('.nav-toggle');
  var mobileNav = document.querySelector('.mobile-nav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Mark active nav link based on current page ---- */
  var current = (window.location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('is-active');
    }
  });

  /* ---- Scroll-reveal for [data-animate] elements ---- */
  var animated = document.querySelectorAll('[data-animate]');
  if (animated.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealing');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      animated.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- Animated stat counters ---- */
  var counters = document.querySelectorAll('[data-count-to]');
  if (counters.length && 'IntersectionObserver' in window) {
    var countIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count-to'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var duration = 1100;
        var start = null;
        el.textContent = '0' + suffix;
        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target).toLocaleString('en-IN') + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        countIo.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { countIo.observe(el); });
  }

  /* ---- Generic filter chips (Courses page) ---- */
  var filterRow = document.querySelector('[data-filter-row]');
  if (filterRow) {
    var chips = filterRow.querySelectorAll('.filter-chip');
    var items = document.querySelectorAll('[data-filter-item]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('is-active'); });
        chip.classList.add('is-active');
        var value = chip.getAttribute('data-filter');
        items.forEach(function (item) {
          var tags = (item.getAttribute('data-tags') || '').split(',');
          var show = value === 'all' || tags.indexOf(value) !== -1;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---- Login form: lightweight client validation + fake auth ---- */
  var loginForm = document.querySelector('#login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = loginForm.querySelector('#email');
      var password = loginForm.querySelector('#password');
      var valid = true;

      var emailField = email.closest('.field');
      var passField = password.closest('.field');
      emailField.classList.remove('has-error');
      passField.classList.remove('has-error');

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        emailField.classList.add('has-error');
        valid = false;
      }
      if (password.value.trim().length < 6) {
        passField.classList.add('has-error');
        valid = false;
      }

      if (!valid) return;

      var alertBox = document.querySelector('.form-alert');
      var submitBtn = loginForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Signing in…';
      submitBtn.disabled = true;

      if (alertBox) alertBox.classList.add('is-visible');

      setTimeout(function () {
        window.location.href = 'dashboard.html';
      }, 700);
    });
  }

  /* ---- Dashboard sidebar collapse ---- */
  var sidebarToggle = document.querySelector('.sidebar-toggle');
  var sidebar = document.querySelector('.dash-sidebar');
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function () {
      sidebar.classList.toggle('is-collapsed');
    });
  }

  /* ---- Dashboard sidebar section switching ---- */
  var dashLinks = document.querySelectorAll('[data-dash-target]');
  var dashSections = document.querySelectorAll('[data-dash-section]');
  if (dashLinks.length && dashSections.length) {
    dashLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = link.getAttribute('data-dash-target');
        dashLinks.forEach(function (l) { l.classList.remove('is-active'); });
        link.classList.add('is-active');
        dashSections.forEach(function (sec) {
          sec.style.display = sec.getAttribute('data-dash-section') === target ? '' : 'none';
        });
        var titleEl = document.querySelector('[data-dash-title]');
        if (titleEl) titleEl.textContent = link.getAttribute('data-dash-label') || 'Overview';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ---- Newsletter form (footer) — prevents real submit, shows confirmation ---- */
  document.querySelectorAll('.newsletter').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button');
      var original = btn.textContent;
      btn.textContent = 'Subscribed';
      btn.disabled = true;
      setTimeout(function () { btn.textContent = original; btn.disabled = false; form.reset(); }, 2200);
    });
  });

});
