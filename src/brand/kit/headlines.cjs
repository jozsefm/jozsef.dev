/* Draws a headline as highlighted words, office buildings and the links between them.
   No dependencies. Works in the browser and in Node. */
(function (root) {
  var W500 = {"243":"  ","228":"!¡","361":"\"[]","515":"#×","643":"$","810":"%","649":"&","186":"'","290":"()","427":"*","562":"+","213":",.·","418":"-","494":"/","673":"0","406":"1","630":"2","625":"3","629":"4","641":"5","604":"6","531":"7","624":"8","606":"9","302":":;","546":"<>","544":"=","570":"?«¿","925":"@","689":"AÀÁÂÃÄĀĂĄ","688":"BVď","713":"CGÇĆĈĊČĜĞĠĢ","701":"DÐĎĐ","609":"EkÈÉÊËĒĖĘĚķ","595":"F","716":"HĤĦ","280":"IÌÍÎÏĨĪĮİ","607":"JgxĝğġģĴ","656":"KĶ","583":"LĹĻĽŁ","890":"M","745":"NQÑŃŅŇŊ","751":"O¼ÒÓÔÕÖØŌŐ","657":"P","680":"RŔŖŘ","654":"SŚŜŞŠ","568":"T§ŢŤŦ","694":"UÙÚÛÜŨŪŬŮŰŲ","968":"WŴ","633":"X","594":"Y¥ÝŶŸ","561":"ZŹŻŽ","470":"\\","438":"^","558":"_","258":"`´","565":"aàáâãäåāăą","608":"bdpqđ","563":"c¢çćĉċč","576":"e»èéêëēėęě","412":"f°","591":"hnñĥħńņňŋ","256":"iìíîïĩīįı","284":"jĵ","282":"lĺļł","885":"m","588":"oðòóôõöøōő","394":"rŕŗř","537":"sśŝşš","410":"tţŧ","586":"uµùúûüũūŭůűų","560":"v","829":"wŵ","553":"yýÿŷ","552":"zźżž","395":"{}„","274":"|¦","523":"~","623":"£","627":"¤Þ","377":"¨","826":"©","411":"ª","504":"¬","640":"®","362":"¯","542":"±","356":"²","344":"³","618":"¶","321":"¸","255":"¹","428":"º","815":"½","804":"¾","691":"Å","995":"Æ","610":"ß","932":"æ","548":"÷","605":"þ","869":"Ĳ","524":"ĳ","342":"ľ","1099":"Œ","971":"œ","416":"ť","592":"–","908":"—","218":"‘’","399":"“”","612":"…"};
  var adv = {}; Object.keys(W500).forEach(function (w) { Array.from(W500[w]).forEach(function (c) { adv[c] = +w; }); });
  var TRACK = -0.04, PAD = 0.2, GAP = 0.082;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var len = function (t) { return Array.from(String(t)).length; };
  var r = function (v) { return Math.round(v * 10) / 10; };
  var textWidth = function (t) { return Array.from(t).reduce(function (s, c) { return s + (adv[c] || 640) / 1000 + TRACK; }, -TRACK); };
  var bare = function (w) { return w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''); };
  var norm = function (w) { return bare(w).toLocaleLowerCase('en'); };

  // focus: one to three words from the title, strongest first
  function plan(title, focus) {
    var words = String(title).trim().split(/\s+/).filter(Boolean), level = words.map(function () { return 0; });
    if (!Array.isArray(focus) || focus.length < 1 || focus.length > 3) throw new Error('focus needs one to three words');
    focus.forEach(function (f, i) {
      var k = -1;
      words.forEach(function (w, n) { if (k < 0 && !level[n] && norm(w) && norm(w) === norm(String(f))) k = n; });
      if (k < 0) throw new Error('focus word "' + f + '" is not in the title "' + title + '"');
      level[k] = 3 - i;
    });
    return { words: words, level: level };
  }

  // fixed colors for images, and the same colors as tokens for pages, so a dark theme can change them
  var LIGHT = { paper: '#FFFFFF', ink: '#10131A', muted: '#4E5566', blue: '#1F3DFF', onBlue: '#FFFFFF', pale: '#DCE3FF', soft: '#A9B6EE', light: '#6F86FF', word: '#EEF1F8', edge: '#7A8398', hair: '#C9CFDC' };
  var TOKEN = { paper: 'paper', ink: 'ink', muted: 'ink-muted', blue: 'blue', onBlue: 'on-blue', pale: 'blue-pale', soft: 'blue-soft', light: 'blue-light', word: 'word', edge: 'edge', hair: 'hairline' };
  var VARS = {}; Object.keys(LIGHT).forEach(function (k) { VARS[k] = 'var(--' + TOKEN[k] + ', ' + LIGHT[k] + ')'; });

  // A building is one process. Bottom floor first: who does the step (a = AI, p = a person),
  // the time it takes before, and after. The numbers are illustrative.
  var FLOORS = [['p', 30, 30], ['a', 74, 20], ['a', 96, 26], ['p', 46, 46], ['p', 30, 30], ['a', 54, 16]];
  var BEFORE = FLOORS.reduce(function (s, f) { return s + f[1]; }, 0);
  var MODE = { 3: 'run', 2: 'result', 1: 'map' };   // strongest word: AI at work. second: the shorter result. third: the plan.
  var metrics = function (S, k) { return { u: S * .01345 * k, gap: Math.max(2, S * .041), pitch: S * .206, roof: S * .124, mast: S * .41, door: S * .357, doorH: S * .22 }; };

  function floor(x, y, w, h, kind, pitch, C, cls, style) {
    var f = { today: [C.paper, C.hair, C.ink], fit: [C.pale, C.soft, C.blue], p: [C.ink, C.muted], a: [C.blue, C.light] }[kind];
    var k = Math.max(2, Math.round(w / pitch)), d = '', st = f[2];
    for (var i = 1; i < k; i++) d += 'M' + r(x + w * i / k) + ' ' + r(y + (st ? .5 : 0)) + 'v' + r(h - (st ? 1 : 0));
    return '<g' + (cls ? ' class="' + cls + '"' : '') + (style ? ' style="' + style + '"' : '') + '><rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" fill="' + f[0] + '"' + (st ? ' stroke="' + st + '" stroke-width="1"' : '') + '/><path d="' + d + '" stroke="' + f[1] + '" stroke-width="1" fill="none"/></g>';
  }

  // mode: map (which steps suit AI), run (AI does them), result (the same steps, now shorter)
  function tower(x, w, g, mode, m, C, live) {
    var y = g, yf = g, s = '', pos = [];
    FLOORS.forEach(function (F, i) {
      var H = F[1] * m.u, h = (mode === 'result' ? F[2] : F[1]) * m.u; y -= h; yf -= H;
      if (mode === 'map') s += floor(x, y, w, h, F[0] === 'a' ? 'fit' : 'today', m.pitch, C);
      else if (mode === 'run') {
        if (F[0] === 'p' || live) s += floor(x, y, w, h, 'p', m.pitch, C);
        if (F[0] === 'a') s += floor(x, y, w, h, 'a', m.pitch, C, live ? 'jz-on jz-on' + i : '');
      } else s += floor(x, y, w, h, F[0], m.pitch, C, live ? 'jz-sq' : '', live ? '--d:' + r((yf + H) - (y + h)) + 'px;--k:' + (H / h).toFixed(4) : '');
      pos.push([y, h]); y -= m.gap; yf -= m.gap;
    });
    var top = y + m.gap, full = yf + m.gap, grow = live && mode === 'result';
    var roof = '<path d="M' + r(x + w * .2) + ' ' + r(top - m.gap) + 'h' + r(w * .6) + 'v' + r(-m.roof) + 'h' + r(-w * .6) + 'z" fill="' + (mode === 'map' ? C.paper : C.ink) + '" stroke="' + C.ink + '" stroke-width="1"/>';
    if (mode === 'run') roof += '<path d="M' + r(x + w / 2) + ' ' + r(top - m.gap - m.roof) + 'v' + r(-m.mast) + '" stroke="' + C.ink + '" stroke-width="2"/>';
    if (grow) roof = '<g class="jz-sr" style="--d:' + r(full - top) + 'px">' + roof + '</g>';
    var back = '<rect x="' + r(x) + '" y="' + r(top - m.gap) + '" width="' + r(w) + '" height="' + r(g - top + m.gap) + '" fill="' + C.paper + '"' + (grow ? ' class="jz-sq" style="--d:0px;--k:' + ((g - full + m.gap) / (g - top + m.gap)).toFixed(4) + '"' : '') + '/>';
    var dw = Math.min(m.door, w * .16);
    var door = '<rect x="' + r(x + w / 2 - dw / 2) + '" y="' + r(g - m.doorH) + '" width="' + r(dw) + '" height="' + r(m.doorH) + '" fill="' + C.paper + '"' + (mode === 'map' ? ' stroke="' + C.ink + '" stroke-width="1"' : '') + '/>';
    return { svg: back + s + roof + door, pos: pos, top: top, full: full };
  }

  // rises straight up from one point and comes straight down on another. y1 and y2: where the curve begins and ends
  function arch(x1, x2, y, h, y1, y2) {
    y1 = y1 || y; y2 = y2 || y; var t = y - h;
    return 'M' + r(x1) + ' ' + r(y) + 'V' + r(y1) + 'C' + r(x1) + ' ' + r(y1 - (y1 - t) * 4 / 3) + ' ' + r(x2) + ' ' + r(y2 - (y2 - t) * 4 / 3) + ' ' + r(x2) + ' ' + r(y2) + 'V' + r(y);
  }
  // right-angled route with softened corners
  function route(pts, rad) {
    var d = 'M' + r(pts[0][0]) + ' ' + r(pts[0][1]);
    for (var i = 1; i < pts.length - 1; i++) {
      var p = pts[i - 1], q = pts[i], n = pts[i + 1], a = Math.hypot(q[0] - p[0], q[1] - p[1]), b = Math.hypot(n[0] - q[0], n[1] - q[1]), e = Math.min(rad, a / 2, b / 2);
      if (!a || !b) continue;
      d += 'L' + r(q[0] - (q[0] - p[0]) / a * e) + ' ' + r(q[1] - (q[1] - p[1]) / a * e) + 'Q' + r(q[0]) + ' ' + r(q[1]) + ' ' + r(q[0] + (n[0] - q[0]) / b * e) + ' ' + r(q[1] + (n[1] - q[1]) / b * e);
    }
    var z = pts[pts.length - 1]; return d + 'L' + r(z[0]) + ' ' + r(z[1]);
  }
  var text = function (x, y, t, size, fill, anchor, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r(x) + '" y="' + r(y) + '" font-size="' + r(size) + '" fill="' + fill + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + esc(t) + '</text>'; };
  // a ring where a step begins, a diamond where a person decides
  function marker(q, x, y, S, C, live) {
    var sw = r(Math.max(2, S * .034));
    if (!q) return '<circle cx="' + r(x) + '" cy="' + r(y) + '" r="' + r(S * .096) + '" fill="' + C.paper + '" stroke="' + C.blue + '" stroke-width="' + sw + '"/>';
    var e = S * .15; return '<path' + (live ? ' class="jz-dia"' : '') + ' d="M' + r(x) + ' ' + r(y - e) + 'l' + r(e) + ' ' + r(e) + 'l' + r(-e) + ' ' + r(e) + 'l' + r(-e) + ' ' + r(-e) + 'z" fill="' + C.paper + '" stroke="' + C.blue + '" stroke-width="' + sw + '"/>';
  }
  var link = function (d, w, C) { return '<path d="' + d + '" fill="none" stroke="' + C.blue + '" stroke-width="' + r(w) + '"/>'; };
  var runner = function (d, w, q, C) { return '<path class="jz-run jz-run' + q + '" d="' + d + '" pathLength="100" fill="none" stroke="' + C.ink + '" stroke-width="' + r(w + 4) + '" stroke-dasharray="4 200" stroke-linecap="round"/>'; };
  function saved(x, w, t, m, C) {   // the height the result no longer needs
    return '<path d="M' + r(x + .5) + ' ' + r(t.top - m.gap - m.roof) + 'V' + r(t.full + .5) + 'H' + r(x + w - .5) + 'V' + r(t.top - m.gap - m.roof) + '" fill="none" stroke="' + C.edge + '" stroke-dasharray="3 4"/>';
  }
  var bracket = function (x, t, e, C) { return '<path d="M' + r(x - e) + ' ' + r(t.full + .5) + 'h' + r(2 * e) + 'M' + r(x - e) + ' ' + r(t.top) + 'h' + r(2 * e) + 'M' + r(x) + ' ' + r(t.full) + 'V' + r(t.top) + '" stroke="' + C.blue + '" stroke-width="1.5" fill="none"/>'; };
  // a line leaves or enters a building off-centre when the centre is taken by a mast or by another line
  var port = function (b, both, side) { return b.x + b.w / 2 + (both || b.l === 3 ? side * b.w * .2 : 0); };

  // fewest rows first, then the split with the most even right edge
  function rows(tws, S, W) {
    var gap = GAP * S, w = tws.map(function (t) { return t * S + 2 * PAD * S; }), n = w.length, best = {};
    function go(i) {
      if (i === n) return { c: 0, k: 0, cut: [] };
      if (best[i] !== undefined) return best[i];
      var s = -gap, res = null;
      for (var j = i; j < n; j++) {
        s += w[j] + gap; if (s > W + .5) break;
        var t = go(j + 1); if (!t) continue;
        var c = Math.pow((W - s) / W, 2) + t.c;
        if (!res || t.k + 1 < res.k || (t.k + 1 === res.k && c < res.c)) res = { c: c, k: t.k + 1, cut: [j + 1].concat(t.cut) };
      }
      return best[i] = res;
    }
    var g = go(0); if (!g) return null;
    var out = [], a = 0; g.cut.forEach(function (b) { var R = []; for (var i = a; i < b; i++) R.push(i); out.push(R); a = b; });
    return out;
  }

  /* options: width; size (largest type size) and min (smallest); height (fit inside it); fit (one row, exactly as wide as width);
     story (labels, the saved time and captions, on one row only); steps (a caption of one or two lines for each focus word, in reading order);
     labels ({ ai, person, saved }); live (classes for the animation); vars (colors from tokens); plain (highlighted words only) */
  function scene(title, focus, o) {
    o = o || {};
    var p = plan(title, focus), C = o.vars ? VARS : LIGHT, W = o.width || 1280, n = p.words.length, live = !!o.live;
    var tws = p.words.map(textWidth), S, L, G, k = 1;
    var lab = o.labels || {}; lab = { ai: lab.ai || 'AI', person: lab.person || 'Person', saved: lab.saved || ['Time', 'saved'] };

    function layout(S, k) {
      var m = metrics(S, k), gp = GAP * S, bh = S * 1.22, y = 0, B = [], info = [], rowOf = {}, stops = [];
      L.forEach(function (R, ri) { R.forEach(function (i) { rowOf[i] = ri; }); });
      p.level.forEach(function (l, i) { if (l) stops.push(i); });
      L.forEach(function (R, ri) {
        var I = {}, has = !o.plain && R.some(function (i) { return p.level[i]; });
        if (ri) y += gp;
        if (has) {
          var same = false, cross = false;
          stops.forEach(function (s, q) {
            var t = stops[q + 1]; if (t === undefined) return;
            if (rowOf[s] === ri && rowOf[t] === ri) same = true;
            if (rowOf[t] === ri && rowOf[s] !== ri) cross = true;
          });
          if (cross) { I.lane = y + S * .36; y += S * .72; } else if (ri) y += S * .3;
          if (same) { y += S * .2; I.apex = y; y += S * (o.story ? 1.26 : 1.02); } else y += m.roof + m.gap + m.mast + S * .08;
          I.top = y; y += BEFORE * m.u + 5 * m.gap; I.ground = y; y += m.gap;
        }
        I.by = y; y += bh; I.bottom = y;
        var sum = R.reduce(function (a, i) { return a + tws[i] * S + 2 * PAD * S + gp; }, -gp), add = !o.fit && !o.plain && sum > W * .7 ? (W - sum) / R.length : 0, x = 0;
        R.forEach(function (i) { var w = tws[i] * S + 2 * PAD * S + add; B[i] = { i: i, t: p.words[i], l: p.level[i], x: x, w: w, row: ri }; x += w + gp; });
        info.push(I);
      });
      return { m: m, B: B, info: info, stops: o.plain ? [] : stops, height: y, bh: bh };
    }

    var max = o.size || 96, one = W / (tws.reduce(function (a, b) { return a + b; }, 0) + 2 * PAD * n + GAP * (n - 1));
    if (o.fit || (!o.plain && one >= max * .6)) {   // one row, when the type stays large enough
      S = Math.min(max, one); L = [p.words.map(function (_, i) { return i; })];
      if (o.height) { var a0 = layout(S, 0).height, a1 = layout(S, 1).height; k = a1 <= o.height ? 1 : Math.max(.3, (o.height - a0) / (a1 - a0)); }
      G = layout(S, k);
    } else {
      for (S = max; ; S -= 1) {
        if (S < (o.min || 24)) throw new Error('the title "' + title + '" does not fit');
        L = rows(tws, S, W); if (!L) continue;
        if (!o.height) { G = layout(S, 1); break; }
        var h0 = layout(S, 0).height, h1 = layout(S, 1).height;
        k = h1 <= o.height ? 1 : (o.height - h0) / (h1 - h0);
        if (k >= (o.low || .5)) { G = layout(S, k); break; }
      }
    }

    var m = G.m, B = G.B, T = {}, mid = function (b) { return b.x + b.w / 2; };
    var under = '', marks = '', extra = '', towers = '', blocks = '', dots = '', H = G.height, last = G.stops.length - 1;
    G.stops.forEach(function (i) { var b = B[i]; T[i] = tower(b.x, b.w, G.info[b.row].ground, MODE[b.l], m, C, live); towers += T[i].svg; });

    // attention: a thin link from each plain word into the building it leads up to, or the last one of its row
    L.forEach(function (R, ri) {
      var I = G.info[ri], foc = o.plain ? [] : R.filter(function (i) { return p.level[i]; }); if (!foc.length) return;
      var strong = foc.filter(function (i) { return p.level[i] === 3; })[0];
      R.forEach(function (i, q) {
        if (p.level[i]) return;
        var b = B[i], after = foc.filter(function (c) { return c > i; }), near = after.length ? after[0] : foc[foc.length - 1], to = [near];
        if (q === 0 && strong !== undefined && strong !== near) to.push(strong);
        to.forEach(function (j) {
          var h = Math.min((I.ground - T[j].top) * .86, Math.max(S * 1.1, Math.abs(mid(B[j]) - mid(b)) * .7));
          under += '<path d="' + arch(mid(b), mid(B[j]), I.ground, h) + '" fill="none" stroke="' + C.soft + '" stroke-width="' + r(Math.max(1.2, S * .02)) + '"/>';
        });
        dots += '<circle cx="' + r(mid(b)) + '" cy="' + r(I.by) + '" r="' + r(S * .055) + '" fill="' + C.blue + '"/>';
      });
    });

    // workflow: thick links join the focus buildings in reading order
    G.stops.forEach(function (s, q) {
      var t = G.stops[q + 1]; if (t === undefined) return;
      var a = B[s], b = B[t], Ia = G.info[a.row], Ib = G.info[b.row], w = S * (q ? .082 : .055), x1 = port(a, q > 0, 1), x2 = port(b, q < last - 1, -1), d, at;
      if (a.row === b.row) { d = arch(x1, x2, Ia.ground, Ia.ground - Ia.apex, Ia.top - S * .11, Ia.top - S * .11); at = [(x1 + x2) / 2, Ia.apex]; }
      else { d = route([[x1, Ia.bottom - 1], [x1, Ib.lane], [x2, Ib.lane], [x2, Ib.ground]], S * .24); at = [Math.abs(x1 - x2) > S ? (x1 + x2) / 2 : x2, Ib.lane]; }
      under += link(d, w, C) + (live ? runner(d, w, q, C) : '');
      marks += marker(q, at[0], at[1], S, C, live);
    });

    B.forEach(function (b) {
      var I = G.info[b.row], f = [C.word, C.pale, C.ink, C.blue][b.l], c = [C.ink, C.ink, C.paper, C.onBlue][b.l];
      blocks += '<rect x="' + r(b.x) + '" y="' + r(I.by) + '" width="' + r(b.w) + '" height="' + r(G.bh) + '" fill="' + f + '"/><text x="' + r(b.x + b.w / 2 + TRACK * S / 2) + '" y="' + r(I.by + S * .89) + '" text-anchor="middle" fill="' + c + '">' + esc(b.t) + '</text>';
    });

    if (o.story && L.length === 1) {
      var I0 = G.info[0], small = S * .206;
      G.stops.forEach(function (i, q) {
        var b = B[i], t = T[i], x = b.x + b.w + S * .16;
        if (b.l === 3) FLOORS.forEach(function (F, f) {
          var y = t.pos[f][0] + t.pos[f][1] / 2 + small * .34;
          if (F[0] === 'a') extra += text(x, y, lab.ai, small, C.blue, '', live ? 'jz-who jz-w' + f : '') + (live ? text(x, y, lab.person, small, C.ink, '', 'jz-was jz-w' + f) : '');
          else extra += text(x, y, lab.person, small, C.ink);
        });
        if (b.l === 2) {
          var y2 = (t.full + t.top) / 2;
          extra += '<g' + (live ? ' class="jz-gap"' : '') + '>' + saved(b.x, b.w, t, m, C) + bracket(x + S * .04, t, S * .082, C) + text(x + S * .22, y2 - small * .27, lab.saved[0], small, C.blue) + text(x + S * .22, y2 + small * 1.07, lab.saved[1] || '', small, C.blue) + '</g>';
        }
        var cap = o.steps && o.steps[q]; if (!cap) return;
        [].concat(cap).forEach(function (line, z) { extra += text(b.x, I0.bottom + S * .52 + z * S * .33, line, S * .233, C.ink); });
        H = Math.max(H, I0.bottom + S * .52 + ([].concat(cap).length - 1) * S * .33 + S * .2);
      });
    }

    var svg = '<svg class="jz-scene' + (live ? ' jz-live' : '') + '" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r(W) + ' ' + r(H) + '" aria-hidden="true" font-family="var(--font-sans, Geist, Arial, sans-serif)" font-weight="500">' +
      under + marks + extra + towers + '<g font-size="' + r(S) + '" letter-spacing="' + r(TRACK * S) + '">' + blocks + '</g>' + dots + '</svg>';
    return { svg: svg, size: S, rows: L.length, height: H, scale: k };
  }

  // the focus buildings alone, side by side, for narrow screens
  function compact(title, focus, o) {
    o = o || {};
    var p = plan(title, focus), C = o.vars ? VARS : LIGHT, live = !!o.live, W = 342, w = 84, g = 330, S = 73;
    var m = { u: .72, gap: 3, pitch: 12, roof: 9, mast: 30, door: 26, doorH: 16 }, stops = [], s = '', marks = '', towers = '', labels = '';
    p.level.forEach(function (l, i) { if (l) stops.push({ i: i, l: l, x: stops.length * 116, w: w }); });
    var full = g - BEFORE * m.u - 5 * m.gap;
    stops.forEach(function (b, q) {
      var t = tower(b.x, w, g, MODE[b.l], m, C, live), word = bare(p.words[b.i]), n = stops[q + 1];
      towers += t.svg;
      if (b.l === 2) s += '<g' + (live ? ' class="jz-gap"' : '') + '>' + saved(b.x, w, t, m, C) + bracket(b.x + w + 12, t, 5, C) + '</g>';
      if (n) {
        var x1 = port(b, q > 0, 1), x2 = port(n, q < stops.length - 2, -1), lw = q ? 4.5 : 3, d = arch(x1, x2, g, g - full + 52, full - 6, full - 6);
        s += link(d, lw, C) + (live ? runner(d, lw, q, C) : ''); marks += marker(q, (x1 + x2) / 2, full - 52, S, C, live);
      }
      labels += '<rect x="' + b.x + '" y="' + (g + 3) + '" width="' + w + '" height="34" fill="' + [C.word, C.pale, C.ink, C.blue][b.l] + '"/>' + text(b.x + w / 2, g + 26, word, Math.min(18, (w - 12) / textWidth(word)), [C.ink, C.ink, C.paper, C.onBlue][b.l], 'middle');
    });
    return '<svg class="jz-compact' + (live ? ' jz-live' : '') + '" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + (g + 38) + '" aria-hidden="true" font-family="var(--font-sans, Geist, Arial, sans-serif)" font-weight="500">' + s + marks + towers + labels + '</svg>';
  }

  // the page headline: read once as a sentence, drawn large on wide screens and compact on narrow ones
  function headline(title, focus, o) {
    o = o || {};
    var p = plan(title, focus);
    var words = p.words.map(function (w, i) { return '<i' + (p.level[i] ? ' class="jz-k' + p.level[i] + '"' : '') + '>' + esc(w) + '</i>'; }).join('');
    var wide = scene(title, focus, { fit: true, size: o.size || 96, story: true, live: o.live !== false, vars: true, steps: o.steps, labels: o.labels, width: 1280 }).svg;
    return '<span class="jz-sr">' + esc(title) + '</span><span class="jz-words" aria-hidden="true">' + words + '</span>' + wide + compact(title, focus, { live: o.live !== false, vars: true });
  }

  // one building on its own. mode: map, run or result
  function towerSvg(mode, w, h) {
    if (!/^(map|run|result)$/.test(mode)) throw new Error('mode is "map", "run" or "result"');
    var m = { gap: 3, pitch: 13, roof: 8, mast: 22, door: 22, doorH: 13 }; m.u = (h - 5 * m.gap - m.gap - m.roof - m.mast - 1) / BEFORE;
    return '<svg class="jz-tower" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true">' + tower(.5, w - 1, h, mode, m, VARS, false).svg + '</svg>';
  }

  // the image for sharing an article ("share", 1200 by 630) or for a LinkedIn post ("post", 1080 by 1350)
  function card(kind, a, logo) {
    if (kind !== 'share' && kind !== 'post') throw new Error('kind is "share" or "post"');
    if (len(a.title) > 90) throw new Error('title is over 90 characters');
    if (String(a.title).split(/\s+/).some(function (w) { return len(w) > 30; })) throw new Error('title has a word over 30 characters');
    if (kind === 'post' && (!a.note || a.note.trim().split(/\s+/).length > 15)) throw new Error('note needs 1 to 15 words');
    var share = kind === 'share', pic;
    try { pic = scene(a.title, a.focus, share ? { width: 1072, size: 92, height: 440, min: 60 } : { width: 920, size: 104, height: 800, min: 56, low: .6 }).svg; }
    catch (e) {   // a long title: the words on their own, with the buildings beside or below them
      pic = '<span class="jz-card__split">' + scene(a.title, a.focus, share ? { plain: true, width: 600, size: 84, height: 430, min: 28 } : { plain: true, width: 920, size: 100, height: 370, min: 34 }).svg + compact(a.title, a.focus) + '</span>';
    }
    return '<article class="jz-card jz-card--' + kind + '"><h2><span class="jz-sr">' + esc(a.title) + '</span>' + pic + '</h2>' + (share ? '' : '<p>' + esc(a.note) + '</p>') +
      '<footer><span>jozsef.dev</span><img src="' + esc(logo) + '" alt=""></footer></article>';
  }

  var api = { headline: headline, scene: function (t, f, o) { return scene(t, f, o).svg; }, compact: compact, tower: towerSvg, card: card, measure: scene };
  root.Jozsef = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
