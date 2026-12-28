// Sets the theme before the page is drawn, and runs the switch in the header.
// The choice is kept in this browser only. With no choice made, the theme
// follows the system setting, including when that setting changes.
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  function chosen() {
    try {
      var v = localStorage.getItem(KEY);
      return v === 'light' || v === 'dark' ? v : null;
    } catch (e) {
      return null;
    }
  }

  function apply() {
    root.setAttribute('data-theme', chosen() || (system.matches ? 'dark' : 'light'));
  }

  apply();
  system.addEventListener('change', apply);

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('[data-theme-switch]');
    if (!button) return;

    function describe() {
      var dark = root.getAttribute('data-theme') === 'dark';
      // The two labels are written on the button in the page's language.
      button.setAttribute('aria-label', button.getAttribute(dark ? 'data-to-light' : 'data-to-dark') || '');
      button.setAttribute('aria-pressed', String(dark));
    }

    button.hidden = false;
    describe();
    system.addEventListener('change', describe);
    button.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {
        // Private browsing can refuse storage. The switch still works for this page.
      }
      root.setAttribute('data-theme', next);
      describe();
    });
  });
})();
