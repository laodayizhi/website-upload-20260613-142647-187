(function() {
    var players = Array.prototype.slice.call(document.querySelectorAll('[data-player]'));

    players.forEach(function(player) {
        var video = player.querySelector('video');
        var button = player.querySelector('[data-play-button]');
        var cover = player.querySelector('[data-player-cover]');
        var source = player.getAttribute('data-src');
        var hlsInstance = null;

        function prepare() {
            if (!video || !source || video.getAttribute('data-ready') === 'true') {
                return;
            }

            if (video.canPlayType('application/vnd.apple.mpegurl')) {
                video.src = source;
            } else if (window.Hls && window.Hls.isSupported()) {
                hlsInstance = new window.Hls();
                hlsInstance.loadSource(source);
                hlsInstance.attachMedia(video);
            } else {
                video.src = source;
            }

            video.setAttribute('data-ready', 'true');
        }

        function start() {
            prepare();
            player.classList.add('is-playing');

            if (video) {
                video.play().catch(function() {});
            }
        }

        if (button) {
            button.addEventListener('click', start);
        }

        if (cover) {
            cover.addEventListener('click', start);
        }

        if (video) {
            video.addEventListener('click', function() {
                if (video.getAttribute('data-ready') !== 'true') {
                    start();
                }
            });
        }

        window.addEventListener('beforeunload', function() {
            if (hlsInstance) {
                hlsInstance.destroy();
            }
        });
    });
})();
