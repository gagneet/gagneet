/* Loaded in <head>, before the page is drawn, so the right theme shows at once.
   Files in src/ are cached for a year: after a change, rename to overview-2.js in every page. */
(function () {
    var root = document.documentElement, stored = null;
    try { stored = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
    if ((stored || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark') root.setAttribute('data-theme', 'dark');
    document.addEventListener('DOMContentLoaded', function () {
        document.getElementById('theme-toggle').addEventListener('click', function () {
            var dark = root.getAttribute('data-theme') === 'dark';
            if (dark) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', 'dark');
            try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch (e) { /* storage blocked */ }
        });
    });
})();
