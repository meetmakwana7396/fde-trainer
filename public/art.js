/* Small drawings and icons. All colors come from the page theme, so they follow light and dark.
   Loaded before shim.js, which uses one on the sign-in screen. */
(function () {
  var A = "var(--acc)", I = "var(--ink)", P = "var(--pill)", L = "var(--line2)", C = "var(--card)", G = "var(--ok)", S = "var(--accbg)";
  function r(x, y, w, h, rx, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : "") + "/>";
  }
  function c(x, y, rad, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : "") + "/>";
  }
  function p(d, stroke, width, fill) {
    return '<path d="' + d + '" fill="' + (fill || "none") + '" stroke="' + stroke + '" stroke-width="' + (width || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function spark(x, y, s) { return p("M" + x + " " + (y - s) + "V" + (y + s) + "M" + (x - s) + " " + y + "H" + (x + s), A, 2); }
  var ground = '<ellipse cx="80" cy="106" rx="66" ry="7" fill="' + P + '"/>';

  var art = {
    /* a client and an engineer talking: discovery */
    chat: c(80, 58, 52, S) +
      p("M24 22h66a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10H48L32 82V68h-8a10 10 0 0 1-10-10V32a10 10 0 0 1 10-10z", I, 2, C) +
      p("M28 38h56M28 50h36", L, 4) +
      p("M82 56h50a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10h-6v12l-14-12H82a10 10 0 0 1-10-10V66a10 10 0 0 1 10-10z", A, 2, A) +
      c(91, 75, 4, C) + c(107, 75, 4, C) + c(123, 75, 4, C) + spark(128, 24, 6) + spark(14, 94, 4),
    /* a cup: done for today */
    rest: ground + c(80, 56, 46, S) +
      p("M50 52h52v24a22 22 0 0 1-22 22h-8a22 22 0 0 1-22-22z", I, 2, C) +
      p("M102 60h6a11 11 0 0 1 0 22h-8", I, 2) + p("M51 64h50", A, 8) +
      p("M62 40c-6-8 6-10 0-20M76 40c-6-8 6-10 0-20M90 40c-6-8 6-10 0-20", L, 3) + spark(124, 30, 6) + spark(30, 36, 4),
    /* a page under a magnifying glass: writing and scoring */
    search: ground + c(80, 56, 48, S) +
      r(46, 16, 56, 80, 8, C, I) + p("M58 34h32M58 46h32M58 58h20M58 70h26", L, 4) + p("M58 34h16", A, 4) +
      c(100, 68, 20, C, A) + p("M115 83l16 16", A, 6) + p("M91 69l6 6 11-13", G, 3) + spark(30, 28, 6) + spark(130, 34, 4),
    /* rising bars: progress */
    chart: ground + c(80, 56, 48, S) +
      r(36, 68, 18, 36, 5, L) + r(62, 52, 18, 52, 5, I) + r(88, 36, 18, 68, 5, A) +
      p("M34 50l30-20 18 8 36-24", G, 3) + p("M106 12l13 1-3 13", G, 3) + spark(128, 58, 6) + spark(30, 24, 4),
    /* linked points: the business domains */
    map: ground + c(80, 56, 48, S) +
      p("M80 56L44 34M80 56l40-26M80 56l-30 34M80 56l36 28M44 34l76-4", L, 3) +
      c(80, 56, 14, A) + c(44, 34, 10, C, I) + c(120, 30, 12, C, I) + c(50, 90, 9, C, I) + c(116, 84, 10, I) + spark(80, 16, 6),
    /* a flag on a peak: a result */
    flag: ground + c(80, 56, 48, S) +
      p("M24 104l40-54 18 24 12-14 42 44z", I, 2, C) + p("M64 50l-10 14 9-3 7 7 6-4z", L, 2, L) +
      p("M64 50V14", I, 3) + p("M66 16h30l-8 9 8 9H66z", A, 2, A) + spark(120, 30, 6) + spark(34, 40, 4),
    /* a checklist: the assessment */
    list: ground + c(80, 56, 48, S) +
      r(44, 18, 72, 84, 10, C, I) + r(64, 10, 32, 16, 6, A) +
      p("M56 44l5 5 9-10M56 64l5 5 9-10", G, 3) + p("M80 45h24M80 65h24M80 85h18", L, 4) + r(56, 79, 12, 12, 3, C, L) + spark(132, 36, 6)
  };
  var icons = {
    calendar: r(4, 5, 16, 15, 3, "none", "currentColor") + p("M8 3v4M16 3v4M4 10h16", "currentColor"),
    target: c(12, 12, 8, "none", "currentColor") + c(12, 12, 3.5, "none", "currentColor"),
    trend: p("M4 17l6-6 4 3 6-7M15 7h5v5", "currentColor"),
    flame: p("M12 3c1 4 6 5.5 6 11a6 6 0 0 1-12 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3 0-6 2-9.5z", "currentColor")
  };
  function svg(box, w, h, cls, body) {
    var d = document.createElement("span");
    d.innerHTML = '<svg class="' + cls + '" viewBox="' + box + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false">' + body + "</svg>";
    return d.firstChild;
  }
  /* decorative only: screen readers skip them, the text next to them carries the meaning */
  window.ART = {
    draw: function (name) { return svg("0 0 160 116", 160, 116, "art", art[name]); },
    icon: function (name) { return svg("0 0 24 24", 20, 20, "ico", icons[name]); }
  };
})();
