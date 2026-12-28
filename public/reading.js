// Reading position on an article page. The page is complete without it: the
// line at the top of the window stays empty and the contents are plain links.
//
//   [data-article]        the text
//   [data-progress]       the line at the top: full once the end of the text is on screen
//   [data-section]        a link in the contents: "data-read" from the moment its
//                         section is reached, "aria-current" while it is being read
//   [data-contents-bar]   the contents on a narrow screen, and in it
//   [data-contents-now]   the name of the section being read
(function () {
  var text = document.querySelector('[data-article]');
  if (!text) return;
  var line = document.querySelector('[data-progress]');
  var bar = document.querySelector('[data-contents-bar]');
  var now = document.querySelector('[data-contents-now]');
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-section]'));
  // The two lists name the same sections, so each is looked up once.
  var sections = [];
  links.forEach(function (a) {
    var heading = document.getElementById(a.dataset.section);
    if (heading && sections.indexOf(heading) < 0) sections.push(heading);
  });
  var current;

  function mark(at) {
    if (at === current) return;
    current = at;
    links.forEach(function (a) {
      var i = sections.indexOf(document.getElementById(a.dataset.section));
      a.toggleAttribute('data-read', i <= at);
      if (i === at) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    if (now) now.textContent = at < 0 ? now.dataset.start : sections[at].textContent;
  }

  function update() {
    waiting = false;
    var height = window.innerHeight;
    var scrolled = Math.max(0, window.scrollY);
    var end = text.getBoundingClientRect().bottom;
    var way = end + scrolled - height;
    if (line) line.style.scale = (way > 0 ? Math.min(1, scrolled / way) : 1) + ' 1';

    // A section is reached when its heading passes a line a quarter down the
    // screen. On a tall screen the last headings cannot scroll that far up, so
    // the line is where the text ends once the page is scrolled to the bottom.
    var left = document.documentElement.scrollHeight - height - scrolled;
    var reach = Math.max(height / 4, end - left);
    var at = -1;
    sections.forEach(function (s, i) {
      if (s.getBoundingClientRect().top <= reach) at = i;
    });
    mark(at);
  }

  var waiting = false;
  function soon() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll', soon, { passive: true });
  window.addEventListener('resize', soon);
  // Pictures and fonts that arrive late, and larger text, change the length.
  if ('ResizeObserver' in window) new ResizeObserver(soon).observe(text);
  update();

  if (!bar) return;
  bar.addEventListener('click', function (e) {
    if (e.target.closest('[data-section]')) bar.open = false;
  });
  document.addEventListener('click', function (e) {
    if (!bar.contains(e.target)) bar.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !bar.open) return;
    bar.open = false;
    bar.querySelector('summary').focus();
  });
})();
