// Scroll motion. Loaded in the head so the starting states apply before the
// page is drawn. It only ever adds and removes classes; the movement itself is
// in the stylesheet, and stays off for visitors who ask for less motion.
//
//   html.settled      the page has loaded, so links within it may scroll smoothly
//   html.motion       this script runs, so parts may wait out of sight
//   [data-reveal]     gets "is-in" the first time it scrolls into view
//   .jz-tower         a building: gets "is-in" the same way, and goes up
//   [data-story]      steps ([data-step]) that raise buildings ([data-plot])
//                     in a figure ([data-pin]) as each step is reached
//   .jz-live          the looping drawing: gets "is-away" while off screen
(function () {
  // Not sooner: the jump to the part named in the address would scroll as well.
  window.addEventListener('load', function () {
    setTimeout(function () {
      document.documentElement.classList.add('settled');
    }, 100);
  });

  // A link from another page to a part of this one opens on that part. The
  // browser may draw the page once before it jumps there, which would show the
  // top for a moment, so the jump is made just before that first drawing.
  // Going back and reloading keep the place the visitor had.
  window.addEventListener('pagereveal', function () {
    var visit = performance.getEntriesByType('navigation')[0];
    if (!location.hash || document.documentElement.classList.contains('settled')) return;
    if (!visit || visit.type !== 'navigate') return;
    var part = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (part) part.scrollIntoView();
  });

  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('motion');

  // Parts that arrive together follow each other, in page order.
  function show(el, place, gap) {
    setTimeout(function () {
      el.classList.add('is-in');
      el.querySelectorAll('.jz-tower').forEach(function (t) {
        t.classList.add('is-in');
      });
    }, Math.min(place * gap, 700));
  }

  function arrivals() {
    var seen = new IntersectionObserver(
      function (entries) {
        var place = 0;
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          seen.unobserve(e.target);
          show(e.target, place++, 90);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.01 },
    );
    document.querySelectorAll('[data-reveal], .jz-tower').forEach(function (el) {
      if (!el.closest('[data-story]')) seen.observe(el);
    });
  }

  // A step is reached when its top passes a line 60% down the screen, which is
  // also where the stylesheet keeps the tip of the blue line. While the figure
  // is pinned beside the steps, step n raises building n. When it is not (small
  // screens), the buildings go up in turn as the figure itself comes into view.
  function story(el) {
    var steps = Array.prototype.slice.call(el.querySelectorAll('[data-step]'));
    var plots = Array.prototype.slice.call(el.querySelectorAll('[data-plot]'));
    var figure = el.querySelector('[data-pin]');
    var reached = 0;

    function pinned() {
      return !!figure && getComputedStyle(figure).position === 'sticky';
    }
    function update() {
      var place = 0;
      plots.forEach(function (p, i) {
        if (p.jzShown || !p.jzVisible) return;
        if (pinned() && i >= reached) return;
        p.jzShown = true;
        show(p, place++, 300);
      });
    }

    var stepSeen = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting && e.boundingClientRect.top >= 0) return;
          stepSeen.unobserve(e.target);
          reached = Math.max(reached, steps.indexOf(e.target) + 1);
        });
        steps.slice(0, reached).forEach(function (s) {
          s.classList.add('is-in');
        });
        update();
      },
      { rootMargin: '0px 0px -40% 0px' },
    );
    steps.forEach(function (s) {
      stepSeen.observe(s);
    });

    var plotSeen = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          plotSeen.unobserve(e.target);
          e.target.jzVisible = true;
        });
        update();
      },
      { threshold: 0.2 },
    );
    plots.forEach(function (p) {
      plotSeen.observe(p);
    });
  }

  function loops() {
    var away = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.classList.toggle('is-away', !e.isIntersecting);
      });
    });
    document.querySelectorAll('.jz-live').forEach(function (el) {
      away.observe(el);
    });
  }

  function start() {
    arrivals();
    document.querySelectorAll('[data-story]').forEach(story);
    loops();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
