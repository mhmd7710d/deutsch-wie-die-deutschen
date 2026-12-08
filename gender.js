/* Deutsch wie die Deutschen — grammatical-gender colouring for German words.
   Nouns are painted by gender: masculine blue, feminine pink, neuter green.
   Plurals and proper names are left in the normal ink, because they have no
   single gender to show. Nothing here changes the text itself: only the colour
   of a word that is already on the page. */
(function () {
    "use strict";

    var M = "Abend Abschluss Alltag Anruf Apfel Appetit Artikel Arzt Ausweis Bahnhof Balkon Ball Bäcker Beruf Bescheid Besuch Brief Briefkasten Bruder Buch Bus Chef Computer Dank Deutschkurs Doktor Donnerstag Druck Elektriker Enkel Euro Fahrer Fehler Film Fisch Fluss Flüchtling Fortschritt Freitag Freund Fuß Fußball Geburtstag Grad Hauptbahnhof Herbst Herr Hund Hunger Husten Ingenieur Job Kaffee Karton Kellner Kollege Kopf Kuchen Kunde Kurs Lärm Lebenslauf Lehrer Mai Mann Markt Mittag Mittwoch Mietvertrag Moment Monat Montag Morgen Müll Mut Nachbar Nachmittag Nachteil Nachweis Name Onkel Park Platz Reis Rücken Ruf Samstag Satz Schalter Schnee Schritt Sommer Sonntag Spaß Sprecher Sport Sprachkurs Strand Streit Strom Student Supermarkt Tag Tee Teil Termin Test Text Tisch Transporter Traumberuf Techniker Umzug Unterschied Unterricht Urlaub Vater Verein Vormittag Vorteil Weg Winter Zahn Zahnarzt Zettel Zug Zucker";

    var F = "Angst Antwort Arbeit Aufgabe Augustwoche Bank Behörde Benachrichtigung Beschwerde Bewerbung Bibliothek Brücke Chance Datei Decke Diskussion E-Mail Einladung Entscheidung Entschuldigung Erfahrung Fahrkarte Fahrt Familie Feier Firma Frage Frau Freundin Geduld Geschichte Gesundheit Gitarre Grammatik Größe Hausverwaltung Heimat Heizung Herkunft Hilfe Hose Idee Jacke Katze Kollegin Kultur Küche Landschaft Lehrerin Lücke Meinung Miete Milch Minute Moschee Musik Mutter Mütze Nachbarin Nachricht Nacht Papiertonne Party Pfandflasche Pizza Post Praxis Prüfung Rechnung Reparatur Reise Ruhe Rücksendung Schwester Schule Seite Situation Sonne Stadt Stelle Straße Stunde Suppe Technik Tomate Tonne Tür Überschrift Uhr Uhrzeit Umwelt Uni Unterkunft Wirtschaft Woche Wohnung Wohnungssuche Zeit Zeitung Ärztin";

    var N = "Anschreiben Auto Bad Beispiel Bett Brot Brötchen Büro Café Deutsch-Tagebuch Dorf Ende Erlebnis Essen Fenster Fieber Formular Frühstück Gehalt Geld Geschäft Gespräch Glas Glück Handy Haus Hause Heft Hobby Hotel Internet Jahr Kabel Kino Konto Leben Lieblingsessen Lied Loch Meer Museum Niveau Paket Papier Personal Pfand Plastik Problem Restaurant Schlafzimmer Schwimmbad Smartphone Studium T-Shirt Tagebuch Telefon Telefonat Tennis Viertel Vorstellungsgespräch Wasser Wetter WLAN Wochenende Wohnzimmer Wort Wörterbuch Ziel Zimmer";

    var map = Object.create(null);
    function add(list, g) {
        list.split(/\s+/).forEach(function (w) {
            if (w) map[w] = g;
        });
    }
    add(M, "m");
    add(F, "f");
    add(N, "n");

    var ROOTS =
        '[lang="de"], .khs-text, .khs-word-de, .khs-phrase-de, .khs-item-de, .khs-title-de, .khs-option bdi, .khs-plan-story [lang="de"]';
    var SKIP = ".khs-who, .kh-legend, .g-m, .g-f, .g-n, .g-wrap";
    var WORD = /[\p{L}][\p{L}\u2019'\-]*/gu;

    function wrapTextNode(node) {
        var text = node.nodeValue;
        if (!text || !/\p{Lu}/u.test(text)) return false;
        var out = null;
        var last = 0;
        var m;
        WORD.lastIndex = 0;
        while ((m = WORD.exec(text)) !== null) {
            var w = m[0];
            if (!/^\p{Lu}/u.test(w)) continue;
            var g = map[w];
            if (!g) continue;
            if (!out) out = [];
            if (m.index > last) out.push(document.createTextNode(text.slice(last, m.index)));
            var span = document.createElement("span");
            span.className = "g-" + g;
            span.textContent = w;
            out.push(span);
            last = m.index + w.length;
        }
        if (!out) return false;
        if (last < text.length) out.push(document.createTextNode(text.slice(last)));
        var frag = document.createDocumentFragment();
        out.forEach(function (n) {
            frag.appendChild(n);
        });
        node.parentNode.replaceChild(frag, node);
        return true;
    }

    function colourRoot(root) {
        if (!root || root.nodeType !== 1) return;
        if (root.closest && root.closest(SKIP)) return;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: function (n) {
                if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                var p = n.parentNode;
                if (!p || (p.closest && p.closest(SKIP))) return NodeFilter.FILTER_REJECT;
                if (p.closest && !p.closest(ROOTS)) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            },
        });
        var nodes = [];
        var n;
        while ((n = walker.nextNode())) nodes.push(n);
        nodes.forEach(wrapTextNode);
    }

    function colourAll() {
        document.querySelectorAll(ROOTS).forEach(function (el) {
            colourRoot(el);
        });
    }

    function addLegend() {
        var header = document.querySelector(".file-header");
        if (!header || header.querySelector(".kh-legend")) return;
        var box = document.createElement("div");
        box.className = "kh-legend";
        box.setAttribute("dir", "rtl");
        box.innerHTML =
            '<span class="kh-legend-label">ألوان الكلمات:</span>' +
            '<span class="kh-legend-item kh-g-m"><i></i>مذكّر</span>' +
            '<span class="kh-legend-item kh-g-f"><i></i>مؤنّث</span>' +
            '<span class="kh-legend-item kh-g-n"><i></i>محايد</span>';
        header.appendChild(box);
    }

    var scheduled = false;
    var writing = false;

    function run() {
        scheduled = false;
        if (writing) return;
        writing = true;
        try {
            addLegend();
            colourAll();
        } finally {
            // let the browser settle before watching again
            setTimeout(function () {
                writing = false;
            }, 0);
        }
    }

    function schedule() {
        if (scheduled || writing) return;
        scheduled = true;
        setTimeout(run, 80);
    }

    function start() {
        run();
        var root = document.getElementById("root") || document.body;
        new MutationObserver(function (records) {
            if (writing) return;
            for (var i = 0; i < records.length; i++) {
                var r = records[i];
                if (r.type === "childList" && (r.addedNodes.length || r.removedNodes.length)) return schedule();
                if (r.type === "characterData") return schedule();
            }
        }).observe(root, { childList: true, subtree: true, characterData: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }
})();
