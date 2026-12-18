// Shared behavior for every page: the light/dark theme toggle.
// The saved choice lives in localStorage; the inline snippet in each <head>
// applies it before the page paints so there is no flash of the wrong theme.
(function () {
    var root = document.documentElement;

    function save(theme) {
        try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked: theme just won't persist */ }
    }

    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            btn.setAttribute('aria-pressed', String(next === 'dark'));
            save(next);
            window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
        });
        btn.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
    });
})();
