(function () {
  function selectAll(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function ready(callback) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback);
    } else {
      callback();
    }
  }

  ready(function () {
    selectAll('img').forEach(function (image) {
      image.addEventListener('error', function () {
        image.classList.add('image-missing');
      });
    });

    var navToggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.site-nav');
    if (navToggle && nav) {
      navToggle.addEventListener('click', function () {
        nav.classList.toggle('is-open');
      });
    }

    var form = document.querySelector('.quick-search');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var input = form.querySelector('input');
        var query = input ? input.value.trim() : '';
        var target = './search.html';
        if (query) {
          target += '?q=' + encodeURIComponent(query);
        }
        window.location.href = target;
      });
    }

    var slides = selectAll('.hero-slide');
    var dots = selectAll('.hero-dot');
    if (slides.length > 1 && dots.length === slides.length) {
      var index = 0;
      var activate = function (next) {
        slides[index].classList.remove('is-active');
        dots[index].classList.remove('is-active');
        index = next;
        slides[index].classList.add('is-active');
        dots[index].classList.add('is-active');
      };
      dots.forEach(function (dot, dotIndex) {
        dot.addEventListener('click', function () {
          activate(dotIndex);
        });
      });
      window.setInterval(function () {
        activate((index + 1) % slides.length);
      }, 5200);
    }

    var cards = selectAll('.movie-card');
    var searchInput = document.querySelector('.js-search-input');
    var regionSelect = document.querySelector('.js-region-filter');
    var typeSelect = document.querySelector('.js-type-filter');
    var yearSelect = document.querySelector('.js-year-filter');

    function normalize(value) {
      return (value || '').toString().toLowerCase().trim();
    }

    function applyFilters() {
      var query = normalize(searchInput && searchInput.value);
      var region = normalize(regionSelect && regionSelect.value);
      var type = normalize(typeSelect && typeSelect.value);
      var year = normalize(yearSelect && yearSelect.value);
      cards.forEach(function (card) {
        var text = normalize([
          card.getAttribute('data-title'),
          card.getAttribute('data-region'),
          card.getAttribute('data-type'),
          card.getAttribute('data-year'),
          card.getAttribute('data-genre'),
          card.getAttribute('data-tags')
        ].join(' '));
        var ok = true;
        if (query && text.indexOf(query) === -1) ok = false;
        if (region && normalize(card.getAttribute('data-region')) !== region) ok = false;
        if (type && normalize(card.getAttribute('data-type')) !== type) ok = false;
        if (year && normalize(card.getAttribute('data-year')) !== year) ok = false;
        card.classList.toggle('hidden-by-filter', !ok);
      });
    }

    var params = new URLSearchParams(window.location.search);
    if (searchInput && params.get('q')) {
      searchInput.value = params.get('q');
    }
    [searchInput, regionSelect, typeSelect, yearSelect].forEach(function (control) {
      if (control) {
        control.addEventListener('input', applyFilters);
        control.addEventListener('change', applyFilters);
      }
    });
    applyFilters();
  });
})();
