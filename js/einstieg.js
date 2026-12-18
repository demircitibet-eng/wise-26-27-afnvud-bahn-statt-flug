// Bewegung nur beim Einstieg. Ohne Skript sind die Endpositionen im SVG sichtbar.
(function () {
  var szene = document.querySelector(".einstieg-szene");
  if (!szene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var bahn = szene.querySelector("#flugbahn");
  var streifen = szene.querySelector(".streifen");
  var flugzeug = szene.querySelector(".flugzeug");
  var zug = szene.querySelector(".zug");
  var laenge = bahn.getTotalLength();
  streifen.style.strokeDasharray = laenge;
  var start;
  function fahrt(zeit) {
    if (start === undefined) start = zeit;
    var t = Math.max(0, Math.min(1, (zeit - start) / 3000));
    var s = 1 - Math.pow(1 - t, 2);
    var p = bahn.getPointAtLength(s * laenge);
    var a = bahn.getPointAtLength(s * laenge - 2);
    var winkel = Math.atan2(p.y - a.y, p.x - a.x) * 180 / Math.PI;
    flugzeug.setAttribute("transform", "translate(" + p.x + " " + p.y + ") rotate(" + winkel + ")");
    streifen.style.strokeDashoffset = laenge * (1 - s);
    zug.setAttribute("transform", "translate(" + (-686 + 869 * s) + " 268)");
    if (t < 1) requestAnimationFrame(fahrt);
  }
  // Vor dem ersten Zeichnen bereits die Startpositionen setzen.
  fahrt(performance.now());
})();
