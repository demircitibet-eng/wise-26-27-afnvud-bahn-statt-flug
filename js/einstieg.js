// Einstieg der Startseite: Zug und Flugzeug ziehen einmal über die Szene, danach nur noch eine ruhige Bewegung.
// Die Kennzahlen zählen einmal hoch, sobald sie sichtbar sind.
// Wer im Betriebssystem „Bewegung reduzieren“ eingestellt hat, sieht sofort den Endzustand.
// Ohne JavaScript zeigt die Seite ebenfalls den Endzustand (so steht er im HTML).
(function () {
  var ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Szene: Flugzeug folgt einer Bahn (mit Kondensstreifen), der Zug fährt auf dem Gleis ein ---
  var szene = document.querySelector(".einstieg-szene");
  if (szene) {
    var bahn = szene.querySelector("#flugbahn");
    var streifen = szene.querySelector(".streifen");
    var flugzeug = szene.querySelector(".flugzeug");
    var zug = szene.querySelector(".zug");
    var laenge = bahn.getTotalLength();
    var ZUG_START = -280, ZUG_ENDE = 330, DAUER = 3600;
    streifen.style.strokeDasharray = laenge;

    var sanft = function (t) { return 1 - Math.pow(1 - t, 3); };   // schnell los, weich ankommen

    var setzen = function (t) {
      var e = sanft(t);
      var p = bahn.getPointAtLength(e * laenge);
      var q = bahn.getPointAtLength(Math.min(laenge, e * laenge + 1));
      var winkel = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      flugzeug.setAttribute("transform", "translate(" + p.x + "," + p.y + ") rotate(" + winkel + ")");
      streifen.style.strokeDashoffset = laenge * (1 - e);
      var ez = sanft(Math.min(1, t * 1.08));
      zug.setAttribute("transform", "translate(" + (ZUG_START + (ZUG_ENDE - ZUG_START) * ez) + ",0)");
    };

    if (ruhig) {
      setzen(1);
      szene.classList.add("fertig");
    } else {
      setzen(0);
      var start = null;
      var schritt = function (zeit) {
        if (start === null) start = zeit;
        var t = Math.min(1, (zeit - start) / DAUER);
        setzen(t);
        if (t < 1) requestAnimationFrame(schritt);
        else szene.classList.add("fertig");
      };
      setTimeout(function () { requestAnimationFrame(schritt); }, 350);
    }
  }

  // --- Kennzahlen hochzählen (einmal, wenn sie ins Bild kommen) ---
  var zahlen = document.querySelectorAll("[data-zaehlen]");
  var zeigen = function (el, wert) {
    var ziel = parseFloat(el.getAttribute("data-zaehlen"));
    var text = Math.round(Math.abs(wert)).toString();
    el.textContent = (ziel < 0 ? "−" : "") + text + (el.getAttribute("data-einheit") === "prozent" ? " %" : "");
  };
  var hochzaehlen = function (el) {
    var ziel = parseFloat(el.getAttribute("data-zaehlen"));
    var start = null, dauer = 1400;
    var schritt = function (zeit) {
      if (start === null) start = zeit;
      var t = Math.min(1, (zeit - start) / dauer);
      zeigen(el, ziel * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(schritt);
    };
    requestAnimationFrame(schritt);
  };
  if (!ruhig && zahlen.length && "IntersectionObserver" in window) {
    zahlen.forEach(function (el) { zeigen(el, 0); });
    var beobachter = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) { hochzaehlen(e.target); beobachter.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    zahlen.forEach(function (el) { beobachter.observe(el); });
  }
})();
