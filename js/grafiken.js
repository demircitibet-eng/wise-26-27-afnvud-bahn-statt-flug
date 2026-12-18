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

  // Im vierten Schritt filtern Grafik und Tabelle nach denselben Flughafenpaaren.
  // Die Rangkorrelation stammt für jede Auswahl aus dem Notebook.
  function gegenprobe(el, spec, view, satz) {
    var werte = spec.usermeta.gegenprobe;
    var figur = el.closest("figure");
    var tabelle = figur.querySelector(".g-tabelle tbody");
    var zeilen = tabelle ? Array.from(tabelle.rows) : [];
    var daten = spec.data.values.concat(spec.layer.find(function (l) {
      return l.mark.type === "point" && l.mark.shape === "diamond";
    }).data.values);
    var strecken = new Map(daten.map(function (p) { return [p.strecke, p]; }));
    var block = document.createElement("div");
    block.className = "gegenprobe";
    block.hidden = true;
    block.innerHTML =
      '<div class="probe-wahl" role="group" aria-label="Flughafen ausschließen">' +
        '<button type="button" data-code="">Alle</button>' +
        '<button type="button" data-code="EDDF">Ohne Frankfurt</button>' +
        '<button type="button" data-code="EDDM">Ohne München</button>' +
        '<select aria-label="Weitere Flughäfen ausschließen"><option value="">Weitere …</option></select>' +
      '</div>' +
      '<label class="probe-luecken"><input type="checkbox"> Fehlende Meldungen als vollständigen Wegfall annehmen (−100 %)</label>' +
      '<div class="probe-ergebnis">' +
        '<div><span>Spearmans ρ</span><strong></strong></div>' +
        '<div class="probe-skala" aria-hidden="true"><div><i></i><b></b></div><span>−1</span><span>0</span><span>+1</span></div>' +
        '<div class="probe-zahl"><span>Strecken</span><strong></strong></div>' +
      '</div>';
    el.insertAdjacentElement("beforebegin", block);
    var knoepfe = Array.from(block.querySelectorAll("button"));
    var liste = block.querySelector("select");
    var ersatz = block.querySelector("input");
    var ausgabe = block.querySelectorAll("strong");
    var code = "";
    var aktiv = false;
    var format = new Intl.NumberFormat("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: "exceptZero" });
    function rho(w) { return format.format(w.rho).replace("-", "−"); }
    function pos(w) { return (w.rho + 1) * 50 + "%"; }
    werte.forEach(function (w) {
      if (w.ersatz || knoepfe.some(function (k) { return k.dataset.code === w.ohne; })) return;
      var option = document.createElement("option");
      option.value = w.ohne;
      option.textContent = "Ohne " + w.stadt;
      liste.appendChild(option);
    });
    function aktualisieren() {
      var mit = aktiv && ersatz.checked;
      var ohne = aktiv ? code : "";
      view.signal("ohne", ohne).signal("ersatz", mit);
      zeilen.forEach(function (z) {
        var p = strecken.get(z.cells[0].textContent);
        z.hidden = p.enden.includes(ohne) || (!mit && !!p.status);
      });
      if (!aktiv) return;
      var w = werte.find(function (r) { return r.ohne === ohne && r.ersatz === mit; });
      var bezug = werte.find(function (r) { return !r.ohne && r.ersatz === mit; });
      knoepfe.forEach(function (k) { k.setAttribute("aria-pressed", String(k.dataset.code === code)); });
      liste.value = knoepfe.some(function (k) { return k.dataset.code === code; }) ? "" : code;
      ausgabe[0].textContent = rho(w);
      ausgabe[1].textContent = w.n + " / " + bezug.n;
      block.querySelector("i").style.left = pos(bezug);
      block.querySelector("b").style.left = pos(w);
      var auswahl = code ? "Ohne " + w.stadt : "Alle Flughäfen";
      var vergleich = code ? " Mit allen Flughäfen liegt ρ bei " + rho(bezug) + " (Strich)." : "";
      var luecken = mit ? " Die " + w.luecken + " offenen Rauten sind angenommene Werte." : " Nur vollständige Meldungen zählen.";
      satz.textContent = auswahl + " · " + w.n + " Strecken, ρ = " + rho(w) + "." + vergleich + luecken +
        (w.rho > 0 ? " Das Vorzeichen entspricht der Erwartung. Ein positiver Wert allein belegt sie nicht." :
        " Das Vorzeichen ist der erwarteten Richtung entgegengesetzt.");
    }
    function waehlen(neu) {
      code = neu;
      aktualisieren();
      view.runAsync();
    }
    knoepfe.forEach(function (k) { k.addEventListener("click", function () { waehlen(k.dataset.code); }); });
    liste.addEventListener("change", function () { waehlen(liste.value); });
    ersatz.addEventListener("change", function () { waehlen(code); });
    return function (zeigen) {
      aktiv = zeigen;
      block.hidden = !zeigen;
      figur.classList.toggle("probe-aktiv", zeigen);
      if (!zeigen) { code = ""; ersatz.checked = false; }
      aktualisieren();
    };
  }

  // Grafik in Schritten (usermeta.schritte): Knöpfe über der Grafik setzen den Parameter "schritt",
  // darunter steht der Satz zum aktuellen Schritt.
  function schritte(el, spec, view) {
    var liste = spec.usermeta.schritte;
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
    var pruefen;
    function setze(i) {
      aktuell = i;
      view.signal("schritt", i + 1);
      knoepfe.forEach(function (b, j) {
        b.classList.toggle("aktiv", j === i);
        b.classList.toggle("erledigt", j < i);
        b.setAttribute("aria-pressed", j === i ? "true" : "false");
      });
      if (liste[i].html) satz.innerHTML = liste[i].html; else satz.textContent = liste[i].text;
      if (pruefen) pruefen(i === 3);
      view.runAsync();
      weiter.textContent = i < liste.length - 1 ? "Weiter →" : "Von vorn ↺";
    }
    el.insertAdjacentElement("beforebegin", leiste);
    el.insertAdjacentElement("afterend", satz);
    if (spec.usermeta.gegenprobe) pruefen = gegenprobe(el, spec, view, satz);
    setze(0);
  }

  // Der Regler, die Vergleichsbalken und die Kurve verwenden dieselben Minutenwerte.
  function szenarioText(el, spec, view) {
    var figur = el.closest("figure");
    var text = figur && figur.querySelector("[data-szenario-text]");
    if (!text || !spec.vconcat) return;
    var kurve = spec.vconcat[0].data.values;
    var strecken = spec.vconcat[1].data.values;
    var auswahl = spec.params.find(function (p) { return p.name === "regel"; }).bind;
    var grenzen = spec.params.find(function (p) { return p.name === "schwelle"; }).bind;
    var prozent = new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    function uhr(s) { return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " h"; }
    function teil(tag, parent, inhalt) {
      var element = document.createElement(tag);
      if (inhalt !== undefined) element.textContent = inhalt;
      parent.appendChild(element);
      return element;
    }
    var box = document.createElement("div");
    box.className = "szenario-wahl";
    var kopf = teil("div", box);
    kopf.className = "zeitgrenze";
    var titel = teil("label", kopf, "Zeitgrenze ");
    var zeit = teil("strong", titel);
    var regler = teil("input", kopf);
    regler.id = "bahn-minuten";
    titel.htmlFor = regler.id;
    regler.type = "range";
    regler.min = grenzen.min;
    regler.max = grenzen.max;
    regler.step = grenzen.step;
    var start = 233, ende = start + 1;
    function setzen(s) { view.signal("schwelle", s).runAsync(); }
    regler.addEventListener("input", function () { setzen(+regler.value); });
    var beispiele = [150, start, ende, 240].map(function (s) {
      var b = teil("button", kopf, uhr(s));
      b.type = "button";
      b.addEventListener("click", function () { setzen(s); });
      return { element: b, s: s };
    });
    var gruppe = teil("div", box);
    gruppe.setAttribute("role", "radiogroup");
    gruppe.setAttribute("aria-label", "Variante für Kurve und Streckenliste");
    var zeilen = auswahl.options.map(function (regel, i) {
      var zeile = teil("label", gruppe);
      var radio = teil("input", zeile);
      radio.type = "radio";
      radio.name = "bahn-variante";
      radio.value = regel;
      radio.addEventListener("change", function () {
        if (radio.checked) view.signal("regel", regel).runAsync();
      });
      teil("span", zeile, auswahl.labels[i]);
      var spur = teil("span", zeile);
      spur.className = "anteil-spur";
      var balken = teil("span", spur);
      var zuwachs = teil("span", spur);
      zuwachs.className = "anteil-neu";
      var wert = teil("strong", zeile);
      var zahl = teil("span", zeile);
      var daten = new Map(kurve.filter(function (w) {
        return w.regel === regel;
      }).map(function (w) { return [w.s, w]; }));
      return { radio: radio, zeile: zeile, balken: balken, zuwachs: zuwachs, wert: wert, zahl: zahl, daten: daten };
    });
    var hinweis = teil("div", box);
    hinweis.className = "minuten-hinweis";
    hinweis.setAttribute("aria-live", "polite");
    var vergleich = teil("div", box);
    vergleich.className = "minuten-vergleich";
    vergleich.setAttribute("aria-live", "polite");
    vergleich.setAttribute("aria-atomic", "true");
    var zahlen = teil("div", vergleich);
    var von = teil("span", zahlen);
    teil("span", zahlen, " → ");
    var bis = teil("strong", zahlen);
    var unterschied = teil("strong", vergleich);
    var strecke = teil("span", vergleich);
    var ganz = new Intl.NumberFormat("de-DE");
    function aktualisieren() {
      var s = +view.signal("schwelle");
      var regel = view.signal("regel");
      zeit.textContent = uhr(s);
      regler.value = s;
      regler.setAttribute("aria-valuetext", uhr(s));
      beispiele.forEach(function (b) { b.element.setAttribute("aria-pressed", String(b.s === s)); });
      zeilen.forEach(function (z) {
        var w = z.daten.get(s);
        z.radio.checked = z.radio.value === regel;
        z.zeile.classList.toggle("gewaehlt", z.radio.checked);
        var basis = s === ende ? z.daten.get(start).pct : w.pct;
        z.balken.style.width = basis + "%";
        z.zuwachs.style.width = (w.pct - basis) + "%";
        z.wert.textContent = prozent.format(w.pct) + " %";
        z.zahl.textContent = w.n === 1 ? "1 Strecke" : w.n + " Strecken";
      });
      var i = auswahl.options.indexOf(regel);
      var aktiv = zeilen[i].daten.get(s);
      var vorher = zeilen[i].daten.get(s - 1);
      var feld = ["ab_haupt", "ab_2027", "ab_stadt", "ab_frz"][i];
      var neu = strecken.filter(function (r) { return r[feld] === s; });
      var sprung = vorher && neu.length ? "Neu bei " + uhr(s) + " · " +
        neu.map(function (r) { return r.strecke; }).join(", ") +
        " (+" + prozent.format(aktiv.pct - vorher.pct) + " Prozentpunkte)" : "";
      hinweis.textContent = sprung || (aktiv.n === 0 ? "Bei dieser Grenze ist keine Strecke mit gemeldeten Fluggästen erfasst." :
        "Die gestrichelte Linie markiert 50 % aller gemeldeten Inlandsfluggäste 2024.");
      // Vorher und Nachher bleiben direkt vergleichbar, auch ohne Animation.
      box.classList.toggle("mit-sprung", s === ende);
      vergleich.hidden = s !== ende;
      hinweis.hidden = s === ende;
      if (s === ende) {
        von.textContent = uhr(start) + " · " + prozent.format(vorher.pct) + " %";
        bis.textContent = uhr(ende) + " · " + prozent.format(aktiv.pct) + " %";
        unterschied.textContent = neu.length ? "+" + prozent.format(aktiv.pct - vorher.pct) + " Prozentpunkte" : "Unverändert";
        strecke.textContent = neu.length ? neu.map(function (r) {
          return r.strecke + " · " + ganz.format(r.pax24) + " Fluggäste";
        }).join(", ") : "Keine weitere Strecke erfüllt die Bedingungen.";
      } else if (s === start) {
        hinweis.textContent = auswahl.labels[i] + " · " + prozent.format(aktiv.pct) +
          " % bei 3:53 h. Was ändert sich bei 3:54 h?";
      }
      text.textContent = auswahl.labels[i] + " · Bei " + uhr(s) + " entfallen " +
        prozent.format(aktiv.pct) + " % der gemeldeten Inlandsfluggäste 2024 auf " +
        (aktiv.n === 1 ? "eine Strecke." : aktiv.n + " Strecken.");
    }
    aktualisieren();
    el.insertAdjacentElement("beforebegin", box);
    // Fällt die Erweiterung aus, bleiben die ursprünglichen Vega-Regler verfügbar.
    el.classList.add("mit-vergleich");
    view.addSignalListener("regel", aktualisieren);
    view.addSignalListener("schwelle", aktualisieren);
  }

  // Die vorhandene Grafik bleibt im Dokument. So bleiben die Auswahl, die
  // aktuelle Stufe und die Vega-Tooltips beim Vergrößern erhalten.
  var ursprung;
  function grossansicht(el) {
    var figur = el.closest("figure.grafik");
    if (!figur || !("inert" in HTMLElement.prototype)) return;
    var knopf = document.createElement("button");
    knopf.type = "button";
    knopf.className = "g-zoom";
    knopf.textContent = "Großansicht";
    knopf.setAttribute("aria-expanded", "false");
    var galerie = reihenfolge;
    var nr = galerie.indexOf(figur);
    if (nr >= 0 && galerie.length > 1) {
      var leiste = document.createElement("div");
      leiste.className = "grafik-wechsel";
      leiste.setAttribute("role", "group");
      leiste.setAttribute("aria-label", "Grafik wechseln");
      galerie.forEach(function (zielFigur, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = (i + 1) + " · " + zielFigur.dataset.kurz;
        if (i === nr) b.setAttribute("aria-current", "true");
        b.addEventListener("click", function () {
          if (i === nr) { figur.scrollTop = 0; return; }
          var zielKnopf = zielFigur.querySelector(".g-zoom");
          if (!zielKnopf) return;
          schliessen(true);
          zielKnopf.click();
          var neu = zielFigur.querySelector(".grafik-wechsel [aria-current]");
          if (neu) neu.focus({ preventScroll: true });
        });
        leiste.appendChild(b);
      });
      leiste.appendChild(knopf);
      figur.prepend(leiste);
    } else {
      figur.prepend(knopf);
    }
    var ruhe = [];
    var platz, x, y;

    function taste(e) {
      if (e.key === "Escape" && !e.defaultPrevented) schliessen();
    }

    function schliessen(wechsel) {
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
      if (!wechsel) {
        (ursprung || knopf).focus({ preventScroll: true });
        ursprung = null;
      }
      window.scrollTo({ left: x, top: y, behavior: "instant" });
      window.dispatchEvent(new Event("resize"));
    }

    knopf.addEventListener("click", function () {
      if (platz) { schliessen(); return; }
      if (!ursprung) ursprung = knopf;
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
      if (leiste) galerie.forEach(function (g, i) {
        leiste.children[i].disabled = !g.querySelector(".g-zoom");
      });
      knopf.textContent = "Schließen · Esc";
      knopf.setAttribute("aria-expanded", "true");
      knopf.focus({ preventScroll: true });
      document.addEventListener("keydown", taste);
      window.dispatchEvent(new Event("resize"));
    });
  }

  // Beim direkten Aufruf eines Abschnitts setzt der Browser die Position
  // bereits vor dem Zeichnen der Grafiken. Nur Grafiken davor verschieben das Ziel.
  var reihenfolge = Array.from(document.querySelectorAll("main figure[data-kurz]"));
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
            if (v.width === "container") v.width = Math.max(150, el.clientWidth - 215);   // links stehen die Streckennamen, beide Teile sind gleich ausgerichtet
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
          if (spec.usermeta && spec.usermeta.schritte && view) schritte(el, spec, view);   // Satz direkt unter der Grafik
          if (view && spec.vconcat) szenarioText(el, spec, view);
          grossansicht(el);
          var offen = document.querySelector(".gross .grafik-wechsel");
          var stelle = reihenfolge.indexOf(el.closest("figure"));
          if (offen && stelle >= 0) offen.children[stelle].disabled = false;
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
