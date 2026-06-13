(function() {
    var toggle = document.querySelector('[data-mobile-toggle]');
    var mobileNav = document.querySelector('[data-mobile-nav]');

    if (toggle && mobileNav) {
        toggle.addEventListener('click', function() {
            mobileNav.classList.toggle('is-open');
        });
    }

    var slides = Array.prototype.slice.call(document.querySelectorAll('[data-hero-slide]'));
    var dots = Array.prototype.slice.call(document.querySelectorAll('[data-hero-dot]'));
    var active = 0;

    function showSlide(index) {
        if (!slides.length) {
            return;
        }

        active = (index + slides.length) % slides.length;

        slides.forEach(function(slide, slideIndex) {
            slide.classList.toggle('is-active', slideIndex === active);
        });

        dots.forEach(function(dot, dotIndex) {
            dot.classList.toggle('is-active', dotIndex === active);
        });
    }

    dots.forEach(function(dot, index) {
        dot.addEventListener('click', function() {
            showSlide(index);
        });
    });

    if (slides.length > 1) {
        setInterval(function() {
            showSlide(active + 1);
        }, 5200);
    }

    document.querySelectorAll('[data-card-filter]').forEach(function(input) {
        var selector = input.getAttribute('data-card-filter');
        var cards = Array.prototype.slice.call(document.querySelectorAll(selector));

        input.addEventListener('input', function() {
            var value = input.value.trim().toLowerCase();

            cards.forEach(function(card) {
                var haystack = (card.getAttribute('data-search') || '').toLowerCase();
                card.hidden = value && haystack.indexOf(value) === -1;
            });
        });
    });

    var searchBox = document.querySelector('[data-global-search]');
    var searchResults = document.querySelector('[data-search-results]');

    if (searchBox && searchResults && window.MOVIES) {
        function renderResults(items) {
            if (!items.length) {
                searchResults.innerHTML = '<div class="empty-state">没有找到匹配的影视内容</div>';
                return;
            }

            searchResults.innerHTML = items.slice(0, 80).map(function(item) {
                return '<a class="search-result" href="' + item.url + '">' +
                    '<img src="' + item.image + '" alt="' + item.title + '" loading="lazy">' +
                    '<div>' +
                    '<h3>' + item.title + '</h3>' +
                    '<p>' + item.desc + '</p>' +
                    '<div class="meta-row"><span>' + item.year + '</span><span>' + item.region + '</span><span>' + item.type + '</span><span>' + item.genre + '</span></div>' +
                    '</div>' +
                    '</a>';
            }).join('');
        }

        function runSearch() {
            var value = searchBox.value.trim().toLowerCase();
            var items = window.MOVIES;

            if (value) {
                items = window.MOVIES.filter(function(item) {
                    return item.keywords.indexOf(value) !== -1;
                });
            }

            renderResults(items);
        }

        searchBox.addEventListener('input', runSearch);
        runSearch();
    }
})();
