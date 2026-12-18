// Zeichnet jede Grafik <div class="vl-grafik" data-src="grafiken/NAME.json"> mit Vega-Lite
// und hängt darunter die Daten als aufklappbare Tabelle an (für Screenreader und zum Nachlesen).
(function () {
  var deutsch = { decimal: ",", thousands: ".", grouping: [3], currency: ["", " €"] };

  function tabelle(el, t) {
    var details = document.createElement("details");
    details.className = "g-tabelle";
    var summary = document.createElement("summary");
    summary.textContent = "Daten als Tabelle anzeigen";
    details.appendChild(summary);
    var box = document.createElement("div");
    box.className = "scroll";
    var table = document.createElement("table");
    var kopf = table.createTHead().insertRow();
    t.spalten.forEach(function (s) { var th = document.createElement("th"); th.textContent = s; kopf.appendChild(th); });
    var body = table.createTBody();
    t.zeilen.forEach(function (z) {
      var tr = body.insertRow();
      z.forEach(function (w) { tr.insertCell().textContent = w; });
    });
    box.appendChild(table);
    details.appendChild(box);
    el.insertAdjacentElement("afterend", details);
  }

  // Legende der Linienbreite (Karte): eine Zeile unter der Grafik, mit denselben Pixelbreiten wie die Linien
  function breitenlegende(el, l) {
    var zeile = document.createElement("div");
    zeile.className = "g-breitenlegende";
    var titel = document.createElement("span");
    titel.textContent = l.titel;
    zeile.appendChild(titel);
    l.eintraege.forEach(function (e) {
      var eintrag = document.createElement("span");
      eintrag.className = "eintrag";
      var strich = document.createElement("span");
      strich.className = "strich";
      strich.style.height = e.px + "px";
      strich.style.background = l.farbe;
      eintrag.appendChild(strich);
      eintrag.appendChild(document.createTextNode(e.text));
      zeile.appendChild(eintrag);
    });
    el.insertAdjacentElement("afterend", zeile);
  }

  // Grafik in Schritten (usermeta.schritte): Knöpfe über der Grafik setzen den Parameter "schritt",
  // darunter steht der Satz zum aktuellen Schritt.
  function schritte(el, liste, view) {
    var leiste = document.createElement("div");
    leiste.className = "schritt-leiste";
    leiste.setAttribute("role", "group");
    leiste.setAttribute("aria-label", "Schritte der Grafik");
    var satz = document.createElement("p");
    satz.className = "schritt-text";
    satz.setAttribute("aria-live", "polite");
    var aktuell = 0;
    var knoepfe = liste.map(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "schritt-knopf";
      b.innerHTML = '<span class="schritt-nr">' + (i + 1) + "</span>" + s.name;
      b.addEventListener("click", function () { setze(i); });
      leiste.appendChild(b);
      return b;
    });
    var weiter = document.createElement("button");
    weiter.type = "button";
    weiter.className = "schritt-weiter";
    weiter.addEventListener("click", function () { setze(aktuell < liste.length - 1 ? aktuell + 1 : 0); });
    leiste.appendChild(weiter);
    function setze(i) {
      aktuell = i;
      view.signal("schritt", i + 1).runAsync();
      knoepfe.forEach(function (b, j) {
        b.classList.toggle("aktiv", j === i);
        b.classList.toggle("erledigt", j < i);
        b.setAttribute("aria-pressed", j === i ? "true" : "false");
      });
      if (liste[i].html) satz.innerHTML = liste[i].html; else satz.textContent = liste[i].text;
      weiter.textContent = i < liste.length - 1 ? "Weiter →" : "Von vorn ↺";
    }
    el.insertAdjacentElement("beforebegin", leiste);
    el.insertAdjacentElement("afterend", satz);
    setze(0);
  }

  // Text und Kurve verwenden dieselben Werte. Die beiden Vergleichswerte bleiben
  // auch dann ablesbar, wenn gerade nur eine der drei Varianten gezeichnet wird.
  function szenarioText(el, spec, view) {
    var figur = el.closest("figure");
    var text = figur && figur.querySelector("[data-szenario-text]");
    if (!text || !spec.vconcat) return;
    var kurve = spec.vconcat[0].data.values;
    var auswahl = spec.params.find(function (p) { return p.name === "regel"; }).bind;
    var prozent = new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

    function aktualisieren() {
      var regel = view.signal("regel");
      var s = +view.signal("schwelle");
      var zeit = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      var werte = kurve.filter(function (w) { return w.s === s; });
      var aktiv = werte.find(function (w) { return w.regel === regel; });
      if (!aktiv) return;
      var vergleich = werte.filter(function (w) { return w !== aktiv; }).map(function (w) {
        return auswahl.labels[auswahl.options.indexOf(w.regel)] + " (" + prozent.format(w.pct) + " %)";
      });
      var anzahl = aktiv.n === 1 ? "eine Strecke" : aktiv.n + " Strecken";
      text.textContent = "Bis " + zeit + " Stunden erfasst die gewählte Variante " + anzahl +
        " mit " + prozent.format(aktiv.pct) + " % der gemeldeten Inlandsfluggäste 2024. " +
        "Zum Vergleich bei gleicher Zeitgrenze: " + vergleich.join(" und ") + ".";
    }

    view.addSignalListener("regel", aktualisieren);
    view.addSignalListener("schwelle", aktualisieren);
    aktualisieren();
  }

  // Die vorhandene Grafik bleibt im Dokument. So bleiben die Auswahl, die
  // aktuelle Stufe und die Vega-Tooltips beim Vergrößern erhalten.
  function grossansicht(el) {
    var figur = el.closest("figure.grafik");
    if (!figur || !("inert" in HTMLElement.prototype)) return;
    var knopf = document.createElement("button");
    knopf.type = "button";
    knopf.className = "g-zoom";
    knopf.textContent = "Großansicht";
    knopf.setAttribute("aria-expanded", "false");
    figur.prepend(knopf);
    var ruhe = [];
    var platz, x, y;

    function taste(e) {
      if (e.key === "Escape" && !e.defaultPrevented) schliessen();
    }

    function schliessen() {
      if (!platz) return;
      document.removeEventListener("keydown", taste);
      figur.classList.remove("gross");
      platz.replaceWith(figur);
      platz = null;
      document.documentElement.classList.remove("grafik-offen");
      ruhe.forEach(function (element) { element.inert = false; });
      ruhe = [];
      knopf.textContent = "Großansicht";
      knopf.setAttribute("aria-expanded", "false");
      knopf.focus({ preventScroll: true });
      window.scrollTo({ left: x, top: y, behavior: "instant" });
      window.dispatchEvent(new Event("resize"));
    }

    knopf.addEventListener("click", function () {
      if (platz) { schliessen(); return; }
      x = window.scrollX;
      y = window.scrollY;
      platz = document.createElement("div");
      platz.style.height = figur.offsetHeight + "px";
      figur.before(platz);
      // Außerhalb des Layout-Rasters bleiben auch auf kleineren Beamern
      // Überschrift und Bedienelemente jederzeit erreichbar.
      document.body.appendChild(figur);
      ruhe = Array.from(document.body.children).filter(function (k) {
        return k !== figur && !k.inert && k.matches("header, footer, main, nav, #quarto-content");
      });
      ruhe.forEach(function (k) { k.inert = true; });
      document.documentElement.classList.add("grafik-offen");
      figur.classList.add("gross");
      figur.scrollTop = 0;
      knopf.textContent = "Schließen · Esc";
      knopf.setAttribute("aria-expanded", "true");
      knopf.focus({ preventScroll: true });
      document.addEventListener("keydown", taste);
      window.dispatchEvent(new Event("resize"));
    });
  }

  // Beim direkten Aufruf eines Abschnitts setzt der Browser die Position
  // bereits vor dem Zeichnen der Grafiken. Nur Grafiken davor verschieben das Ziel.
  var hash = window.location.hash;
  var ziel = document.getElementById(hash.slice(1));
  var davor = [];
  document.querySelectorAll(".vl-grafik").forEach(function (el) {
    var fertig = fetch(el.dataset.src)
      .then(function (r) { return r.json(); })
      .then(function (spec) {
        if (spec.vconcat) {
          // Vega-Lite kennt "container" nicht in untereinander gestellten Grafiken: Breite hier setzen.
          spec.vconcat.forEach(function (v) {
            if (v.width === "container") v.width = Math.max(150, el.clientWidth - 165);   // links stehen die Streckennamen, beide Teile sind gleich ausgerichtet
          });
        }
        var optionen = { actions: false, renderer: "svg", formatLocale: deutsch };
        var view = null;
        // Ist die Grafik breiter als der Platz (z. B. auf dem Handy), Breiten verkleinern und neu zeichnen (höchstens 3-mal).
        function zeichnen(versuch) {
          return vegaEmbed(el, spec, optionen).then(function (ergebnis) {
            view = ergebnis.view;
            var zuviel = el.scrollWidth - el.clientWidth;
            if (spec.vconcat && zuviel > 0 && versuch < 3) {
              ergebnis.finalize();
              spec.vconcat.forEach(function (v) { if (typeof v.width === "number") v.width = Math.max(100, v.width - zuviel - 4); });
              return zeichnen(versuch + 1);
            }
          });
        }
        return zeichnen(0).then(function () {
          if (spec.usermeta && spec.usermeta.tabelle) tabelle(el, spec.usermeta.tabelle);
          if (spec.usermeta && spec.usermeta.breitenlegende) breitenlegende(el, spec.usermeta.breitenlegende);   // steht dann direkt unter der Grafik, vor der Tabelle
          if (spec.usermeta && spec.usermeta.schritte && view) schritte(el, spec.usermeta.schritte, view);   // Satz direkt unter der Grafik
          if (view && spec.vconcat) szenarioText(el, spec, view);
          grossansicht(el);
          // Breite neu messen: Erscheint nach dem Zeichnen die Bildlaufleiste der Seite, wird der Platz schmaler.
          // Grafiken mit "container"-Breite passen sich beim Ereignis "resize" an (sonst Scrollbalken unter der Grafik).
          setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 250);
        });
      })
      .catch(function (e) { el.textContent = "Die Grafik konnte nicht geladen werden."; console.error(e); });
    if (ziel && (el.compareDocumentPosition(ziel) & Node.DOCUMENT_POSITION_FOLLOWING)) {
      davor.push(fertig);
    }
  });

  // Den eigenen Lesefortschritt und die Zurück-Navigation respektieren.
  var navigation = performance.getEntriesByType("navigation")[0];
  if (!davor.length || (navigation && navigation.type !== "navigate")) return;
  var abbruch = new AbortController();
  ["wheel", "touchstart", "pointerdown", "keydown", "hashchange", "pagehide"].forEach(function (typ) {
    window.addEventListener(typ, function () { abbruch.abort(); }, {
      passive: true, signal: abbruch.signal
    });
  });
  if (document.readyState !== "complete") {
    davor.push(new Promise(function (resolve) {
      window.addEventListener("load", resolve, { once: true });
    }));
  }
  Promise.all(davor).then(function () {
    return document.fonts.ready;
  }).then(function () {
    requestAnimationFrame(function () {
      if (abbruch.signal.aborted) return;
      abbruch.abort();
      if (window.location.hash === hash) {
        ziel.scrollIntoView({ block: "start", behavior: "instant" });
      }
    });
  });
})();
