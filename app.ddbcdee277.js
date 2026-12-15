document.documentElement.classList.add("js");
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
addEventListener("offline", () => { if (document.querySelector(".offline-note")) return; const d = document.createElement("div"); d.className = "offline-note"; d.setAttribute("role", "status"); d.textContent = "Offline: bereits besuchte Seiten funktionieren weiter."; document.body.appendChild(d); });
addEventListener("online", () => { const d = document.querySelector(".offline-note"); if (d) d.remove(); });
const HERO_ART = `<svg viewBox="0 0 560 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="ha-t ha-d"><title id="ha-t">Pflegefachperson begleitet eine ältere Patientin</title><desc id="ha-d">Eine Pflegefachperson kniet neben einer älteren Frau im Sessel und hält ihre Hand. Daneben schweben eine Karte mit Pulskurve und ein Häkchen.</desc>
<defs>
<linearGradient id="ha-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3eadc"/><stop offset="1" stop-color="#ebdfcc"/></linearGradient>
<filter id="ha-sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#3a2a14" flood-opacity=".14"/></filter>
</defs>
<g id="buehne">
<path d="M78 404C30 352 28 250 74 176 124 96 214 52 310 56c104 4 190 70 214 168 22 92-14 168-74 192-62 24-118 4-186 8-82 4-142 32-186-20z" fill="url(#ha-bg)"/>
<circle cx="452" cy="104" r="58" fill="#dfe7e0"/>
<circle cx="222" cy="58" r="5" fill="#b48a4c"/><circle cx="500" cy="300" r="4" fill="#b48a4c" opacity=".7"/><circle cx="64" cy="270" r="3.5" fill="#14304f" opacity=".35"/>
<ellipse cx="290" cy="410" rx="210" ry="14" fill="#14304f" opacity=".08"/>
</g>
<g id="pflanze">
<path d="M478 404h44l-6-48h-32z" fill="#c9a676"/>
<path d="M500 358c-2-34-22-56-40-64 6 26 20 48 40 64zM500 358c6-36 26-58 46-62-6 28-22 50-46 62zM500 358c-1-40 6-72 4-92-12 22-14 60-4 92z" fill="#7f9c86"/>
</g>
<g id="sessel">
<rect x="96" y="196" width="54" height="196" rx="26" fill="#9fb3a4"/>
<rect x="104" y="300" width="186" height="58" rx="22" fill="#b7c8bb"/>
<rect x="92" y="286" width="44" height="76" rx="20" fill="#8ea595"/>
<rect x="256" y="286" width="40" height="76" rx="20" fill="#8ea595"/>
<path d="M120 362v42M270 362v42" stroke="#6e8577" stroke-width="10" stroke-linecap="round"/>
</g>
<g id="patientin">
<path d="M176 312h60c12 0 18 8 18 18v62" stroke="#2c3644" stroke-width="27" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="262" cy="402" rx="18" ry="8" fill="#1f2731"/><path d="M186 318h66c12 0 18 8 18 18v60" stroke="#3d4b5e" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<ellipse cx="284" cy="404" rx="20" ry="9" fill="#2a3442"/>
<path d="M150 232c4-20 22-32 44-32s38 12 42 32l10 92H146z" fill="#d9a493"/>
<path d="M194 204v34" stroke="#c48f7d" stroke-width="2" opacity=".6"/>
<rect x="184" y="186" width="20" height="22" rx="8" fill="#e6bfa3"/>
<circle cx="194" cy="166" r="27" fill="#e6bfa3"/>
<path d="M167 162c0-20 14-31 28-31 16 0 28 10 28 26-6-6-14-9-22-9-12 0-22 6-34 14z" fill="#e4e3e0"/>
<circle cx="171" cy="150" r="11" fill="#e4e3e0"/>
<path d="M226 244c10 22 22 40 40 50" stroke="#d9a493" stroke-width="20" stroke-linecap="round" fill="none"/>
<circle cx="270" cy="296" r="10" fill="#e6bfa3"/>
</g>
<g id="pflegende">
<path d="M372 404c0-30-2-54-6-74l-32 4c-6 26-8 48-8 70z" fill="#22476e"/>
<path d="M346 404h-38c0-16 10-22 24-22z" fill="#1a2b3f"/>
<path d="M378 330c22 0 36 12 40 40l6 34h-44" fill="#22476e"/>
<path d="M424 404h-48c0-14 10-20 24-20 14 0 24 6 24 20z" fill="#1a2b3f"/>
<path d="M330 212c6-22 24-34 46-34s40 12 46 34l8 128H322z" fill="#14304f"/>
<path d="M358 182l18 30 18-30" fill="none" stroke="#5f84ad" stroke-width="4" stroke-linejoin="round"/>
<path d="M352 186c-8 30-2 56 12 62M402 186c6 28 2 50-10 60" fill="none" stroke="#c9a676" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="392" cy="250" r="7" fill="none" stroke="#c9a676" stroke-width="3.5"/>
<rect x="366" y="152" width="20" height="26" rx="8" fill="#b27b58"/>
<circle cx="376" cy="128" r="29" fill="#b27b58"/>
<path d="M346 126c0-22 14-34 32-34 18 0 30 12 30 30-10-4-20-14-26-22-6 14-20 22-36 26z" fill="#2a211d"/>
<circle cx="404" cy="104" r="12" fill="#2a211d"/>
<path d="M336 236c-14 30-30 52-54 62" stroke="#14304f" stroke-width="22" stroke-linecap="round" fill="none"/>
<circle cx="280" cy="300" r="11" fill="#b27b58"/>
<path d="M420 236c10 24 12 44 4 60" stroke="#14304f" stroke-width="20" stroke-linecap="round" fill="none"/>
<rect x="398" y="276" width="46" height="60" rx="8" fill="#f8f4ec" stroke="#c9a676" stroke-width="3" transform="rotate(-8 421 306)"/>
<path d="M410 296h22M410 308h16M410 320h20" stroke="#c9b48f" stroke-width="3" stroke-linecap="round" transform="rotate(-8 421 306)"/>
<circle cx="424" cy="298" r="9" fill="#b27b58"/>
</g>
<g transform="translate(-16 -72)"><g class="fl1" filter="url(#ha-sh)">
<rect x="52" y="104" width="150" height="80" rx="18" fill="#fff"/>
<path class="pulse" style="--len:170" d="M68 152h26l8-20 12 36 10-26 6 10h40" fill="none" stroke="#14304f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="182" cy="152" r="5" fill="#b48a4c"/>
<rect x="68" y="120" width="44" height="6" rx="3" fill="#e7dfd2"/>
</g></g>
<g class="fl2" filter="url(#ha-sh)">
<rect x="432" y="176" width="96" height="52" rx="16" fill="#fff"/>
<circle cx="458" cy="202" r="13" fill="#e5f2e9"/>
<path d="m452 202 4.5 4.5 8-8.5" fill="none" stroke="#1e7547" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="478" y="194" width="34" height="6" rx="3" fill="#e7dfd2"/><rect x="478" y="206" width="22" height="6" rx="3" fill="#efe6d8"/>
</g>
</svg>`;
const NUGGETS = [
  {
    id: "haendehygiene", topic: "Hygiene", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Händehygiene: die 5 Momente",
    teaser: "Wann und wie desinfiziere ich die Hände richtig? Hautflora, Technik und die häufigsten Fehler.",
    lead: "Die Hände sind der wichtigste Übertragungsweg für Spitalinfektionen. Richtig angewendet ist die Händedesinfektion die wirksamste einzelne Massnahme, um Patientinnen und Patienten zu schützen.",
    theory: [
      { h: "Warum Händehygiene so wichtig ist",
        p: ["In der Schweiz erkranken gemäss Bundesamt für Gesundheit jedes Jahr rund 60'000 Patientinnen und Patienten an einer Infektion, die sie sich im Spital zugezogen haben. Ein grosser Teil dieser Infektionen wird über die Hände des Personals übertragen und wäre vermeidbar.",
            "Bei jedem Kontakt mit einer Person oder ihrer Umgebung nehmen die Hände Keime auf. Ohne Desinfektion tragen wir diese Keime zur nächsten Person, auf Material oder in eine Wunde."] },
      { h: "Residente und transiente Hautflora",
        p: ["Auf unserer Haut leben zwei Gruppen von Mikroorganismen. Die Unterscheidung erklärt, warum die Desinfektion so gut wirkt."],
        table: { head: ["", "Residente Flora", "Transiente Flora"], rows: [
          ["Herkunft", "Lebt dauerhaft in den Hautschichten", "Durch Kontakt aufgenommen"],
          ["Gefahr", "Meist harmlos, schützt die Haut", "Kann Krankheitserreger enthalten, z. B. MRSA"],
          ["Entfernung", "Kaum vollständig möglich", "Durch Desinfektion sehr gut entfernbar"] ] } },
      { h: "Die richtige Technik",
        p: ["Desinfektionsmittel in die trockene Hohlhand geben, etwa 3 ml oder so viel, dass die Hände 30 Sekunden lang feucht bleiben. Dann alle Flächen einreiben, bis die Hände trocken sind."],
        list: ["Handflächen und Handrücken", "Fingerzwischenräume", "Daumen, rundum", "Fingerkuppen und Nagelfalze", "Handgelenke"],
        after: "Am häufigsten vergessen werden Daumen, Fingerkuppen und Handrücken. Genau dort bleiben dann Keime zurück." },
      { h: "Desinfizieren oder waschen?",
        p: ["Alkoholische Händedesinfektion wirkt schneller und besser als Waschen und schont die Haut mehr. Waschen ist nur nötig, wenn die Hände sichtbar verschmutzt sind, und nach Kontakt mit Clostridioides difficile oder anderen sporenbildenden Erregern: Alkohol tötet Sporen nicht ab, das Waschen entfernt sie mechanisch.",
            "Häufiges Waschen trocknet die Haut aus. Rissige Haut ist schwerer zu desinfizieren. Darum gehört regelmässige Hautpflege zur Händehygiene."] },
      { h: "Voraussetzungen",
        list: ["Kurze, saubere Fingernägel ohne Nagellack, Gel oder künstliche Nägel", "Kein Schmuck an Händen und Unterarmen, auch keine Uhr und kein Ehering", "Ärmel bis zum Ellbogen frei", "Verletzungen an den Händen wasserfest abdecken"] }
    ],
    points: [
      "Moment 1: vor dem Patientenkontakt",
      "Moment 2: vor einer aseptischen Tätigkeit (z. B. Verbandwechsel, Katheter)",
      "Moment 3: nach Kontakt mit potenziell infektiösem Material (Körperflüssigkeiten, Ausscheidungen)",
      "Moment 4: nach dem Patientenkontakt",
      "Moment 5: nach Kontakt mit der unmittelbaren Patientenumgebung (Bett, Nachttisch, Monitor)"
    ],
    merke: "30 Sekunden einreiben, bis die Hände trocken sind. Handschuhe ersetzen die Händedesinfektion nicht: Nach dem Ausziehen immer desinfizieren.",
    facts: [
      "Unter einem Ring ist die Keimzahl deutlich höher als auf der übrigen Haut. Deshalb gilt Schmuckverbot, auch für Eheringe.",
      "Handschuhe haben oft winzige, unsichtbare Löcher. Beim Ausziehen werden die Hände zudem leicht kontaminiert.",
      "Die 5 Momente wurden 2009 von der Weltgesundheitsorganisation (WHO) eingeführt und gelten weltweit als Standard."
    ],
    levelNotes: { AGS: "Du wendest die 5 Momente bei jeder Grundpflege an und achtest auf die Voraussetzungen wie Schmuck und Nägel.", FaGe: "Du erkennst aseptische Tätigkeiten selbständig und leitest AGS in der korrekten Technik an.", HF: "Du beobachtest die Händehygiene im Team, sprichst Lücken wertschätzend an und kennst die Massnahmen bei speziellen Erregern." },
    quiz: [
      { q: "Du hast das Bett frisch bezogen, die Patientin war nicht im Zimmer. Ist eine Händedesinfektion nötig?", o: ["Nein, es gab keinen Patientenkontakt", "Ja, Moment 5: Kontakt mit der Patientenumgebung", "Nur wenn das Bett sichtbar verschmutzt war"], a: 1, e: "Die Patientenumgebung ist mit den Keimen der Patientin besiedelt. Moment 5 gilt auch ohne direkten Kontakt." },
      { q: "Wie lange reibst du das Desinfektionsmittel ein?", o: ["10 Sekunden, dann an der Luft trocknen", "30 Sekunden, bis die Hände trocken sind", "1 Minute, danach mit Papier abtrocknen"], a: 1, e: "30 Sekunden. Erst wenn die Hände trocken sind, ist die Wirkung vollständig." },
      { q: "Welche Aussage zu den Voraussetzungen stimmt?", o: ["Ein glatter Ehering ist erlaubt", "Kurze Gelnägel sind erlaubt", "Kurze Naturnägel, kein Schmuck an Händen und Unterarmen"], a: 2, e: "Ringe, Uhren, Nagellack und künstliche Nägel verhindern eine wirksame Desinfektion." },
      { q: "Warum wäscht du bei Clostridioides difficile die Hände zusätzlich?", o: ["Weil Alkohol die Sporen nicht abtötet", "Weil Waschen hautschonender ist", "Weil Desinfektionsmittel dort verboten ist"], a: 0, e: "Sporen überleben den Alkohol. Durch Waschen werden sie mechanisch entfernt." },
      { q: "Du ziehst nach dem Verbandwechsel die Handschuhe aus. Was folgt?", o: ["Nichts, die Hände waren ja geschützt", "Hände desinfizieren", "Neue Handschuhe anziehen"], a: 1, e: "Handschuhe können undicht sein, und beim Ausziehen werden die Hände leicht kontaminiert." }
    ],
    transfer: "Beobachte bei deinem nächsten Dienst eine Pflegesituation: Wo genau lagen die 5 Momente? Wurde jeder Moment eingehalten? Wo wäre ein zusätzlicher Spender hilfreich?",
    src: "WHO: My 5 Moments for Hand Hygiene; Swissnoso Empfehlungen zur Händehygiene; BAG, Strategie NOSO"
  },
  {
    id: "vitalzeichen", topic: "Beobachten", levels: ["AGS","FaGe"], min: 9,
    title: "Vitalzeichen: Normwerte beim Erwachsenen",
    teaser: "Puls, Atmung, Blutdruck, Temperatur und Sauerstoffsättigung richtig messen und einordnen.",
    lead: "Vitalzeichen zeigen früh, wenn sich der Zustand eines Menschen verändert. Entscheidend ist eine korrekte Messung, das Wissen um den Normbereich und der Vergleich mit den bisherigen Werten der Person.",
    theory: [
      { h: "Normwerte im Überblick", fig: "normwerte", figcap: "Grün: Normbereich bei Erwachsenen. Rot: Abweichung, die du meldest.",
        table: { head: ["Vitalzeichen", "Normbereich Erwachsene", "Abweichung"], rows: [
          ["Puls", "60 bis 100 pro Minute", "Über 100: Tachykardie, unter 60: Bradykardie"],
          ["Atemfrequenz", "12 bis 20 pro Minute", "Über 20: Tachypnoe, unter 12: Bradypnoe"],
          ["Blutdruck", "Unter 140/90 mmHg, optimal um 120/80", "Ab 140/90: Hypertonie, unter 100/60: Hypotonie"],
          ["Temperatur", "36,0 bis 37,5 °C", "37,6 bis 38,0: subfebril, über 38,0: Fieber"],
          ["Sauerstoffsättigung", "95 bis 100 %", "Bei chronischer Lungenerkrankung gelten ärztliche Zielwerte"] ] } },
      { h: "Puls",
        p: ["Gemessen wird meist an der Arteria radialis mit Zeige-, Mittel- und Ringfinger, nie mit dem Daumen, weil man sonst den eigenen Puls spürt. Beobachtet werden Frequenz, Rhythmus und Stärke.",
            "Ist der Puls regelmässig, reichen 30 Sekunden mal zwei. Ist er unregelmässig, wird immer eine volle Minute gezählt."] },
      { h: "Atmung",
        p: ["Die Atemfrequenz wird am besten unbemerkt gezählt, zum Beispiel direkt nach der Pulsmessung, während die Finger noch am Handgelenk liegen. Wer weiss, dass seine Atmung beobachtet wird, atmet anders.",
            "Neben der Frequenz zählen Tiefe, Rhythmus, Geräusche und Anstrengung: Setzt die Person die Atemhilfsmuskulatur ein? Kann sie in ganzen Sätzen sprechen?"] },
      { h: "Blutdruck",
        list: ["Vor der Messung mindestens 5 Minuten Ruhe, sitzend oder liegend", "Oberarm auf Herzhöhe, Manschette am nackten Arm", "Passende Manschettengrösse: Eine zu kleine Manschette ergibt falsch hohe Werte, eine zu grosse falsch tiefe", "Nicht am Arm mit Infusion, Shunt oder nach Lymphknotenentfernung messen"] },
      { h: "Temperatur und Sauerstoffsättigung",
        p: ["Die Temperatur hängt vom Messort ab. Rektal gemessen liegt sie etwa 0,5 °C höher als unter der Achsel. Darum den Messort immer dokumentieren und bei der gleichen Person beibehalten.",
            "Die Pulsoxymetrie ist schnell, aber störanfällig: Kalte Finger, Nagellack, Bewegung oder schlechte Durchblutung führen zu falschen Werten. Prüfe, ob die Pulskurve sauber ist."] }
    ],
    points: [
      "Puls 60 bis 100, Atemfrequenz 12 bis 20 pro Minute",
      "Blutdruck unter 140/90 mmHg, optimal um 120/80 mmHg",
      "Temperatur 36,0 bis 37,5 °C, Messort dokumentieren",
      "Sauerstoffsättigung 95 bis 100 %",
      "Ein einzelner Wert sagt wenig: Vergleiche immer mit den Vorwerten"
    ],
    merke: "Die Atemfrequenz ist der empfindlichste Frühwarnwert und wird am häufigsten vergessen. Immer eine volle Minute zählen.",
    facts: [
      "Der Schockindex ist Puls geteilt durch systolischen Blutdruck. Normal ist etwa 0,5. Ein Wert über 1 weist auf einen drohenden Schock hin.",
      "Eine erhöhte Atemfrequenz zeigt sich oft Stunden vor einer schweren Verschlechterung, zum Beispiel bei einer Sepsis.",
      "Bei einer Kohlenmonoxidvergiftung zeigt das Pulsoxymeter falsch normale Werte, obwohl die Person zu wenig Sauerstoff hat."
    ],
    levelNotes: { AGS: "Du misst korrekt, dokumentierst sauber und meldest Abweichungen sofort der zuständigen Fachperson.", FaGe: "Du interpretierst Werte im Verlauf, erkennst Zusammenhänge und leitest Massnahmen nach Verordnung ein." },
    quiz: [
      { q: "Ein Patient hat eine Atemfrequenz von 26 pro Minute. Wie schätzt du das ein?", o: ["Normal", "Erhöht, sofort melden", "Zu tief"], a: 1, e: "Über 20 pro Minute ist erhöht. Ab 25 ist es ein deutliches Warnzeichen." },
      { q: "Der Puls ist unregelmässig. Wie lange zählst du?", o: ["15 Sekunden mal vier", "30 Sekunden mal zwei", "Eine volle Minute"], a: 2, e: "Bei unregelmässigem Puls ergibt nur eine volle Minute einen zuverlässigen Wert." },
      { q: "Du verwendest bei einem kräftigen Oberarm eine zu kleine Manschette. Was passiert?", o: ["Der Wert ist falsch hoch", "Der Wert ist falsch tief", "Kein Einfluss"], a: 0, e: "Eine zu kleine Manschette braucht mehr Druck, um die Arterie zu verschliessen. Das ergibt falsch hohe Werte." },
      { q: "Puls 120 pro Minute, Blutdruck 100/60 mmHg. Wie hoch ist der Schockindex?", o: ["0,8", "1,2", "2,0"], a: 1, e: "120 geteilt durch 100 ergibt 1,2. Über 1 weist auf einen drohenden Schock hin: sofort melden." },
      { q: "Was ist wichtiger als ein einzelner Messwert?", o: ["Die Uhrzeit der Messung", "Der Verlauf im Vergleich zu den Vorwerten", "Das Messgerät"], a: 1, e: "Ein Wert im Normbereich kann trotzdem eine deutliche Veränderung bedeuten." }
    ],
    transfer: "Suche in der Dokumentation einer Person deiner Bezugsgruppe die Vitalzeichen der letzten drei Tage. Erkennst du einen Trend? Berechne den Schockindex.",
    src: "Thiemes Pflege (Thieme Verlag); Schweizerische Herzstiftung, Blutdruckwerte; ESH Leitlinie Hypertonie"
  },
  {
    id: "dekubitus", topic: "Prophylaxen", levels: ["FaGe","HF"], min: 10,
    title: "Dekubitusprophylaxe und Braden-Skala",
    teaser: "Wie ein Dekubitus entsteht, wie du das Risiko einschätzt und was wirklich schützt.",
    lead: "In der Rehabilitation sind viele Patientinnen und Patienten wenig mobil, sitzen lange im Rollstuhl oder spüren Druck schlecht. Ein Dekubitus verursacht Schmerzen, verlängert den Aufenthalt und gefährdet das Rehaziel.",
    theory: [
      { h: "Was ist ein Dekubitus?",
        p: ["Ein Dekubitus ist eine lokal begrenzte Schädigung der Haut und des darunterliegenden Gewebes, meist über einem Knochenvorsprung. Er entsteht durch Druck oder durch Druck in Kombination mit Scherkräften.",
            "Wird Gewebe länger zusammengedrückt, werden die kleinen Blutgefässe verschlossen. Die Zellen bekommen keinen Sauerstoff mehr und sterben ab. Bei gefährdeten Menschen kann das bereits nach kurzer Zeit passieren. Scherkräfte entstehen, wenn die Haut an der Unterlage haftet, das Skelett aber verrutscht, etwa beim Hochrutschen im Bett."] },
      { h: "Gefährdete Körperstellen", fig: "druckstellen", figcap: "Druckstellen entstehen dort, wo Knochen nahe unter der Haut auf der Unterlage aufliegen.",
        table: { head: ["Position", "Besonders gefährdet"], rows: [
          ["Rückenlage", "Kreuzbein (Sakrum), Fersen, Hinterkopf, Ellbogen"],
          ["Seitenlage", "Grosser Rollhügel (Trochanter), Knöchel, Ohr, Schulter"],
          ["Sitzen, z. B. im Rollstuhl", "Sitzbeinhöcker, Steissbein"] ] } },
      { h: "Die Kategorien", fig: "kategorien", figcap: "Schematischer Hautschnitt: Je höher die Kategorie, desto tiefer reicht die Schädigung.",
        list: ["Kategorie 1: nicht wegdrückbare Rötung bei intakter Haut", "Kategorie 2: Teilverlust der Haut, z. B. Blase oder flache, offene Wunde", "Kategorie 3: Verlust aller Hautschichten, Fettgewebe sichtbar", "Kategorie 4: vollständiger Gewebeverlust, Knochen, Sehne oder Muskel liegen frei"],
        after: "Dazu kommen der nicht kategorisierbare Dekubitus (Wundgrund bedeckt) und die vermutete tiefe Gewebeschädigung (violette, geschlossene Haut)." },
      { h: "Die Braden-Skala",
        p: ["Die Braden-Skala bewertet sechs Bereiche: sensorisches Empfindungsvermögen, Feuchtigkeit, Aktivität, Mobilität, Ernährung sowie Reibung und Scherkräfte. Es gibt 6 bis 23 Punkte. Je tiefer der Wert, desto höher das Risiko. Ab 18 Punkten und tiefer besteht ein Risiko."] },
      { h: "Was wirklich schützt",
        list: ["Bewegung fördern: Jede eigene Bewegung entlastet, auch kleine Mikrobewegungen", "Positionswechsel nach individuellem Plan, z. B. 30-Grad-Seitenlage", "Fersen frei lagern, das Kissen liegt unter der Wade", "Druckverteilende Matratzen und Sitzkissen gezielt einsetzen", "Im Rollstuhl regelmässig Gewicht verlagern, nach therapeutischer Vorgabe", "Haut trocken halten, pflegen und täglich kontrollieren", "Auf ausreichende Ernährung und Flüssigkeit achten"],
        after: "Nicht empfohlen sind das Massieren geröteter Haut, Eis und Föhnen («Eisen und Föhnen») sowie Gummiringe. Sie schädigen das Gewebe zusätzlich." }
    ],
    points: [
      "Dekubitus entsteht durch Druck und Scherkräfte über Knochenvorsprüngen",
      "Braden-Skala: 6 Bereiche, 6 bis 23 Punkte, ab 18 und tiefer besteht ein Risiko",
      "Fingertest: Bleibt die Rötung beim Eindrücken bestehen, ist es Kategorie 1",
      "Bewegung fördern, Positionswechsel, Fersen frei lagern, Haut täglich kontrollieren",
      "Gerötete Haut nie massieren"
    ],
    merke: "Die Skala ersetzt nicht den klinischen Blick. Die tägliche Hautinspektion an Sakrum, Fersen, Trochanter und Sitzbeinhöckern bleibt Pflicht.",
    facts: [
      "Ein Dekubitus der Kategorie 4 kann Monate brauchen, bis er verheilt ist. Vorbeugen ist viel einfacher als behandeln.",
      "Der Fingertest funktioniert auch mit einem durchsichtigen Spatel: Durch das Glas siehst du, ob die Rötung verschwindet.",
      "Auch medizinische Geräte wie Sauerstoffbrillen, Katheter oder Schienen können einen Dekubitus verursachen."
    ],
    levelNotes: { FaGe: "Du führst die Einschätzung durch, setzt die geplanten Massnahmen um und dokumentierst Hautveränderungen genau.", HF: "Du beurteilst das Risiko im Gesamtbild, planst Massnahmen interprofessionell und evaluierst ihre Wirkung." },
    quiz: [
      { q: "Eine Patientin hat 14 Punkte auf der Braden-Skala. Was bedeutet das?", o: ["Kein Risiko", "Erhöhtes Dekubitusrisiko", "Die Skala wurde falsch ausgefüllt"], a: 1, e: "Werte von 18 und tiefer zeigen ein Risiko an. 14 liegt deutlich darunter." },
      { q: "Die Rötung an der Ferse bleibt beim Fingertest bestehen. Welche Kategorie liegt vor?", o: ["Keine, das ist normal", "Kategorie 1", "Kategorie 3"], a: 1, e: "Eine nicht wegdrückbare Rötung bei intakter Haut entspricht Kategorie 1." },
      { q: "Am Sakrum findest du eine Blase. Welche Kategorie?", o: ["Kategorie 1", "Kategorie 2", "Kategorie 4"], a: 1, e: "Eine Blase bedeutet einen Teilverlust der Haut, also Kategorie 2." },
      { q: "Welche Stelle ist bei Menschen im Rollstuhl besonders gefährdet?", o: ["Hinterkopf", "Sitzbeinhöcker", "Ohr"], a: 1, e: "Im Sitzen liegt das Gewicht auf den Sitzbeinhöckern und dem Steissbein." },
      { q: "Eine Kollegin will eine gerötete Stelle massieren, «damit sie besser durchblutet wird». Was sagst du?", o: ["Gute Idee", "Nicht massieren, das schädigt das Gewebe zusätzlich", "Nur mit Lotion"], a: 1, e: "Massage auf geröteter Haut verstärkt den Schaden im bereits geschädigten Gewebe." }
    ],
    transfer: "Führe bei einer Person deiner Bezugsgruppe die Braden-Einschätzung durch und vergleiche sie mit der letzten dokumentierten. Inspiziere dabei gezielt Sakrum und Fersen.",
    src: "EPUAP, NPIAP, PPPIA: Prevention and Treatment of Pressure Ulcers, International Guideline; DNQP Expertenstandard Dekubitusprophylaxe"
  },
  {
    id: "sturz", topic: "Prophylaxen", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Sturzprophylaxe in der Reha",
    teaser: "Mehr Mobilität bedeutet mehr Sturzrisiko. Risikofaktoren erkennen und Training sicher gestalten.",
    lead: "In der Rehabilitation üben Menschen neue Bewegungen und werden wieder selbständig. Das Ziel ist deshalb nicht weniger Bewegung, sondern sichere Bewegung.",
    theory: [
      { h: "Was gilt als Sturz?",
        p: ["Ein Sturz ist jedes Ereignis, bei dem eine Person unbeabsichtigt auf dem Boden oder einer tieferen Ebene zu liegen kommt. Auch ein «sanftes Hinunterrutschen» vom Stuhl zählt und wird dokumentiert.",
            "Die Folgen gehen über Verletzungen wie Hüftfrakturen hinaus. Viele Menschen entwickeln nach einem Sturz Angst vor dem nächsten, bewegen sich weniger und verlieren dadurch Kraft. So steigt das Risiko weiter."] },
      { h: "Risikofaktoren", fig: "zimmer", figcap: "Ein sturzsicheres Zimmer: Prüfe diese sechs Punkte, bevor du das Zimmer verlässt.",
        table: { head: ["In der Person", "In der Umgebung"], rows: [
          ["Frühere Stürze", "Schlechte Beleuchtung, besonders nachts"],
          ["Schwäche, Gang- und Gleichgewichtsstörungen", "Stolperfallen, nasse Böden, Kabel"],
          ["Schwindel, Blutdruckabfall beim Aufstehen", "Ungeeignete Schuhe oder Socken"],
          ["Seh- und Hörstörungen", "Bett zu hoch, Bremsen gelöst"],
          ["Inkontinenz, Harndrang", "Hilfsmittel falsch eingestellt oder ausser Reichweite"],
          ["Verwirrtheit, Demenz", "Klingel nicht erreichbar"] ] } },
      { h: "Medikamente als Risiko",
        p: ["Einige Medikamente erhöhen das Sturzrisiko deutlich: Schlaf- und Beruhigungsmittel (z. B. Benzodiazepine), Neuroleptika, Antidepressiva, Opioide, blutdrucksenkende Mittel und Diuretika. Besonders kritisch ist eine neue Verordnung oder eine Dosiserhöhung.",
            "Wer Blutverdünner (Antikoagulanzien) einnimmt, hat bei einem Sturz ein höheres Risiko für Blutungen, zum Beispiel im Kopf."] },
      { h: "Sicher aufstehen",
        p: ["Beim Aufstehen sackt das Blut in die Beine, der Blutdruck kann kurz abfallen (orthostatische Hypotonie). Die Person zuerst an der Bettkante sitzen lassen, Füsse bewegen, nach Schwindel fragen. Erst dann aufstehen."] },
      { h: "Nach einem Sturz",
        list: ["Ruhe bewahren, die Person nicht sofort hochziehen", "Ansprechen, Bewusstsein, Schmerzen und Verletzungen prüfen", "Hilfe holen, Fachperson informieren", "Erst nach Beurteilung gemeinsam und sicher aufhelfen", "Bei Kopfanprall, besonders mit Antikoagulation: ärztliche Beurteilung und neurologische Überwachung", "Sturzprotokoll ausfüllen und Ursachen im Team besprechen"] }
    ],
    points: [
      "Risikofaktoren liegen in der Person, in der Umgebung und in Medikamenten",
      "Bremsen, Klingel, Licht, rutschfeste Schuhe: die Umgebung bei jedem Verlassen prüfen",
      "Vor dem Aufstehen an der Bettkante sitzen lassen",
      "Nach einem Sturz zuerst beurteilen, dann aufhelfen",
      "Jeden Sturz dokumentieren und Ursachen analysieren"
    ],
    merke: "Die meisten Stürze passieren beim Aufstehen und auf dem Weg zur Toilette, besonders nachts.",
    facts: [
      "Bettgitter verhindern Stürze nicht zuverlässig. Wer darüber klettert, fällt aus grösserer Höhe. Bettgitter gelten zudem als freiheitsbeschränkende Massnahme und müssen begründet und dokumentiert werden.",
      "Der Timed Up and Go Test misst, wie lange eine Person braucht, um aufzustehen, drei Meter zu gehen, umzukehren und sich wieder zu setzen. Ein Wert über etwa 12 bis 14 Sekunden weist auf ein erhöhtes Sturzrisiko hin.",
      "Regelmässiges Kraft- und Gleichgewichtstraining senkt das Sturzrisiko nachweislich."
    ],
    levelNotes: { AGS: "Du sicherst die Umgebung bei jedem Verlassen des Zimmers und begleitest beim Aufstehen.", FaGe: "Du erkennst Risikofaktoren, auch bei Medikamenten, und informierst das Team.", HF: "Du schätzt das Sturzrisiko ein und planst Massnahmen interprofessionell mit Physio- und Ergotherapie." },
    quiz: [
      { q: "Du findest einen Patienten am Boden. Was tust du zuerst?", o: ["Ihn schnell ins Bett heben", "Ansprechen, Verletzungen prüfen, Hilfe holen", "Das Sturzprotokoll ausfüllen"], a: 1, e: "Zuerst Bewusstsein und Verletzungen prüfen. Erst danach wird gemeinsam und sicher aufgeholfen." },
      { q: "Wann passieren die meisten Stürze?", o: ["Beim Mittagessen", "Beim Aufstehen und auf dem Weg zur Toilette", "In der Therapie"], a: 1, e: "Besonders nachts, wenn Harndrang, Müdigkeit und Dunkelheit zusammenkommen." },
      { q: "Eine Patientin wird beim Aufstehen schwindlig. Was hilft vorbeugend?", o: ["Schnell aufstehen, damit es vorbei ist", "Zuerst an der Bettkante sitzen, Füsse bewegen, dann aufstehen", "Nicht mehr aufstehen lassen"], a: 1, e: "So kann sich der Kreislauf anpassen. Bewegung ganz zu vermeiden schadet in der Reha." },
      { q: "Ein Patient mit Blutverdünner ist gestürzt und hat sich den Kopf angeschlagen. Er sagt, es gehe ihm gut. Was ist richtig?", o: ["Weiter wie bisher", "Ärztliche Beurteilung und neurologische Überwachung", "Ein Kühlbeutel genügt"], a: 1, e: "Unter Antikoagulation können sich Hirnblutungen verzögert zeigen." },
      { q: "Welche Aussage zu Bettgittern stimmt?", o: ["Sie verhindern Stürze zuverlässig", "Sie können die Verletzungsschwere erhöhen und sind eine freiheitsbeschränkende Massnahme", "Sie sind bei allen über 80 Pflicht"], a: 1, e: "Wer darüber klettert, fällt aus grösserer Höhe. Der Einsatz muss begründet und dokumentiert werden." }
    ],
    transfer: "Gehe heute in ein Zimmer deiner Station und prüfe die Umgebung auf Stolperfallen. Schau dir zudem die Medikamentenliste einer sturzgefährdeten Person an: Welche Medikamente erhöhen das Risiko?",
    src: "DNQP Expertenstandard Sturzprophylaxe; Stiftung Patientensicherheit Schweiz; BFU, Sturzprävention"
  },
  {
    id: "pflegeprozess", topic: "Berufsrolle", levels: ["FaGe","HF"], min: 9,
    title: "Der Pflegeprozess in sechs Schritten",
    teaser: "Vom Erfassen bis zur Evaluation: das Gerüst für jede Pflegeplanung, mit SMART-Zielen.",
    lead: "Der Pflegeprozess ist eine systematische Arbeitsmethode. Er sorgt dafür, dass Pflege geplant, nachvollziehbar und überprüfbar ist, statt zufällig oder nach Gewohnheit.",
    theory: [
      { h: "Ein Regelkreis, kein Formular", fig: "pflegeprozess", figcap: "Nach der Evaluation beginnt der Kreis von vorn.",
        p: ["Das Modell von Verena Fiechter und Martha Meier beschreibt den Pflegeprozess in sechs Schritten. Es wird in der Schweiz seit Jahrzehnten in der Ausbildung verwendet. Der Prozess ist nie abgeschlossen: Nach der Evaluation beginnt er von vorn, weil sich der Zustand der Person verändert.",
            "Der Pflegeprozess ist nicht nur ein Problemlöseprozess, sondern auch ein Beziehungsprozess. Die Person und ihre Angehörigen werden in jeden Schritt einbezogen."] },
      { h: "Die sechs Schritte im Detail",
        table: { head: ["Schritt", "Leitfrage", "Beispiel"], rows: [
          ["1. Informationssammlung", "Was weiss ich über die Person?", "Eintrittsgespräch, Assessment, Beobachtung"],
          ["2. Probleme und Ressourcen", "Wo braucht sie Unterstützung, was kann sie selbst?", "Kann nicht allein aufstehen, ist motiviert"],
          ["3. Pflegeziele", "Was soll erreicht werden?", "Geht in 2 Wochen mit Rollator zur Toilette"],
          ["4. Massnahmen planen", "Wer macht was, wann, wie oft?", "Täglich 3 Mal Gehtraining mit FaGe"],
          ["5. Durchführung", "Pflege nach Plan", "Gehtraining und Dokumentation"],
          ["6. Evaluation", "Wurde das Ziel erreicht?", "Ziel anpassen oder neue Probleme erfassen"] ] } },
      { h: "Ressourcen nicht vergessen",
        p: ["Ressourcen sind Fähigkeiten und Möglichkeiten, die die Person mitbringt. Innere Ressourcen sind zum Beispiel Motivation, Humor oder Kraft im gesunden Arm. Äussere Ressourcen sind etwa eine Tochter, die täglich zu Besuch kommt, oder ein passendes Hilfsmittel. Gute Pflege baut auf Ressourcen auf."] },
      { h: "Ziele SMART formulieren",
        list: ["Spezifisch: genau beschrieben, was erreicht werden soll", "Messbar: überprüfbar, z. B. Meter, Anzahl, Skala", "Akzeptiert: mit der Person vereinbart", "Realistisch: erreichbar mit den Ressourcen", "Terminiert: bis wann"],
        after: "Man unterscheidet Nahziele (Tage) und Fernziele (Wochen, Austritt)." },
      { h: "Pflegediagnosen (Pflege HF)",
        p: ["Auf Stufe HF werden Probleme oft als Pflegediagnose formuliert, zum Beispiel nach NANDA International im PES-Format: Problem, Einflussfaktoren (Ätiologie) und Symptome. Beispiel: Beeinträchtigte körperliche Mobilität, beeinflusst durch Muskelschwäche nach Hüftoperation, angezeigt durch kurze Schritte und Unsicherheit beim Gehen."] }
    ],
    points: [
      "1. Informationssammlung",
      "2. Probleme und Ressourcen erkennen",
      "3. Pflegeziele festlegen",
      "4. Massnahmen planen",
      "5. Pflege durchführen",
      "6. Wirkung beurteilen (Evaluation), dann beginnt der Kreis neu"
    ],
    merke: "Ein gutes Pflegeziel ist überprüfbar: Wer erreicht was, bis wann, in welchem Ausmass?",
    facts: [
      "Der Pflegeprozess geht auf die 1950er und 1960er Jahre in den USA zurück und wurde später von der WHO in Europa verbreitet.",
      "Ein Ziel wie «Mobilität fördern» ist eigentlich eine Massnahme, kein Ziel. Ziele beschreiben immer den Zustand der Person.",
      "Eine gute Pflegeplanung macht Pflege auch für Kolleginnen und Kollegen im nächsten Dienst nachvollziehbar."
    ],
    levelNotes: { FaGe: "Du arbeitest im Pflegeprozess mit, sammelst Informationen, führst Massnahmen durch und beobachtest die Wirkung.", HF: "Du verantwortest den ganzen Prozess, formulierst Pflegediagnosen und Ziele und evaluierst systematisch." },
    quiz: [
      { q: "Welches Ziel ist überprüfbar formuliert?", o: ["Frau M. fühlt sich besser", "Frau M. geht bis Freitag mit Rollator 20 m bis zur Toilette", "Mobilität fördern"], a: 1, e: "Es nennt Person, Verhalten, Ausmass und Zeitpunkt." },
      { q: "Was folgt auf die Evaluation?", o: ["Der Prozess ist beendet", "Neue Informationssammlung, der Kreis beginnt von vorn", "Der Austritt"], a: 1, e: "Der Pflegeprozess ist ein Regelkreis." },
      { q: "«Die Tochter besucht ihren Vater täglich und hilft beim Essen.» Was ist das?", o: ["Ein Problem", "Eine äussere Ressource", "Ein Pflegeziel"], a: 1, e: "Unterstützung durch das Umfeld ist eine äussere Ressource." },
      { q: "Wofür steht das T in SMART?", o: ["Teamorientiert", "Terminiert", "Theoretisch"], a: 1, e: "Ein Ziel braucht einen Zeitpunkt, bis wann es erreicht sein soll." },
      { q: "Beim Eintritt misst du Blutdruck und fragst nach Gewohnheiten. Welcher Schritt ist das?", o: ["Informationssammlung", "Durchführung der Pflege", "Evaluation der Ziele"], a: 0, e: "Alles, was du zu Beginn über die Person erfasst, gehört zur Informationssammlung." }
    ],
    transfer: "Nimm ein Pflegeziel aus einer aktuellen Pflegeplanung und prüfe es mit SMART. Formuliere es wenn nötig neu und besprich es mit deiner Berufsbildnerin oder deinem Berufsbildner.",
    src: "Fiechter V., Meier M.: Pflegeplanung; NANDA International: Pflegediagnosen"
  },
  {
    id: "lernbegleitung", topic: "Teamarbeit", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Lernbegleitung und Tagesbezugsperson",
    teaser: "Wer begleitet dich in der Praxis, und wie nutzt du den Tag mit deiner Tagesbezugsperson zum Lernen?",
    lead: "In der Praxis lernst du nicht allein. Jeden Tag begleitet dich eine Fachperson, die dir Aufträge gibt, dich anleitet und dir Rückmeldung gibt. Je klarer ihr euch absprecht, desto mehr lernst du.",
    theory: [
      { h: "Wer ist für dich da?",
        table: { head: ["Rolle", "Aufgabe"], rows: [
          ["Berufsbildnerin, Berufsbildner", "Verantwortet deine Ausbildung im Betrieb: Bildungsplan, Lernziele, Standortgespräche und Qualifikation"],
          ["Lernbegleitung", "Begleitet dich gezielt bei Lernsituationen, zum Beispiel bei einer neuen Tätigkeit oder einem Praxisauftrag"],
          ["Tagesbezugsperson", "Die Fachperson, mit der du heute arbeitest: Sie teilt dir Aufgaben zu, unterstützt dich und ist deine erste Ansprechperson"],
          ["Du als lernende Person", "Gestaltest dein Lernen aktiv mit: Ziele nennen, Fragen stellen, reflektieren"] ] },
        after: "Die Bezeichnungen sind je nach Betrieb verschieden. Frag nach, wer bei euch welche Rolle hat." },
      { h: "Ein Tag mit deiner Tagesbezugsperson",
        list: ["Zu Beginn: Kurz absprechen, welche Personen du betreust, welche Aufgaben du übernimmst und woran du heute lernen willst", "Kompetenzen klären: Was darfst du selbständig, was nur unter Aufsicht, was gar nicht?", "Während des Tages: Veränderungen sofort melden, Fragen stellen, bei Unsicherheit stoppen", "Zwischenhalt: Kurz austauschen, ob alles nach Plan läuft", "Am Ende: Rückmeldung einholen, gemeinsam reflektieren, Lerndokumentation nachführen"] },
      { h: "So wird aus Arbeit Lernen",
        p: ["Eine neue Tätigkeit lernst du oft in vier Schritten: Die Fachperson erklärt und zeigt sie, du machst sie unter Anleitung nach, du übst sie unter Beobachtung, und schliesslich führst du sie selbständig aus. Sag deiner Tagesbezugsperson, auf welcher Stufe du gerade bist.",
            "Hilfreich sind konkrete Lernziele für den Tag, zum Beispiel: «Heute möchte ich die Braden-Einschätzung selbständig durchführen und von dir Rückmeldung bekommen.»"] },
      { h: "Wenn es nicht passt",
        p: ["Manchmal fehlt im Alltag die Zeit, oder die Zusammenarbeit läuft nicht gut. Sprich das zuerst direkt und freundlich an. Hilft das nicht, wende dich an deine Berufsbildnerin oder deinen Berufsbildner. Du hast ein Recht auf Begleitung in deiner Ausbildung."] }
    ],
    points: ["Berufsbildner verantwortet die Ausbildung, die Tagesbezugsperson begleitet dich im Alltag", "Tagesbeginn: Aufgaben, Kompetenzen und Lernziel absprechen", "Während des Tages: melden, fragen, bei Unsicherheit stoppen", "Tagesende: Rückmeldung und Reflexion", "Vier Schritte: zeigen, nachmachen, üben, selbständig"],
    merke: "Sag jeden Morgen ein konkretes Lernziel. So weiss deine Tagesbezugsperson, wie sie dich unterstützen kann.",
    facts: ["Lernende, die ihre Lernziele aktiv nennen, bekommen nachweislich mehr gezielte Rückmeldungen.", "Auch erfahrene Fachpersonen lernen beim Anleiten: Wer erklärt, reflektiert das eigene Handeln.", "In vielen Betrieben gibt es feste Zeitfenster für Lernbegleitungen. Nutze sie und bereite Fragen vor."],
    comp: {
      AGS: { do: ["Zu Tagesbeginn Aufgaben und Lernziel mit der Tagesbezugsperson absprechen", "Beobachtungen und Veränderungen sofort melden", "Rückmeldung einholen und in der Lerndokumentation festhalten"], no: ["Aufgaben übernehmen, die nicht mit der Tagesbezugsperson abgesprochen sind"] },
      FaGe: { do: ["Eigene Lernziele formulieren und einfordern", "Aufträge selbständig ausführen und den Stand zurückmelden", "AGS-Lernende im Alltag unterstützen, wenn es vereinbart ist"], no: ["Verantwortung für die Ausbildung anderer Lernender übernehmen"] },
      HF: { do: ["Den eigenen Lernprozess in der Praxis steuern und mit der Praxisausbildnerin abstimmen", "Zunehmend als Tagesbezugsperson für Lernende AGS und FaGe mitwirken, unter Anleitung", "Anleitungssituationen planen und reflektieren"], no: ["Allein die Verantwortung für die Ausbildung von Lernenden tragen"] }
    },
    quiz: {
      AGS: [
        ["Wer ist im Alltag deine erste Ansprechperson?", ["Die Stationsleitung", "Deine Tagesbezugsperson", "Die Lehrperson der Berufsfachschule"], 1, "Sie ist heute mit dir unterwegs und teilt dir Aufgaben zu."],
        ["Was besprichst du am Morgen mit deiner Tagesbezugsperson?", ["Die Pausenzeiten und den Dienstplan", "Aufgaben, Kompetenzen und Lernziel", "Nur, wann du gehen darfst"], 1, "Eine klare Absprache gibt Sicherheit."],
        ["Eine Bewohnerin wirkt plötzlich anders als sonst. Was tust du?", ["Bis zur nächsten Pause warten und dann erzählen", "Sofort der Tagesbezugsperson melden", "Selbst entscheiden, ob es wichtig genug ist"], 1, "Veränderungen werden sofort gemeldet."],
        ["Wer verantwortet deine Ausbildung im Betrieb?", ["Die Tagesbezugsperson des jeweiligen Tages", "Deine Berufsbildnerin oder dein Berufsbildner", "Die Teamleitung allein, ohne Berufsbildung"], 1, "Die Tagesbezugsperson begleitet dich im Alltag."],
        ["Was tust du am Ende des Tages?", ["Pünktlich gehen, die Rückmeldung kommt am Monatsende", "Rückmeldung einholen, Lerndokumentation nachführen", "Nur die Pflegedokumentation abschliessen"], 1, "So wird aus dem Tag Lernen."]
      ],
      FaGe: [
        ["Welches Lernziel ist für den Tag hilfreich?", ["«Ich will heute möglichst viel Neues lernen und sehen.»", "«Ich möchte heute die Braden-Einschätzung selbständig machen.»", "«Ich schaue mal, was heute auf der Station passiert.»"], 1, "Konkret und überprüfbar."],
        ["In welcher Reihenfolge lernst du eine neue Tätigkeit oft?", ["Selbständig ausprobieren, dann zeigen lassen", "Zeigen, nachmachen, üben, selbständig", "Lesen, dann direkt selbständig ausführen"], 1, "Schrittweise zur Selbständigkeit."],
        ["Deine Tagesbezugsperson hat keine Zeit für Rückmeldung. Was tust du?", ["Nichts, Rückmeldung ist freiwillig", "Einen kurzen Zeitpunkt vereinbaren", "Dich bei den anderen im Team beschweren"], 1, "Aktiv einfordern, freundlich und konkret."],
        ["Was klärst du zu Beginn zu deinen Kompetenzen?", ["Was du selbständig, unter Aufsicht oder nicht machst", "Nur die Pausen und Arbeitszeiten", "Nichts, die Kompetenzen stehen im Dienstplan"], 0, "Gerade bei medizinaltechnischen Verrichtungen wichtig."],
        ["Die Zusammenarbeit mit einer Tagesbezugsperson läuft wiederholt schlecht. Was ist der erste Schritt?", ["Sich für die nächsten Tage krank melden", "Direkt und freundlich ansprechen", "Im Team erzählen, wie schwierig sie ist"], 1, "Hilft es nicht, die Berufsbildnerin oder den Berufsbildner einbeziehen."]
      ],
      HF: [
        ["Du begleitest heute eine AGS-Lernende. Womit beginnst du?", ["Mit einer kurzen Absprache zu Aufgaben und Lernziel", "Sie soll einfach mitlaufen und zuschauen", "Mit dem Ausfüllen ihres Qualifikationsbogens"], 0, "Klare Absprache am Tagesbeginn."],
        ["Was zeichnet gute Anleitung aus?", ["Alles selbst machen, damit es schneller geht", "Zeigen, erklären, nachmachen, Rückmeldung", "Nur korrigieren, wenn ein Fehler passiert"], 1, "Schrittweise Selbständigkeit."],
        ["Wer trägt die Verantwortung für die Ausbildung der Lernenden?", ["Du als begleitende Studierende HF allein", "Die Berufsbildnerin oder der Berufsbildner", "Die Lernenden selbst, sie sind volljährig"], 1, "Du wirkst mit, die Verantwortung liegt bei der Berufsbildung."],
        ["Wie steuerst du deinen eigenen Lernprozess in der Praxis?", ["Gar nicht, die Praxis ergibt sich von selbst", "Lernziele abstimmen und reflektieren", "Die Schule legt alle Lernziele für die Praxis fest"], 1, "Selbstgesteuertes Lernen ist zentral in der HF."],
        ["Eine Lernende macht wiederholt den gleichen Fehler. Wie reagierst du?", ["Sie vor dem Team deutlich auf den Fehler hinweisen", "Beschreiben, Ursache klären, Lernschritt vereinbaren", "Die Aufgabe ab jetzt selbst übernehmen, um Zeit zu sparen"], 1, "Lernorientiert und transparent."]
      ]
    },
    transfer: "Formuliere morgen zu Dienstbeginn ein konkretes Lernziel und besprich es mit deiner Tagesbezugsperson. Hol am Ende des Dienstes eine kurze Rückmeldung ein.",
    src: "Bildungspläne AGS EBA und FaGe EFZ (OdASanté); Rahmenlehrplan Pflege HF; Handbuch betriebliche Grundbildung (SDBB)"
  },
  {
    id: "rollen", topic: "Teamarbeit", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Rollen und Verantwortung im Team",
    teaser: "AGS, FaGe, Pflege HF und weitere Berufe: Wer macht was im Pflegeteam, und warum ist das wichtig?",
    lead: "Ein Pflegeteam besteht aus Menschen mit unterschiedlichen Ausbildungen. Jede Rolle hat eigene Aufgaben und Grenzen. Wenn alle ihre Rolle kennen, ist die Pflege sicherer und die Zusammenarbeit einfacher.",
    theory: [
      { h: "Die Berufe im Pflegeteam",
        table: { head: ["Beruf", "Schwerpunkt"], rows: [
          ["Assistentin, Assistent Gesundheit und Soziales EBA", "Unterstützt bei Alltag, Körperpflege, Mobilität und Ernährung nach Auftrag"],
          ["Fachfrau, Fachmann Gesundheit EFZ", "Pflegt und betreut selbständig im Rahmen des Pflegeprozesses, inklusive medizinaltechnischer Verrichtungen"],
          ["Pflegefachfrau, Pflegefachmann HF oder FH", "Verantwortet den Pflegeprozess, beurteilt komplexe Situationen, delegiert und leitet an"],
          ["Pflegeexpertin, Pflegeexperte (z. B. APN)", "Fachliche Vertiefung, Beratung des Teams, Praxisentwicklung"] ] } },
      { h: "Skill- und Grademix",
        p: ["Im Team arbeiten Personen mit unterschiedlichen Fähigkeiten (Skills) und Ausbildungsstufen (Grades) zusammen. Ziel ist, dass jede Aufgabe von der Person übernommen wird, die dafür passend ausgebildet ist. So wird das Wissen aller gut genutzt."] },
      { h: "Die Kompetenzregelung",
        p: ["Jeder Betrieb legt in einer Kompetenzregelung fest, wer welche Tätigkeiten ausführen darf. Sie stützt sich auf die Bildungsverordnungen und auf betriebliche Vorgaben. Kenne die Regelung deines Betriebs, besonders für Medikamente und medizinaltechnische Verrichtungen."] },
      { h: "Gute Zusammenarbeit",
        list: ["Die eigene Rolle kennen und ausfüllen", "Die Rollen der anderen respektieren", "Informationen zuverlässig weitergeben", "Grenzen ansprechen: «Das darf ich nicht» ist professionell", "Einander unterstützen, besonders in strengen Situationen"] }
    ],
    points: ["Jeder Beruf im Team hat eigene Aufgaben und Grenzen", "Skill- und Grademix: die richtige Person für die richtige Aufgabe", "Die Kompetenzregelung des Betriebs ist verbindlich", "Grenzen ansprechen ist professionell", "Informationen zuverlässig weitergeben"],
    merke: "Wer seine Grenzen kennt und offen sagt, ist eine sichere Teamkollegin, ein sicherer Teamkollege.",
    facts: ["Die Pflegefachperson HF und FH ist in der Schweiz ein im Gesundheitsberufegesetz geregelter Beruf.", "Ein guter Skill- und Grademix wirkt sich positiv auf die Patientensicherheit aus.", "Rollenklarheit gehört zu den wichtigsten Faktoren für Zufriedenheit im Team."],
    comp: {
      AGS: { do: ["Aufgaben nach Auftrag ausführen und Ergebnisse zurückmelden", "Die Rolle von FaGe und HF kennen und wissen, wen du fragst", "Grenzen offen ansprechen"], no: ["Aufgaben übernehmen, die FaGe oder HF vorbehalten sind"] },
      FaGe: { do: ["Eigene Aufgaben im Rahmen des Pflegeprozesses selbständig übernehmen", "AGS unterstützen und anleiten nach Absprache", "Mit der Fachperson HF abstimmen"], no: ["Den Pflegeprozess allein verantworten"] },
      HF: { do: ["Aufgaben nach Skill- und Grademix verteilen", "Verantwortung für den Pflegeprozess übernehmen", "Rollenklarheit im Team fördern"], no: ["Als Studierende HF: Verantwortung nur nach Ausbildungsstand und unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Wer verantwortet den Pflegeprozess?", ["Die AGS, weil sie am meisten Zeit mit der Person verbringt", "Die Pflegefachperson HF oder FH", "Die FaGe mit der längsten Berufserfahrung"], 1, "AGS und FaGe arbeiten darin mit."],
        ["Du sollst eine Aufgabe übernehmen, die du nicht darfst. Was sagst du?", ["Nichts sagen und die Aufgabe so gut wie möglich machen", "«Das darf ich nicht. Ich hole die Fachperson.»", "«Ich mache es später, wenn ich Zeit habe.»"], 1, "Grenzen ansprechen ist professionell."],
        ["Was regelt die Kompetenzregelung?", ["Wer wann im Dienstplan eingeteilt ist", "Wer welche Tätigkeiten ausführen darf", "Wie hoch die Löhne im Team sind"], 1, "Sie ist verbindlich."],
        ["Was gehört zu guter Zusammenarbeit?", ["Informationen erst am Dienstende sammeln", "Informationen zuverlässig weitergeben", "Möglichst allein und unabhängig arbeiten"], 1, "Das Team braucht deine Beobachtungen."],
        ["Was ist der Schwerpunkt der AGS?", ["Medikamente richten und Injektionen geben", "Alltag, Körperpflege, Mobilität, Ernährung", "Pflegediagnosen stellen und Ziele planen"], 1, "Nach Auftrag."]
      ],
      FaGe: [
        ["Was bedeutet Skill- und Grademix?", ["Alle im Team machen abwechselnd alle Aufgaben", "Verteilung nach Fähigkeiten und Ausbildungsstufe", "Ein Schichtmodell mit Früh-, Spät- und Nachtdienst"], 1, "Die passende Person für die passende Aufgabe."],
        ["Welche Aufgabe gehört zur FaGe, nicht zur AGS?", ["Bett beziehen und Zimmer aufräumen", "Subkutane Injektion nach Verordnung", "Beim Essen und Trinken unterstützen"], 1, "Medizinaltechnische Verrichtung."],
        ["Wer stellt Pflegediagnosen?", ["FaGe nach drei Jahren Berufserfahrung", "Pflegefachperson HF oder FH", "AGS mit Zusatzkurs"], 1, "FaGe arbeiten im Pflegeprozess mit."],
        ["Eine AGS fragt dich um Hilfe bei einer Aufgabe. Was tust du?", ["Ignorieren, du hast genug eigene Aufgaben zu erledigen", "Unterstützen oder anleiten, im Rahmen deiner Kompetenzen", "Sie immer direkt zur Teamleitung oder Berufsbildung schicken"], 1, "Gegenseitige Unterstützung."],
        ["Warum ist Rollenklarheit wichtig?", ["Sie zeigt allen klar, wer im Team das Sagen hat", "Sie macht Pflege sicherer und Zusammenarbeit einfacher", "Sie ist nicht wichtig, Hauptsache die Arbeit wird gemacht"], 1, "Jeder weiss, wer wofür zuständig ist."]
      ],
      HF: [
        ["Wie verteilst du Aufgaben im Team?", ["Nach Sympathie und Erfahrung im Team", "Nach Skill- und Grademix", "Zufällig, damit es gerecht ist"], 1, "Die richtige Person für die richtige Aufgabe."],
        ["Wer ist eine Pflegeexpertin APN?", ["Eine Pflegefachperson mit Master und klinischer Expertise", "Eine Lernende HF im letzten Ausbildungsjahr mit Spezialgebiet", "Eine Ärztin mit einer Zusatzausbildung in der Pflege"], 0, "Advanced Practice Nurse."],
        ["Was fördert Rollenklarheit?", ["Aufträge offen lassen, damit alle flexibel sind", "Klare Absprachen und transparente Kompetenzregelung", "Möglichst wenig reden, jede Person weiss ihre Rolle"], 1, "Transparenz schafft Sicherheit."],
        ["Welches Gesetz regelt die Pflegeberufe HF und FH?", ["Gesundheitsberufegesetz", "Arbeitsgesetz", "Strassenverkehrsgesetz"], 0, "GesBG."],
        ["Eine FaGe übernimmt regelmässig Aufgaben über ihre Kompetenzen hinaus. Was tust du?", ["Nichts tun, solange dabei keine Fehler passieren", "Ansprechen, Kompetenzregelung klären, Leitung einbeziehen", "Sie für ihren grossen Einsatz vor dem ganzen Team loben"], 1, "Sicherheit für Patientinnen und Mitarbeitende."]
      ]
    },
    transfer: "Lies die Kompetenzregelung deines Betriebs. Welche drei Tätigkeiten unterscheiden deine Stufe am deutlichsten von der nächsten?",
    src: "Bildungsverordnungen AGS EBA und FaGe EFZ (SBFI); Gesundheitsberufegesetz (GesBG); OdASanté"
  },
  {
    id: "delegation", topic: "Teamarbeit", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Delegation: Aufgaben übergeben und übernehmen",
    teaser: "Wer delegiert, wer führt aus, und wer trägt welche Verantwortung? Und wann darfst du Nein sagen?",
    lead: "Im Pflegealltag werden ständig Aufgaben übergeben. Damit das sicher ist, braucht es klare Regeln: Die richtige Aufgabe muss an die richtige Person mit der richtigen Anleitung gehen.",
    theory: [
      { h: "Verantwortung teilen",
        table: { head: ["", "Wer?", "Verantwortung"], rows: [
          ["Delegieren", "Die Person, die eine Aufgabe übergibt", "Für die Auswahl der geeigneten Person, die klare Anleitung und die Kontrolle"],
          ["Übernehmen", "Die Person, die die Aufgabe ausführt", "Für die korrekte Ausführung und die Rückmeldung"] ] },
        after: "Beide tragen also Verantwortung, nur für unterschiedliche Teile." },
      { h: "Die fünf Fragen vor dem Delegieren",
        list: ["Richtige Aufgabe: Darf diese Aufgabe überhaupt delegiert werden?", "Richtige Person: Ist sie ausgebildet und laut Kompetenzregelung berechtigt?", "Richtige Umstände: Ist die Situation der Patientin stabil genug?", "Richtige Anleitung: Ist klar, was, wie, bis wann und was gemeldet werden muss?", "Richtige Kontrolle: Wie wird die Rückmeldung sichergestellt?"] },
      { h: "Nein sagen ist professionell",
        p: ["Wer eine Aufgabe nicht beherrscht oder nicht dazu berechtigt ist, muss sie ablehnen. Das ist keine Schwäche, sondern Verantwortung. Formuliere klar und biete eine Lösung an: «Das darf ich nicht machen. Ich hole die zuständige Fachperson.»",
            "Medizinaltechnische Verrichtungen brauchen auf allen Stufen eine ärztliche Verordnung."] },
      { h: "Gute Rückmeldung",
        p: ["Nach der Ausführung meldest du zurück: erledigt, Auffälligkeiten, offene Punkte. Ohne Rückmeldung weiss die delegierende Person nicht, ob alles gut gegangen ist."] }
    ],
    points: ["Delegierende Person: Auswahl, Anleitung, Kontrolle", "Ausführende Person: korrekte Ausführung und Rückmeldung", "Fünf Fragen: Aufgabe, Person, Umstände, Anleitung, Kontrolle", "Nicht beherrschte Aufgaben ablehnen und eine Lösung anbieten", "Immer zurückmelden"],
    merke: "Eine Aufgabe ist erst abgeschlossen, wenn du sie zurückgemeldet hast.",
    facts: ["Unklare Aufträge gehören zu den häufigsten Ursachen von Fehlern im Team.", "Medizinaltechnische Verrichtungen brauchen auf allen Bildungsstufen eine ärztliche Verordnung.", "Wer Aufgaben ablehnt, die er nicht beherrscht, schützt sich und die Patientin."],
    comp: {
      AGS: { do: ["Aufträge nach Anleitung ausführen", "Rückfragen stellen, wenn etwas unklar ist", "Nicht beherrschte oder nicht erlaubte Aufgaben ablehnen", "Zuverlässig zurückmelden"], no: ["Aufgaben an andere weitergeben, ohne die Auftraggeberin zu informieren"] },
      FaGe: { do: ["Delegierte Aufgaben ausführen und zurückmelden", "Einfache Aufgaben nach Absprache an AGS übergeben, mit klarer Anleitung", "Ablehnen, wenn Kompetenz oder Sicherheit fehlen"], no: ["Aufgaben delegieren, für die die AGS nicht berechtigt ist"] },
      HF: { do: ["Aufgaben nach den fünf Fragen delegieren", "Klare Anleitung geben und Rückmeldung sicherstellen", "Die Verantwortung für Auswahl und Kontrolle übernehmen"], no: ["Als Studierende HF: Delegation nur in Absprache mit der diplomierten Fachperson"] }
    },
    quiz: {
      AGS: [
        ["Du sollst eine Aufgabe übernehmen, die du nicht beherrschst. Was tust du?", ["Trotzdem machen", "Ablehnen und eine Lösung anbieten", "Heimlich jemand anderen fragen"], 1, "Ablehnen ist professionell."],
        ["Wann ist eine delegierte Aufgabe abgeschlossen?", ["Wenn die Aufgabe ausgeführt ist", "Wenn du sie zurückgemeldet hast", "Am Ende deines Dienstes"], 1, "Rückmeldung schliesst den Kreis."],
        ["Der Auftrag ist unklar. Was tust du?", ["Raten", "Nachfragen", "Nichts tun"], 1, "Rückfragen verhindern Fehler."],
        ["Wofür bist du bei einer delegierten Aufgabe verantwortlich?", ["Für nichts, die Verantwortung trägt die Fachperson", "Korrekte Ausführung und Rückmeldung", "Für die Auswahl der richtigen Person"], 1, "Die Auswahl verantwortet die delegierende Person."],
        ["Darfst du eine Aufgabe, die du bekommen hast, ohne Info weitergeben?", ["Ja", "Nein, du informierst die Auftraggeberin", "Ja, wenn die andere Person gerade Zeit hat"], 1, "Sonst geht die Verantwortung verloren."]
      ],
      FaGe: [
        ["Welche Verantwortung trägt die delegierende Person?", ["Keine, sie gibt die Verantwortung ganz ab", "Auswahl der Person, Anleitung und Kontrolle", "Nur für die korrekte Ausführung der Aufgabe"], 1, "Die Ausführung verantwortet die ausführende Person."],
        ["Welche Aufgabe darfst du an eine AGS delegieren?", ["Insulin nach Schema spritzen", "Bei der Körperpflege unterstützen", "Medikamente für den Abend richten"], 1, "Nur Aufgaben im Kompetenzbereich der AGS."],
        ["Was gehört zu einer klaren Anleitung?", ["Ein kurzes «Mach das bitte», der Rest ist klar", "Was, wie, bis wann und was zu melden ist", "Nur die Zimmernummer, die AGS kennt die Abläufe"], 1, "Präzise Aufträge sind sicher."],
        ["Was brauchen medizinaltechnische Verrichtungen immer?", ["Eine ärztliche Verordnung", "Eine Unterschrift der Angehörigen", "Nichts"], 0, "Auf allen Stufen."],
        ["Du bist unsicher bei einer delegierten Injektion. Was tust du?", ["Trotzdem machen, um keinen Ärger zu bekommen", "Ablehnen oder Begleitung verlangen", "Selbst entscheiden und die Dosis anpassen"], 1, "Sicherheit vor Tempo."]
      ],
      HF: [
        ["Welche fünf Fragen klärst du vor dem Delegieren?", ["Aufgabe, Person, Umstände, Anleitung, Kontrolle", "Wer, wann, wo, wie und warum genau", "Zeit, Material, Ort, Dauer und Kosten der Aufgabe"], 0, "Die fünf Richtigkeiten der Delegation."],
        ["Die Patientin ist instabil. Delegierst du die Vitalzeichenkontrolle an eine AGS?", ["Ja, Vitalzeichen messen gehört zu den AGS-Kompetenzen", "Eher nicht, oder nur mit engmaschiger Kontrolle", "Immer, so hast du mehr Zeit für die Instabile"], 1, "Richtige Umstände prüfen."],
        ["Wie stellst du die Kontrolle sicher?", ["Gar nicht, Kontrolle zeigt fehlendes Vertrauen", "Rückmeldezeitpunkt und Meldekriterien vereinbaren", "Erst am Dienstende fragen, ob alles erledigt ist"], 1, "Kontrolle gehört zur Verantwortung."],
        ["Eine FaGe lehnt eine Aufgabe ab, weil sie unsicher ist. Wie reagierst du?", ["Sie ermutigen, es trotzdem zu versuchen", "Respektieren, Lösung suchen, Lernbedarf festhalten", "Die Ablehnung ignorieren und die Aufgabe einteilen"], 1, "Ablehnen ist verantwortungsvoll."],
        ["Wer trägt die Verantwortung für die Auswahl der ausführenden Person?", ["Die ausführende Person", "Die delegierende Person", "Niemand"], 1, "Auswahlverantwortung."]
      ]
    },
    transfer: "Achte heute darauf, wie Aufträge im Team übergeben werden. Sind sie klar? Wird zurückgemeldet? Notiere ein gutes Beispiel.",
    src: "ARTISET, Faktenblatt Medizinaltechnische Verrichtungen; NCSBN, National Guidelines for Nursing Delegation; Kompetenzregelungen der Betriebe"
  },
  {
    id: "konflikte", topic: "Teamarbeit", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Konflikte im Team",
    teaser: "Konflikte früh erkennen, sachlich ansprechen und gemeinsam lösen, bevor sie eskalieren.",
    lead: "Wo Menschen zusammenarbeiten, gibt es Konflikte. Sie sind nicht automatisch schlecht: Gut gelöst, verbessern sie die Zusammenarbeit. Gefährlich werden sie, wenn niemand sie anspricht.",
    theory: [
      { h: "Wie Konflikte eskalieren",
        p: ["Der Konfliktforscher Friedrich Glasl beschreibt neun Eskalationsstufen in drei Phasen. Je früher ein Konflikt angesprochen wird, desto leichter lässt er sich lösen."],
        table: { head: ["Phase", "Was passiert", "Lösung"], rows: [
          ["1. Beide können gewinnen", "Meinungen prallen aufeinander, Debatten, Spannung", "Direktes Gespräch genügt oft"],
          ["2. Einer gewinnt, einer verliert", "Koalitionen, Gesichtsverlust, Drohungen", "Vermittlung durch Dritte nötig"],
          ["3. Beide verlieren", "Ziel ist, dem anderen zu schaden", "Nur noch Intervention von aussen"] ] } },
      { h: "Ein Konfliktgespräch führen",
        list: ["Einen ruhigen Zeitpunkt und Ort wählen, unter vier Augen", "Beobachtung beschreiben, nicht bewerten", "Ich-Botschaften verwenden: «Ich habe bemerkt ... Das hat mich ...»", "Zuhören und die Sicht der anderen Person verstehen wollen", "Gemeinsam eine Lösung suchen und konkret vereinbaren", "Später nachfragen, ob die Lösung funktioniert"],
        after: "Ein hilfreiches Modell ist die gewaltfreie Kommunikation nach Marshall Rosenberg: Beobachtung, Gefühl, Bedürfnis, Bitte." },
      { h: "Wann Hilfe holen?",
        p: ["Wenn ein Gespräch nicht weiterhilft, ziehst du deine Berufsbildnerin, deinen Berufsbildner oder die Teamleitung bei. Bei Mobbing, also wenn eine Person über längere Zeit systematisch ausgegrenzt oder angegriffen wird, holst du sofort Unterstützung und notierst Vorfälle mit Datum."] }
    ],
    points: ["Konflikte sind normal, wichtig ist der Umgang", "Früh ansprechen: Glasl-Phase 1 lässt sich im Gespräch lösen", "Unter vier Augen, beschreibend, mit Ich-Botschaften", "Zuhören und gemeinsam eine Lösung vereinbaren", "Bei Mobbing sofort Hilfe holen"],
    merke: "Sprich Konflikte an, solange sie klein sind. Ein kurzes Gespräch heute erspart grosse Probleme morgen.",
    facts: ["Friedrich Glasl ist ein österreichischer Konfliktforscher. Sein Stufenmodell wird in vielen Teams verwendet.", "Ungelöste Konflikte gehören zu den häufigsten Gründen für Unzufriedenheit und Kündigungen in der Pflege.", "Konflikte vor Patientinnen und Patienten auszutragen verunsichert diese und ist unprofessionell."],
    comp: {
      AGS: { do: ["Konflikte unter vier Augen und sachlich ansprechen", "Bei Bedarf die Berufsbildnerin oder den Berufsbildner einbeziehen", "Konflikte nicht vor Patientinnen oder Patienten austragen"], no: ["Gerüchte verbreiten oder Koalitionen bilden"] },
      FaGe: { do: ["Konfliktgespräche mit Ich-Botschaften führen", "Lösungen vereinbaren und nachfragen", "Mitlernende unterstützen, Hilfe zu holen"], no: ["Konflikte anderer allein schlichten, wenn sie über dich hinausgehen"] },
      HF: { do: ["Konflikte im Team früh wahrnehmen und ansprechen", "Gespräche moderieren und zur Lösung beitragen", "Bei Eskalation die Leitung einbeziehen"], no: ["Als Studierende HF: keine Führungsentscheide bei Konflikten treffen"] }
    },
    quiz: {
      AGS: [
        ["Eine Kollegin kritisiert dich vor einer Patientin. Was tust du?", ["Sofort zurückschimpfen", "Ruhig bleiben und später unter vier Augen ansprechen", "Vor der Patientin erklären, warum sie unrecht hat"], 1, "Konflikte nicht vor Patientinnen austragen."],
        ["Wann sprichst du einen Konflikt am besten an?", ["Gar nicht, Konflikte lösen sich von selbst", "Früh, solange er klein ist", "Wenn er so gross ist, dass alle es merken"], 1, "Früh ist es am einfachsten."],
        ["Welche Aussage ist eine Ich-Botschaft?", ["«Du bist in letzter Zeit immer unfreundlich.»", "«Ich habe mich übergangen gefühlt, als ...»", "«Alle im Team sagen, dass du so bist.»"], 1, "Eigene Wahrnehmung, ohne Vorwurf."],
        ["Das Gespräch hilft nicht. Was tust du?", ["Aufgeben und der Person aus dem Weg gehen", "Berufsbildnerin oder Berufsbildner einbeziehen", "Den anderen im Team davon erzählen"], 1, "Hilfe holen ist richtig."],
        ["Was ist Mobbing?", ["Ein einzelner heftiger Streit im Team", "Systematische Angriffe über längere Zeit", "Eine Meinungsverschiedenheit über die Arbeit"], 1, "Dann sofort Unterstützung holen."]
      ],
      FaGe: [
        ["Was sind die vier Schritte der gewaltfreien Kommunikation?", ["Beobachtung, Gefühl, Bedürfnis, Bitte", "Angriff, Abwehr, Rückzug, Schweigen", "Frage, Antwort, Lob, Kritik"], 0, "Nach Marshall Rosenberg."],
        ["In Glasl-Phase 1 hilft oft...", ["eine Intervention von aussen", "ein direktes Gespräch", "nichts mehr"], 1, "Beide können noch gewinnen."],
        ["Was gehört zum Ende eines Konfliktgesprächs?", ["Nichts mehr, das Gespräch selbst war genug", "Eine konkrete Vereinbarung und später nachfragen", "Eine Zusammenfassung aller gegenseitigen Vorwürfe"], 1, "Sonst bleibt alles beim Alten."],
        ["Zwei Mitlernende streiten oft. Was tust du?", ["Für die Person Partei ergreifen, die recht hat", "Ermutigen, das Gespräch oder Hilfe zu suchen", "Allen im Team erzählen, was los ist"], 1, "Nicht in den Konflikt hineinziehen lassen."],
        ["Warum ist «Beschreiben statt Bewerten» wichtig?", ["Es ist kürzer und spart Zeit im Gespräch", "Es vermeidet Angriffe und macht die Sache klar", "Es ist egal, solange man ehrlich ist"], 1, "Die andere Person kann zuhören, ohne sich zu verteidigen."]
      ],
      HF: [
        ["In welcher Glasl-Phase braucht es eine Vermittlung durch Dritte?", ["Phase 1", "Phase 2", "Keine"], 1, "Einer gewinnt, einer verliert."],
        ["Wie moderierst du ein Konfliktgespräch?", ["Für die erfahrenere Person Partei ergreifen", "Beide Sichtweisen hören, Lösung vereinbaren", "Schnell ein Urteil fällen, damit Ruhe einkehrt"], 1, "Neutral und lösungsorientiert."],
        ["Woran erkennst du eine Eskalation im Team?", ["Mehr Lachen und Witze im Pausenraum", "Koalitionen, Gerüchte, Rückzug, Fehler", "Kürzere und effizientere Übergaben"], 1, "Früh reagieren."],
        ["Was tust du bei Verdacht auf Mobbing gegen eine Lernende?", ["Abwarten, ob es sich von selbst bessert", "Ernst nehmen, dokumentieren, Leitung einbeziehen", "Der Lernenden raten, nicht so empfindlich zu sein"], 1, "Fürsorgepflicht."],
        ["Warum können Konflikte auch positiv sein?", ["Sind sie nie, Konflikte schaden immer", "Gut gelöst, verbessern sie die Zusammenarbeit", "Sie zeigen, wer im Team stärker ist"], 1, "Konflikte zeigen, wo etwas nicht passt."]
      ]
    },
    transfer: "Denk an eine Spannung im Team, die du erlebt hast. Wie könntest du sie mit Beobachtung, Gefühl, Bedürfnis und Bitte ansprechen? Schreib den ersten Satz auf.",
    src: "Glasl F.: Konfliktmanagement; Rosenberg M. B.: Gewaltfreie Kommunikation; SECO, Mobbing und andere Belästigungen"
  },
  {
    id: "interprofessionell", topic: "Teamarbeit", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Interprofessionelle Zusammenarbeit",
    teaser: "Pflege, Ärzteschaft, Physio, Ergo, Logopädie und mehr: gemeinsam auf ein Ziel hinarbeiten, besonders in der Reha.",
    lead: "In der Rehabilitation arbeiten viele Berufe an einem Ziel: Die Person soll möglichst selbständig nach Hause oder an ihren Arbeitsplatz zurückkehren. Das gelingt nur, wenn alle eng zusammenarbeiten.",
    theory: [
      { h: "Was heisst interprofessionell?",
        p: ["Die Weltgesundheitsorganisation beschreibt interprofessionelle Zusammenarbeit so: Mehrere Gesundheitsberufe mit unterschiedlichem Hintergrund arbeiten gemeinsam mit der Person, ihren Angehörigen und dem Umfeld, um die bestmögliche Versorgung zu erreichen. Das ist mehr als nebeneinander arbeiten: Man plant und entscheidet gemeinsam."] },
      { h: "Das Reha-Team",
        table: { head: ["Beruf", "Beitrag"], rows: [
          ["Ärzteschaft", "Diagnose, medizinische Behandlung, Verordnungen"],
          ["Pflege", "24 Stunden nah an der Person, Alltagstraining, Beobachtung"],
          ["Physiotherapie", "Kraft, Gleichgewicht, Gehen, Transfers"],
          ["Ergotherapie", "Alltagsaktivitäten, Hand- und Armfunktion, Hilfsmittel"],
          ["Logopädie", "Sprache, Sprechen, Schlucken"],
          ["Neuropsychologie", "Gedächtnis, Aufmerksamkeit, Verhalten"],
          ["Sozialdienst", "Austritt, Finanzen, Unterstützung zu Hause"] ] } },
      { h: "Gemeinsame Ziele",
        p: ["In der Reha wird oft mit dem ICF-Modell der WHO gearbeitet. Es schaut nicht nur auf die Krankheit, sondern auf Körperfunktionen, Aktivitäten, Teilhabe am Leben und Umweltfaktoren. Die Ziele werden gemeinsam mit der Person festgelegt, zum Beispiel: «Wieder allein duschen können.»",
            "Die Pflege setzt das Training aus den Therapien im Alltag um. Wer in der Therapie den Transfer übt, soll ihn auf der Station genauso machen."] },
      { h: "Was hilft",
        list: ["Die Aufgaben der anderen Berufe kennen", "Beobachtungen aktiv weitergeben, zum Beispiel an Rapporten", "Fragen stellen, wenn eine Empfehlung unklar ist", "Gleiche Technik und Sprache wie in der Therapie verwenden", "Wertschätzung zeigen: Jeder Beruf trägt etwas bei"] }
    ],
    points: ["Interprofessionell heisst gemeinsam planen und entscheiden", "Jeder Beruf trägt etwas Eigenes bei", "ICF: Körperfunktionen, Aktivitäten, Teilhabe, Umweltfaktoren", "Gemeinsame Ziele mit der Person", "Pflege überträgt das Training in den Alltag"],
    merke: "Die Pflege ist 24 Stunden bei der Person. Deine Beobachtungen sind für das ganze Team wertvoll.",
    facts: ["Die ICF ist die Internationale Klassifikation der Funktionsfähigkeit, Behinderung und Gesundheit der WHO.", "Gute interprofessionelle Zusammenarbeit verkürzt Aufenthalte und verbessert die Ergebnisse für Patientinnen und Patienten.", "Das BAG hat ein Förderprogramm zur interprofessionellen Zusammenarbeit im Gesundheitswesen durchgeführt."],
    comp: {
      AGS: { do: ["Empfehlungen der Therapien im Alltag umsetzen, nach Anleitung", "Beobachtungen an die Pflegefachperson weitergeben", "Fragen stellen, wenn etwas unklar ist"], no: ["Therapeutische Massnahmen selbst ändern"] },
      FaGe: { do: ["Therapieziele in die Pflege einbauen", "Beobachtungen im Rapport einbringen", "Mit Therapien direkt abstimmen, zum Beispiel zum Transfer"], no: ["Verordnungen anpassen"] },
      HF: { do: ["An interprofessionellen Rapporten mitwirken und die Pflegesicht einbringen", "Ziele nach ICF gemeinsam mit der Person mitplanen", "Austritt interprofessionell koordinieren"], no: ["Als Studierende HF: Entscheide nach Absprache"] }
    },
    quiz: {
      AGS: [
        ["Die Physiotherapie hat einen neuen Transfer mit der Person geübt. Was tust du?", ["Weiter wie bisher, so kennt es die Person", "Nachfragen und den Transfer gleich machen", "Den Transfer so machen, wie es für dich einfacher ist"], 1, "Gleiche Technik im Alltag."],
        ["Wer ist für Schluckstörungen zuständig?", ["Logopädie", "Ergotherapie", "Sozialdienst"], 0, "Sprache, Sprechen, Schlucken."],
        ["Du beobachtest, dass ein Patient beim Essen hustet. Wem meldest du es?", ["Niemandem, Husten ist beim Essen normal", "Der Pflegefachperson", "Den Angehörigen beim nächsten Besuch"], 1, "Sie bringt es ins Team."],
        ["Warum sind deine Beobachtungen wichtig?", ["Sie sind nicht wichtig, die Ärzte entscheiden", "Die Pflege ist am längsten bei der Person", "Sie sind nur für die Dokumentation nötig"], 1, "24 Stunden nah dran."],
        ["Wer hilft bei Fragen zum Austritt und Unterstützung zu Hause?", ["Sozialdienst", "Physiotherapie", "Ergotherapie"], 0, "Auch bei finanziellen Fragen."]
      ],
      FaGe: [
        ["Was ist ein Beitrag der Ergotherapie?", ["Medikamente und Infusionen", "Alltagsaktivitäten und Hilfsmittel", "Diagnosen und Behandlungspläne"], 1, "Zum Beispiel Anziehen oder Kochen."],
        ["Was heisst interprofessionell?", ["Nebeneinander, aber getrennt arbeiten", "Gemeinsam planen und entscheiden", "Die Ärzteschaft entscheidet für alle"], 1, "Gemeinsame Ziele."],
        ["Wie unterstützt du Therapieziele?", ["Gar nicht, das ist Aufgabe der Therapie", "Training im Pflegealltag umsetzen", "Nur in der Therapiestunde, nicht im Alltag"], 1, "Jede Alltagshandlung ist Training."],
        ["Was beschreibt das ICF-Modell?", ["Nur die Diagnose und den Schweregrad der Erkrankung", "Funktionen, Aktivitäten, Teilhabe, Umweltfaktoren", "Die Kosten und die Dauer der Behandlung"], 1, "Ganzheitlicher Blick."],
        ["Eine Empfehlung der Logopädie ist dir unklar. Was tust du?", ["Raten und so machen, wie es dir logisch erscheint", "Direkt bei der Logopädie nachfragen", "Die Empfehlung weglassen, bis jemand fragt"], 1, "Fragen ist professionell."]
      ],
      HF: [
        ["Wie formulierst du ein Ziel nach ICF auf Ebene Teilhabe?", ["«Die Kraft im rechten Arm verbessern»", "«Wieder selbständig einkaufen gehen»", "«Den Blutdruck dauerhaft senken»"], 1, "Teilhabe am Leben."],
        ["Was ist deine Rolle im interprofessionellen Rapport?", ["Zuhören und die Ärzteschaft entscheiden lassen", "Pflegesicht einbringen und Ziele mitplanen", "Allein das Protokoll für alle schreiben"], 1, "Pflege bringt die 24-Stunden-Sicht."],
        ["Was verbessert gute interprofessionelle Zusammenarbeit?", ["Nichts Messbares, nur die Stimmung", "Ergebnisse und Aufenthaltsdauer", "Nur das Arbeitsklima im Team"], 1, "Belegt durch Studien."],
        ["Wer koordiniert oft den Austritt mit?", ["Pflege und Sozialdienst", "Physiotherapie und Küche", "Niemand, die Person organisiert selbst"], 0, "Interprofessionell."],
        ["Eine Therapie und die Pflege machen den Transfer unterschiedlich. Was tust du?", ["Nichts, jede Berufsgruppe hat ihre Methode", "Abstimmen und eine Technik festlegen", "Selbst entscheiden und die Therapie informieren"], 1, "Einheitlichkeit fördert das Lernen."]
      ]
    },
    transfer: "Frag eine Person aus einem anderen Beruf auf deiner Station, woran sie gerade mit einer Patientin arbeitet. Wie kannst du das im Alltag unterstützen?",
    src: "WHO: Framework for Action on Interprofessional Education and Collaborative Practice (2010); WHO ICF; BAG, Förderprogramm Interprofessionalität"
  },
  {
    id: "fehlerkultur", topic: "Teamarbeit", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Fehlerkultur und CIRS",
    teaser: "Warum Fehler passieren, warum Melden wichtig ist und wie ein Team aus Fehlern lernt.",
    lead: "Wo Menschen arbeiten, passieren Fehler. Entscheidend ist, wie ein Team damit umgeht. In einer guten Fehlerkultur werden Fehler gemeldet, besprochen und genutzt, um das System sicherer zu machen.",
    theory: [
      { h: "Das Schweizer-Käse-Modell",
        p: ["Der Psychologe James Reason erklärt Fehler mit Scheiben Käse: Jede Scheibe ist eine Sicherheitsbarriere, zum Beispiel Verordnung, Richten, Kontrolle, Verabreichung. Jede Scheibe hat Löcher. Ein Schaden entsteht erst, wenn die Löcher mehrerer Scheiben genau hintereinander liegen.",
            "Darum fragt man nach einem Fehler nicht nur «Wer war es?», sondern «Welche Barrieren haben versagt, und wie machen wir sie dichter?»"] },
      { h: "Was tun nach einem Fehler?",
        list: ["Zuerst die Person schützen: Situation sichern, Zustand beobachten", "Sofort der zuständigen Fachperson melden", "Ärztliche Information, wenn nötig", "Sachlich dokumentieren", "Im CIRS melden, wenn der Betrieb das vorsieht", "Mit der Berufsbildnerin oder dem Berufsbildner besprechen und daraus lernen"] },
      { h: "CIRS",
        p: ["CIRS steht für Critical Incident Reporting System. Mitarbeitende melden dort kritische Ereignisse und Beinahe-Fehler, meist anonym und ohne Strafe. Ziel ist, Schwachstellen im System zu finden, bevor ein Schaden entsteht. Besonders wertvoll sind Beinahe-Fehler: Sie zeigen Löcher im Käse, ohne dass jemand zu Schaden kam."] },
      { h: "Speak up",
        p: ["Wer eine Gefahr bemerkt, soll sie ansprechen, auch gegenüber erfahrenen Personen oder Ärztinnen und Ärzten. Eine klare Formulierung hilft: «Ich mache mir Sorgen um die Sicherheit von Frau K. Können wir die Dosis nochmals prüfen?» Die Stiftung Patientensicherheit Schweiz hat dazu Empfehlungen herausgegeben."] }
    ],
    points: ["Fehler passieren, entscheidend ist der Umgang", "Schweizer-Käse-Modell: Schaden entsteht, wenn mehrere Barrieren versagen", "Nach einem Fehler: Person schützen, melden, dokumentieren, lernen", "CIRS: anonym und ohne Strafe, auch Beinahe-Fehler melden", "Speak up: Gefahren ansprechen, auch gegenüber Erfahrenen"],
    merke: "Ein gemeldeter Fehler macht das System sicherer. Ein verschwiegener Fehler kann wieder passieren.",
    facts: ["In der Luftfahrt sind Fehlermeldesysteme seit Jahrzehnten Standard. Die Medizin hat viel davon übernommen.", "Wer nach einem Fehler stark leidet, wird als Second Victim bezeichnet und braucht Unterstützung.", "Beinahe-Fehler sind viel häufiger als Fehler mit Schaden und deshalb besonders lehrreich."],
    comp: {
      AGS: { do: ["Eigene Fehler und Beinahe-Fehler sofort melden", "Gefahren ansprechen", "Aus Fehlern lernen und darüber reden"], no: ["Fehler verschweigen oder allein korrigieren"] },
      FaGe: { do: ["Fehler melden und sachlich dokumentieren", "CIRS nach Betriebsregel nutzen", "Speak up auch gegenüber Erfahrenen"], no: ["Schuld zuweisen statt Ursachen suchen"] },
      HF: { do: ["Nach Fehlern die Sicherheit der Person sicherstellen und koordinieren", "Ursachen im System analysieren", "Eine offene Fehlerkultur vorleben und Lernende begleiten"], no: ["Als Studierende HF: Analysen und Meldungen in Absprache mit der Fachperson"] }
    },
    quiz: {
      AGS: [
        ["Dir ist ein Fehler passiert. Was tust du zuerst?", ["Verschweigen, solange nichts passiert ist", "Die Person schützen und sofort melden", "Abwarten, ob es jemand bemerkt"], 1, "Sicherheit und Information zuerst."],
        ["Was ist ein Beinahe-Fehler?", ["Ein Fehler, der knapp verhindert wurde", "Ein schwerer Fehler mit bleibendem Schaden", "Gar kein Fehler, darum nicht meldepflichtig"], 0, "Besonders lehrreich."],
        ["Du siehst, dass eine Kollegin die Bremse am Rollstuhl vergessen hat. Was tust du?", ["Nichts", "Freundlich ansprechen", "Es der Teamleitung melden, ohne mit ihr zu sprechen"], 1, "Speak up."],
        ["Warum meldet man Fehler?", ["Damit klar ist, wer bestraft wird", "Damit das System sicherer wird", "Damit die Statistik vollständig ist"], 1, "Lernen statt Schuld."],
        ["Wem kannst du nach einem belastenden Fehler sprechen?", ["Niemandem, das zeigt Schwäche", "Berufsbildung oder Vertrauensperson", "Nur der Familie zu Hause"], 1, "Unterstützung annehmen."]
      ],
      FaGe: [
        ["Wofür steht CIRS?", ["Critical Incident Reporting System", "Care Information and Reporting Service", "Clinical Internal Review Staff"], 0, "Meldesystem für kritische Ereignisse."],
        ["Was zeigt das Schweizer-Käse-Modell?", ["Fehler haben immer eine einzelne Person als Ursache", "Schaden entsteht, wenn mehrere Barrieren versagen", "Jede Sicherheitsbarriere allein verhindert Schaden"], 1, "Nach James Reason."],
        ["Wie dokumentierst du einen Fehler?", ["Gar nicht, um Ärger zu vermeiden", "Sachlich, mit Zeit, Ablauf, Massnahmen", "Mit dem Namen der schuldigen Person"], 1, "Beschreibend."],
        ["Eine Ärztin verordnet eine Dosis, die dir zu hoch erscheint. Was tust du?", ["Ausführen, die Ärztin trägt die Verantwortung", "Ansprechen und nachfragen", "Die Dosis selbst halbieren und nichts sagen"], 1, "Speak up."],
        ["Werden CIRS-Meldungen bestraft?", ["Ja, wiederholte Meldungen werden verwarnt", "Nein, meist anonym und straffrei", "Nur Meldungen von Lernenden werden geprüft"], 1, "Ziel ist Lernen."]
      ],
      HF: [
        ["Was fragst du in der Fehleranalyse?", ["Wer ist für den Fehler verantwortlich?", "Welche Barrieren haben versagt?", "Wer hat den Fehler gemeldet und warum?"], 1, "Systemorientiert."],
        ["Was ist eine Just Culture?", ["Jeder Fehler wird gleich konsequent bestraft, um abzuschrecken", "Lernen bei Fehlern, Konsequenzen bei bewusstem Fehlverhalten", "Fehler werden nie besprochen, damit niemand verletzt wird"], 1, "Gerechte Sicherheitskultur."],
        ["Eine Lernende hat einen Medikationsfehler gemacht und ist aufgelöst. Was tust du?", ["Die Lernende tadeln, damit sie es nie wieder macht", "Person schützen, gemeinsam analysieren, unterstützen", "Ignorieren, damit sie sich schnell beruhigt"], 1, "Second Victim begleiten."],
        ["Warum sind Beinahe-Fehler wertvoll?", ["Sind sie nicht, es ist ja nichts passiert", "Sie zeigen Lücken, bevor Schaden entsteht", "Weil sie sehr selten vorkommen"], 1, "Sie sind häufig und lehrreich."],
        ["Wie formulierst du Speak up gegenüber einem Arzt?", ["«Diese Dosis ist eindeutig falsch, das gebe ich so nicht!»", "«Ich mache mir Sorgen um Frau K. Können wir die Dosis prüfen?»", "Nichts sagen, Ärztinnen und Ärzte haben mehr Fachwissen"], 1, "Klar, sachlich, auf die Sicherheit bezogen."]
      ]
    },
    transfer: "Frag nach, ob dein Betrieb ein CIRS hat und wie du eine Meldung machst. Lies, wenn möglich, eine anonymisierte Meldung und überlege, welche Barriere versagt hat.",
    src: "Reason J.: Human Error (Schweizer-Käse-Modell); Stiftung Patientensicherheit Schweiz, Speak Up; CIRRNET Schweiz"
  },
  {
    id: "sbar", topic: "Teamarbeit", levels: ["FaGe","HF"], min: 8,
    title: "SBAR: strukturiert übergeben",
    teaser: "Vier Schritte, damit beim Rapport und am Telefon nichts verloren geht. Mit Beispiel.",
    lead: "Viele Fehler im Gesundheitswesen entstehen nicht durch fehlendes Wissen, sondern bei der Weitergabe von Informationen. SBAR gibt eine feste Reihenfolge vor, die alle im Team kennen.",
    theory: [
      { h: "Woher SBAR kommt",
        p: ["SBAR stammt ursprünglich aus der US-Marine, wo auf U-Booten wichtige Informationen schnell und klar weitergegeben werden mussten. Anfang der 2000er Jahre wurde die Methode in amerikanischen Spitälern eingeführt und hat sich seither weltweit verbreitet.",
            "Die Struktur hilft besonders in Stresssituationen und bei Kommunikation über Berufsgrenzen hinweg, etwa zwischen Pflege und Ärzteschaft."] },
      { h: "Die vier Schritte", fig: "sbarfig", figcap: "Vier Schritte in fester Reihenfolge. Am Telefon schliesst das Read back den Kreis.",
        table: { head: ["", "Inhalt", "Typische Formulierung"], rows: [
          ["S, Situation", "Wer spricht, um wen geht es, was ist das Problem?", "«Ich rufe an wegen Herrn K., Zimmer 12. Er hat seit einer Stunde Atemnot.»"],
          ["B, Background", "Relevante Vorgeschichte, Diagnosen, Medikamente", "«Er ist seit 5 Tagen nach Knie-TP bei uns, hat eine COPD.»"],
          ["A, Assessment", "Aktuelle Werte und deine Einschätzung", "«AF 28, SpO2 88 %. Ich denke, sein Zustand verschlechtert sich.»"],
          ["R, Recommendation", "Was brauchst du, was schlägst du vor?", "«Bitte kommen Sie in den nächsten 15 Minuten vorbei.»"] ] } },
      { h: "ISBAR: mit Identifikation",
        p: ["Viele Betriebe verwenden ISBAR. Das I steht für Identify: Zuerst stellst du dich mit Name, Funktion und Station vor und nennst die Person, um die es geht."] },
      { h: "Vor dem Anruf vorbereiten",
        list: ["Person selbst gesehen und beurteilt", "Aktuelle Vitalzeichen und Verlauf bereit", "Diagnosen, Medikamentenliste und Allergien zur Hand", "Patientendokumentation offen", "Klar wissen, was du willst"] },
      { h: "Read back und geschlossener Kreis",
        p: ["Gibt die Ärztin oder der Arzt am Telefon eine Verordnung, wiederholst du sie vollständig (Read back). Die Gegenseite bestätigt. Erst dann ist die Information gesichert. Diese Rückmeldeschleife heisst Closed Loop Communication. Telefonische Verordnungen werden sofort dokumentiert und später visiert."] }
    ],
    points: [
      "S, Situation: Wer, um wen, welches Problem?",
      "B, Background: relevante Vorgeschichte",
      "A, Assessment: Werte und deine Einschätzung",
      "R, Recommendation: was du brauchst oder vorschlägst",
      "Telefonische Verordnungen immer wiederholen und dokumentieren"
    ],
    merke: "Die Empfehlung ist der Teil, der am häufigsten fehlt. Sag klar, was du brauchst, und mit welcher Dringlichkeit.",
    facts: [
      "Auch im Rapport von Pflege zu Pflege macht SBAR die Übergabe kürzer und vollständiger.",
      "Unklare Kommunikation gehört international zu den häufigsten Ursachen von schweren Zwischenfällen im Spital.",
      "Eine Übergabe am Bett mit Einbezug der Person erhöht die Sicherheit zusätzlich."
    ],
    levelNotes: { FaGe: "Du nutzt SBAR beim Rapport und beim Melden von Veränderungen an die diplomierte Pflegefachperson.", HF: "Du nutzt SBAR auch in komplexen und akuten Situationen und bei der Kommunikation mit der Ärzteschaft." },
    quiz: [
      { q: "Zu welchem Teil gehört der Satz «Ich schlage vor, dass Sie den Patienten in den nächsten 30 Minuten anschauen»?", o: ["Situation", "Assessment", "Recommendation"], a: 2, e: "Das ist eine konkrete Empfehlung, also R." },
      { q: "«Er hatte vor zwei Jahren einen Herzinfarkt.» Wohin gehört das?", o: ["Situation", "Background", "Recommendation"], a: 1, e: "Vorgeschichte und Diagnosen gehören in den Background." },
      { q: "Wofür steht das I in ISBAR?", o: ["Information", "Identify, sich und die Person identifizieren", "Intervention"], a: 1, e: "Zuerst stellst du dich vor und nennst die Person, um die es geht." },
      { q: "Der Arzt verordnet am Telefon ein Medikament. Was tust du?", o: ["Notieren und auflegen", "Die Verordnung vollständig wiederholen und bestätigen lassen", "Später schriftlich nachfragen"], a: 1, e: "Read back stellt sicher, dass Name, Dosis und Weg richtig verstanden wurden." },
      { q: "Was solltest du vor einem Anruf bereit haben?", o: ["Nur den Namen der Person", "Aktuelle Vitalzeichen, Diagnosen, Medikamente und Dokumentation", "Die Telefonnummer der Angehörigen"], a: 1, e: "Ohne diese Angaben kann die Gegenseite die Situation nicht beurteilen." }
    ],
    transfer: "Bereite für deinen nächsten Rapport eine Person in SBAR vor. Achte besonders auf das R: Was soll im nächsten Dienst passieren?",
    src: "Stiftung Patientensicherheit Schweiz; Institute for Healthcare Improvement, SBAR Toolkit; WHO Patient Safety Solutions"
  },
  {
    id: "6r", topic: "Medikamente", levels: ["FaGe","HF"], min: 8,
    title: "Die 6R-Regel beim Richten und Verabreichen",
    teaser: "Sechs Kontrollen vor jeder Medikamentenabgabe, dazu Hochrisikomedikamente und typische Fehlerquellen.",
    lead: "Medikationsfehler gehören zu den häufigsten vermeidbaren Fehlern im Spital. Die 6R-Regel ist eine einfache Checkliste, die vor jeder Abgabe durchgegangen wird.",
    theory: [
      { h: "Der Medikationsprozess",
        p: ["Vom Rezept bis zur Wirkung durchläuft ein Medikament mehrere Schritte: Verordnung, Richten, Kontrolle, Verabreichung und Überwachung der Wirkung. In jedem Schritt können Fehler passieren. Die Pflege ist oft die letzte Sicherheitsstufe vor der Person."] },
      { h: "Die sechs R", fig: "sechsr", figcap: "Sechs Kontrollen vor jeder Medikamentenabgabe.",
        table: { head: ["R", "Worauf du achtest"], rows: [
          ["Richtige Person", "Zwei Merkmale prüfen, z. B. Name und Geburtsdatum, Patientenarmband"],
          ["Richtiges Medikament", "Name und Wirkstoff mit der Verordnung vergleichen"],
          ["Richtige Dosierung", "Stärke und Menge, besonders bei Tropfen und Spritzen"],
          ["Richtige Applikationsform", "Oral, subkutan, intravenös, Pflaster..."],
          ["Richtiger Zeitpunkt", "Uhrzeit, vor oder nach dem Essen, Abstände"],
          ["Richtige Dokumentation", "Sofort nach der Abgabe, nie im Voraus"] ] } },
      { h: "Hochrisikomedikamente",
        p: ["Bei einigen Medikamenten hat ein Fehler besonders schwere Folgen. Dazu gehören Insulin, Opioide, Antikoagulanzien (Blutverdünner), konzentriertes Kalium und Zytostatika. Viele Betriebe verlangen dafür eine Doppelkontrolle nach dem Vier-Augen-Prinzip."] },
      { h: "Typische Fehlerquellen",
        list: ["Verwechslungsgefahr bei ähnlichen Namen oder Verpackungen (Look-alike, Sound-alike)", "Unterbrechungen beim Richten", "Mörsern oder Teilen von Retardtabletten und magensaftresistenten Tabletten: Das verändert die Wirkung oder macht sie gefährlich", "Unleserliche oder mündliche Verordnungen", "Neue Medikamente nach einer Verlegung"] },
      { h: "Die Person einbeziehen",
        p: ["Informiere die Person, welches Medikament sie bekommt und wofür. Sagt sie «Diese Tablette kenne ich nicht», nimmst du das ernst: Abgabe stoppen und die Verordnung prüfen. Patientinnen und Patienten sind eine wichtige Sicherheitsstufe."] }
    ],
    points: [
      "Richtige Person mit zwei Merkmalen identifizieren",
      "Richtiges Medikament, richtige Dosierung, richtige Applikationsform",
      "Richtiger Zeitpunkt",
      "Richtige Dokumentation, sofort nach der Abgabe",
      "Bei Hochrisikomedikamenten Doppelkontrolle"
    ],
    merke: "Bei Unterbrechung während des Richtens neu beginnen. Bei Unsicherheit nachfragen, nie raten.",
    facts: [
      "Manche Spitäler kennzeichnen Personen beim Richten mit einer Weste «Bitte nicht stören», um Unterbrechungen zu reduzieren.",
      "Retardtabletten geben den Wirkstoff langsam über Stunden ab. Zermörsert wird die ganze Dosis auf einmal frei.",
      "Einige Betriebe erweitern die Regel auf 8 oder 10 R, zum Beispiel mit richtiger Aufbewahrung oder richtigem Verfalldatum."
    ],
    levelNotes: { FaGe: "Du richtest und verabreichst Medikamente nach der Kompetenzregelung deines Betriebs und kennst die Grenzen.", HF: "Du überprüfst Verordnungen auf Plausibilität, erkennst Wechselwirkungen und überwachst die Wirkung." },
    quiz: [
      { q: "Wie identifizierst du die Patientin vor der Abgabe sicher?", o: ["Zimmernummer prüfen", "Mit zwei Merkmalen, z. B. Name und Geburtsdatum", "Sie kennt mich schon"], a: 1, e: "Zimmer ändern sich. Zwei unabhängige Merkmale sind Standard." },
      { q: "Ein Patient kann nicht schlucken. Darfst du seine Retardtablette mörsern?", o: ["Ja, immer", "Nein, das verändert die Wirkung, Rücksprache halten", "Ja, wenn du sie in Joghurt gibst"], a: 1, e: "Zermörsert wird die ganze Dosis auf einmal frei. Nachfragen, ob es eine andere Form gibt." },
      { q: "Welches ist ein Hochrisikomedikament?", o: ["Insulin", "Paracetamol in Normaldosis", "Vitamin D"], a: 0, e: "Fehler bei Insulin können zu lebensgefährlichen Unterzuckerungen führen." },
      { q: "Die Patientin sagt: «Diese Tablette kenne ich nicht.» Was tust du?", o: ["Sie beruhigen und die Tablette geben", "Abgabe stoppen und die Verordnung prüfen", "Die Tablette weglassen und nichts sagen"], a: 1, e: "Ihr Hinweis kann einen Fehler aufdecken. Erst prüfen, dann abgeben." },
      { q: "Du wirst beim Richten durch ein Telefon unterbrochen. Was ist richtig?", o: ["Dort weitermachen, wo du aufgehört hast", "Neu beginnen", "Eine Kollegin fertig machen lassen"], a: 1, e: "Nach einer Unterbrechung ist unklar, welche Schritte schon erledigt sind." }
    ],
    transfer: "Frage auf deiner Station nach: Welche Medikamente gelten bei uns als Hochrisikomedikamente? Was gilt bei Unterbrechungen beim Richten?",
    src: "Stiftung Patientensicherheit Schweiz, Medikationssicherheit; ISMP List of High-Alert Medications"
  },
  {
    id: "lagerung", topic: "Medikamente", levels: ["FaGe","HF"], min: 9,
    title: "Medikamente lagern: Aufbrauchfristen und Temperatur",
    teaser: "Medikamente auf der Station richtig lagern, Aufbrauchfristen bestimmen und dokumentieren und Lagertemperaturen kontrollieren.",
    lead: "Ein Medikament wirkt nur so gut, wie es gelagert wurde. Zu warm, zu kalt, zu lange offen oder verkeimt: Dann kann es schwächer wirken, schaden oder eine Infektion auslösen, ohne dass man es ihm ansieht. Mit ein paar klaren Regeln stellst du sicher, dass auf deiner Station nur einwandfreie Medikamente verabreicht werden.",
    theory: [
      { h: "Grundregeln der Lagerung",
        list: ["Abschliessbar und für Unbefugte nicht zugänglich", "Sauber, trocken und ohne direkte Sonne, nicht im Bad oder neben der Heizung", "Übersichtlich geordnet, ähnlich aussehende Medikamente (Look-alike) getrennt", "In der Originalpackung: Verfalldatum und Chargennummer müssen sichtbar bleiben, Blister nicht zerschneiden", "FEFO: First expired, first out. Was zuerst verfällt, wird zuerst gebraucht", "Lagerhinweise der Packung beachten, z. B. «vor Licht schützen» oder «nicht einfrieren»"] },
      { h: "Die richtige Temperatur",
        table: { head: ["Angabe", "Bedeutung"], rows: [
          ["Raumtemperatur", "15 bis 25 °C"],
          ["Im Kühlschrank", "2 bis 8 °C, nie einfrieren"],
          ["Nicht über 25 °C bzw. 30 °C", "Darf auch kühler gelagert werden, aber nicht wärmer"],
          ["Vor Licht schützen", "In der Originalpackung oder lichtgeschützt lagern"] ] },
        after: "Auch Kälte schadet: Insulin, Impfstoffe und viele Eiweisspräparate werden durch Einfrieren unbrauchbar, auch wenn sie danach normal aussehen." },
      { h: "Der Medikamentenkühlschrank", fig: "medkuehlschrank", figcap: "Medikamente in die Mitte der Fächer, nicht in die Tür und nicht an die Rückwand oder ins Eisfach.",
        list: ["Nur für Medikamente: keine Lebensmittel, keine Laborproben", "Medikamente in die Mitte der Fächer stellen, mit Abstand zur Rückwand und zum Gefrierfach", "Nicht in die Tür oder ins Gemüsefach, dort schwankt die Temperatur am stärksten", "Tür nur kurz öffnen und sicher schliessen", "Sauber halten, ein vorhandenes Gefrierfach regelmässig abtauen"] },
      { h: "Temperatur kontrollieren und dokumentieren",
        p: ["Ein Minimum-Maximum-Thermometer zeigt die tiefste und die höchste Temperatur seit der letzten Kontrolle. So siehst du auch, ob es nachts oder am Wochenende zu warm oder zu kalt war, zum Beispiel nach einem Stromausfall."],
        list: ["Kühlschrank: in der Regel täglich ablesen", "Medikamentenraum oder Schrank: nach Vorgabe des Betriebs, oft täglich oder wöchentlich", "Aktuelle, minimale und maximale Temperatur, Datum und Visum eintragen", "Danach das Min-Max-Thermometer zurücksetzen", "Lückenlos dokumentieren: Eine fehlende Eintragung bedeutet, dass niemand belegen kann, dass die Lagerung korrekt war"] },
      { h: "Was tun bei einer Abweichung?", warn: true,
        list: ["Liegt der Kühlschrank unter 2 °C oder über 8 °C: Medikamente nicht mehr verwenden", "Betroffene Medikamente separieren und als «gesperrt» kennzeichnen, nicht wegwerfen", "Sofort die zuständige Fachperson und die Apotheke informieren", "Abweichung mit Werten, Dauer und Massnahmen dokumentieren", "Erst nach Freigabe durch die Apotheke weiterverwenden oder entsorgen"],
        after: "Ob ein Medikament nach einer Abweichung noch brauchbar ist, entscheidet die verantwortliche Fachperson der Apotheke. Das hängt vom Präparat, von der Temperatur und von der Dauer ab." },
      { h: "Verfalldatum und Aufbrauchfrist", fig: "anbruchetikett", figcap: "So beschriftest du eine angebrochene Packung. Das Aufbrauchdatum liegt nie nach dem Verfalldatum.",
        table: { head: ["Begriff", "Bedeutung"], rows: [
          ["Verfalldatum", "Steht auf der Packung. Gilt für die ungeöffnete, korrekt gelagerte Packung"],
          ["Aufbrauchfrist", "Wie lange ein Medikament nach dem ersten Öffnen verwendet werden darf"],
          ["Aufbrauchdatum", "Anbruchdatum plus Aufbrauchfrist. Ist das Verfalldatum früher, gilt das Verfalldatum"] ] },
        after: "Nach dem Öffnen gelangen Luft und Keime in das Medikament. Darum haben vor allem flüssige und halbfeste Arzneiformen und Produkte für das Auge eine Aufbrauchfrist. Die genaue Frist steht in der Packungsbeilage oder in der Aufbrauchfristen-Liste deiner Spitalapotheke." },
      { h: "Typische Aufbrauchfristen",
        table: { head: ["Arzneiform", "Häufige Frist nach Anbruch"], rows: [
          ["Tabletten und Kapseln im Blister", "Bis zum Verfalldatum"],
          ["Augentropfen mit Konservierungsmittel", "Oft 4 Wochen"],
          ["Einzeldosis-Augentropfen (ohne Konservierung)", "Nur für eine Anwendung"],
          ["Säfte und Tropfen zum Einnehmen", "Wenige Tage bis mehrere Monate, je nach Präparat"],
          ["Salben und Cremes", "Oft 3 bis 6 Monate"],
          ["Insulin im Gebrauch", "Bei vielen Insulinen etwa 4 Wochen bei Raumtemperatur"],
          ["Durchstechflasche (Vial)", "Oft 24 Stunden bei Raumtemperatur oder 7 Tage im Kühlschrank, Datum und Uhrzeit notieren"],
          ["Ampulle", "Einmalgebrauch, Rest verwerfen"] ] },
        after: "Diese Werte sind nur Richtwerte. Es gilt immer die Angabe des Herstellers und die Liste deines Betriebs." },
      { h: "Anbruch richtig beschriften",
        list: ["Datum des Anbruchs, bei Durchstechflaschen auch die Uhrzeit", "Aufbrauchdatum ausrechnen und notieren", "Visum, bei Medikamenten für eine bestimmte Person auch Name und Geburtsdatum", "Nicht beschriftete Anbrüche dürfen nicht verwendet werden"] },
      { h: "Betäubungsmittel",
        p: ["Betäubungsmittel wie Morphin, Oxycodon oder Fentanyl werden separat und verschlossen gelagert. Jeder Eingang, jeder Bezug und der Bestand werden lückenlos in der Betäubungsmittelkontrolle dokumentiert. Fehlbestände meldest du sofort. Abgelaufene oder nicht mehr gebrauchte Betäubungsmittel gehen nach Betriebsregel an die Apotheke zurück."] }
    ],
    points: ["Abschliessbar, trocken, lichtgeschützt, Originalpackung", "Raumtemperatur 15 bis 25 °C, Kühlschrank 2 bis 8 °C", "Kühlschrank täglich mit Min-Max-Thermometer kontrollieren und dokumentieren", "Abweichung: sperren, melden, Apotheke entscheidet", "Anbruch beschriften: Datum, Aufbrauchdatum, Visum"],
    merke: "Was nicht beschriftet ist oder falsch gelagert wurde, wird nicht verabreicht.",
    facts: ["In grossen Kühlschränken kann der Unterschied zwischen dem obersten und dem untersten Fach mehrere Grad betragen.", "Eingefrorenes Insulin sieht nach dem Auftauen oft unverändert aus, wirkt aber nicht mehr zuverlässig.", "Die Kantonsapotheker verlangen, dass Temperaturaufzeichnungen lückenlos belegen, dass Medikamente korrekt gelagert wurden."],
    comp: {
      FaGe: { do: ["Medikamente nach Vorgaben lagern und Ordnung halten (FEFO)", "Anbrüche beschriften und das Aufbrauchdatum bestimmen", "Kühlschrank- und Raumtemperatur ablesen und dokumentieren", "Abweichungen erkennen, betroffene Medikamente sperren und sofort melden", "Verfalldaten kontrollieren und abgelaufene Medikamente nach Betriebsregel zurückgeben"], no: ["Nach einer Temperaturabweichung selbst über die Weiterverwendung entscheiden", "Abgelaufene oder nicht beschriftete Anbrüche verwenden", "Betäubungsmittel ohne Dokumentation beziehen"] },
      HF: { do: ["Lagerung und Temperaturkontrolle auf der Station sicherstellen und organisieren", "Abweichungen mit der Apotheke klären und Massnahmen veranlassen", "Betäubungsmittelkontrolle durchführen und Fehlbestände melden", "Lernende anleiten und die Dokumentation überprüfen", "Abläufe verbessern, z. B. Look-alike-Medikamente getrennt lagern"], no: ["Gesperrte Medikamente ohne Freigabe der Apotheke wieder freigeben"] }
    },
    quiz: {
      FaGe: [
        ["In welchem Bereich muss ein Medikamentenkühlschrank liegen?", ["2 bis 8 °C", "0 bis 4 °C", "8 bis 15 °C"], 0, "Unter 2 °C droht Einfrieren, über 8 °C ist es zu warm."],
        ["Augentropfen werden am 3. März geöffnet, Aufbrauchfrist 4 Wochen, Verfalldatum Dezember. Was schreibst du als Aufbrauchdatum?", ["31. März", "Ende Dezember, das Verfalldatum gilt", "3. April, ein Monat später"], 0, "Anbruchdatum plus 4 Wochen: 31. März."],
        ["Das Min-Max-Thermometer zeigt ein Maximum von 12 °C an. Was tust du?", ["Medikamente sperren, sofort melden und dokumentieren", "Thermometer zurücksetzen, aktuell sind es ja wieder 5 °C", "Die Medikamente rasch aufbrauchen, bevor sie verderben"], 0, "Auch eine vergangene Abweichung muss die Apotheke beurteilen."],
        ["Wo stellst du Insulin in den Kühlschrank?", ["In die Mitte eines Fachs", "Ins Türfach, dort ist es griffbereit", "Hinten an die Rückwand, dort ist es am kältesten"], 0, "In Tür und an der Rückwand schwankt die Temperatur oder es droht Einfrieren."],
        ["Was bedeutet FEFO?", ["Was zuerst verfällt, wird zuerst gebraucht", "Was zuerst geliefert wurde, wird zuerst gebraucht", "Angebrochene Packungen werden zuerst entsorgt"], 0, "First expired, first out."]
      ],
      HF: [
        ["Am Montag zeigt der Kühlschrank ein Minimum von −1 °C. Wie gehst du vor?", ["Medikamente sperren, Apotheke einbeziehen, Ursache klären", "Weiterverwenden, denn Kälte schadet Medikamenten grundsätzlich nicht", "Nur die Impfstoffe entsorgen, alle anderen Medikamente sind unbedenklich"], 0, "Einfrieren kann z. B. Insulin und Impfstoffe unbrauchbar machen. Die Apotheke beurteilt."],
        ["Im Temperaturprotokoll fehlen die Einträge vom Wochenende. Was bedeutet das?", ["Die Lagerung ist nicht belegt, du klärst es mit der Apotheke", "Nichts, die Werte vom Montag liegen ja wieder im richtigen Bereich", "Du trägst die fehlenden Werte nachträglich aus dem Gedächtnis ein"], 0, "Die Dokumentation muss lückenlos sein. Nachträgliches Erfinden von Werten ist Urkundenfälschung."],
        ["Eine Durchstechflasche ohne Konservierungsmittel trägt kein Anbruchdatum. Was tust du?", ["Verwerfen, weil ihre Sicherheit nicht belegt ist", "Verwenden, wenn die Lösung klar und ohne Partikel aussieht", "Das heutige Datum nachtragen und wie gewohnt weiterverwenden"], 0, "Ohne Datum lässt sich die Aufbrauchfrist nicht bestimmen."],
        ["Bei der Betäubungsmittelkontrolle fehlt eine Ampulle Morphin. Was ist richtig?", ["Sofort nach Betriebsregel melden und dokumentieren", "Bis zur nächsten Kontrolle abwarten, vielleicht taucht sie wieder auf", "Den Bestand im Protokoll anpassen, damit die Zahlen wieder stimmen"], 0, "Fehlbestände bei Betäubungsmitteln werden immer sofort gemeldet."],
        ["Zwei Medikamente mit ähnlichem Namen stehen nebeneinander. Was veranlasst du?", ["Getrennt lagern und deutlich kennzeichnen", "Nichts, die Packungen sind ja unterschiedlich gross und farbig", "Eines der beiden Medikamente sofort aus dem Sortiment streichen"], 0, "Look-alike- und Sound-alike-Medikamente sind eine häufige Fehlerquelle."]
      ]
    },
    transfer: "Lies auf deiner Station das Temperaturprotokoll des Kühlschranks und such drei angebrochene Medikamente. Sind sie korrekt beschriftet? Stimmen die Aufbrauchdaten mit der Liste der Spitalapotheke überein?",
    src: "KAV Positionspapier 0024: Lagerung von Heilmitteln, Überwachung der Temperatur (2022); Kantonsapothekerin Graubünden: Merkblatt Umgang mit Arzneimitteln auf Pflegestationen (2020); Swissmedic; Stiftung Patientensicherheit Schweiz"
  },
  {
    id: "feedback", topic: "Teamarbeit", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Feedback geben und annehmen",
    teaser: "Wie Rückmeldungen beim Lernen helfen, statt zu verletzen. Regeln, das WWW-Modell und der blinde Fleck.",
    lead: "In der Ausbildung bekommst du täglich Rückmeldungen, und bald gibst du selbst welche. Gutes Feedback ist eines der wirksamsten Mittel, um im Beruf zu wachsen.",
    theory: [
      { h: "Was Feedback ist",
        p: ["Feedback ist eine Rückmeldung darüber, wie dein Verhalten auf andere wirkt. Es zeigt dir Dinge, die du selbst nicht sehen kannst, und hilft dir, gezielt besser zu werden. Feedback ist kein Urteil über dich als Person, sondern eine Beobachtung zu einer konkreten Situation.",
            "Das Johari-Fenster erklärt, warum Feedback so wertvoll ist: Es gibt Seiten an uns, die andere sehen, wir selbst aber nicht. Diesen Bereich nennt man den blinden Fleck. Durch Feedback wird er kleiner."] },
      { h: "Das WWW-Modell",
        table: { head: ["Schritt", "Inhalt", "Beispiel"], rows: [
          ["Wahrnehmung", "Was hast du konkret beobachtet?", "«Mir ist aufgefallen, dass du beim Waschen nicht mit Frau B. gesprochen hast.»"],
          ["Wirkung", "Wie hat das auf dich gewirkt?", "«Auf mich wirkte sie dabei unsicher und angespannt.»"],
          ["Wunsch", "Was wünschst du dir?", "«Ich wünsche mir, dass du ihr jeden Schritt kurz ankündigst.»"] ] } },
      { h: "Regeln für das Geben",
        list: ["Ich-Botschaften statt Du-Botschaften: «Ich habe beobachtet» statt «Du machst immer»", "Beschreiben statt bewerten: konkretes Verhalten, keine Eigenschaften", "Zeitnah, aber nicht vor Patientinnen, Patienten oder Angehörigen", "Nur auf Verhalten, das die Person ändern kann", "Auch Positives benennen, und zwar genauso konkret", "Am besten, wenn Feedback vereinbart oder erwünscht ist"] },
      { h: "Regeln für das Annehmen",
        list: ["Zuhören und ausreden lassen", "Nicht rechtfertigen oder verteidigen", "Nachfragen, wenn etwas unklar ist", "Danken: Feedback zu geben braucht Mut", "Danach selbst entscheiden, was du annimmst und umsetzt"],
        after: "Es ist normal, dass kritisches Feedback zuerst unangenehm ist. Nimm dir Zeit, darüber nachzudenken, bevor du reagierst." },
      { h: "Feedback in der Pflegeausbildung",
        p: ["Feedback begleitet dich in Lernbegleitungen, Praxisaufträgen, Zwischen- und Qualifikationsgesprächen. Du kannst es auch aktiv einholen, zum Beispiel: «Kannst du mich heute beim Verbandwechsel beobachten und mir danach eine Rückmeldung geben?»",
            "Ein hilfreicher Gedanke ist Feedforward: Statt nur auf das Vergangene zu schauen, fragt man, was beim nächsten Mal helfen würde."] }
    ],
    points: [
      "Feedback beschreibt Verhalten und seine Wirkung, nicht die Person",
      "WWW: Wahrnehmung, Wirkung, Wunsch",
      "Ich-Botschaften, konkret, zeitnah, unter vier Augen",
      "Beim Annehmen: zuhören, nicht rechtfertigen, nachfragen, danken",
      "Feedback aktiv einholen beschleunigt das Lernen"
    ],
    merke: "Feedback ist ein Geschenk: Es zeigt dir deinen blinden Fleck. Was du daraus machst, entscheidest du selbst.",
    facts: [
      "Das Johari-Fenster wurde 1955 von den Psychologen Joseph Luft und Harry Ingham entwickelt. Der Name setzt sich aus ihren Vornamen zusammen.",
      "Die bekannte Sandwich-Methode (Lob, Kritik, Lob) gilt heute als umstritten: Die eigentliche Botschaft geht oft unter.",
      "Lernende, die regelmässig Feedback einholen, werden im Team oft als besonders motiviert wahrgenommen."
    ],
    levelNotes: { AGS: "Du nimmst Feedback offen an und holst es aktiv bei deiner Berufsbildnerin oder deinem Berufsbildner ein.", FaGe: "Du gibst auch Mitlernenden und AGS konstruktive Rückmeldungen nach dem WWW-Modell.", HF: "Du gibst strukturiertes Feedback in der Anleitung von Lernenden und förderst eine offene Feedbackkultur im Team." },
    quiz: [
      { q: "Welche Formulierung ist eine Ich-Botschaft?", o: ["«Du bist immer so hektisch.»", "«Ich habe beobachtet, dass du die Klingel nicht in Reichweite gelegt hast.»", "«Man macht das so nicht.»"], a: 1, e: "Sie beschreibt eine konkrete Beobachtung aus deiner Sicht, ohne zu urteilen." },
      { q: "In welcher Reihenfolge läuft das WWW-Modell?", o: ["Wunsch, Wirkung, Wahrnehmung", "Wahrnehmung, Wirkung, Wunsch", "Wirkung, Wunsch, Wahrnehmung"], a: 1, e: "Zuerst die Beobachtung, dann die Wirkung auf dich, zum Schluss dein Wunsch." },
      { q: "Was bezeichnet der blinde Fleck im Johari-Fenster?", o: ["Was niemand über mich weiss", "Was andere an mir sehen, ich selbst aber nicht", "Was ich bewusst verberge"], a: 1, e: "Feedback macht diesen Bereich sichtbar und damit kleiner." },
      { q: "Du bekommst kritisches Feedback. Was ist eine hilfreiche Reaktion?", o: ["Sofort erklären, warum du so gehandelt hast", "Zuhören, nachfragen und danken", "Das Thema wechseln"], a: 1, e: "Rechtfertigungen blockieren das Gespräch. Entscheiden, was du annimmst, kannst du später." },
      { q: "Wann und wo gibst du einer Kollegin kritisches Feedback?", o: ["Sofort im Patientenzimmer", "Zeitnah, unter vier Augen", "Erst im Qualifikationsgespräch Monate später"], a: 1, e: "Zeitnah, damit die Situation präsent ist, aber nie vor Patientinnen, Patienten oder Angehörigen." }
    ],
    transfer: "Bitte heute eine Fachperson, dich bei einer konkreten Tätigkeit zu beobachten und dir danach eine Rückmeldung nach dem WWW-Modell zu geben. Notiere dir einen Punkt, den du beim nächsten Mal umsetzt.",
    src: "Luft J., Ingham H.: The Johari Window (1955); Fengler J.: Feedback geben"
  },
  {
    id: "schlaganfall", topic: "Krankheitsbilder", levels: ["AGS","FaGe","HF"], min: 10,
    title: "Schlaganfall: erkennen und pflegen",
    teaser: "BE FAST, typische Ausfälle wie Aphasie und Neglect und worauf es in der Reha ankommt.",
    lead: "Ein Schlaganfall ist eine plötzliche Durchblutungsstörung des Gehirns. Jede Minute zählt: Je schneller die Behandlung beginnt, desto mehr Hirngewebe kann gerettet werden. In der Rehabilitation geht es danach darum, verlorene Fähigkeiten so weit wie möglich zurückzugewinnen.",
    theory: [
      { h: "Was passiert im Gehirn?",
        p: ["In der Schweiz erleiden laut Schweizerischer Herzstiftung jedes Jahr rund 16'000 Menschen einen Schlaganfall. In etwa 85 Prozent der Fälle verschliesst ein Blutgerinnsel ein Hirngefäss (ischämischer Schlaganfall). In etwa 15 Prozent platzt ein Gefäss und es kommt zu einer Hirnblutung (hämorrhagischer Schlaganfall).",
            "Ohne Sauerstoff sterben Nervenzellen schnell ab. Darum gilt: Time is brain. Eine Lyse oder eine mechanische Entfernung des Gerinnsels ist nur in den ersten Stunden möglich."] },
      { h: "Schlaganfall erkennen: BE FAST", fig: "befast", figcap: "Jedes neue Zeichen ist ein Notfall. Notiere sofort die Uhrzeit.",
        table: { head: ["", "Achte auf", "Prüfung"], rows: [
          ["B, Balance", "Plötzlicher Schwindel, Gangunsicherheit", "Kann die Person stehen und gehen?"],
          ["E, Eyes", "Plötzliche Sehstörung, Doppelbilder", "Sieht sie auf beiden Seiten?"],
          ["F, Face", "Hängender Mundwinkel", "Bitte lächeln lassen"],
          ["A, Arm", "Lähmung oder Schwäche einer Seite", "Beide Arme vorstrecken lassen"],
          ["S, Speech", "Verwaschene oder fehlende Sprache", "Einen einfachen Satz nachsprechen lassen"],
          ["T, Time", "Jede Minute zählt", "Sofort Notruf 144 oder Notfallteam, Uhrzeit notieren"] ] } },
      { h: "Typische Folgen",
        list: ["Halbseitenlähmung (Hemiparese) auf der Gegenseite der Hirnschädigung", "Aphasie: Störung von Sprachverständnis oder Sprachproduktion, meist bei Schädigung der linken Hirnhälfte", "Neglect: Die Person nimmt eine Körper- oder Raumhälfte nicht wahr, meist die linke, nach Schädigung der rechten Hirnhälfte", "Schluckstörung (Dysphagie) mit Gefahr der Aspiration", "Gesichtsfeldausfall, Gleichgewichtsstörungen, Fatigue", "Depression nach Schlaganfall, häufig und oft übersehen"] },
      { h: "Pflege in der Rehabilitation",
        list: ["Vor dem ersten Essen und Trinken immer ein Schluckscreening, bei Auffälligkeiten Logopädie einbeziehen", "Nie am gelähmten Arm ziehen: Die Schulter ist instabil und schmerzt sonst schnell", "Betroffene Seite in Lagerung und Pflege bewusst einbeziehen, nach dem Konzept deiner Station (z. B. Bobath)", "Bei Aphasie: kurze Sätze, Zeit lassen, Gesten und Bilder nutzen, nicht für die Person sprechen", "Bei Neglect: die vernachlässigte Seite gezielt ansprechen und Sicherheit beachten", "Selbständigkeit fördern statt abnehmen: lieber länger dauern lassen"] },
      { h: "Einem neuen Schlaganfall vorbeugen",
        p: ["Die wichtigsten Risikofaktoren sind Bluthochdruck, Vorhofflimmern, Rauchen, Diabetes, erhöhte Blutfette und Bewegungsmangel. Die Pflege unterstützt die Person beim Verständnis ihrer Medikamente und bei gesundheitsförderndem Verhalten."] }
    ],
    points: [
      "Ischämisch etwa 85 %, hämorrhagisch etwa 15 %",
      "BE FAST: Balance, Eyes, Face, Arm, Speech, Time",
      "Bei Verdacht sofort alarmieren und die Uhrzeit notieren",
      "Aphasie meist links, Neglect meist rechts geschädigt",
      "Vor dem ersten Essen Schluckscreening, nie am gelähmten Arm ziehen"
    ],
    merke: "Time is brain: Auch auf der Reha-Station kann ein neuer Schlaganfall auftreten. Bei neuen Ausfällen sofort Alarm auslösen.",
    facts: [
      "Bei einem grossen Schlaganfall gehen pro Minute ohne Behandlung schätzungsweise fast zwei Millionen Nervenzellen verloren.",
      "Eine transitorische ischämische Attacke (TIA) zeigt Schlaganfallsymptome, die sich innerhalb kurzer Zeit zurückbilden. Sie ist ein Warnsignal und ein Notfall.",
      "Das Gehirn kann sich neu organisieren (Neuroplastizität). Darum ist intensives, wiederholtes Üben in der Reha so wirksam."
    ],
    levelNotes: { AGS: "Du erkennst Warnzeichen nach BE FAST, alarmierst sofort und unterstützt bei der Pflege nach den Vorgaben des Teams.", FaGe: "Du führst Pflege nach Konzept durch, beobachtest Schluckfähigkeit und Kommunikation und förderst Selbständigkeit.", HF: "Du planst die Pflege interprofessionell, erkennst Komplikationen wie Aspiration oder Depression und beziehst Angehörige ein." },
    quiz: [
      { q: "Wofür steht das F in BE FAST?", o: ["Fieber, plötzlich hohe Temperatur", "Face, hängender Mundwinkel", "Fatigue, starke Müdigkeit"], a: 1, e: "Bitte die Person zu lächeln. Ein hängender Mundwinkel ist ein typisches Zeichen." },
      { q: "Eine Patientin zeigt plötzlich eine neue Armschwäche. Was tust du?", o: ["Abwarten, ob es besser wird", "Sofort alarmieren und die Uhrzeit notieren", "Den Arm hochlagern"], a: 1, e: "Time is brain. Der Zeitpunkt des Beginns ist für die Behandlung entscheidend." },
      { q: "Ein Patient isst nur die rechte Hälfte seines Tellers. Woran denkst du?", o: ["Appetitlosigkeit", "Neglect nach Schädigung der rechten Hirnhälfte", "Aphasie"], a: 1, e: "Bei einem Neglect wird meist die linke Raumhälfte nicht wahrgenommen." },
      { q: "Was gilt vor dem ersten Essen nach einem Schlaganfall?", o: ["Mit Suppe beginnen", "Schluckscreening durchführen", "Nichts Besonderes"], a: 1, e: "Bei einer Schluckstörung droht Aspiration und damit eine Lungenentzündung." },
      { q: "Wie hilfst du einer Person mit Halbseitenlähmung beim Aufsetzen?", o: ["Am gelähmten Arm hochziehen", "Nie am gelähmten Arm ziehen, Rumpf und Becken unterstützen", "Sie liegen lassen"], a: 1, e: "Die gelähmte Schulter ist instabil. Zug führt zu Verletzungen und Schmerzen." }
    ],
    transfer: "Übe BE FAST mit einer Kollegin oder einem Kollegen. Beobachte bei einer Person nach Schlaganfall: Welche Ausfälle zeigt sie, und wie unterstützt das Team ihre Selbständigkeit?",
    src: "Schweizerische Herzstiftung; Swiss Stroke Society; Deutsche Schlaganfall-Hilfe; Thiemes Pflege (Thieme Verlag)"
  },
  {
    id: "sht", topic: "Krankheitsbilder", levels: ["AGS","FaGe","HF"], min: 10,
    title: "Schädel-Hirn-Trauma",
    teaser: "Glasgow Coma Scale, Hirndruckzeichen und der Umgang mit kognitiven und Verhaltensveränderungen in der Reha.",
    lead: "Ein Schädel-Hirn-Trauma ist eine Verletzung des Gehirns durch äussere Gewalt, etwa bei Stürzen, Verkehrs- oder Sportunfällen. Die Folgen reichen von leichten Kopfschmerzen bis zu bleibenden Veränderungen der Persönlichkeit.",
    theory: [
      { h: "Schweregrad und Glasgow Coma Scale",
        p: ["Die Glasgow Coma Scale (GCS) beurteilt das Bewusstsein anhand von drei Bereichen. Es gibt 3 bis 15 Punkte."],
        table: { head: ["Bereich", "Punkte", "Bestes Ergebnis"], rows: [
          ["Augen öffnen", "1 bis 4", "Spontan"],
          ["Verbale Reaktion", "1 bis 5", "Orientiert"],
          ["Motorische Reaktion", "1 bis 6", "Befolgt Aufforderungen"] ] },
        after: "Leichtes SHT: 13 bis 15 Punkte. Mittelschweres SHT: 9 bis 12 Punkte. Schweres SHT: 8 Punkte und weniger." },
      { h: "Primärer und sekundärer Schaden",
        p: ["Der primäre Schaden entsteht im Moment des Unfalls und lässt sich nicht rückgängig machen. Der sekundäre Schaden entwickelt sich in den Stunden und Tagen danach, zum Beispiel durch Hirnschwellung, Blutungen, Sauerstoffmangel oder tiefen Blutdruck. Ihn zu verhindern ist ein Hauptziel der Akutbehandlung."] },
      { h: "Warnzeichen für steigenden Hirndruck",
        list: ["Zunehmende Kopfschmerzen, Übelkeit und Erbrechen", "Abnehmendes Bewusstsein, neue Verwirrtheit oder Unruhe", "Ungleich grosse Pupillen oder eine Pupille, die nicht mehr auf Licht reagiert", "Neue Lähmungen oder Krampfanfälle", "Spätzeichen: steigender Blutdruck, langsamer Puls, unregelmässige Atmung (Cushing-Trias)"],
        after: "Diese Zeichen sind immer ein Notfall und werden sofort gemeldet." },
      { h: "Folgen im Alltag",
        p: ["Viele Folgen eines SHT sind von aussen nicht sichtbar. Darum spricht man auch von einer unsichtbaren Behinderung."],
        list: ["Gedächtnis, Aufmerksamkeit und Konzentration sind eingeschränkt", "Planen und Handeln fallen schwer (exekutive Funktionen)", "Verhalten verändert sich: Reizbarkeit, Enthemmung, Antriebslosigkeit", "Starke Erschöpfung (Fatigue), oft über lange Zeit", "Reizempfindlichkeit für Lärm und Licht", "Angehörige erleben die Person oft als «verändert»"] },
      { h: "Pflege in der Rehabilitation",
        list: ["Reizarme Umgebung und klare Tagesstruktur mit festen Zeiten", "Kurze, klare Sätze und eine Information nach der anderen", "Regelmässige Pausen einplanen, Überforderung früh erkennen", "Orientierungshilfen wie Kalender, Tagesplan und Fotos", "Im Team einheitlich und konsequent handeln", "Herausforderndes Verhalten als Folge der Hirnverletzung verstehen, ruhig bleiben, klare Grenzen setzen", "Angehörige informieren und begleiten"] }
    ],
    points: [
      "GCS 3 bis 15: leicht 13 bis 15, mittel 9 bis 12, schwer 8 und weniger",
      "Sekundäre Schäden durch Hirnschwellung, Blutung oder Sauerstoffmangel verhindern",
      "Neue Pupillendifferenz oder Bewusstseinsminderung sofort melden",
      "Kognitive und Verhaltensfolgen sind oft unsichtbar",
      "Struktur, Ruhe, kurze Sätze und Pausen helfen in der Reha"
    ],
    merke: "Wer sich nach einem SHT ungewohnt verhält, tut das meist nicht absichtlich. Das Verhalten ist oft eine Folge der Hirnverletzung.",
    facts: [
      "Die Glasgow Coma Scale wurde 1974 in Glasgow entwickelt und wird heute weltweit verwendet.",
      "Auch ein leichtes SHT, etwa eine Gehirnerschütterung, kann wochenlang Kopfschmerzen, Konzentrationsprobleme und Müdigkeit verursachen.",
      "In der Schweiz unterstützt die Organisation FRAGILE Suisse Menschen mit Hirnverletzung und ihre Angehörigen."
    ],
    levelNotes: { AGS: "Du hältst dich an die vereinbarte Tagesstruktur, sprichst ruhig und klar und meldest Veränderungen sofort.", FaGe: "Du beobachtest Bewusstsein und Pupillen nach Verordnung, gestaltest eine reizarme Umgebung und förderst die Orientierung.", HF: "Du erkennst Hirndruckzeichen, planst die Pflege bei kognitiven und Verhaltensveränderungen und begleitest Angehörige." },
    quiz: [
      { q: "Ein Patient hat einen GCS von 7. Wie wird das SHT eingeteilt?", o: ["Leicht", "Mittelschwer", "Schwer"], a: 2, e: "8 Punkte und weniger entsprechen einem schweren SHT." },
      { q: "Du stellst neu ungleich grosse Pupillen fest. Was tust du?", o: ["Bei der nächsten Kontrolle nochmals schauen", "Sofort melden, es kann ein Hirndruckzeichen sein", "Licht im Zimmer dimmen"], a: 1, e: "Eine neue Pupillendifferenz ist ein Notfall." },
      { q: "Welche Kombination gehört zur Cushing-Trias?", o: ["Tiefer Blutdruck, schneller Puls, Fieber", "Hoher Blutdruck, langsamer Puls, unregelmässige Atmung", "Hoher Blutdruck, schneller Puls, Durchfall"], a: 1, e: "Es sind Spätzeichen eines stark erhöhten Hirndrucks." },
      { q: "Wie gibst du einer Person mit SHT Informationen?", o: ["Alles auf einmal, damit sie den ganzen Tag kennt", "Kurze Sätze, eine Information nach der anderen", "Nur schriftlich"], a: 1, e: "Gedächtnis und Aufmerksamkeit sind oft eingeschränkt. Kleine Schritte helfen." },
      { q: "Ein Patient wird plötzlich laut und beleidigend. Was ist eine hilfreiche Haltung?", o: ["Das Verhalten persönlich nehmen und zurechtweisen", "Ruhig bleiben, Reize reduzieren, klare Grenzen setzen", "Das Zimmer verlassen und nicht mehr hingehen"], a: 1, e: "Enthemmung und Reizbarkeit sind häufige Folgen. Ruhe und Klarheit wirken deeskalierend." }
    ],
    transfer: "Beobachte eine Person nach SHT während eines Dienstes: Wann zeigt sie Erschöpfung oder Überforderung? Welche Struktur hilft ihr? Besprich deine Beobachtungen mit der Bezugsperson.",
    src: "Teasdale G., Jennett B.: Glasgow Coma Scale (1974); FRAGILE Suisse; Thiemes Pflege (Thieme Verlag)"
  },
  {
    id: "herzinsuffizienz", topic: "Krankheitsbilder", levels: ["AGS","FaGe","HF"], min: 9,
    title: "Herzinsuffizienz",
    teaser: "Links oder rechts? Symptome erkennen, täglich richtig wiegen und bei Atemnot richtig positionieren.",
    lead: "Bei einer Herzinsuffizienz kann das Herz nicht mehr genug Blut pumpen, um den Körper ausreichend zu versorgen. Sie ist eine der häufigsten Ursachen für Spitaleintritte bei älteren Menschen und begleitet viele Patientinnen und Patienten auch in der Rehabilitation.",
    theory: [
      { h: "Ursachen",
        p: ["Die häufigsten Ursachen sind die koronare Herzkrankheit, zum Beispiel nach einem Herzinfarkt, und langjähriger Bluthochdruck. Weitere Ursachen sind Herzklappenfehler, Herzrhythmusstörungen wie Vorhofflimmern und Erkrankungen des Herzmuskels."] },
      { h: "Linksherz- und Rechtsherzinsuffizienz",
        p: ["Je nachdem, welche Herzhälfte schwach ist, staut sich das Blut an einem anderen Ort zurück. Oft sind beide Seiten betroffen."],
        table: { head: ["", "Linksherzinsuffizienz", "Rechtsherzinsuffizienz"], rows: [
          ["Rückstau in", "Die Lunge", "Den Körperkreislauf"],
          ["Typische Zeichen", "Atemnot, zuerst bei Belastung, später in Ruhe", "Geschwollene Beine und Knöchel (Ödeme)"],
          ["Weitere Zeichen", "Atemnot im Liegen, Husten, nächtliches Erwachen mit Atemnot", "Gewichtszunahme, gestaute Halsvenen, nächtliches Wasserlassen"],
          ["Gefahr", "Lungenödem: brodelnde Atmung, schaumiger Auswurf", "Flüssigkeit im Bauch, Appetitlosigkeit"] ] } },
      { h: "Schweregrad nach NYHA",
        list: ["NYHA I: keine Beschwerden bei normaler Belastung", "NYHA II: Beschwerden bei stärkerer Belastung, z. B. zwei Stockwerke", "NYHA III: Beschwerden schon bei leichter Belastung, z. B. beim Anziehen", "NYHA IV: Beschwerden in Ruhe"] },
      { h: "Täglich richtig wiegen",
        p: ["Eine schnelle Gewichtszunahme ist meist eingelagertes Wasser und oft das erste Zeichen einer Verschlechterung. Darum wird die Person täglich gewogen: morgens, nach dem Wasserlassen, vor dem Frühstück, mit gleicher Kleidung und auf derselben Waage.",
            "Eine Zunahme von mehr als 2 kg in drei Tagen wird der Ärztin oder dem Arzt gemeldet, oder nach den individuellen Vorgaben."] },
      { h: "Pflege",
        list: ["Bei Atemnot Oberkörper hoch und Beine tief positionieren (Herzbettlage)", "Trinkmenge und Salzzufuhr nach ärztlicher Verordnung beachten", "Wassertabletten (Diuretika): Toilette in der Nähe, Sturzgefahr nachts, Kalium im Blick", "Vitalzeichen, Ödeme und Atmung beobachten", "Angepasste Bewegung fördern: Training nach Plan verbessert die Leistungsfähigkeit", "Die Person schulen, Warnzeichen selbst zu erkennen"] }
    ],
    points: [
      "Links: Rückstau in die Lunge, Atemnot. Rechts: Rückstau in den Körper, Ödeme",
      "NYHA I bis IV beschreibt, ab welcher Belastung Beschwerden auftreten",
      "Täglich unter gleichen Bedingungen wiegen",
      "Mehr als 2 kg in drei Tagen melden",
      "Bei Atemnot Oberkörper hoch, Beine tief"
    ],
    merke: "Die Waage ist das wichtigste Frühwarnsystem bei Herzinsuffizienz. Eine Gewichtszunahme ist hier fast immer Wasser, nicht Fett.",
    facts: [
      "Ein Liter eingelagerte Flüssigkeit entspricht etwa einem Kilogramm auf der Waage.",
      "Menschen mit Herzinsuffizienz schlafen oft mit mehreren Kissen, weil sie flach liegend schlechter atmen.",
      "Regelmässiges, angepasstes Training ist heute ein fester Bestandteil der Behandlung. Früher empfahl man Schonung."
    ],
    levelNotes: { AGS: "Du wiegst korrekt unter gleichen Bedingungen, beobachtest Atemnot und Beinödeme und meldest Veränderungen.", FaGe: "Du überwachst Gewicht, Bilanz und Vitalzeichen, setzt Verordnungen um und erkennst Zeichen einer Verschlechterung.", HF: "Du beurteilst den Verlauf, erkennst eine akute Dekompensation und schulst die Person im Selbstmanagement." },
    quiz: [
      { q: "Ein Patient hat beidseits geschwollene Unterschenkel und gestaute Halsvenen. Woran denkst du?", o: ["Linksherzinsuffizienz", "Rechtsherzinsuffizienz", "Lungenentzündung"], a: 1, e: "Bei der Rechtsherzinsuffizienz staut sich das Blut in den Körperkreislauf zurück." },
      { q: "Eine Patientin kann nur mit drei Kissen schlafen, sonst bekommt sie keine Luft. Was zeigt das?", o: ["Atemnot im Liegen, typisch bei Linksherzinsuffizienz", "Rückenschmerzen", "Schlafgewohnheit ohne Bedeutung"], a: 0, e: "Im Liegen fliesst mehr Blut zur Lunge. Bei schwachem linkem Herz staut es sich dort." },
      { q: "Wann wiegst du eine Person mit Herzinsuffizienz?", o: ["Irgendwann im Tagesverlauf", "Morgens nach dem Wasserlassen, vor dem Frühstück, gleiche Kleidung", "Nur beim Eintritt"], a: 1, e: "Nur unter gleichen Bedingungen sind die Werte vergleichbar." },
      { q: "Das Gewicht ist in drei Tagen um 2,5 kg gestiegen. Was tust du?", o: ["Nichts, das schwankt", "Melden, es weist auf Wassereinlagerung hin", "Weniger Essen geben"], a: 1, e: "Mehr als 2 kg in drei Tagen ist ein Warnzeichen einer Verschlechterung." },
      { q: "Ein Patient hat akute Atemnot. Wie positionierst du ihn?", o: ["Flach mit Beinen hoch", "Oberkörper hoch, Beine tief", "In Bauchlage"], a: 1, e: "Die Herzbettlage entlastet Herz und Lunge, weil weniger Blut zum Herzen zurückfliesst." }
    ],
    transfer: "Prüfe bei einer Person mit Herzinsuffizienz die Gewichtsverläufe der letzten Woche. Wurde immer unter gleichen Bedingungen gewogen? Wie erklärt die Person selbst ihre Warnzeichen?",
    src: "ESC Guidelines for Heart Failure; Schweizerische Herzstiftung; Thiemes Pflege (Thieme Verlag)"
  },
  {
    id: "epilepsie", topic: "Krankheitsbilder", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Epilepsie und epileptischer Anfall",
    teaser: "Richtig handeln beim Anfall, genau beobachten und wissen, wann es ein Notfall ist.",
    lead: "Ein epileptischer Anfall entsteht durch eine plötzliche, übermässige Entladung von Nervenzellen im Gehirn. Für Zuschauende wirkt er oft dramatisch. Mit klarem Wissen kannst du ruhig und richtig handeln.",
    theory: [
      { h: "Was ist Epilepsie?",
        p: ["Von Epilepsie spricht man, wenn eine Person wiederholt Anfälle hat, die ohne erkennbaren akuten Auslöser auftreten. Etwa ein Prozent der Bevölkerung ist betroffen, in der Schweiz rund 80'000 Menschen.",
            "In der Rehabilitation ist das Thema besonders wichtig: Nach einem Schlaganfall oder einem Schädel-Hirn-Trauma kann sich eine Epilepsie entwickeln, manchmal erst Monate später."] },
      { h: "Anfallsformen",
        table: { head: ["Form", "Was du siehst"], rows: [
          ["Fokaler Anfall", "Beginnt in einer Hirnregion. Zuckungen in einem Arm, Kribbeln, Nesteln, starrer Blick. Das Bewusstsein kann erhalten oder gestört sein."],
          ["Tonisch-klonischer Anfall", "Bewusstlosigkeit, Versteifung des Körpers (tonisch), dann rhythmische Zuckungen (klonisch). Oft Zungenbiss und Einnässen."],
          ["Absence", "Kurze Bewusstseinspause von wenigen Sekunden, die Person «ist kurz weg»."] ] } },
      { h: "Erste Hilfe beim Anfall",
        list: ["Ruhig bleiben und bei der Person bleiben", "Uhrzeit notieren und die Dauer messen", "Verletzungen verhindern: Gegenstände wegräumen, Kopf weich polstern", "Nichts in den Mund stecken und die Person nicht festhalten", "Nach dem Anfall in stabile Seitenlage bringen und Atemwege freihalten", "Bei der Person bleiben, bis sie wieder orientiert ist, und Hilfe holen"] },
      { h: "Wann ist es ein Notfall?",
        p: ["Dauert ein Anfall länger als fünf Minuten oder folgen mehrere Anfälle aufeinander, ohne dass die Person dazwischen wieder zu sich kommt, spricht man von einem Status epilepticus. Er ist lebensbedrohlich: sofort Notfallteam oder Notruf 144 alarmieren und das Notfallmedikament nach ärztlicher Verordnung bereitstellen.",
            "Auch ein erster Anfall, eine Verletzung oder Atemprobleme nach dem Anfall sind Gründe für eine sofortige ärztliche Beurteilung."] },
      { h: "Beobachten und dokumentieren",
        list: ["Beginn: Was ging voraus, wo begann der Anfall?", "Ablauf: welche Körperteile, welche Seite, Augen, Bewusstsein", "Dauer des Anfalls", "Nach dem Anfall: Verwirrtheit, Müdigkeit, Lähmungen, Zungenbiss, Einnässen", "Mögliche Auslöser"],
        after: "Typische Auslöser sind Schlafmangel, vergessene Medikamente, Alkohol, Fieber und Stress. Nach dem Anfall sind viele Menschen verwirrt und sehr müde (postiktale Phase)." }
    ],
    points: [
      "Ruhig bleiben, Zeit messen, Verletzungen verhindern",
      "Nichts in den Mund, nicht festhalten",
      "Nach dem Anfall stabile Seitenlage",
      "Länger als 5 Minuten: Status epilepticus, Notfall",
      "Ablauf genau beobachten und dokumentieren"
    ],
    merke: "Die Uhr ist dein wichtigstes Instrument: Anfälle wirken für Zuschauende viel länger, als sie sind. Miss die Dauer immer.",
    facts: [
      "Beim Anfall kann niemand seine Zunge verschlucken. Gegenstände im Mund verursachen dagegen Verletzungen an Zähnen und Kiefer.",
      "Ein Video vom Anfall, mit Einverständnis aufgenommen, kann der Neurologie bei der Diagnose sehr helfen.",
      "Die meisten Menschen mit Epilepsie werden mit Medikamenten anfallsfrei, wenn sie diese regelmässig einnehmen."
    ],
    levelNotes: { AGS: "Du bleibst bei der Person, schützt sie vor Verletzungen, misst die Zeit und holst Hilfe.", FaGe: "Du beobachtest den Anfall strukturiert, dokumentierst ihn und achtest auf regelmässige Medikamenteneinnahme.", HF: "Du erkennst einen Status epilepticus, leitest Notfallmassnahmen ein und beurteilst den Zustand nach dem Anfall." },
    quiz: [
      { q: "Ein Patient hat einen Krampfanfall. Steckst du ihm etwas zwischen die Zähne?", o: ["Ja, damit er sich nicht auf die Zunge beisst", "Nein, nichts in den Mund", "Nur einen weichen Gegenstand"], a: 1, e: "Gegenstände im Mund führen zu Verletzungen. Die Zunge kann nicht verschluckt werden." },
      { q: "Der Anfall dauert seit sechs Minuten. Was gilt?", o: ["Abwarten, er hört bald auf", "Status epilepticus: sofort Notfall alarmieren", "Die Person festhalten"], a: 1, e: "Ab fünf Minuten spricht man von einem Status epilepticus, der lebensbedrohlich ist." },
      { q: "Der Anfall ist vorbei, die Person ist noch nicht wach. Was tust du?", o: ["Aufsetzen und Wasser geben", "Stabile Seitenlage, Atemwege frei, bei ihr bleiben", "Allein ausruhen lassen"], a: 1, e: "So bleiben die Atemwege frei, und du erkennst sofort, wenn sich etwas verändert." },
      { q: "Was ist für die Dokumentation besonders wichtig?", o: ["Nur die Uhrzeit", "Beginn, Ablauf, betroffene Seite, Dauer und Zustand danach", "Wer im Zimmer war"], a: 1, e: "Diese Beobachtungen helfen, die Anfallsform zu bestimmen und die Therapie anzupassen." },
      { q: "Welcher Faktor kann einen Anfall auslösen?", o: ["Schlafmangel", "Regelmässige Mahlzeiten", "Spazieren gehen"], a: 0, e: "Schlafmangel, vergessene Medikamente, Alkohol und Fieber sind typische Auslöser." }
    ],
    transfer: "Finde heraus, wo auf deiner Station das Notfallmedikament bei Anfällen liegt und wie es verabreicht wird. Gibt es Personen mit erhöhtem Anfallsrisiko, zum Beispiel nach SHT?",
    src: "Epilepsie-Liga Schweiz; ILAE Klassifikation der Anfallsformen; Thiemes Pflege (Thieme Verlag)"
  },
  {
    id: "diabetes", topic: "Krankheitsbilder", levels: ["AGS","FaGe","HF"], min: 10,
    title: "Diabetes mellitus",
    teaser: "Typ 1 und Typ 2, Unterzuckerung sicher erkennen und behandeln, Blutzucker messen und Füsse schützen.",
    lead: "Diabetes mellitus ist eine chronische Stoffwechselerkrankung, bei der der Blutzucker dauerhaft zu hoch ist. In der Schweiz leben laut diabetesschweiz rund 500'000 Menschen mit Diabetes. Du wirst ihnen in jedem Pflegebereich begegnen.",
    theory: [
      { h: "Typ 1 und Typ 2",
        table: { head: ["", "Typ 1", "Typ 2"], rows: [
          ["Häufigkeit", "Etwa 5 bis 10 %", "Etwa 90 %"],
          ["Ursache", "Das Immunsystem zerstört die insulinbildenden Zellen. Es fehlt Insulin.", "Die Zellen reagieren schlechter auf Insulin (Insulinresistenz)."],
          ["Beginn", "Meist in Kindheit oder Jugend, oft plötzlich", "Meist im Erwachsenenalter, schleichend"],
          ["Behandlung", "Immer Insulin", "Bewegung, Ernährung, Tabletten, später oft Insulin"] ] } },
      { h: "Werte in der Schweiz (mmol/l)",
        list: ["Nüchternblutzucker normal: unter 5,6 mmol/l", "Diabetes: nüchtern ab 7,0 mmol/l oder HbA1c ab 6,5 %", "Unterzuckerung (Hypoglykämie): unter 4,0 mmol/l", "Der HbA1c zeigt den durchschnittlichen Blutzucker der letzten zwei bis drei Monate"] },
      { h: "Unterzuckerung erkennen und handeln",
        p: ["Eine Unterzuckerung entsteht zum Beispiel durch zu viel Insulin, eine ausgelassene Mahlzeit, ungewohnte Bewegung oder Alkohol. Sie entwickelt sich schnell und ist gefährlich."],
        list: ["Zeichen: Zittern, Schwitzen, Heisshunger, Herzklopfen, Blässe, Unruhe, Verwirrtheit, später Bewusstlosigkeit", "Person wach und kann schlucken: 15 bis 20 g schnelle Kohlenhydrate geben, z. B. Traubenzucker oder 2 dl Süssgetränk", "Nach 15 Minuten erneut messen, wenn nötig wiederholen", "Danach langsame Kohlenhydrate wie Brot, damit der Zucker nicht wieder fällt", "Person bewusstlos: nichts in den Mund, Notfall alarmieren, Medikament nach ärztlicher Verordnung"] },
      { h: "Überzuckerung",
        p: ["Zeichen einer Überzuckerung sind starker Durst, häufiges Wasserlassen, Müdigkeit und trockene Haut. Bei Typ 1 kann eine lebensbedrohliche Ketoazidose entstehen: Obstgeruch der Atemluft, tiefe Atmung, Bauchschmerzen, Bewusstseinsstörung. Das ist ein Notfall."] },
      { h: "Pflege im Alltag",
        list: ["Blutzucker messen: Hände vorher mit Wasser waschen und gut trocknen, da Zuckerreste den Wert verfälschen, seitlich an der Fingerbeere stechen", "Insulin ist ein Hochrisikomedikament: Doppelkontrolle nach Betriebsregel", "Injektionsstellen wechseln, sonst entstehen Verhärtungen, die das Insulin schlechter aufnehmen", "Füsse täglich kontrollieren: Durch Nervenschäden werden Verletzungen oft nicht gespürt", "Keine Wärmflaschen an die Füsse, gut passende Schuhe, Nägel vorsichtig pflegen", "Die Person zum Selbstmanagement befähigen"] }
    ],
    points: [
      "Typ 1: Insulinmangel. Typ 2: Insulinresistenz, etwa 90 %",
      "Unterzuckerung unter 4,0 mmol/l: wach, schnelle Kohlenhydrate. Bewusstlos, nichts in den Mund",
      "Nach 15 Minuten erneut messen",
      "Vor dem Messen Hände waschen und trocknen",
      "Füsse täglich kontrollieren, Injektionsstellen wechseln"
    ],
    merke: "Im Zweifel ist es eine Unterzuckerung: Eine verwirrte Person mit Diabetes bekommt zuerst eine Blutzuckermessung.",
    facts: [
      "Eine Unterzuckerung kann wie ein Schlaganfall oder ein Rausch aussehen. Darum wird bei Verwirrtheit immer der Blutzucker gemessen.",
      "Das diabetische Fusssyndrom ist eine der häufigsten Ursachen für Amputationen. Tägliche Fusskontrolle kann viele davon verhindern.",
      "Bewegung senkt den Blutzucker. Nach intensiver Therapie in der Reha kann deshalb eine Unterzuckerung auftreten, auch Stunden später."
    ],
    levelNotes: { AGS: "Du erkennst Zeichen einer Unterzuckerung, meldest sofort und unterstützt bei der Fusspflege und Beobachtung.", FaGe: "Du misst den Blutzucker korrekt, verabreichst Insulin nach Kompetenzregelung und handelst bei Hypoglykämie nach Schema.", HF: "Du beurteilst Blutzuckerverläufe, erkennst Komplikationen und schulst die Person im Umgang mit ihrer Erkrankung." },
    quiz: [
      { q: "Eine Patientin ist zittrig und verschwitzt, Blutzucker 3,2 mmol/l. Sie ist wach. Was tust du?", o: ["Insulin geben", "15 bis 20 g schnelle Kohlenhydrate geben und nach 15 Minuten messen", "Sie schlafen lassen"], a: 1, e: "Schnelle Kohlenhydrate heben den Blutzucker rasch an. Danach Kontrolle." },
      { q: "Ein Patient mit Diabetes ist bewusstlos. Was ist falsch?", o: ["Notfall alarmieren", "Traubenzucker in den Mund geben", "Blutzucker messen"], a: 1, e: "Bei Bewusstlosigkeit besteht Erstickungsgefahr. Nichts in den Mund." },
      { q: "Warum wäschst du vor der Blutzuckermessung die Hände?", o: ["Nur aus Hygienegründen", "Zuckerreste an den Fingern verfälschen den Wert", "Damit es weniger weh tut"], a: 1, e: "Schon Reste von Obst oder Süssem können einen falsch hohen Wert ergeben." },
      { q: "Warum sind tägliche Fusskontrollen wichtig?", o: ["Wegen der Schönheit", "Durch Nervenschäden werden Verletzungen oft nicht gespürt", "Weil die Füsse oft kalt sind"], a: 1, e: "Unbemerkte Wunden können sich schwer entzünden und zu Amputationen führen." },
      { q: "Was passiert, wenn Insulin immer an derselben Stelle gespritzt wird?", o: ["Nichts", "Es entstehen Verhärtungen, das Insulin wirkt unzuverlässig", "Es wirkt stärker"], a: 1, e: "Diese Verhärtungen (Lipohypertrophien) stören die Aufnahme. Darum Stellen wechseln." }
    ],
    transfer: "Lass dir auf deiner Station das Vorgehen bei Hypoglykämie zeigen: Wo liegen Traubenzucker und Notfallmedikament? Führe bei einer Person mit Diabetes eine Fussinspektion durch.",
    src: "diabetesschweiz; SGED Schweizerische Gesellschaft für Endokrinologie und Diabetologie; ADA Standards of Care"
  },
  {
    id: "delir", topic: "Krankheitsbilder", levels: ["AGS","FaGe","HF"], min: 9,
    title: "Delir erkennen und vorbeugen",
    teaser: "Akute Verwirrtheit ist ein Notfall. Formen, Ursachen, Screening und was das Team vorbeugend tun kann.",
    lead: "Ein Delir ist eine akute Störung von Aufmerksamkeit und Bewusstsein. Es tritt bei älteren Menschen nach Operationen, bei Infekten oder neuen Medikamenten häufig auf und wird oft übersehen, besonders wenn die Person still und zurückgezogen ist.",
    theory: [
      { h: "Was ist ein Delir?",
        p: ["Ein Delir beginnt plötzlich, innerhalb von Stunden oder Tagen. Typisch ist, dass der Zustand im Tagesverlauf schwankt: Am Morgen wirkt die Person klar, am Abend ist sie verwirrt. Die Aufmerksamkeit ist gestört, die Person kann einem Gespräch kaum folgen.",
            "Ein Delir hat immer eine körperliche Ursache. Es ist ein medizinischer Notfall, weil die Ursache gefunden und behandelt werden muss."] },
      { h: "Drei Formen",
        table: { head: ["Form", "Was du siehst"], rows: [
          ["Hyperaktiv", "Unruhe, Nesteln, will aufstehen, Halluzinationen, Aggressivität"],
          ["Hypoaktiv", "Still, schläfrig, verlangsamt, zurückgezogen. Wird am häufigsten übersehen"],
          ["Gemischt", "Wechsel zwischen beiden Formen"] ] } },
      { h: "Häufige Ursachen",
        list: ["Infekte, z. B. Harnwegsinfekt oder Lungenentzündung", "Flüssigkeitsmangel", "Medikamente, z. B. Schlaf- und Beruhigungsmittel, Opioide, anticholinerge Mittel", "Schmerzen, Harnverhalt, Verstopfung", "Operation und Narkose", "Schlafmangel, fremde Umgebung, fehlende Brille oder Hörgerät"] },
      { h: "Delir oder Demenz?",
        table: { head: ["", "Delir", "Demenz"], rows: [
          ["Beginn", "Plötzlich", "Schleichend über Monate"],
          ["Verlauf", "Schwankend im Tagesverlauf", "Langsam fortschreitend"],
          ["Aufmerksamkeit", "Stark gestört", "Anfangs meist erhalten"],
          ["Verlauf", "Meist rückbildungsfähig", "Nicht heilbar"] ] },
        after: "Menschen mit Demenz haben ein besonders hohes Risiko, zusätzlich ein Delir zu entwickeln." },
      { h: "Vorbeugen im Alltag",
        list: ["Orientierung geben: Uhr, Kalender, Namen nennen, Tagesstruktur", "Brille und Hörgerät tragen lassen", "Genug trinken, Ausscheidung beobachten", "Früh mobilisieren", "Nachtruhe schützen, Licht am Tag", "Angehörige einbeziehen, vertraute Gegenstände"] }
    ],
    points: ["Delir: plötzlich, schwankend, Aufmerksamkeit gestört", "Hypoaktives Delir wird am häufigsten übersehen", "Immer körperliche Ursache, deshalb medizinischer Notfall", "Screening z. B. mit DOS, 4AT oder CAM", "Orientierung, Brille, Hörgerät, Trinken, Mobilisation und Schlaf beugen vor"],
    merke: "Eine plötzliche Veränderung des Verhaltens ist nie «einfach das Alter». Melde jede neue Verwirrtheit sofort.",
    facts: ["Die Delirium Observation Screening Scale (DOS) wurde für Pflegende entwickelt und wird in vielen Schweizer Spitälern dreimal täglich angewendet.", "Ein Delir kann Wochen bis Monate nachwirken und die Selbständigkeit dauerhaft verschlechtern.", "Ein grosser Teil der Delire lässt sich mit einfachen pflegerischen Massnahmen verhindern."],
    comp: {
      AGS: { do: ["Neue Verwirrtheit, Unruhe oder auffällige Müdigkeit sofort melden", "Orientierung geben: Namen nennen, Tageszeit, Uhr und Kalender", "Brille und Hörgerät bereitstellen, Trinken anbieten"], no: ["Beruhigungsmittel oder freiheitsbeschränkende Massnahmen: Entscheid der Fachperson und Ärzteschaft"] },
      FaGe: { do: ["Delir-Screening nach Betriebsstandard, z. B. DOS", "Mögliche Ursachen beobachten: Trinkmenge, Ausscheidung, Schmerz, Fieber", "Massnahmen zur Delirprävention umsetzen"], no: ["Ursachenabklärung und medikamentöse Therapie"] },
      HF: { do: ["Delir erkennen und von Demenz unterscheiden", "Ursachen interprofessionell abklären lassen", "Präventions- und Pflegeplan erstellen, Angehörige einbeziehen"], no: ["Als Studierende HF: Eskalation mit der diplomierten Fachperson"] }
    },
    quiz: {
      AGS: [
        ["Ein Patient war gestern klar, heute weiss er nicht, wo er ist. Was tust du?", ["Das ist im Alter normal, nichts tun", "Sofort der Fachperson melden", "Morgen nochmals schauen, ob es besser ist"], 1, "Plötzliche Verwirrtheit kann ein Delir sein."],
        ["Eine Patientin ist heute ungewohnt still und schläfrig. Kann das ein Delir sein?", ["Nein, ein Delir ist immer laut", "Ja, das hypoaktive Delir ist still", "Nur bei Fieber"], 1, "Die stille Form wird am häufigsten übersehen."],
        ["Was hilft der Orientierung?", ["Zimmer tagsüber abdunkeln, damit sie ruht", "Uhr, Kalender, Namen nennen", "Zimmerwechsel für mehr Abwechslung"], 1, "Klare Hinweise geben Halt."],
        ["Warum gibst du der Person ihre Brille und ihr Hörgerät?", ["Damit sie gepflegt aussieht, wenn Besuch kommt", "Schlecht sehen oder hören fördert Verwirrtheit", "Weil die Hausordnung es vorschreibt"], 1, "Sinneseinschränkungen erhöhen das Delirrisiko."],
        ["Was kannst du zur Vorbeugung beitragen?", ["Wenig zu trinken anbieten, damit sie nachts schläft", "Trinken anbieten, zur Bewegung ermutigen", "Tagsüber lange schlafen lassen, damit sie sich erholt"], 1, "Flüssigkeit und Bewegung beugen vor."]
      ],
      FaGe: [
        ["Welches Merkmal spricht für ein Delir?", ["Schleichender Beginn über Jahre", "Akuter Beginn, schwankender Verlauf", "Gute Aufmerksamkeit, aber Gedächtnislücken"], 1, "Plötzlich und schwankend."],
        ["Welche Ursache prüfst du bei neuer Verwirrtheit?", ["Lieblingsessen und Essgewohnheiten", "Trinkmenge, Ausscheidung, Schmerz, Fieber", "Schlafposition und Kissenhöhe"], 1, "Harnverhalt, Exsikkose oder Infekt sind häufig."],
        ["Was ist die DOS?", ["Ein Medikament gegen Unruhe", "Ein Delir-Screening für Pflegende", "Eine Dosierhilfe für Tropfen"], 1, "Delirium Observation Screening Scale."],
        ["Welche Medikamente können ein Delir auslösen?", ["Schlafmittel, Beruhigungsmittel, Opioide", "Vitamin D und Kalziumtabletten am Morgen", "Nasenspray mit Salzwasser bei Schnupfen"], 0, "Neue Medikamente immer bedenken."],
        ["Wie förderst du die Nachtruhe?", ["Licht anlassen, damit sie sich orientiert", "Ruhe, gedämpftes Licht, Pflege bündeln", "Häufige Kontrollen mit hellem Licht"], 1, "Schlafmangel begünstigt ein Delir."]
      ],
      HF: [
        ["Wie unterscheidest du Delir und Demenz?", ["Gar nicht, beides ist dasselbe", "Beginn, Verlauf, Aufmerksamkeit", "Am Alter und der Vorgeschichte"], 1, "Delir: akut, schwankend, Aufmerksamkeit gestört."],
        ["Warum ist ein Delir ein medizinischer Notfall?", ["Weil die Person laut, unruhig und störend ist", "Eine körperliche Ursache muss behandelt werden", "Weil ein Delir auf andere ansteckend sein kann"], 1, "Unbehandelt steigen Komplikationen und Sterblichkeit."],
        ["Welches Instrument ist für die schnelle Delir-Erfassung verbreitet?", ["4AT", "Braden", "NYHA"], 0, "Auch CAM und DOS werden verwendet."],
        ["Eine Person mit Demenz wird plötzlich unruhiger. Woran denkst du?", ["Fortschreiten der Demenz, das ist erwartbar", "Zusätzliches Delir möglich, Ursache abklären", "Normal am Abend, das nennt man Sundowning"], 1, "Menschen mit Demenz haben ein hohes Delirrisiko."],
        ["Welche Rolle haben Angehörige?", ["Keine, sie sollten sich fernhalten", "Sie erkennen Veränderungen früh", "Sie stören die Ruhe auf der Station"], 1, "Vertraute Personen helfen der Orientierung."]
      ]
    },
    transfer: "Frage nach, welches Delir-Screening auf deiner Station verwendet wird. Beobachte bei einer älteren Person: Schwankt ihr Zustand im Tagesverlauf?",
    src: "Schweizerische Fachgesellschaft für Geriatrie; NICE Guideline Delirium; Schuurmans: Delirium Observation Screening Scale"
  },
  {
    id: "demenz", topic: "Krankheitsbilder", levels: ["AGS","FaGe","HF"], min: 9,
    title: "Demenz: verstehen und begleiten",
    teaser: "Formen der Demenz, wertschätzende Kommunikation und der Umgang mit herausforderndem Verhalten.",
    lead: "Demenz ist ein Oberbegriff für Erkrankungen, bei denen Gedächtnis, Denken und Orientierung fortschreitend nachlassen. Für die Pflege steht die Beziehung im Zentrum: Menschen mit Demenz spüren Gefühle, auch wenn sie Worte nicht mehr verstehen.",
    theory: [
      { h: "Häufigkeit und Formen",
        p: ["In der Schweiz leben laut Alzheimer Schweiz über 150'000 Menschen mit Demenz. Die häufigste Form ist die Alzheimer-Krankheit. Daneben gibt es die vaskuläre Demenz nach Durchblutungsstörungen, die Lewy-Körperchen-Demenz und die frontotemporale Demenz, die oft mit Veränderungen der Persönlichkeit beginnt."] },
      { h: "Was sich verändert",
        list: ["Kurzzeitgedächtnis lässt zuerst nach, alte Erinnerungen bleiben lange", "Orientierung zu Zeit, Ort und später zur Person", "Sprache und Verstehen", "Planen und Handeln, z. B. beim Anziehen", "Gefühle und Stimmung bleiben lange erhalten"] },
      { h: "Kommunikation",
        list: ["Von vorne ansprechen, Blickkontakt, Namen nennen", "Kurze, einfache Sätze, eine Frage nach der anderen", "Ja- oder Nein-Fragen statt offener Fragen", "Nicht korrigieren oder diskutieren, sondern auf das Gefühl eingehen (Validation)", "Biografie nutzen: Beruf, Gewohnheiten, Vorlieben", "Ruhig bleiben, Zeit lassen"] },
      { h: "Herausforderndes Verhalten",
        p: ["Unruhe, Rufen, Weglaufen oder Abwehr bei der Pflege sind oft eine Form von Kommunikation. Die Person kann ein Bedürfnis nicht anders ausdrücken. Frage dich zuerst: Hat sie Schmerzen, Hunger, Durst, muss sie zur Toilette, ist sie überfordert oder hat sie Angst?",
            "Schmerzen werden bei Demenz oft nicht erkannt. Für die Einschätzung gibt es Beobachtungsinstrumente wie BESD oder Doloplus."] }
    ],
    points: ["Alzheimer ist die häufigste Form", "Kurzzeitgedächtnis zuerst betroffen, Gefühle bleiben lange", "Kurze Sätze, Ja- oder Nein-Fragen, nicht korrigieren", "Herausforderndes Verhalten zeigt oft ein Bedürfnis", "An Schmerzen denken"],
    merke: "Nicht die Person ist schwierig, sondern die Situation ist für sie schwierig. Suche das Bedürfnis hinter dem Verhalten.",
    facts: ["Validation wurde von Naomi Feil entwickelt: Man nimmt die Gefühle der Person ernst, statt sie mit der Realität zu konfrontieren.", "Musik aus der Jugendzeit kann Menschen mit fortgeschrittener Demenz erreichen, wenn Worte es nicht mehr tun.", "Menschen mit Demenz haben ein stark erhöhtes Risiko für ein Delir im Spital."],
    comp: {
      AGS: { do: ["Wertschätzend und in einfachen Sätzen kommunizieren", "Tagesstruktur und Gewohnheiten unterstützen", "Veränderungen im Verhalten, beim Essen oder Schlaf melden"], no: ["Freiheitsbeschränkende Massnahmen", "Medikamente bei Unruhe"] },
      FaGe: { do: ["Biografie in die Pflege einbeziehen", "Schmerz mit Beobachtungsinstrumenten erfassen, z. B. BESD", "Herausforderndes Verhalten beobachten, Auslöser dokumentieren"], no: ["Entscheide zu freiheitsbeschränkenden Massnahmen: Fachperson HF und Ärzteschaft nach Verfahren"] },
      HF: { do: ["Bedürfnisorientierte Pflege planen", "Delir von Demenz unterscheiden", "Angehörige beraten und Fallbesprechungen leiten"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Eine Bewohnerin sucht ihre Mutter, die längst verstorben ist. Wie reagierst du?", ["Die Wahrheit sagen: «Ihre Mutter ist schon lange tot.»", "Auf das Gefühl eingehen: «Sie vermissen Ihre Mutter.»", "Ablenken und rasch das Thema wechseln"], 1, "Validation nimmt das Gefühl ernst."],
        ["Wie sprichst du eine Person mit Demenz an?", ["Von hinten, damit sie nicht erschrickt", "Von vorne, Blickkontakt, kurze Sätze", "Laut aus der Distanz, damit sie es hört"], 1, "So erschrickt sie nicht und versteht besser."],
        ["Welche Frage ist einfacher zu beantworten?", ["«Was möchten Sie heute anziehen?»", "«Möchten Sie die blaue Bluse?»", "«Wie geht es Ihnen im Allgemeinen?»"], 1, "Ja- oder Nein-Fragen überfordern weniger."],
        ["Ein Patient wehrt sich beim Waschen. Woran denkst du?", ["Er will absichtlich provozieren", "Angst, Schmerzen oder Unverständnis", "Er hat kein Bedürfnis, sauber zu sein"], 1, "Abwehr ist oft Kommunikation."],
        ["Was bleibt bei Demenz lange erhalten?", ["Kurzzeitgedächtnis", "Gefühle", "Orientierung zur Zeit"], 1, "Menschen spüren, wie man ihnen begegnet."]
      ],
      FaGe: [
        ["Wie erfasst du Schmerzen bei einer Person, die sich nicht äussern kann?", ["Gar nicht, das ist nicht möglich", "Mit einem Instrument wie BESD", "Nur fragen und die Antwort notieren"], 1, "Mimik, Atmung, Körpersprache, Lautäusserungen."],
        ["Was nützt die Biografie?", ["Nichts, sie ist nur für die Akte", "Gewohnheiten verstehen, Verhalten einordnen", "Sie hilft vor allem den Angehörigen"], 1, "Ein früherer Bäcker steht vielleicht um 4 Uhr auf."],
        ["Wie dokumentierst du herausforderndes Verhalten?", ["«Patient war heute schwierig»", "Was, wann, wo, Auslöser, Reaktion", "Gar nicht, um ihn nicht zu stigmatisieren"], 1, "Muster werden erst so sichtbar."],
        ["Welche Demenzform beginnt oft mit Persönlichkeitsveränderungen?", ["Frontotemporale Demenz", "Alzheimer-Demenz im Frühstadium", "Vaskuläre Demenz nach Schlaganfall"], 0, "Gedächtnis ist anfangs oft weniger betroffen."],
        ["Eine Person mit Demenz ist plötzlich viel verwirrter als gestern. Was denkst du?", ["Normaler Verlauf der Demenz", "Mögliches Delir, sofort melden", "Müdigkeit nach einer schlechten Nacht"], 1, "Demenz verläuft langsam, ein Delir plötzlich."]
      ],
      HF: [
        ["Was steht im Zentrum bedürfnisorientierter Pflege bei Demenz?", ["Ruhe und Ordnung auf der Station", "Das Bedürfnis hinter dem Verhalten", "Die richtige Medikation gegen Unruhe"], 1, "Verhalten ist Ausdruck eines Bedürfnisses."],
        ["Wann ist eine freiheitsbeschränkende Massnahme zulässig?", ["Immer, wenn die Person unruhig ist", "Nur als letztes Mittel, nach Verfahren", "Wenn die Angehörigen es wünschen"], 1, "Weniger einschränkende Alternativen zuerst."],
        ["Was ist eine Fallbesprechung?", ["Der tägliche Rapport bei Schichtwechsel", "Strukturierte Teambesprechung zu einer Situation", "Ein Gespräch mit der Ärztin über die Diagnose"], 1, "Gemeinsame Sicht führt zu einheitlichem Vorgehen."],
        ["Wie unterstützt du Angehörige?", ["Gar nicht, das ist nicht Aufgabe der Pflege", "Informieren, entlasten, Beratung zeigen", "Ihnen erklären, was sie falsch machen"], 1, "Angehörige sind oft stark belastet."],
        ["Was zeichnet die Lewy-Körperchen-Demenz aus?", ["Schwankende Aufmerksamkeit, Halluzinationen, Parkinson", "Nur Gedächtnisverlust ohne andere Symptome", "Plötzlicher Beginn direkt nach einem Schlaganfall"], 0, "Neuroleptika können hier schwere Reaktionen auslösen."]
      ]
    },
    transfer: "Lies die Biografie einer Person mit Demenz auf deiner Station. Welche Gewohnheit könntest du heute in die Pflege einbauen?",
    src: "Alzheimer Schweiz; Feil N.: Validation; Kitwood T.: Person-zentrierte Pflege"
  },
  {
    id: "thrombose", topic: "Prophylaxen", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Thromboseprophylaxe",
    teaser: "Virchow-Trias, Warnzeichen einer Thrombose und Lungenembolie und was im Alltag schützt.",
    lead: "Eine Thrombose ist ein Blutgerinnsel in einer Vene, meist im Bein. Löst es sich, kann es eine lebensgefährliche Lungenembolie verursachen. Nach Operationen und bei Bewegungsmangel steigt das Risiko deutlich, darum ist die Prophylaxe in der Reha so wichtig.",
    theory: [
      { h: "Wie eine Thrombose entsteht: die Virchow-Trias", fig: "virchow", figcap: "Links: die drei Entstehungsfaktoren. Rechts: Die Wadenmuskulatur pumpt das Blut zurück zum Herzen.",
        list: ["Verlangsamter Blutfluss, z. B. durch Bettruhe, Lähmung oder lange Sitzen", "Schaden an der Gefässwand, z. B. durch Operation oder Verletzung", "Erhöhte Gerinnbarkeit des Blutes, z. B. bei Flüssigkeitsmangel, Tumor oder Hormonen"],
        after: "Weitere Risikofaktoren: frühere Thrombose, Hüft- oder Knieoperation, Übergewicht, höheres Alter, Herzinsuffizienz." },
      { h: "Warnzeichen",
        table: { head: ["", "Zeichen", "Handeln"], rows: [
          ["Tiefe Venenthrombose", "Einseitige Schwellung, Schmerz oder Spannungsgefühl in der Wade, Überwärmung, bläuliche Haut", "Sofort melden, nicht massieren"],
          ["Lungenembolie", "Plötzliche Atemnot, Brustschmerz, schneller Puls, Angst", "Notfall: alarmieren, Oberkörper hoch, bei der Person bleiben"] ] } },
      { h: "Massnahmen",
        list: ["Frühe Mobilisation und Bewegung im Alltag", "Bewegungsübungen im Bett: Fussgelenke kreisen, Zehen anziehen (Muskelpumpe)", "Genug trinken", "Medizinische Thromboseprophylaxestrümpfe nach Verordnung, korrekt angemessen und faltenfrei", "Medikamente nach Verordnung, z. B. niedermolekulares Heparin subkutan oder Tabletten"] }
    ],
    points: ["Virchow-Trias: Blutfluss, Gefässwand, Gerinnbarkeit", "Thrombose: einseitige Schwellung, Wadenschmerz, Überwärmung", "Lungenembolie: plötzliche Atemnot, Brustschmerz, Notfall", "Bewegung, Muskelpumpe, Trinken, Strümpfe, Medikamente", "Bei Verdacht nicht massieren"],
    merke: "Die beste Thromboseprophylaxe ist Bewegung. Jeder Gang zur Toilette zählt.",
    facts: ["Die Wadenmuskulatur wirkt wie eine Pumpe: Bei jeder Bewegung presst sie das Blut zum Herzen zurück.", "Rudolf Virchow beschrieb die drei Entstehungsfaktoren bereits im 19. Jahrhundert.", "Thromboseprophylaxestrümpfe müssen genau passen: Zu enge Strümpfe schnüren ein, zu weite wirken nicht."],
    comp: {
      AGS: { do: ["Bewegung fördern und zu Fussübungen motivieren", "Prophylaxestrümpfe nach Anleitung anziehen und auf Falten achten", "Einseitige Beinschwellung oder Atemnot sofort melden"], no: ["Heparin spritzen", "Bei Thromboseverdacht mobilisieren, bevor die Fachperson entschieden hat"] },
      FaGe: { do: ["Thromboserisiko beobachten, Strümpfe anmessen", "Heparin subkutan nach Verordnung verabreichen", "Warnzeichen erkennen und melden"], no: ["Über Antikoagulation entscheiden"] },
      HF: { do: ["Risiko einschätzen und Prophylaxe planen", "Bei Verdacht Abklärung einleiten, Lungenembolie erkennen und eskalieren", "Person zur Prophylaxe nach Austritt schulen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Was ist die beste Thromboseprophylaxe?", ["Bettruhe", "Bewegung", "Wenig trinken"], 1, "Die Muskelpumpe bringt das Blut zurück."],
        ["Eine Patientin hat ein geschwollenes, warmes linkes Bein. Was tust du?", ["Das Bein sanft massieren", "Sofort der Fachperson melden", "Mit ihr spazieren gehen"], 1, "Verdacht auf Thrombose. Nicht massieren."],
        ["Worauf achtest du beim Anziehen der Prophylaxestrümpfe?", ["Faltenfrei, nicht hochgekrempelt", "Locker sitzend, damit nichts drückt", "Mit umgekrempeltem Rand für besseren Halt"], 0, "Falten schnüren ein."],
        ["Ein Patient bekommt plötzlich keine Luft und hat Brustschmerzen. Was tust du?", ["Später bei der Übergabe melden", "Sofort Hilfe holen, bei ihm bleiben", "Ein Glas Wasser holen und abwarten"], 1, "Möglicherweise eine Lungenembolie: Notfall."],
        ["Darfst du als AGS Heparin spritzen?", ["Ja", "Nein, das gehört nicht zu deinen Kompetenzen", "Ja, wenn die Spritze schon vorbereitet ist"], 1, "Injektionen sind FaGe- und HF-Aufgaben."]
      ],
      FaGe: [
        ["Was gehört zur Virchow-Trias?", ["Fieber, Husten und Brustschmerzen", "Langsamer Blutfluss, Wandschaden, Gerinnbarkeit", "Puls, Blutdruck und Atemfrequenz"], 1, "Die drei Entstehungsfaktoren."],
        ["Was ist bei der Heparin-Fertigspritze wichtig?", ["Luftblase vorher vollständig entfernen", "Luftblase belassen, nicht massieren", "Intramuskulär in den Oberschenkel spritzen"], 1, "Die Luftblase verhindert Rückfluss, Massieren fördert Hämatome."],
        ["Wann misst du die Prophylaxestrümpfe an?", ["Am Abend nach dem Tag auf den Beinen", "Bei abgeschwollenen Beinen, z. B. morgens", "Nach Gefühl, eine Messung ist nicht nötig"], 1, "Falsche Grösse wirkt nicht oder schadet."],
        ["Wie unterstützt du die Muskelpumpe im Bett?", ["Beine ruhig und gestreckt lagern", "Fussgelenke kreisen, Zehen anziehen", "Beine dauerhaft möglichst hoch lagern"], 1, "Aktive Bewegung ist wirksam."],
        ["Bei Thromboseverdacht: Was gilt?", ["Bein massieren, um das Gerinnsel zu lösen", "Melden, nicht massieren, ärztlicher Entscheid", "Sofort mobilisieren, damit das Blut fliesst"], 1, "Ein Gerinnsel könnte sich lösen."]
      ],
      HF: [
        ["Warum ist das Risiko nach Hüft- oder Knieoperation erhöht?", ["Wegen der veränderten Spitalkost", "Wandschaden, Bewegungsmangel, Gerinnung", "Allein wegen der Narkose"], 1, "Mehrere Faktoren der Virchow-Trias treffen zusammen."],
        ["Plötzliche Atemnot, Tachykardie, Brustschmerz am 5. postoperativen Tag. Was vermutest du?", ["Angstattacke vor der Mobilisation", "Lungenembolie", "Beginnende Erkältung"], 1, "Notfall: sofort eskalieren."],
        ["Wann sind Prophylaxestrümpfe kontraindiziert?", ["Bei schwerer pAVK", "Bei Diabetes in jedem Fall", "Bei Kopfschmerzen"], 0, "Bei arterieller Durchblutungsstörung können sie schaden."],
        ["Was gehört zur Austrittsschulung?", ["Nichts, das macht die Hausärztin", "Bewegung, Trinken, Einnahme, Warnzeichen", "Nur das Anziehen der Strümpfe"], 1, "Die Prophylaxe läuft oft nach Austritt weiter."],
        ["Was bewirkt niedermolekulares Heparin?", ["Löst bestehende Gerinnsel auf", "Hemmt die Gerinnung und beugt vor", "Senkt den Blutdruck"], 1, "Es verhindert neue Gerinnsel."]
      ]
    },
    transfer: "Prüfe bei einer Person mit Thromboseprophylaxe: Welche Massnahmen sind verordnet? Sitzen die Strümpfe korrekt? Wie viel bewegt sie sich am Tag?",
    src: "AWMF S3-Leitlinie Prophylaxe der venösen Thromboembolie; Thiemes Pflege (Thieme Verlag)"
  },
  {
    id: "aspiration", topic: "Prophylaxen", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Aspirationsprophylaxe und Dysphagie",
    teaser: "Schluckstörungen erkennen, sicher beim Essen unterstützen und richtig reagieren, wenn sich jemand verschluckt.",
    lead: "Bei einer Aspiration gelangen Speichel, Nahrung oder Flüssigkeit in die Atemwege. Die Folge kann eine Lungenentzündung sein. Menschen nach Schlaganfall, mit Parkinson, Demenz oder geschwächtem Allgemeinzustand sind besonders gefährdet.",
    theory: [
      { h: "Zeichen einer Schluckstörung",
        list: ["Husten oder Räuspern während oder nach dem Essen", "Gurgelnde, feuchte Stimme nach dem Schlucken", "Essensreste im Mund, Speichelfluss", "Sehr lange Essdauer, Gewichtsverlust", "Wiederholtes Fieber oder Lungenentzündung"],
        after: "Achtung: Bei der stillen Aspiration fehlt der Hustenreflex. Die Person verschluckt sich, ohne zu husten." },
      { h: "Sicher essen und trinken", fig: "essen", figcap: "Die Sitzposition entscheidet mit, ob Nahrung in die Speise- oder in die Luftröhre gelangt.",
        list: ["Aufrecht sitzen, möglichst 90 Grad, Kopf leicht nach vorne geneigt", "Kleine Bissen, kleine Schlucke, Zeit lassen", "Ruhige Umgebung, nicht sprechen beim Schlucken", "Konsistenz nach Logopädie: z. B. angedickte Getränke oder pürierte Kost", "Nach dem Essen 30 Minuten aufrecht bleiben", "Gründliche Mundpflege: Keime im Mund verursachen bei Aspiration Lungenentzündungen"] },
      { h: "Wenn sich jemand verschluckt",
        p: ["Kann die Person husten, ermutigst du sie, kräftig weiter zu husten. Kann sie nicht mehr husten, sprechen oder atmen, ist es ein Notfall: Hilfe holen und nach Erste-Hilfe-Schema Rückenschläge und Oberbauchkompressionen durchführen.",
            "Personen mit eingeschränktem Bewusstsein erhalten nichts zu essen oder zu trinken."] }
    ],
    points: ["Husten, gurgelnde Stimme und Essensreste sind Warnzeichen", "Stille Aspiration ohne Husten möglich", "Aufrecht, Kopf leicht vorne, kleine Bissen", "Konsistenz nach Logopädie, 30 Minuten aufrecht bleiben", "Mundpflege senkt das Pneumonierisiko"],
    merke: "Dünnflüssiges ist für Menschen mit Schluckstörung oft am gefährlichsten, weil es schnell fliesst.",
    facts: ["Die internationale IDDSI-Skala beschreibt Kostformen und Trinkkonsistenzen in Stufen von 0 bis 7, damit alle dieselbe Sprache sprechen.", "Den Kopf nach hinten zu kippen erhöht das Aspirationsrisiko. Leicht nach vorne ist sicherer.", "Auch Menschen mit PEG-Sonde brauchen Mundpflege, weil Speichel aspiriert werden kann."],
    comp: {
      AGS: { do: ["Beim Essen sicher positionieren und unterstützen", "Konsistenz nach Vorgabe einhalten", "Husten, gurgelnde Stimme oder Verschlucken melden", "Mundpflege"], no: ["Schluckscreening durchführen", "Konsistenz selbst verändern"] },
      FaGe: { do: ["Kau- und Schluckakt beobachten, Sitzposition und Konsistenz nach Vorgabe einhalten", "Warnzeichen beobachten und dokumentieren", "Medikamente in geeigneter Form geben, Rücksprache bei Schluckproblemen"], no: ["Kostform festlegen: Das macht die Logopädie mit der Ärzteschaft"] },
      HF: { do: ["Aspirationsrisiko einschätzen und Massnahmen planen", "Logopädie einbeziehen, stille Aspiration bedenken", "Aspirationspneumonie erkennen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Wie sitzt eine Person beim Essen am sichersten?", ["Halb liegend mit Kopfkissen", "Aufrecht, Kopf leicht nach vorne", "Kopf leicht nach hinten geneigt"], 1, "So schliesst der Kehlkopf besser."],
        ["Die Stimme klingt nach dem Schlucken gurgelnd. Was bedeutet das?", ["Nichts", "Möglicherweise ist etwas in den Atemwegen, melden", "Sie hat sich nur geräuspert, das ist harmlos"], 1, "Ein Warnzeichen für Aspiration."],
        ["Darfst du die angedickte Flüssigkeit durch normales Wasser ersetzen, wenn die Person es wünscht?", ["Ja, wenn die Person es ausdrücklich wünscht", "Nein, die Konsistenz ist verordnet", "Ja, aber nur einmal am Tag"], 1, "Dünnflüssiges kann gefährlich sein."],
        ["Was gilt nach dem Essen?", ["Sofort hinlegen", "30 Minuten aufrecht bleiben", "Sofort Mund spülen im Liegen"], 1, "So fliesst nichts zurück."],
        ["Eine Person kann nicht mehr husten, sprechen oder atmen. Was tust du?", ["Ein Glas Wasser zum Nachspülen geben", "Notfall: Hilfe holen, Erste Hilfe", "Abwarten, ob es sich von selbst löst"], 1, "Ein verschlucktes Stück blockiert die Atemwege."]
      ],
      FaGe: [
        ["Was ist eine stille Aspiration?", ["Aspiration ohne Husten", "Leises Husten", "Aspiration nur nachts"], 0, "Besonders gefährlich, weil unbemerkt."],
        ["Warum ist Mundpflege eine Aspirationsprophylaxe?", ["Sie sorgt vor allem für frischen Atem", "Weniger Keime gelangen in die Lunge", "Sie ist keine Aspirationsprophylaxe"], 1, "Senkt das Pneumonierisiko."],
        ["Eine Person mit Dysphagie hat grosse Tabletten. Was tust du?", ["Einfach geben, mit viel Wasser", "Rücksprache: andere Form oder Mörsern", "Weglassen und am Abend melden"], 1, "Retardtabletten nicht mörsern."],
        ["Was beschreibt IDDSI?", ["Kostformen und Trinkkonsistenzen", "Wundstadien beim Dekubitus", "Schmerzstärke bei Demenz (Skala)"], 0, "Einheitliche Stufen von 0 bis 7."],
        ["Was dokumentierst du bei Schluckauffälligkeiten?", ["Nichts, die Logopädie dokumentiert", "Konsistenz, Zeichen, Menge", "Nur «schluckt schlecht»"], 1, "Konkrete Angaben helfen der Logopädie."]
      ],
      HF: [
        ["Eine Person nach Schlaganfall hat wiederholt Fieber ohne erkennbaren Grund. Woran denkst du?", ["Aspirationspneumonie bei stiller Aspiration", "Eine Erkältung durch Besuchende", "Normale Temperaturschwankung nach Schlaganfall"], 0, "Logopädische Abklärung einleiten."],
        ["Wen beziehst du bei Dysphagie ein?", ["Nur die Küche für die passende Kost", "Logopädie, Ärzteschaft, Ernährung, Küche", "Niemanden, die Pflege entscheidet allein"], 1, "Dysphagie ist interprofessionell."],
        ["Was ist bei eingeschränktem Bewusstsein?", ["Kleine Schlucke geben", "Nichts per os", "Nur Suppe"], 1, "Schutzreflexe sind eingeschränkt."],
        ["Welche Erkrankungen erhöhen das Aspirationsrisiko?", ["Schlaganfall, Parkinson, Demenz", "Kurzsichtigkeit und Hörprobleme", "Pollenallergie und Heuschnupfen"], 0, "Neurologische Erkrankungen stören das Schlucken."],
        ["Wie evaluierst du die Massnahmen?", ["Gar nicht, die Logopädie entscheidet", "Gewicht, Essmenge, Temperatur, Atmung", "Nach Gefühl beim Essen eingeben"], 1, "Systematische Verlaufsbeobachtung."]
      ]
    },
    transfer: "Begleite eine Person mit Schluckstörung bei einer Mahlzeit. Welche Konsistenz ist verordnet? Welche Warnzeichen beobachtest du?",
    src: "IDDSI Framework; Deutsche Gesellschaft für Neurologie, Leitlinie neurogene Dysphagie; Thiemes Pflege (Thieme Verlag)"
  },
  {
    id: "kontrakturen", topic: "Prophylaxen", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Kontrakturenprophylaxe",
    teaser: "Warum Gelenke bei Bewegungsmangel versteifen und wie Bewegung und Positionierung das verhindern.",
    lead: "Eine Kontraktur ist eine bleibende Bewegungseinschränkung eines Gelenks. Muskeln, Sehnen und Gelenkkapsel verkürzen sich, wenn ein Gelenk lange nicht bewegt wird. In der Neuro-Reha, mit Lähmungen und Spastik, ist das Risiko besonders hoch.",
    theory: [
      { h: "Wer ist gefährdet?",
        list: ["Menschen mit Lähmungen oder Spastik, z. B. nach Schlaganfall", "Bettlägerige und wenig mobile Personen", "Menschen mit Schmerzen, die eine Schonhaltung einnehmen", "Nach Verletzungen und Operationen", "Menschen mit Demenz in fortgeschrittenem Stadium"] },
      { h: "Typische Kontrakturen",
        table: { head: ["Gelenk", "Kontraktur", "Folge im Alltag"], rows: [
          ["Sprunggelenk", "Spitzfuss", "Gehen und Stehen werden schwierig"],
          ["Knie und Hüfte", "Beugekontraktur", "Aufrechtes Stehen kaum möglich"],
          ["Hand", "Faustschluss", "Greifen und Hygiene der Handfläche erschwert"],
          ["Schulter", "Eingeschränkte Bewegung", "An- und Ausziehen schmerzhaft"] ] } },
      { h: "Massnahmen",
        list: ["Bewegung im Alltag fördern, die Person macht so viel wie möglich selbst", "Gelenke mehrmals täglich bewegen: aktiv, assistiv oder passiv", "Passiv nur im schmerzfreien Bereich, nie gegen Widerstand", "Bei Spastik langsam und gleichmässig bewegen", "Physiologisch positionieren, z. B. Füsse in Neutralstellung, Bettdecke ohne Druck auf die Füsse", "Schmerzen behandeln, damit Bewegung möglich ist", "Eng mit Physio- und Ergotherapie zusammenarbeiten, z. B. bei Schienen"] }
    ],
    points: ["Kontraktur: bleibende Bewegungseinschränkung durch Verkürzung", "Gefährdet: Lähmung, Spastik, Bettlägerigkeit, Schmerz", "Gelenke täglich bewegen, aktiv vor passiv", "Nie gegen Widerstand oder Schmerz bewegen", "Positionierung und Zusammenarbeit mit der Therapie"],
    merke: "Jede Alltagsbewegung ist Prophylaxe: Beim Anziehen, Waschen und Aufstehen werden Gelenke bewegt.",
    facts: ["Kontrakturen können sich schon nach wenigen Wochen Bewegungsmangel bilden. Sie zurückzubilden dauert viel länger.", "Eine schwere Bettdecke kann den Fuss in Spitzfussstellung drücken. Ein Bettbogen schafft Raum.", "Ein Faustschluss erschwert die Hautpflege der Handfläche und kann zu Hautschäden führen."],
    comp: {
      AGS: { do: ["Bewegung bei Alltagsaktivitäten fördern", "Positionierung nach Plan unterstützen", "Schmerzen oder neue Bewegungseinschränkungen melden"], no: ["Passive Bewegungsübungen bei Spastik ohne Anleitung", "Schienen anlegen ohne Instruktion"] },
      FaGe: { do: ["Bewegungsübungen nach Plan durchführen", "Positionieren und Schienen nach therapeutischer Instruktion anlegen", "Bewegungsausmass beobachten und dokumentieren"], no: ["Therapieplan ändern"] },
      HF: { do: ["Kontrakturenrisiko einschätzen", "Massnahmen mit Physio- und Ergotherapie planen", "Wirkung evaluieren, Schmerzmanagement einbeziehen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Wie förderst du die Kontrakturenprophylaxe beim Anziehen?", ["Alles selbst machen, das geht schneller", "So viel wie möglich selbst bewegen lassen", "Anziehen auslassen, wenn es zu lange dauert"], 1, "Jede Alltagsbewegung zählt."],
        ["Die Bettdecke drückt auf die Füsse. Was kann passieren?", ["Nichts, die Decke wärmt nur", "Ein Spitzfuss kann entstehen", "Die Füsse werden zu warm und schwitzen"], 1, "Bettbogen oder lockere Decke helfen."],
        ["Eine Person hat beim Bewegen des Arms Schmerzen. Was tust du?", ["Weiter bewegen, das löst die Verspannung", "Stoppen und der Fachperson melden", "Schneller bewegen, damit es kürzer dauert"], 1, "Nie gegen Schmerz bewegen."],
        ["Wer ist besonders gefährdet?", ["Menschen mit Lähmungen", "Gesunde Jugendliche", "Sportliche Erwachsene"], 0, "Auch Bettlägerige und Menschen mit Schmerzen."],
        ["Darfst du bei Spastik ohne Anleitung passiv bewegen?", ["Ja, wenn die Person einverstanden ist", "Nein, nur nach Instruktion", "Ja, schnell und kräftig gegen die Spastik"], 1, "Bei Spastik braucht es Fachwissen."]
      ],
      FaGe: [
        ["Was ist der Unterschied zwischen aktiv, assistiv und passiv?", ["Kein Unterschied, nur andere Begriffe", "Selbst, mit Unterstützung, vollständig geführt", "Nur das Tempo der Bewegung ist anders"], 1, "Aktiv geht vor passiv."],
        ["Wie bewegst du bei Spastik?", ["Ruckartig, um die Spastik zu lösen", "Langsam und gleichmässig, nach Instruktion", "Gar nicht, Spastik ist eine Kontraindikation"], 1, "Schnelle Bewegungen verstärken die Spastik."],
        ["Was dokumentierst du?", ["Nichts, die Therapie dokumentiert", "Übungen, Bewegungsausmass, Schmerzen", "Nur die Uhrzeit der Übungen"], 1, "Veränderungen werden so sichtbar."],
        ["Wer instruiert dich zu Schienen?", ["Niemand, du probierst selbst", "Physio- oder Ergotherapie", "Die Angehörigen der Person"], 1, "Falsch angelegte Schienen verursachen Druckstellen."],
        ["Welche Kontraktur erschwert das Gehen besonders?", ["Spitzfuss", "Fingerkontraktur", "Kieferkontraktur"], 0, "Der Fuss kann nicht mehr aufgesetzt werden."]
      ],
      HF: [
        ["Warum gehört Schmerzmanagement zur Kontrakturenprophylaxe?", ["Gehört es nicht, das ist ein anderes Thema", "Schmerz führt zu Schonhaltung", "Wegen der Abrechnung der Leistungen"], 1, "Ohne Schmerzlinderung keine Bewegung."],
        ["Wie planst du die Prophylaxe bei Hemiparese?", ["Allein durch die Pflege nach Erfahrung", "Mit den Therapien, einheitlich im Alltag", "Nur medikamentös gegen die Spastik"], 1, "Gemeinsame Ziele verstärken die Wirkung."],
        ["Was zeigt eine wirksame Prophylaxe?", ["Gleiches oder besseres Bewegungsausmass", "Mehr Schmerzen bei den täglichen Übungen", "Zunehmende Spastik in Armen und Beinen"], 0, "Regelmässig evaluieren."],
        ["Welche Folge hat ein Faustschluss für die Pflege?", ["Keine besonderen Folgen für die Pflege", "Hautprobleme in der Hand, erschwertes Greifen", "Bessere Durchblutung der Finger"], 1, "Feuchtigkeit und Druck schädigen die Haut."],
        ["Wie schnell können Kontrakturen entstehen?", ["Erst nach mehreren Jahren", "Schon nach wenigen Wochen", "Im Spital nie, nur zu Hause"], 1, "Frühe Prophylaxe ist entscheidend."]
      ]
    },
    transfer: "Frage bei der Physiotherapie nach, welche Bewegungsübungen eine Person deiner Bezugsgruppe im Alltag braucht, und baue eine davon heute in die Pflege ein.",
    src: "Thiemes Pflege (Thieme Verlag); DNQP Expertenstandard Erhaltung und Förderung der Mobilität; Bobath-Konzept"
  },
  {
    id: "schmerz", topic: "Beobachten", levels: ["AGS","FaGe","HF"], min: 9,
    title: "Schmerzerfassung",
    teaser: "Schmerz ist, was die Person sagt. Skalen, Schmerzanamnese und Fremdeinschätzung bei Menschen, die sich nicht äussern können.",
    lead: "Schmerzen sind subjektiv: Nur die betroffene Person weiss, wie stark sie sind. Unbehandelte Schmerzen verhindern Schlaf, Bewegung und Therapie. In der Reha ist gutes Schmerzmanagement deshalb Voraussetzung für Fortschritte.",
    theory: [
      { h: "Akut und chronisch",
        p: ["Akuter Schmerz ist ein Warnsignal, zum Beispiel nach einer Operation. Er klingt mit der Heilung ab. Chronischer Schmerz dauert länger als drei Monate und hat seine Warnfunktion verloren. Er beeinflusst Stimmung, Schlaf und soziale Kontakte stark."] },
      { h: "Selbsteinschätzung: die Skalen",
        table: { head: ["Skala", "So funktioniert sie"], rows: [
          ["NRS, numerische Skala", "0 = kein Schmerz, 10 = stärkster vorstellbarer Schmerz"],
          ["VAS, visuelle Analogskala", "Die Person zeigt auf einem Schieber, wie stark der Schmerz ist"],
          ["VRS, verbale Skala", "Kein, leicht, mittel, stark, sehr stark"],
          ["Gesichterskala", "Bilder von Gesichtern, hilfreich bei Sprachbarrieren"] ] },
        after: "Wichtig ist, bei derselben Person immer dieselbe Skala zu verwenden." },
      { h: "Die Schmerzanamnese",
        list: ["Wo? Lokalisation, Ausstrahlung", "Wie stark? In Ruhe und bei Bewegung", "Wie fühlt er sich an? Stechend, brennend, dumpf, ziehend", "Seit wann, wann besonders? Tageszeit, Auslöser", "Was hilft, was verschlimmert?"] },
      { h: "Fremdeinschätzung",
        p: ["Menschen mit Demenz, Aphasie oder Bewusstseinsstörung können ihre Schmerzen oft nicht benennen. Dann beobachtet die Pflege Mimik, Atmung, Körperhaltung, Lautäusserungen und Verhalten. Instrumente wie BESD oder Doloplus machen diese Beobachtung strukturiert."] },
      { h: "Wirkung überprüfen",
        p: ["Nach einem Schmerzmittel wird die Wirkung erneut erfasst, nach oralen Mitteln meist nach 30 bis 60 Minuten. Nichtmedikamentöse Massnahmen wie Positionierung, Wärme, Kälte oder Ablenkung ergänzen die Therapie. In der Reha werden Schmerzmittel oft so geplant, dass sie vor der Therapie wirken."] }
    ],
    points: ["Schmerz ist, was die Person sagt", "Gleiche Skala verwenden, in Ruhe und bei Bewegung erfassen", "Schmerzanamnese: wo, wie stark, wie, wann, was hilft", "Bei fehlender Selbstauskunft Fremdeinschätzung, z. B. BESD", "Wirkung nach der Gabe erneut erfassen und dokumentieren"],
    merke: "Ein ruhiger Mensch hat nicht automatisch keine Schmerzen. Frage aktiv nach und beobachte.",
    facts: ["Die Pflegeexpertin Margo McCaffery prägte den Satz: Schmerz ist das, was die Person sagt, und er existiert, wann immer sie sagt, dass er existiert.", "Schmerzen bei Bewegung werden oft unterschätzt, wenn nur in Ruhe gefragt wird.", "Gut eingestellte Schmerzmittel vor der Physiotherapie verbessern die Mitarbeit deutlich."],
    comp: {
      AGS: { do: ["Nach Schmerzen fragen und die Antwort ernst nehmen", "Schmerzäusserungen und Verhalten beobachten und melden", "Nichtmedikamentöse Massnahmen nach Auftrag, z. B. Positionierung"], no: ["Schmerzmittel abgeben", "Schmerzen selbst beurteilen und abwarten"] },
      FaGe: { do: ["Schmerz mit Skalen und Schmerzanamnese erfassen", "Schmerzmittel nach Verordnung verabreichen, Reserve nach Betriebsregel", "Wirkung erneut erfassen und dokumentieren"], no: ["Dosierung oder Medikament ändern"] },
      HF: { do: ["Schmerzsituation umfassend beurteilen, auch Fremdeinschätzung", "Schmerzmanagement interprofessionell planen", "Person zum Umgang mit Schmerzen beraten"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Eine Patientin sagt, sie habe Schmerzen 7 von 10, wirkt aber ruhig. Was gilt?", ["Sie übertreibt, sie wirkt ja ruhig", "Ihre Angabe zählt, sofort melden", "Abwarten und später nochmals fragen"], 1, "Schmerz ist, was die Person sagt."],
        ["Was bedeutet 0 auf der NRS?", ["Stärkster Schmerz", "Kein Schmerz", "Mittlerer Schmerz"], 1, "0 bis 10."],
        ["Darfst du als AGS ein Schmerzmittel abgeben?", ["Ja, wenn die Person ausdrücklich danach fragt", "Nein, das ist Aufgabe von FaGe oder HF", "Ja, aber nur Paracetamol in Tablettenform"], 1, "Medikamente gehören nicht zu deinen Kompetenzen."],
        ["Ein Bewohner mit Demenz verzieht beim Bewegen das Gesicht und stöhnt. Was tust du?", ["Ignorieren, das gehört zur Demenz", "Als mögliches Schmerzzeichen melden", "Schneller bewegen, damit es kürzer dauert"], 1, "Mimik und Laute können Schmerzen zeigen."],
        ["Was kannst du nichtmedikamentös tun?", ["Nichts, ohne Medikamente geht es nicht", "Nach Auftrag positionieren, Ruhe ermöglichen", "Die schmerzende Stelle kräftig massieren"], 1, "Ergänzende Massnahmen nach Auftrag."]
      ],
      FaGe: [
        ["Welche Frage gehört zur Schmerzanamnese?", ["Seit wann die Person im Spital ist und warum", "Wo, wie stark, wie fühlt es sich an, was hilft", "Welche Medikamente die Familie zu Hause nimmt"], 1, "Strukturiert und vollständig."],
        ["Wann überprüfst du die Wirkung eines oralen Schmerzmittels?", ["Nach etwa 5 Minuten", "Nach etwa 30 bis 60 Minuten", "Am nächsten Morgen bei der Visite"], 1, "Dann ist die Wirkung beurteilbar."],
        ["Welches Instrument nutzt du bei einer Person mit Demenz, die sich nicht äussern kann?", ["NRS", "BESD", "Braden"], 1, "Beurteilung von Schmerzen bei Demenz."],
        ["Warum fragst du auch bei Bewegung nach Schmerzen?", ["Gar nicht nötig, Ruheschmerz genügt", "Bewegungsschmerz wird sonst unterschätzt", "Damit die Physiotherapie Bescheid weiss"], 1, "In Ruhe kann der Wert tief sein."],
        ["Die Physiotherapie beginnt um 10 Uhr. Wann gibst du das verordnete Schmerzmittel?", ["Genau um 10 Uhr zu Therapiebeginn", "Rechtzeitig vorher, damit es wirkt", "Nach der Therapie, wenn es weh tut"], 1, "Gute Planung verbessert die Mitarbeit."]
      ],
      HF: [
        ["Wann spricht man von chronischem Schmerz?", ["Nach mehr als 1 Woche", "Nach mehr als 3 Monaten", "Nach mehr als 1 Jahr"], 1, "Er hat seine Warnfunktion verloren."],
        ["Warum immer dieselbe Skala bei einer Person?", ["Weil es die Vorschrift so will", "Werte sind nur so vergleichbar", "Es spart Papier und Zeit"], 1, "Verlauf beurteilen."],
        ["Eine Person gibt NRS 2 an, schläft aber nicht und bewegt sich kaum. Was tust du?", ["Nichts, NRS 2 ist ein guter und stabiler Wert", "Umfassender beurteilen: Bewegung, Schlaf, Stimmung", "Ärztlich ein Schlafmittel für die Nacht verlangen"], 1, "Zahlen allein reichen nicht."],
        ["Was gehört zum interprofessionellen Schmerzmanagement?", ["Nur die richtige Schmerzmedikation", "Medikamente, Therapien, Edukation, Psyche", "Nur Ruhe und Schonung"], 1, "Schmerz ist multidimensional."],
        ["Welche Haltung prägte Margo McCaffery?", ["Schmerz ist, was die Person sagt", "Schmerz muss objektiv messbar sein", "Schmerz gehört zum Alter dazu"], 0, "Die Selbstauskunft ist der Goldstandard."]
      ]
    },
    transfer: "Erfasse heute bei einer Person Schmerzen in Ruhe und bei Bewegung mit derselben Skala. Wie unterscheiden sich die Werte?",
    src: "DNQP Expertenstandard Schmerzmanagement in der Pflege; McCaffery M.: Pain; BESD nach Basler et al."
  },
  {
    id: "ausscheidung", topic: "Beobachten", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Ausscheidung beobachten",
    teaser: "Urin und Stuhl richtig beobachten, Inkontinenzformen unterscheiden, Obstipation vorbeugen und Bilanz führen.",
    lead: "Die Ausscheidung verrät viel über den Gesundheitszustand. Veränderungen bei Menge, Farbe oder Häufigkeit sind oft frühe Hinweise auf Infekte, Flüssigkeitsmangel oder Nebenwirkungen. Gleichzeitig ist das Thema für viele Menschen schambesetzt.",
    theory: [
      { h: "Urin",
        table: { head: ["", "Normal", "Abweichung"], rows: [
          ["Menge", "Etwa 1 bis 2 Liter pro Tag", "Unter 500 ml pro Tag: Oligurie. Unter 100 ml: Anurie"],
          ["Farbe", "Hellgelb, klar", "Dunkel: Flüssigkeitsmangel. Trüb, übelriechend: Infekt möglich. Rot: Blut"],
          ["Häufigkeit", "Etwa 4 bis 6 Mal am Tag", "Häufig mit Brennen: Harnwegsinfekt möglich"] ] },
        after: "Kann die Person trotz voller Blase nicht oder nur wenig Wasser lassen, besteht ein Harnverhalt. Ein Blasenscanner misst den Restharn." },
      { h: "Inkontinenzformen",
        list: ["Belastungsinkontinenz: Urinverlust bei Husten, Lachen, Heben", "Dranginkontinenz: plötzlicher, starker Harndrang, die Toilette wird nicht rechtzeitig erreicht", "Überlaufinkontinenz: volle Blase, ständiges Tröpfeln", "Funktionelle Inkontinenz: Die Blase funktioniert, aber die Person kommt nicht rechtzeitig zur Toilette, z. B. wegen eingeschränkter Mobilität. In der Reha häufig"] },
      { h: "Stuhl und Obstipation",
        p: ["Die Bristol-Stuhlformen-Skala beschreibt sieben Typen: Typ 1 und 2 sind harte Knollen und zeigen Verstopfung, Typ 3 und 4 sind normal, Typ 6 und 7 sind breiig bis flüssig. Von Obstipation spricht man bei weniger als drei Stuhlgängen pro Woche mit hartem Stuhl und starkem Pressen.",
            "Vorbeugen: genug trinken, Bewegung, ballaststoffreiche Kost, regelmässige Toilettenzeiten, Privatsphäre. Opioide verursachen fast immer Verstopfung."] },
      { h: "Flüssigkeitsbilanz",
        p: ["Die Bilanz vergleicht alles, was in den Körper kommt (Trinken, Infusionen, Sondennahrung), mit allem, was hinausgeht (Urin, Erbrechen, Drainagen). Eine positive Bilanz kann Einlagerung bedeuten, eine negative Flüssigkeitsverlust."] }
    ],
    points: ["Urin: 1 bis 2 Liter, hellgelb, klar", "Oligurie unter 500 ml, Anurie unter 100 ml pro Tag", "Inkontinenz: Belastung, Drang, Überlauf, funktionell", "Bristol-Skala: Typ 3 und 4 normal", "Bilanz: Einfuhr minus Ausfuhr"],
    merke: "Scham ist bei diesem Thema normal. Sprich ruhig und sachlich, sorge für Privatsphäre und verwende Worte, die die Person versteht.",
    facts: ["Bei funktioneller Inkontinenz hilft oft schon ein Toilettentraining mit festen Zeiten oder ein Nachtstuhl neben dem Bett.", "Ein Harnverhalt kann bei älteren Menschen ein Delir auslösen.", "Rote Bete kann den Urin rot färben, ohne dass Blut vorhanden ist."],
    comp: {
      AGS: { do: ["Bei der Ausscheidung unterstützen, Privatsphäre wahren", "Urin und Stuhl beobachten, Auffälligkeiten melden", "Trinkmengen nach Auftrag notieren"], no: ["Katheter legen oder pflegen", "Abführmittel geben"] },
      FaGe: { do: ["Flüssigkeitsbilanz erstellen", "Ausscheidung mit Bristol-Skala beobachten und dokumentieren", "Abführmittel und Klistier nach Verordnung, Blasenkatheter einlegen, entfernen und pflegen, Stomabeutel wechseln nach Betriebsregel"], no: ["Diagnose eines Harnwegsinfekts stellen"] },
      HF: { do: ["Bilanz und Ausscheidung im Gesamtbild interpretieren", "Inkontinenzform einschätzen und Kontinenzförderung planen", "Ursachen wie Harnverhalt oder Medikamente erkennen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Der Urin ist sehr dunkel und riecht stark. Was tust du?", ["Nichts, das ist am Morgen ganz normal", "Melden, möglicher Flüssigkeitsmangel oder Infekt", "Mehr Kaffee oder Schwarztee zum Trinken anbieten"], 1, "Beobachten und melden."],
        ["Wie wahrst du Privatsphäre?", ["Tür offen lassen, damit du Hilfe rufen kannst", "Tür schliessen, Vorhang ziehen", "Im Gang laut fragen, wer zur Toilette muss"], 1, "Scham respektieren."],
        ["Ein Patient schafft es nicht rechtzeitig zur Toilette, weil er langsam geht. Was kann helfen?", ["Weniger trinken lassen, vor allem abends", "Regelmässig Toilettengang anbieten, melden", "Ohne Rücksprache eine Inkontinenzhose anziehen"], 1, "Funktionelle Inkontinenz."],
        ["Was notierst du für die Trinkmenge?", ["Nur das Wasser, nicht Kaffee oder Suppe", "Alles Getrunkene in ml", "Eine Schätzung am Ende des Tages"], 1, "Genaue Angaben für die Bilanz."],
        ["Welcher Stuhl ist normal nach der Bristol-Skala?", ["Typ 1, harte Knollen", "Typ 4, glatt und weich", "Typ 7, flüssig"], 1, "Typ 3 und 4 sind normal."]
      ],
      FaGe: [
        ["Die Urinausscheidung betrug in 24 Stunden 400 ml. Wie nennt man das?", ["Polyurie", "Oligurie", "Normal"], 1, "Unter 500 ml pro Tag. Melden."],
        ["Einfuhr 1800 ml, Ausfuhr 1300 ml. Wie ist die Bilanz?", ["Minus 500 ml", "Plus 500 ml", "Ausgeglichen"], 1, "Einfuhr minus Ausfuhr."],
        ["Ein Patient mit Opioiden hatte seit 4 Tagen keinen Stuhlgang. Was tust du?", ["Abwarten, Verstopfung bei Opioiden ist normal", "Melden, Abführmittel nach Verordnung, Trinken fördern", "Weniger trinken lassen, damit der Bauch entlastet wird"], 1, "Opioide verursachen fast immer Verstopfung."],
        ["Eine Patientin hat Unterbauchschmerzen, ständiges Tröpfeln und kann nicht richtig Wasser lassen. Woran denkst du?", ["Harnverhalt mit Überlaufinkontinenz", "Belastungsinkontinenz beim Husten", "Eine normale Reizblase"], 0, "Restharn messen nach Verordnung."],
        ["Was gehört zur Einfuhr in der Bilanz?", ["Nur das getrunkene Wasser und Tee", "Getränke, Infusionen, Sondennahrung", "Nur Suppe und andere Getränke"], 1, "Alle Flüssigkeitszufuhren."]
      ],
      HF: [
        ["Ein älterer Patient ist neu verwirrt, der Blasenscanner zeigt 700 ml. Was schliesst du?", ["Kein Zusammenhang mit der Verwirrtheit", "Harnverhalt als mögliche Delirursache", "Normaler Wert für ältere Männer"], 1, "Harnverhalt kann ein Delir auslösen."],
        ["Welche Inkontinenzform zeigt plötzlichen starken Harndrang?", ["Belastungsinkontinenz", "Dranginkontinenz", "Überlaufinkontinenz"], 1, "Oft mit Blasentraining behandelbar."],
        ["Was gehört zur Kontinenzförderung?", ["Nur Einlagen in der passenden Grösse anbieten", "Ursache klären, Training, Hilfsmittel, Trinkplan", "Weniger trinken lassen, vor allem am Abend"], 1, "Ziel ist Selbständigkeit."],
        ["Bilanz über drei Tage deutlich positiv, Gewicht steigt. Woran denkst du?", ["Flüssigkeitseinlagerung, z. B. Herzinsuffizienz", "Ein Zeichen guter Erholung und Ernährung", "Immer ein Messfehler der Waage"], 0, "Im Gesamtbild beurteilen."],
        ["Warum ist ein Dauerkatheter möglichst zu vermeiden?", ["Er ist teuer für die Station", "Er erhöht das Infektionsrisiko", "Er ist unangenehm beim Sitzen"], 1, "Indikation täglich prüfen."]
      ]
    },
    transfer: "Beobachte heute bei einer Person die Ausscheidung mit der Bristol-Skala und vergleiche mit der Dokumentation der letzten Tage.",
    src: "Thiemes Pflege (Thieme Verlag); DNQP Expertenstandard Förderung der Harnkontinenz; Lewis & Heaton: Bristol Stool Form Scale"
  },
  {
    id: "mobilisation", topic: "Pflegetechniken", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Mobilisation und Transfer",
    teaser: "Rückenschonend arbeiten, Ressourcen nutzen und sicher vom Bett in den Rollstuhl, mit oder ohne Hilfsmittel.",
    lead: "In der Rehabilitation ist jede Bewegung Training. Die Pflege unterstützt so wenig wie möglich und so viel wie nötig. Gleichzeitig schützt rückenschonendes Arbeiten die eigene Gesundheit: Rückenbeschwerden gehören zu den häufigsten Gesundheitsproblemen in der Pflege.",
    theory: [
      { h: "Grundsätze",
        list: ["Ressourcen nutzen: Die Person macht so viel wie möglich selbst", "Jeden Schritt ankündigen und Zeit lassen", "Bewegung führen, nicht heben", "Sicherheit zuerst: Bremsen, rutschfeste Schuhe, Hilfsmittel bereit", "Bei Unsicherheit zu zweit oder mit Hilfsmittel arbeiten"] },
      { h: "Rückenschonend arbeiten",
        list: ["Bett auf Arbeitshöhe einstellen", "Füsse hüftbreit, in Schrittstellung", "Knie beugen statt Rücken krümmen", "Nah an der Person arbeiten", "Nicht mit verdrehter Wirbelsäule heben, sondern mit den Füssen drehen"] },
      { h: "Transfer Bett in den Rollstuhl", fig: "transfer", figcap: "So stehen Bett und Rollstuhl beim Transfer richtig zueinander.",
        list: ["Rollstuhl im Winkel von etwa 30 bis 45 Grad zum Bett, Bremsen fest, Fussstützen weg", "Bei Halbseitenlähmung meist über die stärkere Seite transferieren, nach Konzept der Station", "Person an die Bettkante setzen, Füsse flach am Boden", "Gewicht nach vorne verlagern, aufstehen oder drehen", "Nie unter den Achseln oder an den Armen ziehen"] },
      { h: "Hilfsmittel",
        table: { head: ["Hilfsmittel", "Einsatz"], rows: [
          ["Rutschbrett", "Sitzender Transfer, wenn Stehen nicht möglich ist"],
          ["Drehscheibe", "Drehen im Stehen bei eingeschränkter Gehfähigkeit"],
          ["Aufstehhilfe", "Person kann teilweise Gewicht übernehmen"],
          ["Patientenlifter", "Person kann kein Gewicht übernehmen"] ] },
        after: "Kinästhetik ist ein Konzept, das Bewegung über Massen und Zwischenräume erklärt. Die Bewegung wird gemeinsam gestaltet, statt die Person zu heben." }
    ],
    points: ["So wenig Hilfe wie möglich, so viel wie nötig", "Ankündigen, führen statt heben", "Bett auf Arbeitshöhe, Knie beugen, nah arbeiten", "Rollstuhl 30 bis 45 Grad, Bremsen fest", "Nie unter den Achseln ziehen, Hilfsmittel nutzen"],
    merke: "Wer für die Person alles übernimmt, nimmt ihr Training weg. In der Reha ist Geduld eine Pflegemassnahme.",
    facts: ["Kinästhetik wurde in den 1970er Jahren von Frank Hatch und Lenny Maietta entwickelt und ist in Schweizer Gesundheitsinstitutionen weit verbreitet.", "Ziehen am Arm einer Person mit Halbseitenlähmung kann die Schulter verletzen und lange Schmerzen verursachen.", "Ein Lifter ist kein Zeichen von Schwäche, sondern schützt beide Seiten vor Verletzungen."],
    comp: {
      AGS: { do: ["Mobilisationen, Positionierungen und Transfers nach Plan unterstützen", "Hilfsmittel bereitstellen und sichern", "Rückenschonend arbeiten, bei Unsicherheit Hilfe holen"], no: ["Erstmobilisation nach Operation oder bei unklarem Zustand allein durchführen"] },
      FaGe: { do: ["Transfers selbständig nach Plan durchführen, Hilfsmittel wählen", "Ressourcen einschätzen und fördern", "AGS anleiten, Belastbarkeit beobachten und Vitalzeichen bei Bedarf kontrollieren"], no: ["Belastungsvorgaben nach Operation ändern: Das ist ärztliche und therapeutische Vorgabe"] },
      HF: { do: ["Mobilitätsziele interprofessionell planen", "Erstmobilisationen nach Vorgaben verantworten", "Sturz- und Verletzungsrisiko einschätzen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Was machst du vor dem Transfer in den Rollstuhl?", ["Nichts, du hältst den Rollstuhl einfach fest", "Bremsen fest, Fussstützen weg, Schuhe an", "Rollstuhl parallel und weit weg stellen"], 1, "Sicherheit zuerst."],
        ["Darfst du die Person unter den Achseln hochziehen?", ["Ja", "Nein, das verletzt Schultern", "Nur bei leichten Personen"], 1, "Führen statt ziehen."],
        ["Wie schonst du deinen Rücken?", ["Rücken krümmen und mit den Armen heben", "Bett hoch, Knie beugen, nah an der Person", "Schnell heben, damit es kurz dauert"], 1, "Kraft aus den Beinen."],
        ["Die Person kann sich heute kaum halten. Was tust du?", ["Allein probieren, die Person ist leicht", "Hilfe holen oder Hilfsmittel nach Plan", "Mobilisation streichen, ohne es zu melden"], 1, "Bei Unsicherheit nie allein."],
        ["Warum lässt du die Person möglichst viel selbst machen?", ["Damit du Zeit für andere Aufgaben hast", "Jede eigene Bewegung ist Training", "Weil du am Ende des Dienstes müde bist"], 1, "Ressourcen fördern."]
      ],
      FaGe: [
        ["In welchem Winkel stellst du den Rollstuhl zum Bett?", ["90 Grad", "Etwa 30 bis 45 Grad", "Parallel mit Abstand"], 1, "Kurzer Drehweg."],
        ["Eine Person kann kein Gewicht übernehmen. Welches Hilfsmittel?", ["Drehscheibe zum Umsetzen", "Patientenlifter", "Gehstock mit Gummifuss"], 1, "Sicherer Transfer ohne Heben."],
        ["Bei Hemiparese rechts: Über welche Seite transferierst du meist?", ["Die gelähmte rechte Seite", "Die stärkere linke Seite", "Egal, beide Seiten sind gleich"], 1, "Die stärkere Seite trägt."],
        ["Was beobachtest du bei einer Mobilisation?", ["Nur die Uhrzeit und die Dauer der Mobilisation", "Kreislauf, Schmerzen, Kraft, Gleichgewicht", "Nur, ob die Person dafür motiviert ist"], 1, "Belastbarkeit einschätzen."],
        ["Wann ist ein Rutschbrett sinnvoll?", ["Sitzender Transfer ohne Stehen", "Wenn die Person gut gehen kann", "Nie, es ist zu gefährlich"], 0, "Sitzender Transfer."]
      ],
      HF: [
        ["Eine Patientin hat nach Hüft-TP Teilbelastung 15 kg verordnet. Was ist deine Aufgabe?", ["Ignorieren, die Physiotherapie kümmert sich", "Vorgabe sicherstellen, mit Physio abstimmen", "Belastung selbst erhöhen, wenn es gut geht"], 1, "Einheitliche Umsetzung im Team."],
        ["Was gehört zur Erstmobilisation nach Operation?", ["Allein durch eine AGS, um Zeit zu sparen", "Vitalzeichen, Schmerz, Kreislauf, schrittweise", "Sofort Treppensteigen üben"], 1, "Kreislaufreaktionen sind häufig."],
        ["Was beschreibt Kinästhetik?", ["Eine Hebetechnik für schwere Personen im Bett", "Bewegung über Massen und Zwischenräume gestalten", "Ein Medikament gegen Muskelsteifigkeit und Spastik"], 1, "Bewegungslernen für beide Seiten."],
        ["Wie formulierst du ein Mobilitätsziel?", ["«Die Mobilität von Herrn K. wird während des Aufenthalts verbessert»", "«Herr K. transferiert bis Freitag mit Drehscheibe vom Bett in den Rollstuhl»", "«Herr K. läuft mehr und fühlt sich dabei sicherer als vorher»"], 1, "SMART und überprüfbar."],
        ["Warum ist interprofessionelle Abstimmung bei Transfers wichtig?", ["Sie spart vor allem Zeit", "Gleiche Technik fördert das Lernen", "Nicht wichtig, jede Technik ist gut"], 1, "Einheitlichkeit schafft Sicherheit."]
      ]
    },
    transfer: "Lass dir von der Physiotherapie den Transfer einer Person deiner Bezugsgruppe zeigen und führe ihn dann gemeinsam durch.",
    src: "Kinaesthetics Schweiz; SUVA, Rückenschonendes Arbeiten in der Pflege; DNQP Expertenstandard Mobilität"
  },
  {
    id: "sc-injektion", topic: "Medikamente", levels: ["FaGe","HF"], min: 8,
    title: "Subkutane Injektion",
    teaser: "Injektionsstellen, Technik mit Spritze und Pen, Besonderheiten bei Heparin und Insulin und sicherer Umgang mit Nadeln.",
    lead: "Bei der subkutanen Injektion wird ein Medikament ins Unterhautfettgewebe gespritzt. Typisch sind Heparin zur Thromboseprophylaxe und Insulin. Die Technik ist einfach, Fehler bei Stelle, Dosis oder Nadel können aber Folgen haben.",
    theory: [
      { h: "Injektionsstellen", fig: "injektionsstellen", figcap: "Gelb: geeignete Injektionsstellen. Rund um den Bauchnabel wird nicht gespritzt.",
        table: { head: ["Stelle", "Hinweis"], rows: [
          ["Bauch", "Häufigste Stelle, mit Abstand zum Bauchnabel, nicht in Narben"],
          ["Oberschenkel", "Vorder- und Aussenseite"],
          ["Oberarm", "Aussenseite, eher bei Selbstinjektion schwieriger"] ] },
        after: "Injektionsstellen regelmässig wechseln. Nicht in Hämatome, Entzündungen, Narben oder Verhärtungen spritzen." },
      { h: "Technik",
        list: ["6R prüfen, Händedesinfektion, Hautdesinfektion nach Betriebsstandard", "Hautfalte zwischen Daumen und Zeigefinger bilden", "Einstich meist im 90-Grad-Winkel, bei langer Nadel oder sehr dünner Person 45 Grad", "Langsam injizieren", "Bei Insulin-Pen die Nadel nach der Injektion etwa 10 Sekunden in der Haut lassen", "Nadel herausziehen, Hautfalte lösen, nicht massieren"] },
      { h: "Besonderheiten",
        list: ["Heparin-Fertigspritze: Luftblase nicht entfernen, nicht aspirieren, Stelle nicht massieren, sonst entstehen Hämatome", "Insulin-Pen: vor jeder Injektion Sicherheitstest, z. B. 2 Einheiten, um Luft zu entfernen", "Trübes Insulin (NPH) vor der Gabe sanft schwenken, nicht schütteln", "Insulin ist ein Hochrisikomedikament: Doppelkontrolle nach Betriebsregel"] },
      { h: "Sicherer Umgang mit Nadeln",
        p: ["Nadeln nie in die Schutzkappe zurückstecken (kein Recapping) und sofort in den Abwurfbehälter. Bei einer Nadelstichverletzung: Wunde ausbluten lassen, mit Wasser und Seife waschen, desinfizieren und sofort nach Betriebsregel melden. Eine allfällige HIV-Prophylaxe muss innerhalb weniger Stunden beginnen."] }
    ],
    points: ["Stellen: Bauch, Oberschenkel, Oberarm, regelmässig wechseln", "Hautfalte, meist 90 Grad, langsam injizieren", "Heparin: Luftblase belassen, nicht massieren", "Insulin-Pen: Sicherheitstest, 10 Sekunden warten", "Kein Recapping, Nadelstich sofort melden"],
    merke: "Die Nadel gehört direkt nach der Injektion in den Abwurfbehälter. Nie zurück in die Kappe.",
    facts: ["Wer immer an dieselbe Stelle spritzt, riskiert Fettgewebsverhärtungen (Lipohypertrophien). Insulin wirkt dort unzuverlässig.", "Moderne Pen-Nadeln sind nur 4 bis 6 mm lang. Bei den meisten Erwachsenen ist dann keine Hautfalte nötig, die Betriebsregel gilt.", "Die subkutane Injektion gehört laut Bildungsverordnung zu den Kompetenzen der FaGe, nicht der AGS."],
    comp: {
      FaGe: { do: ["Subkutane Injektionen nach ärztlicher Verordnung durchführen", "Insulin nach Verordnung und Schema verabreichen, Doppelkontrolle nach Betriebsregel", "Injektionsstellen beurteilen und Wechsel dokumentieren", "Person in der Selbstinjektion anleiten nach Auftrag"], no: ["Dosis selbst festlegen oder ändern", "Unsicher spritzen: Bei Unsicherheit Aufgabe ablehnen und nachfragen"] },
      HF: { do: ["Verordnung auf Plausibilität prüfen", "Schulung zur Selbstinjektion planen und durchführen", "Komplikationen beurteilen, z. B. Hämatome, Lipohypertrophien, Hypoglykämie"], no: ["Als Studierende HF: Injektionen nach Ausbildungsstand und unter Aufsicht"] }
    },
    quiz: {
      FaGe: [
        ["Was tust du mit der Luftblase in der Heparin-Fertigspritze?", ["Herausdrücken", "Belassen", "Mit mehr Luft ergänzen"], 1, "Sie verhindert Rückfluss und Hämatome."],
        ["Nach der Heparin-Injektion: Massierst du die Stelle?", ["Ja", "Nein", "Nur kurz"], 1, "Massieren fördert Hämatome."],
        ["Was machst du vor jeder Insulin-Pen-Injektion?", ["Nichts, der Pen ist gebrauchsfertig", "Sicherheitstest, z. B. 2 Einheiten", "Den Pen kräftig schütteln"], 1, "So wird Luft entfernt und die Funktion geprüft."],
        ["Was tust du mit der gebrauchten Nadel?", ["Zurück in die Schutzkappe stecken", "Sofort in den Abwurfbehälter", "In den normalen Abfall werfen"], 1, "Kein Recapping."],
        ["Du hast dich an einer gebrauchten Nadel gestochen. Was zuerst?", ["Weiterarbeiten und später schauen", "Ausbluten, waschen, desinfizieren, melden", "Nur ein Pflaster auf die Stelle kleben"], 1, "Eine allfällige Prophylaxe muss rasch beginnen."]
      ],
      HF: [
        ["Eine Patientin hat Verhärtungen an der üblichen Insulinstelle und schwankende Werte. Woran denkst du?", ["Lipohypertrophie mit unzuverlässiger Aufnahme", "Allergie gegen das Insulin", "Normale Reaktion, kein Handlungsbedarf"], 0, "Rotationsschema schulen."],
        ["Die Verordnung lautet «Insulin 40 IE» statt der üblichen 4 IE. Was tust du?", ["Verabreichen, die Ärztin hat es so verordnet", "Als unplausibel erkennen und klären", "Die Hälfte geben und später nachfragen"], 1, "Plausibilitätsprüfung."],
        ["Was gehört zur Schulung der Selbstinjektion?", ["Einmal zuschauen lassen, der Rest kommt mit der Zeit", "Technik, Stellenwechsel, Lagerung, Entsorgung, Hypoglykämie", "Nur die Broschüre des Herstellers mitgeben"], 1, "Sicherheit nach Austritt."],
        ["Warum ist trübes Insulin vor der Gabe zu schwenken?", ["Damit das Insulin Körpertemperatur hat", "Damit die Suspension gleichmässig ist", "Damit die Luft aus dem Pen entweicht"], 1, "Sonst stimmt die Dosis nicht."],
        ["Wer darf laut Bildungsverordnung subkutan injizieren?", ["AGS", "FaGe und Pflegefachpersonen HF", "Alle Lernenden ab dem ersten Tag"], 1, "AGS haben diese Kompetenz nicht."]
      ]
    },
    transfer: "Lass dir bei deiner nächsten Injektion von einer Fachperson zuschauen und eine Rückmeldung zu Technik und Stellenwahl geben.",
    src: "Bildungsverordnung FaGe EFZ (SBFI); FIT Forum for Injection Technique; Swissmedic Fachinformationen"
  },
  {
    id: "peg", topic: "Pflegetechniken", levels: ["FaGe","HF"], min: 8,
    title: "PEG-Sonde",
    teaser: "Sondennahrung sicher verabreichen, Medikamente über die Sonde, Pflege der Einstichstelle und Komplikationen.",
    lead: "Eine PEG (perkutane endoskopische Gastrostomie) ist eine Ernährungssonde, die durch die Bauchwand direkt in den Magen führt. Sie wird eingesetzt, wenn eine Person längerfristig nicht genug oder nicht sicher schlucken kann, etwa nach einem Schlaganfall.",
    theory: [
      { h: "Sondennahrung verabreichen",
        list: ["Oberkörper mindestens 30 bis 45 Grad hoch, während und noch etwa 30 bis 60 Minuten nach der Gabe", "Lage und Markierung der Sonde kontrollieren", "Vor und nach jeder Gabe mit Wasser spülen, Menge nach Betriebsstandard", "Nahrung mit Pumpe oder als Bolus nach Verordnung, auf Raumtemperatur", "Verträglichkeit beobachten: Übelkeit, Völlegefühl, Durchfall"] },
      { h: "Medikamente über die Sonde",
        list: ["Nur Medikamente, die sondengängig sind: Rücksprache mit Apotheke oder Ärzteschaft", "Retard- und magensaftresistente Tabletten nicht mörsern", "Jedes Medikament einzeln geben und dazwischen spülen", "Nie Medikamente in die Sondennahrung mischen"] },
      { h: "Pflege der Einstichstelle",
        p: ["In den ersten Tagen wird die Einstichstelle täglich steril verbunden, später seltener nach Betriebsstandard. Dabei beobachtest du Rötung, Schwellung, Sekret und Schmerzen.",
            "Nach ärztlicher Freigabe wird die Sonde regelmässig mobilisiert: etwas in den Magen schieben, drehen und wieder in die Ausgangsposition bringen. Das verhindert, dass die innere Halteplatte in die Magenwand einwächst."] },
      { h: "Komplikationen",
        table: { head: ["Problem", "Handeln"], rows: [
          ["Sonde verstopft", "Mit lauwarmem Wasser spülen, keinen Druck mit kleiner Spritze, melden"],
          ["Sonde herausgerutscht", "Sofort melden: Der Kanal schliesst sich innerhalb weniger Stunden"],
          ["Rötung, Eiter an der Einstichstelle", "Melden, Infekt möglich"],
          ["Husten, Atemnot während der Gabe", "Gabe stoppen, Oberkörper hoch, sofort melden: Aspiration möglich"] ] } }
    ],
    points: ["Oberkörper 30 bis 45 Grad hoch, auch danach", "Vor und nach jeder Gabe spülen", "Medikamente einzeln, sondengängig, nie in die Nahrung", "Einstichstelle beobachten, Sonde nach Freigabe mobilisieren", "Herausgerutschte Sonde sofort melden"],
    merke: "Auch mit PEG braucht der Mund Pflege. Ohne Kauen und Schlucken trocknet er aus, und Keime können aspiriert werden.",
    facts: ["Die Abkürzung PEG steht für perkutane endoskopische Gastrostomie: durch die Haut, mit Endoskop, in den Magen.", "Viele Menschen mit PEG dürfen nach Logopädie trotzdem kleine Mengen essen, zum Beispiel zum Genuss.", "Das Einwachsen der Halteplatte nennt man Buried-Bumper-Syndrom."],
    comp: {
      FaGe: { do: ["Sondennahrung bereitstellen und bei bestehendem Zugang verabreichen", "Medikamente über die Sonde nach Verordnung", "Einstichstelle pflegen, beobachten und dokumentieren"], no: ["Sonde neu einlegen oder ersetzen", "Nahrungsmenge oder Art ändern"] },
      HF: { do: ["Ernährungsplan mit Ärzteschaft und Ernährungsberatung abstimmen", "Komplikationen beurteilen und eskalieren", "Person und Angehörige vor dem Austritt schulen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      FaGe: [
        ["Wie positionierst du die Person während der Sondenkost?", ["Flach auf dem Rücken, zur Entspannung", "Oberkörper mindestens 30 bis 45 Grad hoch", "Flache Seitenlage, damit nichts drückt"], 1, "Aspirationsschutz."],
        ["Was tust du vor und nach jeder Gabe?", ["Nichts", "Mit Wasser spülen", "Mit Tee spülen immer"], 1, "Verhindert Verstopfung."],
        ["Darfst du Medikamente in die Sondennahrung mischen?", ["Ja, das spart Zeit und Spülwasser", "Nein, einzeln geben und dazwischen spülen", "Ja, aber nur Medikamente in Pulverform"], 1, "Wechselwirkungen und Verstopfung."],
        ["Die Sonde ist herausgerutscht. Was tust du?", ["Bei der nächsten Visite melden", "Sofort melden, der Kanal schliesst sich schnell", "Die Sonde vorsichtig selbst zurückstecken"], 1, "Rasch handeln."],
        ["Während der Gabe beginnt die Person zu husten und hat Atemnot. Was tust du?", ["Weiterlaufen lassen und beobachten", "Gabe stoppen, Oberkörper hoch, melden", "Mit mehr Wasser nachspülen"], 1, "Mögliche Aspiration."]
      ],
      HF: [
        ["Warum wird die PEG nach Freigabe regelmässig mobilisiert?", ["Für mehr Komfort beim Liegen auf dem Bauch", "Damit die Halteplatte nicht einwächst", "Damit die Sonde mit der Zeit länger wird"], 1, "Buried-Bumper-Syndrom vorbeugen."],
        ["Welche Medikamente dürfen nicht gemörsert werden?", ["Retard- und magensaftresistente", "Alle Tabletten ohne Ausnahme", "Vitamin- und Mineraltabletten"], 0, "Rücksprache mit der Apotheke."],
        ["Die Person hat seit zwei Tagen Durchfall unter Sondenkost. Was prüfst du?", ["Nichts, Durchfall ist bei Sondenkost normal", "Laufrate, Hygiene, Medikamente, Infekt", "Nur die Farbe und Menge des Stuhls"], 1, "Ursachen systematisch prüfen."],
        ["Was gehört zur Schulung vor Austritt?", ["Nur die Bestellung der Sondennahrung organisieren", "Verabreichung, Spülen, Medikamente, Pflege, Komplikationen", "Nichts, die Spitex übernimmt alles zu Hause"], 1, "Sicherheit zu Hause."],
        ["Wen beziehst du in den Ernährungsplan ein?", ["Niemanden, die Pflege plant allein", "Ärzteschaft, Ernährung, Logopädie, Person", "Nur die Küche des Spitals"], 1, "Interprofessionell planen."]
      ]
    },
    transfer: "Begleite eine Sondenkostgabe auf deiner Station. Wie viel wird gespült? Welche Medikamente gehen über die Sonde und in welcher Form?",
    src: "Bildungsverordnung FaGe EFZ (SBFI); ESPEN Leitlinie Enterale Ernährung; Thiemes Pflege (Thieme Verlag)"
  },
  {
    id: "blut-kapillaer", topic: "Pflegetechniken", levels: ["FaGe","HF"], min: 8,
    title: "Kapilläre Blutentnahme",
    teaser: "Blutzucker und andere Schnelltests: richtige Stelle, saubere Technik und die typischen Fehler, die Werte verfälschen.",
    lead: "Bei der kapillären Blutentnahme gewinnst du wenige Tropfen Blut aus der Fingerbeere, dem Ohrläppchen oder bei Säuglingen aus der Ferse. Am häufigsten ist die Blutzuckermessung. Die Technik ist kurz, aber kleine Fehler führen zu falschen Werten und damit zu falschen Entscheidungen.",
    theory: [
      { h: "Wofür kapillär?",
        list: ["Blutzucker (BZ) mit dem Messgerät, die häufigste Indikation", "Gerinnung (INR) mit einem patientennahen Messgerät, z. B. bei Marcoumar", "Hämoglobin, CRP oder Laktat mit Schnelltests, je nach Betrieb", "Neugeborenen-Screening (Guthrie-Test) aus der Ferse", "Kapilläre Blutgasanalyse am Ohrläppchen, Aufgabe von Fachpersonen nach Betriebsregel"],
        after: "Kapillarblut ist eine Mischung aus Blut aus den kleinsten Gefässen und etwas Gewebeflüssigkeit. Deshalb ist die Technik so wichtig: Je mehr Gewebeflüssigkeit in den Tropfen kommt, desto ungenauer der Wert." },
      { h: "Die richtige Stelle", fig: "fingerbeere", figcap: "Grün: seitliche Fingerbeere von Mittel- oder Ringfinger. Nicht in die Mitte der Kuppe stechen.",
        table: { head: ["Stelle", "Hinweis"], rows: [
          ["Fingerbeere seitlich", "Standard bei Erwachsenen, am besten Mittel- oder Ringfinger. Seitlich hat es weniger Nervenenden als in der Mitte"],
          ["Daumen und Zeigefinger", "Möglichst meiden: Tastfinger, oft Hornhaut"],
          ["Ohrläppchen", "Gut durchblutet, für kapilläre Blutgasanalyse"],
          ["Ferse seitlich", "Bei Säuglingen, nie in der Mitte der Ferse (Knochen)"] ] },
        after: "Nicht stechen in kalte, geschwollene, entzündete oder vernarbte Finger und nicht am Arm mit Dialyse-Shunt oder Lymphödem. Stichstellen wechseln, besonders bei Personen, die mehrmals täglich messen." },
      { h: "Ablauf Schritt für Schritt",
        list: ["Auftrag und Identität prüfen, Person informieren", "Person die Hände mit warmem Wasser waschen lassen: entfernt Zuckerreste und fördert die Durchblutung", "Händedesinfektion, Handschuhe, Material bereit: Messgerät, Teststreifen (Ablaufdatum!), Sicherheitslanzette, Tupfer", "Haut nach Betriebsstandard desinfizieren und vollständig trocknen lassen", "Finger nach unten halten, seitlich in die Fingerbeere stechen", "Ersten Tropfen nach Betriebsstandard mit dem Tupfer abwischen", "Den nächsten Tropfen ohne Quetschen an den Teststreifen bringen", "Tupfer auf die Stelle, Lanzette sofort in den Abwurfbehälter", "Wert ablesen, einschätzen, dokumentieren und abweichende Werte melden"] },
      { h: "Fehlerquellen, die den Wert verfälschen", warn: true,
        table: { head: ["Fehler", "Folge"], rows: [
          ["Zuckerreste an den Fingern, z. B. nach Früchten", "Falsch hoher Blutzucker"],
          ["Desinfektionsmittel nicht trocken", "Verdünnt den Tropfen, verfälschter Wert, mehr Schmerz"],
          ["Finger quetschen oder «melken»", "Gewebeflüssigkeit verdünnt das Blut, Wert falsch tief"],
          ["Zu kleiner Tropfen", "Fehlermeldung oder ungenauer Wert"],
          ["Abgelaufene oder offen gelagerte Teststreifen", "Unzuverlässige Werte"],
          ["Gerät ohne Qualitätskontrolle", "Unbemerkte Messfehler"] ] },
        after: "Passt ein Wert nicht zum Zustand der Person, z. B. hoher Wert bei zittriger, schwitzender Person: Hände waschen lassen und sofort nachmessen, dann melden." },
      { h: "Blutzuckerwerte einschätzen",
        table: { head: ["Bereich", "Bedeutung"], rows: [
          ["Unter 4 mmol/l", "Hypoglykämie: sofort handeln nach Betriebsstandard und melden"],
          ["Etwa 4 bis 6 mmol/l nüchtern", "Normalbereich bei Menschen ohne Diabetes"],
          ["Über dem Zielbereich", "Hyperglykämie: melden, Massnahmen nach Verordnung"] ] },
        after: "Für Menschen mit Diabetes gilt der Zielbereich, den die Ärztin oder der Arzt festlegt. Er kann vom Normalbereich abweichen, zum Beispiel bei älteren Menschen." }
    ],
    points: ["Seitliche Fingerbeere von Mittel- oder Ringfinger", "Hände waschen und wärmen, Desinfektion trocknen lassen", "Nicht quetschen: sonst falsch tiefe Werte", "Unter 4 mmol/l: Hypoglykämie, sofort handeln", "Lanzette direkt in den Abwurf, Wert dokumentieren und melden"],
    merke: "Ein Wert, der nicht zur Person passt, wird nicht einfach dokumentiert. Hände waschen, nachmessen, melden.",
    facts: ["Die Fingerkuppe hat in der Mitte besonders viele Nervenenden. Seitlich zu stechen tut weniger weh.", "Eine Banane in der Hand kann den Blutzucker am Finger um mehrere mmol/l zu hoch erscheinen lassen.", "Venöse und kapilläre Blutentnahmen sind im Bildungsplan FaGe EFZ eine eigene Handlungskompetenz (D.2)."],
    comp: {
      FaGe: { do: ["Kapilläre Blutentnahme nach Verordnung oder Betriebsstandard durchführen, z. B. Blutzucker", "Messgerät korrekt bedienen, Teststreifen und Qualitätskontrolle nach Betriebsregel", "Werte einschätzen, abweichende Werte sofort melden", "Bei Hypoglykämie Sofortmassnahmen nach Betriebsstandard einleiten", "Messung und Wert dokumentieren"], no: ["Insulindosis ohne Verordnung oder Schema selbst festlegen", "Kapilläre Blutgasanalyse ohne Auftrag und Schulung nach Betriebsregel"] },
      HF: { do: ["Werte im Verlauf beurteilen und Massnahmen ableiten", "Messplan und Zielbereich mit der Ärzteschaft abstimmen", "Personen und Angehörige in der Selbstmessung schulen", "Lernende anleiten und Ergebnisse überprüfen"], no: ["Als Studierende HF: nach Ausbildungsstand und unter Aufsicht"] }
    },
    quiz: {
      FaGe: [
        ["Wo stichst du bei Erwachsenen am besten?", ["In die Mitte der Daumenkuppe", "Seitlich an Mittel- oder Ringfinger", "In die Handfläche unter dem Zeigefinger"], 1, "Seitlich hat es weniger Nervenenden, Daumen und Zeigefinger sind Tastfinger."],
        ["Warum lässt du die Person vor der Messung die Hände waschen?", ["Vor allem aus Höflichkeit und Gewohnheit", "Zuckerreste entfernen, Durchblutung fördern", "Damit der Finger feucht und weich ist"], 1, "Zuckerreste ergeben falsch hohe Werte."],
        ["Der Tropfen ist zu klein. Was tust du?", ["Den Finger kräftig quetschen, bis es reicht", "Hand nach unten, sanft ausstreichen oder neu stechen", "Den kleinen Tropfen trotzdem verwenden"], 1, "Quetschen bringt Gewebeflüssigkeit und falsch tiefe Werte."],
        ["Der Blutzucker liegt bei 3,2 mmol/l. Was gilt?", ["Normal, nur dokumentieren und weiterarbeiten", "Hypoglykämie: sofort handeln und melden", "In einer Stunde nochmals messen und vergleichen"], 1, "Unter 4 mmol/l ist eine Hypoglykämie."],
        ["Warum muss das Desinfektionsmittel vollständig trocknen?", ["Es verfälscht den Wert und brennt", "Damit der Finger kühl wird", "Das spielt keine Rolle für den Wert"], 0, "Alkohol verdünnt den Tropfen und schmerzt."]
      ],
      HF: [
        ["Eine Person ist zittrig und schwitzt, das Gerät zeigt 14 mmol/l. Was tust du?", ["Insulin nach Schema geben, der Wert ist zu hoch", "Hände waschen lassen, nachmessen, Klinik einschätzen", "Wert dokumentieren, Zittern ist bei Diabetes häufig"], 1, "Der Befund passt nicht zum Wert: an Zuckerreste denken."],
        ["Eine Person hat periphere Ödeme und kalte Hände, die Werte schwanken stark. Welche Überlegung ist richtig?", ["Kapilläre Werte können unzuverlässig sein, venös klären", "Immer kapillär messen, das ist am genauesten", "Die Messungen streichen, sie sind nutzlos"], 0, "Bei schlechter Durchblutung ist Kapillarblut weniger zuverlässig."],
        ["Was gehört zur Schulung der Blutzucker-Selbstmessung?", ["Nur das Gerät zeigen und einschalten lassen", "Stichtechnik, Fehlerquellen, Zielbereich, Hypoglykämie", "Nur die Zielwerte auf einen Zettel schreiben"], 1, "Selbstmanagement braucht alle Elemente."],
        ["Wie stellst du sicher, dass die Messgeräte der Station zuverlässig sind?", ["Gar nicht nötig, die Geräte sind geeicht", "Qualitätskontrolle mit Kontrolllösung", "Die Geräte einmal im Jahr ersetzen"], 1, "Patientennahe Tests brauchen regelmässige Qualitätskontrollen."],
        ["Eine FaGe meldet dir einen BZ von 2,9 mmol/l bei einer wachen Person. Was ist deine erste Massnahme?", ["Arzt anrufen und auf die Verordnung warten", "Schnelle Kohlenhydrate geben lassen, nach 15 Minuten kontrollieren", "Insulinpumpe kurz erhöhen, um den Wert zu stabilisieren"], 1, "Bei wacher Person zuerst schnell Zucker, dann nachmessen."]
      ]
    },
    transfer: "Lass dir bei der nächsten Blutzuckermessung zuschauen. Achte bewusst auf drei Dinge: Hände gewaschen, Desinfektion trocken, nicht gequetscht.",
    src: "Bildungsplan FaGe EFZ (OdASanté), Handlungskompetenz D.2; SGED Schweizerische Gesellschaft für Endokrinologie und Diabetologie; Herstellerangaben der Messgeräte"
  },
  {
    id: "blut-venoes", topic: "Pflegetechniken", levels: ["FaGe","HF"], min: 10,
    title: "Venöse Blutentnahme",
    teaser: "Von der Identitätskontrolle bis zum Labor: Venenwahl, Stauung, Reihenfolge der Röhrchen und Komplikationen.",
    lead: "Die venöse Blutentnahme liefert das Material für die meisten Laboruntersuchungen. Ein Laborwert ist nur so gut wie die Entnahme: falsche Person, zu lange Stauung oder die falsche Reihenfolge der Röhrchen können ein Ergebnis wertlos oder sogar gefährlich machen.",
    theory: [
      { h: "Vor dem Stechen: sicher vorbereiten",
        list: ["Ärztliche Verordnung und Laborauftrag prüfen", "Identität aktiv erfragen: Name und Geburtsdatum nennen lassen, mit Armband und Etiketten vergleichen", "Besonderheiten klären: nüchtern? Zeitpunkt, z. B. Medikamentenspiegel vor der nächsten Dosis?", "Material: Stauschlauch, Entnahmesystem (z. B. S-Monovette oder Vacutainer), Kanüle oder Butterfly, Röhrchen, Hautdesinfektion, Tupfer, Pflaster, Handschuhe, Abwurfbehälter", "Person bequem liegend oder sitzend lagern, Arm gestreckt und gestützt"] },
      { h: "Die richtige Vene", fig: "ellenbeuge", figcap: "Die Ellenbeuge ist die Standardstelle. Gestaut wird etwa eine Handbreit oberhalb.",
        table: { head: ["Stelle", "Hinweis"], rows: [
          ["Ellenbeuge (V. mediana cubiti)", "Erste Wahl: gross, gut tastbar, wenig schmerzhaft"],
          ["Unterarm und Handrücken", "Wenn die Ellenbeuge nicht geht, eher mit Butterfly"],
          ["Nicht punktieren", "Arm mit Dialyse-Shunt, Seite nach Brustoperation mit Lymphknotenentfernung oder mit Lymphödem, oberhalb einer laufenden Infusion, Hämatome, Entzündungen, Narben"] ] },
        after: "Venen tasten statt nur sehen: Eine gute Vene fühlt sich prall und elastisch an. Eine Arterie pulsiert, eine Sehne ist hart. Nach der Hautdesinfektion nicht mehr palpieren." },
      { h: "Stauen: kurz und mit Gefühl",
        list: ["Etwa eine Handbreit (7 bis 10 cm) oberhalb der Punktionsstelle stauen", "Der Puls am Handgelenk muss tastbar bleiben", "Höchstens etwa eine Minute stauen, Stau lösen, sobald das Blut fliesst", "Person die Faust nicht pumpen lassen"],
        after: "Zu lange oder zu starke Stauung und Faustpumpen verfälschen Werte, zum Beispiel falsch hohes Kalium." },
      { h: "Ablauf der Punktion",
        list: ["Händedesinfektion, Stauen, Vene tasten, Haut desinfizieren und Einwirkzeit einhalten", "Handschuhe anziehen, Haut unterhalb der Einstichstelle spannen", "Kanüle mit dem Schliff nach oben im flachen Winkel (etwa 15 bis 30 Grad) einstechen", "Röhrchen in der richtigen Reihenfolge füllen, jedes Röhrchen nach dem Füllen sanft schwenken, nicht schütteln", "Stau lösen, Tupfer auflegen, Kanüle ziehen und sofort in den Abwurfbehälter", "1 bis 2 Minuten mit gestrecktem Arm komprimieren, Arm nicht beugen", "Röhrchen direkt bei der Person beschriften, Auftrag ergänzen und Proben rasch ins Labor"] },
      { h: "Reihenfolge der Röhrchen", fig: "roehrchen", figcap: "Empfohlene Reihenfolge. Die Farben unterscheiden sich je nach System: oben S-Monovette, unten Vacutainer.",
        p: ["Die Röhrchen enthalten Zusätze. Würde ein Zusatz in das nächste Röhrchen verschleppt, verfälscht er dort die Werte. EDTA zum Beispiel bindet Kalzium und erhöht das Kalium. Darum gilt eine feste Reihenfolge: Blutkultur, Citrat (Gerinnung), Serum, Heparin, EDTA, Fluorid (Glukose).",
            "Citrat-Röhrchen müssen genau bis zur Markierung gefüllt sein, sonst stimmt das Mischverhältnis nicht und die Gerinnungswerte sind falsch. Mit Butterfly zuerst ein Leerröhrchen füllen, damit die Luft aus dem Schlauch nicht ins Citrat-Röhrchen gelangt."] },
      { h: "Komplikationen und Reaktionen", warn: true,
        table: { head: ["Situation", "Was du tust"], rows: [
          ["Person wird blass, schwitzt, ihr wird schwindlig", "Abbrechen, flach lagern, Beine hoch, Hilfe holen"],
          ["Einschiessender, elektrisierender Schmerz", "Nerv getroffen: sofort abbrechen, melden, dokumentieren"],
          ["Hellrotes, pulsierendes Blut", "Arterie getroffen: Kanüle ziehen, mindestens 5 Minuten komprimieren, melden"],
          ["Hämatom", "Abbrechen, komprimieren, andere Stelle wählen"],
          ["Zwei erfolglose Versuche", "Nicht weiterstechen, erfahrene Fachperson beiziehen"],
          ["Nadelstichverletzung", "Ausbluten lassen, waschen, desinfizieren, sofort melden"] ] } }
    ],
    points: ["Identität aktiv erfragen, Röhrchen bei der Person beschriften", "Ellenbeuge zuerst, Shunt- und Lymphödemarm nie", "Stauen höchstens etwa 1 Minute, Puls bleibt tastbar", "Reihenfolge: Blutkultur, Citrat, Serum, Heparin, EDTA, Fluorid", "Nach zwei Fehlversuchen: Fachperson beiziehen"],
    merke: "Falsch beschriftetes Blut ist gefährlicher als gar kein Blut. Röhrchen immer direkt bei der Person beschriften.",
    facts: ["Verwechselte Blutproben gehören zu den bekannten Ursachen schwerer Transfusionszwischenfälle.", "Ein grosser Teil aller Laborfehler entsteht vor der Analyse, also bei Vorbereitung, Entnahme und Transport.", "Faustpumpen während der Stauung kann das Kalium im Labor deutlich zu hoch erscheinen lassen."],
    comp: {
      FaGe: { do: ["Venöse Blutentnahme nach ärztlicher Verordnung durchführen", "Identität und Auftrag prüfen, Röhrchen korrekt beschriften", "Reihenfolge der Röhrchen und Vorgaben des Labors einhalten", "Komplikationen erkennen, Sofortmassnahmen einleiten und melden"], no: ["Blutentnahme aus ZVK oder Port, ausser der Betrieb hat dies nach Schulung ausdrücklich geregelt", "Arterielle Blutentnahme", "Nach zwei erfolglosen Versuchen weiterstechen"] },
      HF: { do: ["Blutentnahme aus ZVK oder Port nach Betriebsstandard", "Laborwerte im klinischen Kontext einschätzen und kritische Werte sofort weiterleiten", "Präanalytik auf der Station sicherstellen, z. B. Zeitpunkte und Transport", "Lernende anleiten und überwachen"], no: ["Als Studierende HF: nach Ausbildungsstand und unter Aufsicht"] }
    },
    quiz: {
      FaGe: [
        ["Wie prüfst du die Identität vor der Blutentnahme?", ["Ich frage: «Sind Sie Frau Müller?» und warte auf ein Ja", "Name und Geburtsdatum nennen lassen, mit Armband vergleichen", "Ich schaue auf das Zimmerschild und die Bettnummer"], 1, "Aktiv erfragen. Auf eine Ja-Frage antworten Menschen oft einfach mit Ja."],
        ["Wie lange stauen?", ["So lange, bis alle Röhrchen voll sind", "Höchstens etwa eine Minute", "Mindestens 3 Minuten für pralle Venen"], 1, "Langes Stauen verfälscht Werte."],
        ["Welches Röhrchen kommt vor EDTA?", ["Fluorid", "Citrat", "Keines, EDTA ist immer zuerst"], 1, "Reihenfolge: Blutkultur, Citrat, Serum, Heparin, EDTA, Fluorid."],
        ["Die Person hat am linken Arm einen Dialyse-Shunt. Wo entnimmst du?", ["Am linken Arm, dort sind die Venen gut sichtbar", "Am rechten Arm", "Direkt aus dem Shunt"], 1, "Der Shuntarm wird nie punktiert und nie gestaut."],
        ["Während der Entnahme wird die Person blass und sagt, ihr sei schwindlig. Was tust du?", ["Schnell fertig machen, es dauert nur noch kurz", "Abbrechen, flach lagern, Beine hoch", "Ein Glas Wasser holen und weitermachen"], 1, "Drohende Ohnmacht: Sicherheit vor Probe."]
      ],
      HF: [
        ["Das Labor meldet ein Kalium von 6,4 mmol/l bei einer klinisch unauffälligen Person. Woran denkst du zuerst?", ["Sofort eine kaliumsenkende Therapie beginnen", "Präanalytik prüfen und ärztlich melden", "Ignorieren, die Person ist ja unauffällig"], 1, "Kritischer Wert immer melden, aber Präanalytik mitdenken."],
        ["Warum muss ein Citrat-Röhrchen genau bis zur Markierung gefüllt sein?", ["Wegen des Mischverhältnisses", "Damit das Röhrchen nicht ausläuft", "Damit das Labor die Menge sieht"], 0, "Unterfüllung führt zu falschen Gerinnungswerten."],
        ["Gerinnung soll mit Butterfly als einziges Röhrchen entnommen werden. Was beachtest du?", ["Nichts Besonderes beachten", "Zuerst ein Leerröhrchen füllen", "Das Röhrchen nur halb füllen"], 1, "Die Luft im Schlauch würde sonst das Citrat-Röhrchen unterfüllen."],
        ["Eine FaGe hat zweimal erfolglos punktiert. Was ist richtig?", ["Sie soll es ein drittes Mal an einer anderen Stelle versuchen", "Fachperson beiziehen, mit der Person abklären", "Die Blutentnahme ohne Rücksprache streichen"], 1, "Nach zwei Fehlversuchen wechselt die Person, die sticht."],
        ["Was gehört bei der Entnahme aus einem ZVK dazu?", ["Das erste Blut direkt für das Labor verwenden", "Infusion pausieren, Verwurf verwerfen, spülen", "Ohne Pause entnehmen, die Infusion stört nicht"], 1, "Sonst wird die Probe mit Infusionslösung verdünnt."]
      ]
    },
    transfer: "Schau dir auf deiner Station an, welches Entnahmesystem ihr nutzt und welche Farben die Röhrchen haben. Schreib dir die Reihenfolge auf und üb sie bei der nächsten Entnahme laut.",
    src: "Bildungsplan FaGe EFZ (OdASanté), Handlungskompetenz D.2; CLSI GP41 Collection of Diagnostic Venous Blood Specimens; Herstellerangaben Sarstedt und BD"
  },
  {
    id: "bls-aed", topic: "Notfälle", levels: ["AGS","FaGe","HF"], min: 10,
    title: "BLS-AED: Reanimation nach SRC",
    teaser: "Kreislaufstillstand erkennen, alarmieren, drücken, defibrillieren: der Ablauf nach dem Swiss Resuscitation Council.",
    lead: "Bei einem Kreislaufstillstand zählt jede Minute. Ohne Herzdruckmassage sinkt die Überlebenschance mit jeder Minute deutlich. Der BLS-AED-Ablauf des Swiss Resuscitation Council (SRC) gibt allen Helfenden die gleichen klaren Schritte vor, im Spital wie auf der Strasse.",
    theory: [
      { h: "Wichtig: Dieses Nugget ersetzt keinen Kurs", warn: true,
        p: ["Reanimieren lernt man mit den Händen. Besuche einen anerkannten BLS-AED-SRC-Kurs und wiederhole ihn regelmässig, so wie es dein Betrieb vorschreibt. Die Guidelines wurden 2025 aktualisiert. Massgebend sind die aktuellen Vorgaben des SRC und die Notfallregeln deines Betriebs."] },
      { h: "Der Ablauf auf einen Blick", fig: "blsablauf", figcap: "BLS-AED-Ablauf vereinfacht. Im Spital alarmierst du intern nach Betriebsregel, ausserhalb die 144.",
        list: ["Sicherheit: Ist die Umgebung für dich sicher?", "Ansprechen und an den Schultern berühren: Reagiert die Person?", "Hilfe rufen: Andere herbeirufen, alarmieren lassen und einen AED holen lassen", "Atmung prüfen: Kopf überstrecken, höchstens 10 Sekunden schauen, hören, fühlen", "Keine normale Atmung: sofort mit der Herzdruckmassage beginnen", "AED einschalten, sobald er da ist, und den Anweisungen folgen"] },
      { h: "Schnappatmung ist keine Atmung",
        p: ["In den ersten Minuten nach einem Kreislaufstillstand zeigen viele Menschen eine Schnappatmung: seltene, unregelmässige, schnappende Atemzüge. Sie wird oft mit normaler Atmung verwechselt und verzögert so die Reanimation. Auch ein kurzer Krampfanfall kann am Anfang eines Kreislaufstillstands stehen.",
            "Die Regel ist einfach: Reagiert die Person nicht und atmet sie nicht normal, beginnst du mit der Herzdruckmassage. Ein Puls wird von Laien nicht gesucht."] },
      { h: "Gute Herzdruckmassage", fig: "herzdruck", figcap: "Die Hände liegen in der Mitte des Brustkorbs. Die Unterlage ist fest.",
        table: { head: ["Was", "Wie"], rows: [
          ["Druckpunkt", "Mitte des Brustkorbs, untere Hälfte des Brustbeins"],
          ["Tiefe", "5 bis 6 cm bei Erwachsenen"],
          ["Frequenz", "100 bis 120 pro Minute"],
          ["Entlastung", "Brustkorb nach jeder Kompression ganz entlasten, Hände bleiben auf der Brust"],
          ["Verhältnis", "30 Kompressionen, dann 2 Beatmungen. Ohne Beatmung: durchgehend drücken"],
          ["Unterlage", "Fest. Im Bett: Reanimationsbrett oder CPR-Funktion des Betts, Person nicht auf den Boden ziehen, sondern kräftiger drücken"],
          ["Pausen", "So kurz wie möglich, auch für den AED höchstens wenige Sekunden"],
          ["Wechsel", "Alle 2 Minuten die drückende Person wechseln, weil die Qualität sonst unbemerkt nachlässt"] ] } },
      { h: "Der AED",
        list: ["Einschalten, dann sagt dir das Gerät, was zu tun ist", "Brustkorb freimachen, bei Bedarf rasieren oder abtrocknen", "Elektroden nach Bild auf dem Gerät: eine rechts unter dem Schlüsselbein, eine links seitlich unter der Achsel. Nicht auf das Brustgewebe kleben", "Während der Analyse und beim Schock: niemand berührt die Person", "Nach dem Schock sofort wieder drücken, ohne Pulskontrolle", "Elektroden kleben lassen und Gerät eingeschaltet lassen, bis das Rettungsteam übernimmt"],
        after: "Einen AED kann jede Person bedienen, auch ohne Ausbildung. Der AED gibt nur einen Schock, wenn er einen schockbaren Rhythmus erkennt." },
      { h: "Im Spital und in der Klinik",
        list: ["Reanimationsstatus kennen: Ist eine Reanimation gewünscht? Er steht in der Dokumentation, z. B. «REA ja» oder «REA nein»", "Internen Notfallalarm nach Betriebsregel auslösen, nicht nur die 144", "Notfallwagen, AED oder Defibrillator, Absaugung und Beatmungsbeutel holen lassen", "Zeit des Ereignisses notieren, eine Person dokumentiert", "Übergabe an das Notfallteam strukturiert, z. B. mit SBAR"],
        after: "Bei Kindern gelten angepasste Abläufe, zum Beispiel 5 Initialbeatmungen. Wer nicht in Kinderreanimation geschult ist, reanimiert wie bei Erwachsenen mit 30:2. Das ist besser als nichts zu tun." }
    ],
    points: ["Keine Reaktion und keine normale Atmung: Herzdruckmassage starten", "Alarmieren: im Betrieb nach Notfallregel, sonst 144, und AED holen lassen", "Mitte der Brust, 5 bis 6 cm tief, 100 bis 120 pro Minute", "30:2 oder durchgehend drücken, Pausen kurz halten", "AED sofort einsetzen, beim Schock niemand berührt die Person"],
    merke: "Du kannst bei einer Reanimation nichts falsch machen, ausser nichts zu tun.",
    facts: ["In der Schweiz wurden 2024 über 7500 Kreislaufstillstände ausserhalb von Spitälern registriert.", "Wird innerhalb der ersten 3 bis 5 Minuten defibrilliert, überleben deutlich mehr Menschen als bei späterer Defibrillation.", "Über Apps wie Momentum oder First Responder Netzwerke werden in vielen Kantonen ausgebildete Ersthelfende in der Nähe automatisch alarmiert."],
    comp: {
      AGS: { do: ["Kreislaufstillstand erkennen: keine Reaktion, keine normale Atmung", "Hilfe rufen und Notfallalarm nach Betriebsregel auslösen", "Herzdruckmassage beginnen und AED anwenden", "Material holen und das Team unterstützen"], no: ["Den Reanimationsstatus selbst entscheiden", "Warten, bis eine Fachperson da ist, bevor du mit der Herzdruckmassage beginnst"] },
      FaGe: { do: ["BLS-AED korrekt durchführen, Helferwechsel organisieren", "Notfallwagen, Beatmungsbeutel und Absaugung bereitstellen", "Reanimationsstatus in der Dokumentation prüfen oder prüfen lassen", "Zeiten und Massnahmen dokumentieren"], no: ["Medikamente in der Reanimation ohne ärztliche Anordnung geben", "Erweiterte Massnahmen wie Intubation durchführen"] },
      HF: { do: ["Reanimation bis zum Eintreffen des Notfallteams koordinieren", "Reanimationsstatus und Patientenverfügung kennen und einbeziehen", "Strukturierte Übergabe an das Notfallteam, z. B. mit SBAR", "Nachbesprechung (Debriefing) anregen und Angehörige begleiten"], no: ["Als Studierende HF: Aufgaben nach Ausbildungsstand, im Notfall zählt BLS für alle"] }
    },
    quiz: {
      AGS: [
        ["Eine Bewohnerin reagiert nicht und atmet nicht normal. Was ist richtig?", ["Zuerst die Pflegefachperson suchen und abwarten", "Hilfe rufen und mit Herzdruckmassage beginnen", "Die Person in die Seitenlage bringen und beobachten"], 1, "Keine Reaktion und keine normale Atmung: sofort drücken."],
        ["Wo drückst du?", ["Auf den Oberbauch unter den Rippen", "In der Mitte des Brustkorbs", "Links neben dem Brustbein über dem Herzen"], 1, "Untere Hälfte des Brustbeins, Mitte der Brust."],
        ["Wie schnell drückst du?", ["40 bis 60 pro Minute", "100 bis 120 pro Minute", "So schnell wie möglich"], 1, "Etwa im Takt von «Stayin' Alive»."],
        ["Der AED sagt: «Schock empfohlen». Was tust du?", ["Die Person gut festhalten, damit sie nicht zuckt", "Niemand berührt die Person, Schock, weiterdrücken", "Den AED ausschalten und nochmals neu starten"], 1, "Beim Schock darf niemand die Person berühren."],
        ["Die Person macht seltene, schnappende Atemzüge. Was bedeutet das?", ["Sie atmet normal, nur etwas langsam", "Schnappatmung, keine normale Atmung", "Sie schläft tief und braucht Ruhe"], 1, "Schnappatmung ist ein Zeichen des Kreislaufstillstands."]
      ],
      FaGe: [
        ["Wie tief drückst du bei Erwachsenen?", ["2 bis 3 cm", "5 bis 6 cm", "8 bis 10 cm"], 1, "5 bis 6 cm bei 100 bis 120 pro Minute."],
        ["Die Person liegt im weichen Spitalbett. Was ist richtig?", ["Die Person zuerst auf den Boden ziehen", "Reanimationsbrett oder CPR-Funktion nutzen", "Weiterdrücken, die Matratze spielt keine Rolle"], 1, "Feste Unterlage, aber keine Zeit mit Umlagern verlieren."],
        ["Wann wechselt die drückende Person?", ["Wenn sie nicht mehr kann", "Etwa alle 2 Minuten", "Nie"], 1, "Die Qualität lässt unbemerkt nach."],
        ["Wo klebst du die AED-Elektroden bei Erwachsenen?", ["Beide Elektroden nebeneinander auf das Brustbein", "Rechts unter dem Schlüsselbein und links seitlich", "Eine auf den Bauch, eine auf den Rücken"], 1, "Nach Bild auf dem Gerät, nicht auf das Brustgewebe."],
        ["Was tust du direkt nach dem Schock?", ["Zuerst den Puls fühlen", "Sofort wieder drücken", "Die Elektroden entfernen"], 1, "2 Minuten drücken, dann analysiert der AED erneut."]
      ],
      HF: [
        ["Du findest einen Patienten leblos. In der Dokumentation steht «REA nein». Was ist richtig?", ["Trotzdem reanimieren, das Leben geht immer vor", "Keine Reanimation, Arzt informieren, würdevoll begleiten", "Nur den AED anschliessen und abwarten"], 1, "Der dokumentierte Wille wird respektiert."],
        ["Was ist bei Unklarheit über den Reanimationsstatus richtig?", ["Abwarten, bis der Status geklärt ist", "Mit der Reanimation beginnen und parallel klären", "Nicht reanimieren, wenn nichts dokumentiert ist"], 1, "Im Zweifel für das Leben."],
        ["Welche Aufgabe übernimmst du als Pflegefachperson, bis das Notfallteam eintrifft?", ["Nur selbst drücken, bis das Team eintrifft", "Rollen verteilen, Wechsel und Dokumentation sichern", "Die Angehörigen anrufen und informieren"], 1, "Koordination verbessert die Qualität."],
        ["Bei einem Kind reanimiert eine FaGe ohne Kinderschulung mit 30:2. Wie beurteilst du das?", ["Falsch, sie soll sofort aufhören und warten", "Akzeptabel, du übernimmst mit dem Kinderablauf", "Sie soll nur noch beatmen und nicht mehr drücken"], 1, "Nicht geschulte Helfende reanimieren wie bei Erwachsenen."],
        ["Warum ist eine Nachbesprechung nach einer Reanimation sinnvoll?", ["Schuldige für den Verlauf finden", "Abläufe verbessern und das Team entlasten", "Sie ist nicht sinnvoll, man soll weiterarbeiten"], 1, "Debriefing ist Lernen und Psychohygiene."]
      ]
    },
    transfer: "Finde heraus, wo auf deiner Station der nächste AED und der Notfallwagen stehen, wie die interne Notfallnummer lautet und wann dein nächster BLS-AED-SRC-Kurs ist.",
    src: "Swiss Resuscitation Council (SRC), BLS-AED-SRC Algorithmus und Kursrichtlinien 2025; European Resuscitation Council Guidelines 2025, Adult Basic Life Support; SIRMED Reanimation 2025"
  },
  {
    id: "abcde", topic: "Notfälle", levels: ["FaGe","HF"], min: 10,
    title: "ABCDE: Notfälle systematisch einschätzen",
    teaser: "Atemnot, Blutung, Schock oder Bewusstseinsveränderung: mit dem ABCDE-Schema schnell erkennen, was zuerst bedrohlich ist.",
    lead: "Im Notfall ist nicht die Diagnose das Wichtigste, sondern die Frage: Was bringt die Person zuerst in Lebensgefahr? Das ABCDE-Schema gibt dir eine feste Reihenfolge. Du prüfst Schritt für Schritt, behandelst sofort, was du findest, und beginnst dann wieder von vorne.",
    theory: [
      { h: "Das Prinzip",
        list: ["Ersteindruck in wenigen Sekunden: Reagiert die Person? Atmet sie? Wie sieht sie aus?", "Früh Hilfe holen: Fachperson, Ärztin oder Arzt, internes Notfallteam nach Betriebsregel", "Von A nach E vorgehen. Ein Problem sofort behandeln, bevor du zum nächsten Buchstaben gehst", "Nach jeder Massnahme und bei jeder Veränderung wieder bei A beginnen", "Ergebnisse strukturiert weitergeben, zum Beispiel mit SBAR"] },
      { h: "A bis E im Detail",
        table: { head: ["Schritt", "Du prüfst", "Mögliche Sofortmassnahmen"], rows: [
          ["A: Atemweg (Airway)", "Spricht die Person? Geräusche wie Gurgeln, Schnarchen, Pfeifen? Fremdkörper, Erbrochenes?", "Kopf überstrecken, Seitenlage, Absaugen nach Kompetenz, Fremdkörpermanöver"],
          ["B: Atmung (Breathing)", "Atemfrequenz, Atemtiefe, Atemhilfsmuskulatur, Sauerstoffsättigung, Hautfarbe", "Oberkörper hoch, Sauerstoff nach Verordnung oder Notfallstandard, Lippenbremse"],
          ["C: Kreislauf (Circulation)", "Puls, Blutdruck, Rekapillarisierungszeit, Hautfarbe und Temperatur, Blutung, Ausscheidung", "Blutung stoppen, flach lagern, Beine hoch bei Schockzeichen, Zugang vorbereiten"],
          ["D: Neurologie (Disability)", "Bewusstsein nach AVPU, Pupillen, Blutzucker, Zeichen eines Schlaganfalls (BE FAST)", "Blutzucker messen, bei Hypoglykämie handeln nach Standard, Seitenlage"],
          ["E: Ganzkörper (Exposure)", "Haut, Wunden, Schwellungen, Ödeme, Temperatur, Schmerz, Drainagen, Ausscheidungen", "Wärmeerhalt, Schmerz einschätzen, Befunde dokumentieren"] ] } },
      { h: "Hilfsmittel für die Einschätzung",
        table: { head: ["Instrument", "So geht es"], rows: [
          ["AVPU", "A = wach (alert), V = reagiert auf Ansprache (voice), P = reagiert nur auf Schmerz (pain), U = reagiert nicht (unresponsive). Ab P ist es ein Notfall"],
          ["Rekapillarisierungszeit", "Fingernagel 5 Sekunden drücken, loslassen: Die Farbe kehrt normalerweise in weniger als 2 Sekunden zurück"],
          ["Schockindex", "Puls geteilt durch den systolischen Blutdruck. Über 1 ist ein Warnzeichen für einen Schock, zum Beispiel Puls 120 bei 100 mmHg"],
          ["BE FAST", "Balance, Eyes (Sehen), Face (Gesicht), Arms (Arme), Speech (Sprache), Time (Zeit notieren). Siehe Nugget Schlaganfall"] ] } },
      { h: "Typische Situationen",
        list: ["Atemnot: B steht im Vordergrund. Denk aber auch an A (Verschlucken) und C (Herzinsuffizienz, Lungenembolie)", "Akute Blutung: C. Achte auf Schockzeichen wie schnellen Puls, blasse kalte Haut und Unruhe, bevor der Blutdruck fällt", "Plötzliche Verwirrtheit: D. Immer Blutzucker messen. Bedenke auch B (zu wenig Sauerstoff) und E (Fieber, Infekt)", "Sturz: E zeigt dir Verletzungen. Bei Blutverdünnern und Kopfverletzung gilt: engmaschig D überwachen"] },
      { h: "Achtung: Der Blutdruck fällt spät", warn: true,
        p: ["Der Körper hält den Blutdruck lange stabil, indem das Herz schneller schlägt und sich die Gefässe verengen. Ein normaler Blutdruck schliesst einen Schock deshalb nicht aus. Ein steigender Puls, eine schnelle Atmung, kalte Haut und Unruhe sind frühe Warnzeichen. Ältere Menschen und Personen mit Betablockern zeigen oft keinen schnellen Puls."] }
    ],
    points: ["Früh Hilfe holen", "A Atemweg, B Atmung, C Kreislauf, D Neurologie, E Ganzkörper", "Probleme sofort behandeln, dann weiter", "Nach jeder Massnahme wieder bei A beginnen", "Schockindex über 1 und steigender Puls sind Warnzeichen"],
    merke: "Treat first what kills first: Behandle zuerst, was zuerst gefährlich wird.",
    facts: ["Das ABCDE-Schema wird weltweit in der Notfallmedizin genutzt, von Rettungsdiensten bis zu Intensivstationen.", "Eine erhöhte Atemfrequenz ist eines der frühesten Warnzeichen für eine Verschlechterung und wird trotzdem oft nicht gemessen.", "Viele Notfälle im Spital kündigen sich Stunden vorher durch veränderte Vitalzeichen an."],
    comp: {
      FaGe: { do: ["Eine Notfallsituation nach ABCDE strukturiert einschätzen", "Vitalzeichen inklusive Sauerstoffsättigung und Blutzucker erheben", "Sofortmassnahmen einleiten: Lagerung, Blutung stoppen, Absaugen nach Betriebsregel", "Sauerstoff nach ärztlicher Verordnung oder Notfallstandard verabreichen", "Die Fachperson und das Notfallteam früh beiziehen und mit SBAR informieren"], no: ["Eine medizinische Diagnose stellen", "Medikamente ohne Verordnung geben", "Notfallmedikamente intravenös verabreichen"] },
      HF: { do: ["Befunde nach ABCDE interpretieren und priorisieren", "Notfallteam oder ärztlichen Dienst aufbieten und Massnahmen nach Notfallstandard einleiten", "Verschlechterungen früh erkennen und Überwachung festlegen", "Das Team bis zum Eintreffen des Notfallteams koordinieren", "Nachbesprechung anregen"], no: ["Als Studierende HF: Aufgaben nach Ausbildungsstand und unter Aufsicht"] }
    },
    quiz: {
      FaGe: [
        ["Wofür steht das C im ABCDE-Schema?", ["Coma, das Bewusstsein", "Circulation, Kreislauf", "Check, die Kontrolle"], 1, "A Atemweg, B Atmung, C Kreislauf, D Neurologie, E Ganzkörper."],
        ["Du findest bei B eine Sättigung von 86 % und starke Atemnot. Was tust du?", ["Zuerst D und E vollständig prüfen, dann gezielt handeln", "Sofort handeln: Oberkörper hoch, Hilfe, Sauerstoff nach Verordnung", "Den Wert dokumentieren und in 15 Minuten nachmessen"], 1, "Probleme werden sofort behandelt, bevor du weitergehst."],
        ["Ein Patient hat Puls 120 und einen Blutdruck von 100/60 mmHg. Wie hoch ist der Schockindex?", ["0,8", "1,2", "2,0"], 1, "120 geteilt durch 100 ergibt 1,2. Über 1 ist ein Warnzeichen."],
        ["Eine Patientin ist plötzlich verwirrt. Was gehört bei D immer dazu?", ["Blutzucker messen", "Gewicht messen", "Nichts, Verwirrtheit ist im Alter normal"], 0, "Unterzucker ist eine häufige und rasch behandelbare Ursache."],
        ["Was bedeutet «P» im AVPU-Schema?", ["Reagiert nur auf Schmerzreiz", "Ist wach und orientiert", "Puls ist tastbar"], 0, "Ab P ist das Bewusstsein deutlich eingeschränkt: Notfall."]
      ],
      HF: [
        ["Ein älterer Patient mit Betablocker blutet nach einer Operation nach. Puls 78, Blutdruck 105/60, Haut kalt und blass, er ist unruhig. Wie beurteilst du die Lage?", ["Puls normal, also liegt sicher kein Schock vor", "Möglicher Schock, Betablocker maskieren den Puls", "Unruhe ist nach Operationen normal und harmlos"], 1, "Der Puls kann bei Betablockern trotz Schock normal bleiben."],
        ["Warum beginnst du nach einer Massnahme wieder bei A?", ["Aus Gewohnheit, das Schema verlangt es", "Der Zustand kann sich verändert haben", "Das ist nicht nötig, wenn A stabil war"], 1, "Re-Evaluation ist Teil des Schemas."],
        ["Welche Veränderung kündigt eine Verschlechterung oft am frühesten an?", ["Steigende Atemfrequenz", "Sinkendes Gewicht", "Veränderte Pupillengrösse bei allen Patienten"], 0, "Die Atemfrequenz reagiert früh und wird oft zu wenig gemessen."],
        ["Eine FaGe meldet dir: «Frau K. geht es nicht gut.» Wie leitest du sie an?", ["«Ich komme später, sobald ich Zeit habe.»", "«Was siehst du bei A bis E?» und du gehst hin", "«Ruf bitte direkt den Arzt an.»"], 1, "Strukturierte Fragen helfen, und ein ungutes Gefühl wird ernst genommen."],
        ["Welche Meldung an die Ärztin ist am besten?", ["«Kommen Sie schnell, es ist wirklich schlimm.»", "SBAR mit ABCDE-Befunden und klarer Bitte", "Alle Vitalzeichen der letzten zwei Tage vorlesen"], 1, "SBAR macht die Meldung kurz, vollständig und handlungsorientiert."]
      ]
    },
    transfer: "Geh bei der nächsten Person, die dir «nicht gut» vorkommt, das ABCDE-Schema innerlich durch und notiere deine Befunde. Besprich sie danach mit deiner Berufsbildnerin oder deinem Berufsbildner.",
    src: "Resuscitation Council UK, The ABCDE Approach; European Resuscitation Council Guidelines 2025; Thim T. et al.: Initial assessment and treatment with the ABCDE approach, International Journal of General Medicine (2012); Stiftung Patientensicherheit Schweiz"
  },
  {
    id: "notfall-erkennen", topic: "Notfälle", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Notfall erkennen und Hilfe holen",
    teaser: "Woran du merkst, dass etwas nicht stimmt, wen du wie alarmierst und was du tust, bis Hilfe da ist.",
    lead: "Ein Notfall kommt selten mit Ankündigung. Oft bist du als Lernende oder Lernender die erste Person im Zimmer. Du musst nicht alles wissen und nicht alles können. Deine wichtigste Aufgabe ist: die Veränderung bemerken, sofort Hilfe holen und bei der Person bleiben.",
    theory: [
      { h: "Schauen, denken, handeln", fig: "notfallablauf", figcap: "Die drei Schritte der Ersten Hilfe. Auch erfahrene Fachpersonen gehen so vor.",
        list: ["Schauen: Was ist passiert? Gibt es eine Gefahr für dich oder andere?", "Denken: Ist das ein Notfall? Wen brauche ich jetzt?", "Handeln: Hilfe rufen, bei der Person bleiben, das Nötigste tun"] },
      { h: "Alarmzeichen, die du kennen musst",
        table: { head: ["Bereich", "Darauf achtest du"], rows: [
          ["Bewusstsein", "Reagiert nicht oder kaum, ist plötzlich verwirrt, schläfrig oder unruhig"],
          ["Atmung", "Atemnot, sehr schnelle oder laute Atmung, blaue Lippen, spricht nur in kurzen Worten"],
          ["Kreislauf", "Sehr blass oder grau, kalter Schweiss, Schwindel, Ohnmacht"],
          ["Blutung", "Blut, das nicht aufhört, Blut im Erbrochenen, im Stuhl oder im Urin"],
          ["Schmerz", "Plötzliche starke Schmerzen, besonders in der Brust, im Bauch oder im Kopf"],
          ["Nerven", "Hängender Mundwinkel, Arm oder Bein schwach, Sprache plötzlich verändert"] ] },
        after: "Dein Gefühl zählt: Wenn dir eine Person «anders als sonst» vorkommt, sag es sofort. Lieber einmal zu viel melden als einmal zu wenig." },
      { h: "Richtig alarmieren",
        list: ["Im Betrieb: Glocke oder Notfallknopf drücken, laut rufen, interne Notfallnummer nach Betriebsregel", "Ausserhalb oder wenn niemand kommt: 144 (Sanität)", "Kurz und klar melden: Wer ruft an? Wo genau? Was ist passiert? Wie geht es der Person jetzt?", "Nicht als Erste auflegen: Die Notrufzentrale führt das Gespräch"] },
      { h: "Bis Hilfe kommt",
        list: ["Bei der Person bleiben und mit ruhiger Stimme sprechen", "Nichts zu essen oder zu trinken geben", "Lagern, wie es der Person am wohlsten ist, ausser die Fachperson sagt etwas anderes", "Beobachten: Bewusstsein, Atmung, Hautfarbe. Veränderungen sofort weitergeben", "Material bringen, Weg frei machen, andere Personen aus dem Zimmer begleiten"] },
      { h: "Nach dem Notfall",
        p: ["Schreibe nach Auftrag auf, was du beobachtet und getan hast, mit Uhrzeit. Notfälle können belasten, auch wenn alles gut ausgeht. Sprich mit deiner Berufsbildnerin oder deinem Berufsbildner darüber. Eine Nachbesprechung im Team hilft allen, beim nächsten Mal sicherer zu sein."] }
    ],
    points: ["Schauen, denken, handeln", "Veränderung bemerkt: sofort Hilfe holen", "Wer, wo, was, wie geht es jetzt", "Bei der Person bleiben, nichts essen oder trinken", "Beobachten und Veränderungen weitergeben"],
    merke: "Du musst einen Notfall nicht allein lösen. Du musst ihn bemerken und sofort Hilfe holen.",
    facts: ["In der Schweiz erreichst du die Sanität über 144, die Polizei über 117, die Feuerwehr über 118 und Tox Info Suisse über 145.", "Die Notrufnummer 112 funktioniert in ganz Europa, auch in der Schweiz.", "Die Notrufzentrale kann dich am Telefon Schritt für Schritt anleiten, zum Beispiel bei der Herzdruckmassage."],
    comp: {
      AGS: { do: ["Alarmzeichen erkennen und sofort melden", "Hilfe holen nach Betriebsregel oder über 144", "Bei der Person bleiben, beruhigen und beobachten", "Erste Hilfe leisten, so wie du sie gelernt hast", "Material bringen und das Team unterstützen", "Beobachtungen nach Auftrag dokumentieren"], no: ["Medikamente geben", "Allein entscheiden, dass «es schon nicht so schlimm ist»", "Die Person allein lassen, um selbst Material zu holen, wenn du jemanden rufen kannst"] },
      FaGe: { do: ["Veränderungen früh erkennen, einordnen und sofort Hilfe holen", "Alarmieren nach Betriebsregel oder über 144 und das Notfallteam einweisen", "Bis Hilfe kommt: bei der Person bleiben, Vitalzeichen erheben, Sofortmassnahmen nach Standard", "Mit SBAR informieren: Situation, Hintergrund, Beurteilung, Empfehlung", "Beobachtungen und Massnahmen mit Uhrzeit dokumentieren", "Lernende anleiten und nach dem Notfall zur Nachbesprechung anregen"], no: ["Eine medizinische Diagnose stellen", "Medikamente ohne ärztliche Verordnung geben", "Allein entscheiden, dass «es schon nicht so schlimm ist»"] },
      HF: { do: ["Die Situation einschätzen, priorisieren und die nötige Hilfe gezielt aufbieten", "Das Team bis zum Eintreffen des Notfallteams koordinieren und Aufgaben verteilen", "Verschlechterungen früh erkennen und die Überwachung planen", "Die Übergabe an das Notfallteam strukturiert mit SBAR machen", "Nachbesprechung anregen und Belastung im Team ansprechen"], no: ["Als Studierende HF: Entscheide und Massnahmen nach Ausbildungsstand mit der diplomierten Fachperson absprechen"] }
    },
    quiz: {
      AGS: [
        ["Ein Bewohner wirkt plötzlich sehr verwirrt und blass. Was tust du?", ["Abwarten, ob es von selbst besser wird", "Sofort informieren und bei ihm bleiben", "Ihm ein Glas Wasser geben und weitergehen"], 1, "Plötzliche Veränderungen sind Alarmzeichen."],
        ["Welche Nummer wählst du in der Schweiz für die Sanität?", ["117", "144", "118"], 1, "144 ist die Sanität. Im Betrieb gilt zuerst die interne Notfallregel."],
        ["Was gehört in eine Notfallmeldung?", ["Nur der Name und das Alter der Person", "Wer, wo, was passiert ist, wie es jetzt geht", "Die ganze Krankengeschichte und alle Medikamente"], 1, "Kurz und klar."],
        ["Bis Hilfe kommt, möchte die Person etwas trinken. Was ist richtig?", ["Ein grosses Glas Wasser, das beruhigt", "Nichts geben und ruhig erklären warum", "Einen Kaffee, damit sie wach bleibt"], 1, "Vielleicht braucht sie eine Untersuchung oder Operation, oder sie kann sich verschlucken."],
        ["Du hast ein komisches Gefühl bei einer Bewohnerin, kannst es aber nicht genau erklären. Was tust du?", ["Nichts sagen, ich bin mir nicht sicher", "Es der Fachperson sagen und beschreiben", "Bis zum Schichtwechsel warten und beobachten"], 1, "Lieber einmal zu viel melden."]
      ],
      FaGe: [
        ["Du findest eine Bewohnerin blass, kaltschweissig und schwindlig. Was tust du zuerst?", ["Alle Vitalzeichen messen und erst danach Hilfe holen", "Hilfe holen, bei ihr bleiben und dann die Vitalzeichen erheben", "Sie kurz allein lassen und die Ärztin suchen"], 1, "Hilfe zuerst, die Person bleibt nicht allein. Dann beobachtest du strukturiert."],
        ["Du informierst die Ärztin telefonisch über eine Verschlechterung. Wie gehst du vor?", ["Zuerst ausführlich den Hintergrund erzählen", "SBAR: Situation, Hintergrund, Beurteilung, Empfehlung", "Nur sagen, dass es dringend ist"], 1, "SBAR macht die Meldung kurz, vollständig und handlungsorientiert."],
        ["Eine Person mit plötzlicher Verschlechterung hat Durst. Was gilt?", ["Kleine Schlucke Wasser sind unproblematisch", "Nichts geben, bis es ärztlich geklärt ist", "Ein süsses Getränk geben"], 1, "Es kann eine Untersuchung oder Operation nötig sein, oder die Person kann sich verschlucken."],
        ["Wann wählst du direkt 144?", ["Immer zuerst, noch vor dem internen Alarm", "Ausserhalb des Betriebs oder wenn intern niemand kommt", "Nur nach Rücksprache mit der Leitung"], 1, "Im Betrieb gilt zuerst die interne Notfallregel."],
        ["Eine Lernende war beim Notfall dabei und ist sehr aufgewühlt. Was tust du?", ["Nichts, das gehört zum Beruf", "Sie ansprechen, Raum zum Reden geben und eine Nachbesprechung anregen", "Sie sofort nach Hause schicken"], 1, "Notfälle können belasten, auch wenn alles gut ausgeht."]
      ],
      HF: [
        ["Mehrere Personen stehen im Zimmer, niemand führt. Was tust du?", ["Alle Massnahmen selbst übernehmen", "Aufgaben klar verteilen: alarmieren, Material holen, bei der Person bleiben, dokumentieren", "Abwarten, bis das Notfallteam übernimmt"], 1, "Klare Aufgaben verhindern Doppelspurigkeit und Lücken."],
        ["Eine Patientin wirkt «anders als sonst», die Vitalzeichen sind noch im Normbereich. Wie beurteilst du das?", ["Normale Werte schliessen eine Verschlechterung aus", "Das Gefühl ernst nehmen, engmaschig überwachen und die Fachperson informieren", "Warten, bis ein Wert abweicht"], 1, "Das Gefühl erkennt Veränderungen oft früher als einzelne Werte."],
        ["Was gehört in die Empfehlung (R) deiner SBAR-Meldung?", ["Eine konkrete Bitte, zum Beispiel eine sofortige ärztliche Beurteilung", "Die ganze Krankengeschichte", "Eine Diagnose"], 0, "Die Empfehlung sagt klar, was du von der Person am Telefon brauchst."],
        ["Eine Kollegin ruft: «Frau M. reagiert nicht!» Was prüfst du zuerst?", ["Den Blutdruck", "Reagiert sie? Atmet sie normal?", "Zuerst die Angehörigen informieren"], 1, "Diese zwei Fragen bestimmen den weiteren Weg."],
        ["Wozu dient die Nachbesprechung nach einem Notfall?", ["Um Schuldige zu finden", "Um Abläufe zu lernen, Belastung aufzufangen und Verbesserungen abzuleiten", "Nur zur Dokumentation"], 1, "Eine Nachbesprechung macht das Team beim nächsten Mal sicherer."]
      ]
    },
    transfer: "Finde heraus, wie bei dir im Betrieb ein Notfall alarmiert wird: Welche Nummer, welcher Knopf, wo steht der Notfallwagen? Schreib es dir auf.",
    src: "Schweizerischer Samariterbund, Erste Hilfe; Interverband für Rettungswesen (IVR); Bildungsverordnung AGS EBA (SBFI)"
  },
  {
    id: "atemnot", topic: "Notfälle", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Atemnot (Dyspnoe)",
    teaser: "Atemnot erkennen, die Person richtig lagern und beruhigen und wissen, wann es sofort Hilfe braucht.",
    lead: "Atemnot ist für Betroffene eines der schlimmsten Gefühle überhaupt. Sie macht Angst, und Angst macht die Atmung noch schneller. Wenn du ruhig bleibst, richtig lagerst und sofort Hilfe holst, hilfst du der Person schon sehr.",
    theory: [
      { h: "So erkennst du Atemnot",
        list: ["Schnelle Atmung, mehr als etwa 20 Atemzüge pro Minute", "Die Person sitzt aufrecht und will sich nicht hinlegen", "Schultern und Hals arbeiten mit, die Nasenflügel bewegen sich", "Geräusche beim Atmen: Pfeifen, Brodeln, Rasseln", "Spricht nur in kurzen Sätzen oder einzelnen Worten", "Blasse, graue oder bläuliche Lippen und Finger", "Unruhe, Angst, kalter Schweiss"] },
      { h: "Mögliche Ursachen",
        p: ["Atemnot hat viele Ursachen: eine Lungenkrankheit wie Asthma oder COPD, ein schwaches Herz (Herzinsuffizienz), eine Lungenentzündung, Verschlucken, ein Blutgerinnsel in der Lunge oder starke Angst. Die Ursache klärt die Fachperson. Deine Aufgabe ist, die Atemnot zu bemerken und richtig zu reagieren."] },
      { h: "Was du sofort tust", fig: "atemlagerung", figcap: "Lagerungen, die das Atmen erleichtern. Die Person wählt, was ihr am meisten hilft.",
        list: ["Sofort Hilfe holen, nicht weggehen: Glocke, rufen oder Telefon", "Oberkörper hoch lagern oder aufrecht hinsetzen, Arme abstützen (z. B. Kutschersitz)", "Nie flach hinlegen", "Enge Kleidung öffnen, für frische Luft sorgen", "Ruhig und langsam sprechen, langsam mitatmen", "Lippenbremse anleiten: durch die Nase ein, langsam durch locker aufeinanderliegende Lippen aus"] },
      { h: "Sauerstoff und Medikamente", warn: true,
        p: ["Sauerstoff ist ein Medikament. Ob jemand Sauerstoff bekommt und wie viel, entscheidet die Ärztin oder der Arzt. Du stellst Sauerstoff nicht selbst ein und änderst ihn nicht. Hast du eine Person mit Sauerstoff, prüfe nach Auftrag, ob der Schlauch nicht abgeknickt ist und die Brille richtig sitzt. Notfallsprays und andere Medikamente gibt die Fachperson."] },
      { h: "Weiter beobachten",
        list: ["Atemzüge pro Minute zählen, wenn die Fachperson dich darum bittet", "Hautfarbe, Bewusstsein, Unruhe", "Wird die Person schläfrig oder plötzlich ruhig, obwohl die Atemnot nicht besser ist, ist das ein Alarmzeichen: sofort melden"] }
    ],
    points: ["Atemnot erkennen: schnell, laut, kurze Sätze, blaue Lippen", "Sofort Hilfe holen und bei der Person bleiben", "Oberkörper hoch, Arme abstützen, nie flach lagern", "Ruhig bleiben, Lippenbremse anleiten", "Sauerstoff und Medikamente: nur die Fachperson"],
    merke: "Wer schlecht Luft bekommt, wird nie flach hingelegt.",
    facts: ["Eine gesunde erwachsene Person atmet in Ruhe etwa 12 bis 20 Mal pro Minute.", "Die Lippenbremse hält die kleinen Atemwege länger offen. So kann mehr verbrauchte Luft entweichen.", "Atemnot und Angst verstärken sich gegenseitig. Deine Ruhe überträgt sich auf die Person."],
    comp: {
      AGS: { do: ["Zeichen von Atemnot erkennen und sofort melden", "Hilfe holen und bei der Person bleiben", "Atemerleichternd lagern und beruhigen", "Lippenbremse anleiten", "Atmung zählen und beobachten nach Auftrag"], no: ["Sauerstoff einstellen oder verändern", "Medikamente oder Notfallsprays verabreichen", "Die Person flach lagern"] },
      FaGe: { do: ["Atemnot erkennen und einschätzen: Atemfrequenz, Sättigung, Hautfarbe, Atemhilfsmuskulatur", "Atemerleichternd lagern, Lippenbremse anleiten und beruhigen", "Sauerstoff nach ärztlicher Verordnung oder Notfallstandard verabreichen und die Sättigung überwachen", "Fachperson oder Notfallteam früh beiziehen und mit SBAR informieren", "Verlauf und Massnahmen dokumentieren"], no: ["Sauerstoff ohne Verordnung oder Notfallstandard verändern", "Medikamente ohne ärztliche Verordnung verabreichen", "Eine Diagnose zur Ursache stellen"] },
      HF: { do: ["Atemnot einschätzen, den Schweregrad beurteilen und mögliche Ursachen eingrenzen", "Massnahmen priorisieren und die Überwachung planen: Atemfrequenz, Sättigung, Bewusstsein", "Den ärztlichen Dienst früh mit SBAR beiziehen", "Verordnete Sauerstofftherapie überwachen und die Wirkung beurteilen", "Betroffene und Angehörige beruhigen und anleiten"], no: ["Als Studierende HF: Sauerstoff und Medikamente nur nach Verordnung und unter Aufsicht"] }
    },
    quiz: {
      AGS: [
        ["Eine Bewohnerin atmet schnell, spricht nur noch einzelne Worte und hat bläuliche Lippen. Was tust du zuerst?", ["Sie hinlegen, damit sie sich ausruhen kann", "Sofort Hilfe holen und sie aufrecht hinsetzen", "Fenster schliessen"], 1, "Atemnot ist ein Notfall. Oberkörper hoch."],
        ["Welche Lagerung hilft bei Atemnot?", ["Flach auf dem Rücken mit einem Kissen", "Oberkörper hoch, Arme abgestützt", "Kopf tief und Beine hoch lagern"], 1, "Aufrecht und abgestützt arbeitet die Atemmuskulatur leichter."],
        ["Wie geht die Lippenbremse?", ["Schnell durch den Mund ein- und ausatmen", "Nase ein, langsam durch lockere Lippen aus", "Tief einatmen und die Luft lange anhalten"], 1, "Das langsame Ausatmen hält die Atemwege offen."],
        ["Ein Bewohner mit Sauerstoff hat Atemnot. Darfst du den Sauerstoff höher stellen?", ["Ja, mehr Sauerstoff hilft immer", "Nein. Fachperson holen, Schlauch prüfen", "Ja, wenn er ausdrücklich darum bittet"], 1, "Sauerstoff ist ein Medikament und wird ärztlich verordnet."],
        ["Eine Person mit starker Atemnot wird plötzlich sehr ruhig und schläfrig. Was bedeutet das?", ["Ein gutes Zeichen, es geht ihr besser", "Ein gefährliches Alarmzeichen: sofort melden", "Sie ist erschöpft, ich lasse sie schlafen"], 1, "Erschöpfung oder zu viel Kohlendioxid machen schläfrig."]
      ],
      FaGe: [
        ["Ein Patient hat Atemnot und eine Sättigung von 87 %. Sauerstoff ist verordnet. Was tust du?", ["Oberkörper hoch, Hilfe holen, Sauerstoff nach Verordnung geben und die Sättigung überwachen", "Ihn flach lagern, damit er sich erholt", "In 30 Minuten nochmals messen"], 0, "Atemnot ist ein Notfall: lagern, Hilfe holen, verordneten Sauerstoff geben."],
        ["Warum passt du Sauerstoff nicht selbständig an?", ["Weil Sauerstoff ein Medikament ist, das bei manchen Lungenkrankheiten auch schaden kann", "Weil das Material teuer ist", "Weil Sauerstoff nie wirkt"], 0, "Sauerstoff wird ärztlich verordnet."],
        ["Welches Zeichen ist bei starker Atemnot besonders alarmierend?", ["Die Person wird plötzlich ruhig und schläfrig", "Die Person sitzt aufrecht", "Die Person hustet"], 0, "Das kann Erschöpfung oder zu viel Kohlendioxid bedeuten."],
        ["Warum hilft die Lippenbremse?", ["Sie hält die kleinen Atemwege beim Ausatmen länger offen", "Sie erhöht den Sauerstoffgehalt der Luft", "Sie senkt den Blutdruck"], 0, "So kann verbrauchte Luft besser entweichen."],
        ["Wie meldest du die Atemnot der Ärztin?", ["«Es geht ihm schlecht.»", "SBAR mit Atemfrequenz, Sättigung, Hautfarbe und klarer Bitte", "Erst nach 30 Minuten, wenn es nicht besser wird"], 1, "Messwerte und eine klare Bitte machen die Meldung wirksam."]
      ],
      HF: [
        ["Ein Patient mit Herzinsuffizienz hat nachts plötzlich Atemnot, brodelnde Atemgeräusche und ist unruhig. Woran denkst du?", ["An eine harmlose Erkältung", "An eine Lungenstauung durch das schwache Herz: Oberkörper hoch und sofort ärztlich melden", "An Angst, die von selbst vergeht"], 1, "Das ist ein Notfall, der rasch behandelt werden muss."],
        ["Warum ist die Atemfrequenz ein wichtiger Warnwert?", ["Sie ändert sich bei Verschlechterung oft früh", "Sie ist weniger aussagekräftig als die Temperatur", "Sie ändert sich nur bei Lungenkrankheiten"], 0, "Die Atemfrequenz wird oft zu wenig gemessen."],
        ["Eine Patientin mit Atemnot wird ruhiger, atmet nur noch 8 Mal pro Minute und ist schläfrig. Was bedeutet das?", ["Es geht ihr besser", "Gefahr durch Erschöpfung: sofort als Notfall melden", "Sie schläft sich gesund"], 1, "Eine sinkende Atemfrequenz mit Schläfrigkeit ist ein Alarmzeichen."],
        ["Was hilft bei der Angst, die Atemnot verstärkt?", ["Viele Fragen zur Vorgeschichte stellen", "Ruhige Präsenz, kurze klare Anweisungen, langsames Mitatmen", "Das Zimmer verlassen, damit sich die Person beruhigt"], 1, "Deine Ruhe überträgt sich auf die Person."],
        ["Als Studierende HF möchtest du den Sauerstoff erhöhen. Was gilt?", ["Selbständig erhöhen, es kann nicht schaden", "Nach Verordnung oder Notfallstandard und in Absprache mit der Fachperson", "Nie Sauerstoff verabreichen"], 1, "Sauerstoff ist ein Medikament."]
      ]
    },
    transfer: "Üb die Lippenbremse selbst, bis du sie einfach und ruhig erklären kannst. Frag auf deiner Station, wer Sauerstoff bekommt und was du dabei kontrollieren sollst.",
    src: "Lungenliga Schweiz, Atemtechniken; Schweizerischer Samariterbund, Erste Hilfe; Bildungsverordnung AGS EBA (SBFI)"
  },
  {
    id: "blutung", topic: "Notfälle", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Akute Blutung",
    teaser: "Starke Blutungen stoppen, Nasenbluten richtig behandeln und versteckte Blutungen erkennen.",
    lead: "Eine Blutung sieht oft schlimmer aus, als sie ist. Manche Blutungen sind aber lebensgefährlich, und einige sieht man gar nicht von aussen. Mit Druck, ein paar einfachen Handgriffen und schneller Meldung kannst du viel bewirken.",
    theory: [
      { h: "Zuerst: dich schützen und Hilfe holen",
        list: ["Handschuhe anziehen, bevor du Blut berührst", "Hilfe rufen, bei starker Blutung sofort", "Person hinsetzen oder hinlegen, sie kann ohnmächtig werden"] },
      { h: "Starke Blutung stoppen", fig: "blutstopp", figcap: "Drei Schritte: Druck, hochhalten, Druckverband.",
        list: ["Mit einer Kompresse oder einem sauberen Tuch direkt fest auf die Wunde drücken", "Verletzten Arm oder verletztes Bein hochhalten", "Druckverband: Kompresse auf die Wunde, ein Druckpolster (z. B. ungeöffnete Binde) darauf und mit einer Binde fest umwickeln", "Blutet es durch: nicht abnehmen, einen zweiten Verband darüber", "Fremdkörper in der Wunde nicht herausziehen, rundherum polstern"] },
      { h: "Zeichen eines Schocks", warn: true,
        p: ["Bei grossem Blutverlust kann ein Schock entstehen. Zeichen sind: blasse, kalte, feuchte Haut, schneller schwacher Puls, Unruhe, Durst, Schwindel bis zur Bewusstlosigkeit. Lagere die Person flach, decke sie zu, beruhige sie, gib nichts zu trinken und melde sofort."] },
      { h: "Nasenbluten",
        list: ["Hinsetzen, Kopf leicht nach vorne beugen, nicht nach hinten", "Blut ausspucken lassen, nicht schlucken", "Nasenflügel etwa 10 Minuten fest zusammendrücken", "Kühlen im Nacken kann helfen", "Hört es nach etwa 20 Minuten nicht auf oder ist es sehr stark: Fachperson"] },
      { h: "Versteckte Blutungen",
        table: { head: ["Was du siehst", "Mögliche Bedeutung"], rows: [
          ["Erbrochenes rot oder wie Kaffeesatz", "Blutung im Magen"],
          ["Schwarzer, glänzender Stuhl (Teerstuhl)", "Blutung im Magen oder Darm"],
          ["Roter oder brauner Urin", "Blutung in Nieren oder Blase"],
          ["Blut beim Husten", "Blutung in der Lunge"],
          ["Grosser blauer Fleck, Schwellung nach Sturz", "Blutung im Gewebe"] ] },
        after: "Immer sofort melden. Erbrochenes, Stuhl oder Urin nach Möglichkeit aufbewahren, damit die Fachperson es sehen kann." },
      { h: "Achtung bei Blutverdünnern",
        p: ["Viele ältere Menschen nehmen blutverdünnende Medikamente. Sie bluten länger und stärker, auch nach kleinen Verletzungen oder einem Sturz. Melde deshalb jede Blutung und jeden Sturz, auch wenn alles harmlos aussieht."] }
    ],
    points: ["Handschuhe, Hilfe rufen, Person hinsetzen oder hinlegen", "Direkter Druck, hochhalten, Druckverband", "Durchgeblutet: zweiter Verband darüber", "Nasenbluten: Kopf nach vorne, 10 Minuten zudrücken", "Versteckte Blutungen und Blutverdünner: immer melden"],
    merke: "Druck stoppt Blut. Drücke fest und lass nicht zu früh los.",
    facts: ["Ein Erwachsener hat etwa 5 bis 6 Liter Blut. Schon ein Verlust von etwa einem Liter kann gefährlich werden.", "Wenig Blut sieht auf dem Boden oder auf einem Tuch nach viel mehr aus, als es ist. Deshalb gilt: ruhig bleiben und handeln.", "Der Kopf nach hinten bei Nasenbluten ist ein alter Fehler. Das Blut fliesst in den Rachen und kann Übelkeit auslösen."],
    comp: {
      AGS: { do: ["Mit Handschuhen Erste Hilfe bei Blutungen leisten: Druck, hochhalten, Druckverband", "Nasenbluten richtig versorgen", "Zeichen von Schock und versteckten Blutungen erkennen und sofort melden", "Ausscheidungen mit Blut aufbewahren und zeigen"], no: ["Wunden selbst beurteilen und entscheiden, dass keine Behandlung nötig ist", "Fremdkörper aus Wunden ziehen", "Blutverdünner weglassen oder Medikamente geben"] },
      FaGe: { do: ["Starke Blutungen stoppen: Druck, Hochhalten, Druckverband", "Schockzeichen erkennen, lagern, zudecken und sofort melden", "Vitalzeichen erheben und den Verlauf beobachten", "Versteckte Blutungen erkennen und Ausscheidungen mit Blut zeigen", "Bei Blutverdünnern jede Blutung und jeden Sturz mit SBAR melden"], no: ["Fremdkörper aus Wunden ziehen", "Blutverdünner selbst absetzen oder Medikamente ohne Verordnung geben", "Die Ursache einer Blutung medizinisch beurteilen"] },
      HF: { do: ["Das Blutungsrisiko einschätzen, auch unter Blutverdünnern", "Schweregrad und Schockzeichen beurteilen und Massnahmen priorisieren", "Ärztlichen Dienst und Notfallteam rechtzeitig aufbieten", "Die Überwachung planen: Vitalzeichen, Blutverlust, Bewusstsein", "Das Team anleiten und die Massnahmen dokumentieren"], no: ["Als Studierende HF: Entscheide zu Medikamenten wie Blutverdünnern nur nach ärztlicher Anordnung"] }
    },
    quiz: {
      AGS: [
        ["Ein Bewohner hat sich tief in die Hand geschnitten, es blutet stark. Was tust du zuerst?", ["Die Wunde zuerst unter Wasser auswaschen", "Handschuhe, fest drücken, hochhalten, Hilfe rufen", "Ein grosses Pflaster aufkleben und weiterarbeiten"], 1, "Druck stoppt die Blutung."],
        ["Der Druckverband ist durchgeblutet. Was jetzt?", ["Abnehmen und einen neuen anlegen", "Zweiten Verband darüber, melden", "Nichts tun und einfach abwarten"], 1, "Abnehmen reisst die Gerinnsel wieder auf."],
        ["Wie behandelst du Nasenbluten?", ["Kopf nach hinten legen, damit kein Blut läuft", "Kopf nach vorne, Nasenflügel 10 Minuten zudrücken", "Flach hinlegen und die Nase kühlen"], 1, "Blut soll nicht in den Rachen fliessen."],
        ["Eine Bewohnerin hat schwarzen, glänzenden Stuhl. Was tust du?", ["Das ist normal nach Eisentabletten", "Sofort melden, Stuhl aufbewahren", "Am nächsten Tag nochmals beobachten"], 1, "Teerstuhl kann eine Blutung im Magen oder Darm bedeuten."],
        ["Nach einem Sturz hat ein Bewohner nur eine kleine Schürfung. Er nimmt Blutverdünner. Was gilt?", ["Nicht melden, es ist ja klein", "Sturz und Verletzung immer melden", "Selbst einen Verband machen und vergessen"], 1, "Mit Blutverdünnern können auch innere Blutungen entstehen."]
      ],
      FaGe: [
        ["Ein Bewohner blutet stark aus einer Wunde am Unterarm. Was tust du?", ["Handschuhe, direkter Druck, Arm hochhalten, Hilfe rufen", "Die Wunde auswaschen, dann ein Pflaster kleben", "Eine Binde locker umwickeln und abwarten"], 0, "Druck stoppt die Blutung."],
        ["Nach einer Blutung hat ein Patient Puls 120, Blutdruck 90/60 mmHg und kalte, feuchte Haut. Was bedeutet das?", ["Das ist normal nach Aufregung", "Hinweis auf einen Schock: flach lagern, zudecken, sofort melden", "Er hat zu wenig getrunken"], 1, "Schockzeichen sind ein Notfall."],
        ["Eine Patientin unter Blutverdünner hat schwarzen, glänzenden Stuhl. Was tust du?", ["Sofort melden und den Stuhl aufbewahren", "Beobachten bis morgen", "Den Blutverdünner selbst weglassen"], 0, "Ob ein Medikament abgesetzt wird, entscheidet die Ärztin oder der Arzt."],
        ["Wie behandelst du Nasenbluten?", ["Kopf nach hinten legen", "Kopf nach vorne, Nasenflügel etwa 10 Minuten zudrücken", "Flach hinlegen"], 1, "So fliesst das Blut nicht in den Rachen."],
        ["In einer blutenden Wunde steckt ein Fremdkörper. Was tust du?", ["Sofort herausziehen", "Nicht herausziehen, rundherum polstern und melden", "Fest auf den Fremdkörper drücken"], 1, "Beim Herausziehen kann die Blutung stärker werden."]
      ],
      HF: [
        ["Eine Patientin unter Blutverdünner stürzt und hat eine kleine Schürfung am Kopf und Kopfschmerzen. Wie beurteilst du das?", ["Harmlos, ein Pflaster genügt", "Mögliche innere Blutung: sofort ärztlich melden und Bewusstsein und Vitalzeichen engmaschig überwachen", "Bis zum nächsten Tag abwarten"], 1, "Mit Blutverdünnern können auch kleine Verletzungen gefährlich sein."],
        ["Welche Zeichen weisen auf eine versteckte Blutung hin?", ["Blasse, kalte Haut, steigender Puls und sinkender Blutdruck ohne sichtbares Blut", "Ein roter Kopf", "Nur starker Durst"], 0, "Zeichen eines Volumenmangels."],
        ["Warum steigt der Puls bei Blutverlust oft früher, als der Blutdruck sinkt?", ["Der Körper gleicht den Volumenmangel zunächst aus", "Der Blutdruck reagiert nie", "Das ist ein Messfehler"], 0, "Deshalb ist der Puls ein früher Hinweis."],
        ["Nach einem Druckverband wird die Hand kalt, bläulich und taub. Was tust du?", ["Nichts, das ist normal", "Der Verband ist zu eng: Durchblutung prüfen, Verband neu anlegen und melden", "Einen zweiten Verband darüber legen"], 1, "Ein zu fester Verband kann die Durchblutung abschnüren."],
        ["Wie koordinierst du die Hilfe bei einer starken Blutung im Team?", ["Alles selbst machen", "Aufgaben verteilen: Druck halten, Notfallteam aufbieten, Material holen, dokumentieren", "Auf Anweisungen warten"], 1, "Klare Aufgaben sparen Zeit."]
      ]
    },
    transfer: "Schau nach, wo auf deiner Station Kompressen und Binden für einen Druckverband liegen. Üb den Druckverband mit einer Kollegin oder einem Kollegen am Arm.",
    src: "Schweizerischer Samariterbund, Erste Hilfe; Interverband für Rettungswesen (IVR); Bildungsverordnung AGS EBA (SBFI)"
  },
  {
    id: "verschlucken", topic: "Notfälle", levels: ["AGS","FaGe","HF"], min: 6,
    title: "Verschlucken und Erstickungsgefahr",
    teaser: "Leichtes und schweres Verschlucken unterscheiden und mit Rückenschlägen und Oberbauchkompressionen richtig helfen.",
    lead: "Beim Essen verschluckt sich jemand, hustet und bekommt kaum Luft. Jetzt zählt die Frage: Kann die Person noch husten? Davon hängt ab, was du tust.",
    theory: [
      { h: "Leicht oder schwer?", fig: "erstickung", figcap: "Vorgehen bei einem Fremdkörper in den Atemwegen bei Erwachsenen.",
        table: { head: ["Leichte Verlegung", "Schwere Verlegung"], rows: [
          ["Kann husten, sprechen und atmen", "Kann nicht husten, nicht sprechen, kaum atmen"],
          ["Hustet kräftig", "Greift sich an den Hals, wird blau, gerät in Panik"],
          ["Zum Husten auffordern, bei der Person bleiben", "Sofort handeln und Hilfe rufen"] ] } },
      { h: "Leichte Verlegung",
        list: ["Die Person kräftig husten lassen, Husten ist das Beste", "Nicht auf den Rücken klopfen, solange sie gut hustet", "Nichts zu trinken geben", "Bei ihr bleiben, bis es vorbei ist, dann melden"] },
      { h: "Schwere Verlegung",
        list: ["Hilfe rufen", "5 Rückenschläge: Person nach vorne beugen, mit dem Handballen kräftig zwischen die Schulterblätter schlagen", "Hilft das nicht: 5 Oberbauchkompressionen (Heimlich): hinter die Person stellen, Faust zwischen Nabel und Brustbein, mit der anderen Hand umfassen und kräftig nach innen oben ziehen", "Abwechseln: 5 Rückenschläge, 5 Oberbauchkompressionen", "Wird die Person bewusstlos: vorsichtig hinlegen, 144 oder Notfallalarm, mit Herzdruckmassage beginnen (BLS)"] },
      { h: "Danach", warn: true,
        p: ["Nach Oberbauchkompressionen muss die Person immer ärztlich untersucht werden, auch wenn es ihr gut geht. Die Kompressionen können innere Verletzungen verursachen. Melde jedes Verschlucken: Es kann ein Zeichen für eine Schluckstörung sein."] }
    ],
    points: ["Kann die Person husten? Dann husten lassen", "Kann sie nicht husten: Hilfe rufen", "5 Rückenschläge, dann 5 Oberbauchkompressionen, abwechseln", "Bewusstlos: hinlegen, alarmieren, BLS", "Nach Heimlich immer ärztlich untersuchen lassen"],
    merke: "Wer hustet, bekommt noch Luft. Wer nicht mehr husten kann, braucht sofort deine Hilfe.",
    facts: ["Verschlucken ist bei älteren Menschen häufig, zum Beispiel nach einem Schlaganfall oder bei Demenz.", "Das Nugget «Aspirationsprophylaxe und Dysphagie» zeigt, wie du Verschlucken vorbeugst.", "Bei Schwangeren und sehr übergewichtigen Personen drückt man statt auf den Oberbauch auf die Mitte des Brustkorbs."],
    comp: {
      AGS: { do: ["Leichte und schwere Verlegung unterscheiden", "Zum Husten auffordern und bei der Person bleiben", "Rückenschläge und Oberbauchkompressionen anwenden", "Hilfe holen und jedes Verschlucken melden"], no: ["Mit den Fingern blind im Mund nach dem Fremdkörper suchen", "Wasser geben, solange die Person sich verschluckt hat", "Nach Oberbauchkompressionen auf eine ärztliche Kontrolle verzichten"] },
      FaGe: { do: ["Leichte und schwere Atemwegsverlegung unterscheiden und sofort handeln", "Rückenschläge und Oberbauchkompressionen anwenden, bei Bewusstlosigkeit mit BLS beginnen", "Alarmieren und jede Person nach Oberbauchkompressionen ärztlich untersuchen lassen", "Verschlucken beobachten und Zeichen einer Schluckstörung melden", "Aspirationsprophylaxe im Alltag umsetzen (siehe Nugget Aspiration)"], no: ["Blind mit den Fingern im Mund nach dem Fremdkörper suchen", "Kostform oder Schluckregeln ohne Absprache mit der Fachperson ändern", "Nach Oberbauchkompressionen auf die ärztliche Kontrolle verzichten"] },
      HF: { do: ["Verschlucken einschätzen und Risikopersonen erkennen", "Notfallmassnahmen koordinieren und BLS einleiten", "Schluckstörungen beobachten, dokumentieren und die Abklärung anregen", "Massnahmen zur Aspirationsprophylaxe planen und das Team anleiten", "Betroffene und Angehörige beraten"], no: ["Als Studierende HF: Anpassungen der Kostform und Abklärungen mit der diplomierten Fachperson absprechen"] }
    },
    quiz: {
      AGS: [
        ["Eine Bewohnerin verschluckt sich und hustet kräftig. Was tust du?", ["Sofort kräftig auf den Rücken schlagen", "Zum Husten auffordern, bei ihr bleiben", "Ein Glas Wasser zum Nachspülen geben"], 1, "Kräftiges Husten ist am wirksamsten."],
        ["Ein Bewohner kann nicht mehr husten und nicht sprechen, er greift sich an den Hals. Was zuerst?", ["Abwarten, ob er es selbst schafft", "Hilfe rufen, 5 Rückenschläge", "Ihn sofort flach hinlegen"], 1, "Schwere Verlegung: sofort handeln."],
        ["Die Rückenschläge helfen nicht. Was kommt dann?", ["Nochmals 20 Rückenschläge", "5 Oberbauchkompressionen", "Wasser trinken lassen"], 1, "Dann abwechseln: 5 Rückenschläge, 5 Kompressionen."],
        ["Die Person wird bewusstlos. Was tust du?", ["Weiter Oberbauchkompressionen im Stehen", "Hinlegen, alarmieren, Herzdruckmassage", "Seitenlage und Hilfe holen gehen"], 1, "Die Herzdruckmassage kann den Fremdkörper auch lösen."],
        ["Nach den Oberbauchkompressionen geht es der Person wieder gut. Was gilt?", ["Nichts mehr tun, es geht ihr gut", "Melden, ärztlich untersuchen lassen", "Sofort weiteressen lassen"], 1, "Mögliche innere Verletzungen."]
      ],
      FaGe: [
        ["Eine Patientin kann nicht husten, nicht sprechen und wird blau. Was tust du?", ["Hilfe rufen, 5 Rückenschläge, dann 5 Oberbauchkompressionen im Wechsel", "Ihr Wasser zum Nachspülen geben", "Sie flach hinlegen und abwarten"], 0, "Schwere Verlegung: sofort handeln."],
        ["Die Person wird bewusstlos. Was tust du?", ["Hinlegen, alarmieren und mit Herzdruckmassage beginnen", "In Seitenlage bringen", "Weiter Oberbauchkompressionen im Stehen"], 0, "Die Herzdruckmassage kann den Fremdkörper auch lösen."],
        ["Nach den Oberbauchkompressionen geht es der Person wieder gut. Was gilt?", ["Ärztlich untersuchen lassen, innere Verletzungen sind möglich", "Nichts mehr tun", "Sofort weiteressen lassen"], 0, "Die Kompressionen können innere Verletzungen verursachen."],
        ["Ein Patient hustet beim Trinken immer wieder. Was tust du?", ["Melden und als mögliche Schluckstörung beobachten", "Ihn ohne Rücksprache dickflüssig trinken lassen", "Nichts, das ist normal"], 0, "Wiederholtes Verschlucken kann auf eine Schluckstörung hinweisen."],
        ["Wo drückst du bei einer schwangeren Person statt auf den Oberbauch?", ["Auf die Mitte des Brustkorbs", "Auf den Rücken", "Auf den Bauch noch fester"], 0, "Das steht bei den Fakten im Nugget."]
      ],
      HF: [
        ["Wer hat ein erhöhtes Risiko, sich zu verschlucken?", ["Personen nach einem Schlaganfall oder mit Demenz", "Junge, gesunde Personen", "Personen mit Fieber"], 0, "Das Schlucken kann dabei gestört sein."],
        ["Eine Bewohnerin hustet nach einem Bissen kräftig. Wie beurteilst du das?", ["Leichte Verlegung: husten lassen, bei ihr bleiben, danach melden", "Schwere Verlegung: sofort Oberbauchkompressionen", "Nichts tun und weggehen"], 0, "Kräftiges Husten ist am wirksamsten."],
        ["Eine Kollegin versorgt eine Person mit schwerer Verlegung. Wie unterstützt du sie?", ["Klare kurze Anweisungen geben, Hilfe aufbieten und den Notfall dokumentieren", "Selbst übernehmen, ohne etwas zu sagen", "Abwarten"], 0, "Im Notfall hilft klare Kommunikation."],
        ["Eine Patientin verschluckt sich wiederholt. Was sind sinnvolle nächste Schritte?", ["Beobachtungen dokumentieren, melden und die Abklärung der Schluckfunktion anregen", "Nichts, das ist Alterserscheinung", "Ihr das Essen verbieten"], 0, "Eine Abklärung hilft, Aspiration zu verhindern."],
        ["Was empfiehlst du Angehörigen, die beim Essen helfen?", ["Aufrecht sitzen, kleine Bissen, Zeit lassen, bei Husten Essen unterbrechen", "Möglichst schnell essen lassen", "Flüssigkeiten vermeiden"], 0, "Das senkt das Risiko für Verschlucken."]
      ]
    },
    transfer: "Lass dir die Handposition für Rückenschläge und Oberbauchkompressionen von einer Fachperson zeigen und üb sie an einer Kollegin oder einem Kollegen, ohne zu drücken.",
    src: "European Resuscitation Council Guidelines 2025, Adult Basic Life Support (Fremdkörperverlegung); Schweizerischer Samariterbund; Bildungsverordnung AGS EBA (SBFI)"
  },
  {
    id: "bewusstlos", topic: "Notfälle", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Ohnmacht und Bewusstlosigkeit",
    teaser: "Was du tust, wenn eine Person umkippt, nicht reagiert oder plötzlich verändert ist: Seitenlage, Unterzucker, Krampfanfall.",
    lead: "Eine Person kippt beim Aufstehen weg oder liegt nicht ansprechbar im Bett. Zwei Fragen leiten dich: Reagiert sie? Atmet sie normal? Mit diesen Fragen weisst du immer, was als Nächstes kommt.",
    theory: [
      { h: "Zwei Fragen, klarer Weg", fig: "bewusstseinweg", figcap: "Reagiert die Person nicht, entscheidet die Atmung über die nächsten Schritte.",
        list: ["Ansprechen und an den Schultern berühren: Reagiert die Person?", "Reagiert sie nicht: laut Hilfe rufen", "Atmung prüfen: Kopf nach hinten neigen, höchstens 10 Sekunden schauen, hören, fühlen", "Atmet normal: Seitenlage, alarmieren, Atmung weiter beobachten", "Atmet nicht normal: alarmieren, Herzdruckmassage (siehe Nugget BLS-AED)"] },
      { h: "Ohnmacht (Synkope)",
        p: ["Eine Ohnmacht ist ein kurzer Bewusstseinsverlust, meist durch zu wenig Blut im Gehirn. Typisch beim schnellen Aufstehen, bei Hitze, nach langem Stehen, bei Schmerz oder Schreck. Die Person ist nach kurzer Zeit wieder wach."],
        list: ["Flach hinlegen, Beine hochlagern", "Enge Kleidung öffnen, für frische Luft sorgen", "Erst langsam aufsitzen lassen, wenn es wieder gut geht", "Immer melden: Auch eine kurze Ohnmacht kann eine ernste Ursache haben"] },
      { h: "Seitenlage",
        list: ["Für Personen, die nicht reagieren, aber normal atmen", "Hält die Atemwege frei, Erbrochenes kann abfliessen", "Mund ist der tiefste Punkt, Kopf leicht nach hinten geneigt", "Atmung regelmässig kontrollieren, bis Hilfe da ist", "Im Pflegebett: auf die Seite drehen und mit Kissen stützen"],
        after: "Die Seitenlage übst du am besten im Erste-Hilfe- oder BLS-Kurs." },
      { h: "An Unterzucker denken",
        p: ["Menschen mit Diabetes können durch zu wenig Zucker im Blut verwirrt, zittrig, schwitzig oder bewusstlos werden. Hole sofort die Fachperson. Ist die Person wach und kann sicher schlucken, gib nach Betriebsstandard rasch Zucker, zum Beispiel Traubenzucker oder ein süsses Getränk. Einer bewusstlosen Person gibst du nie etwas in den Mund."] },
      { h: "Krampfanfall", warn: true,
        list: ["Ruhe bewahren, Zeit messen", "Gegenstände wegräumen, Kopf schützen, z. B. mit einem Kissen", "Nicht festhalten, nichts in den Mund stecken", "Nach dem Anfall: Seitenlage, Atmung beobachten", "Sofort Hilfe holen, besonders wenn der Anfall länger als 5 Minuten dauert"] }
    ],
    points: ["Reagiert sie? Atmet sie normal?", "Atmet normal: Seitenlage, alarmieren, beobachten", "Atmet nicht normal: alarmieren und Herzdruckmassage", "Ohnmacht: flach lagern, Beine hoch, melden", "Unterzucker und Krampfanfall: Fachperson sofort, nichts in den Mund bei Bewusstlosigkeit"],
    merke: "Einer Person, die nicht ganz wach ist, gibst du nichts zu essen oder zu trinken.",
    facts: ["Die Ohnmacht ist der häufigste Grund für einen kurzen Bewusstseinsverlust und meist harmlos. Sie muss trotzdem gemeldet werden.", "Bei Bewusstlosigkeit erschlafft die Zunge und kann die Atemwege verschliessen. Die Seitenlage verhindert das.", "Zum Krampfanfall gibt es ein eigenes Nugget: «Epilepsie»."],
    comp: {
      AGS: { do: ["Bewusstsein und Atmung prüfen", "Hilfe holen und alarmieren", "Bei Ohnmacht flach lagern und Beine hochlagern", "Seitenlage anwenden und die Atmung beobachten", "Bei Krampfanfall schützen und Zeit messen"], no: ["Einer nicht ganz wachen Person etwas zu essen oder zu trinken geben", "Notfallmedikamente verabreichen", "Die Person allein lassen"] },
      FaGe: { do: ["Bewusstsein und Atmung prüfen, alarmieren und bei fehlender normaler Atmung mit BLS beginnen", "Seitenlage anwenden und die Atmung überwachen", "Bei Ohnmacht flach lagern und Vitalzeichen erheben", "Unterzucker erkennen, Blutzucker messen und nach Standard oder Verordnung handeln", "Bei Krampfanfall schützen und Zeit messen, danach Seitenlage und Beobachtung dokumentieren"], no: ["Einer nicht ganz wachen Person etwas in den Mund geben", "Notfallmedikamente ohne Verordnung verabreichen", "Die Ursache medizinisch diagnostizieren"] },
      HF: { do: ["Ursachen einer Bewusstseinsveränderung eingrenzen und priorisieren, zum Beispiel Kreislauf, Blutzucker, Anfall", "Notfallteam aufbieten und die Massnahmen koordinieren", "Das Bewusstsein strukturiert beurteilen (z. B. AVPU) und den Verlauf überwachen", "Mit SBAR informieren und die Beobachtungen dokumentieren", "Team und Angehörige anleiten und begleiten"], no: ["Als Studierende HF: Notfallmedikamente nur nach Verordnung und unter Aufsicht"] }
    },
    quiz: {
      AGS: [
        ["Eine Bewohnerin reagiert nicht, atmet aber normal. Was tust du?", ["Sie auf dem Rücken liegen lassen und Hilfe holen gehen", "Hilfe rufen, Seitenlage, Atmung weiter beobachten", "Ihr Wasser geben"], 1, "Die Seitenlage hält die Atemwege frei."],
        ["Ein Bewohner wird beim Aufstehen kurz ohnmächtig und ist gleich wieder wach. Was tust du?", ["Sofort weiter aufstehen lassen", "Flach hinlegen, Beine hoch, melden", "Nichts tun, das passiert älteren Menschen oft"], 1, "Auch kurze Ohnmachten werden gemeldet."],
        ["Eine Bewohnerin mit Diabetes ist verwirrt, zittert und schwitzt, kann aber schlucken. Woran denkst du?", ["Müdigkeit nach einer unruhigen, schlechten Nacht", "Unterzucker: Fachperson holen, Zucker nach Standard", "Eine beginnende Erkältung mit leichtem Fieber"], 1, "Unterzucker ist ein Notfall."],
        ["Ein Bewohner hat einen Krampfanfall. Was ist richtig?", ["Ihn festhalten, damit er sich nicht verletzt", "Kopf schützen, Gegenstände weg, Zeit messen", "Einen Löffel zwischen die Zähne stecken"], 1, "Nicht festhalten, nichts in den Mund."],
        ["Eine Person reagiert nicht und macht nur seltene, schnappende Atemzüge. Was gilt?", ["Sie atmet, die Seitenlage reicht", "Keine normale Atmung: alarmieren und drücken", "Abwarten und die Atmung weiter beobachten"], 1, "Schnappatmung zeigt einen Kreislaufstillstand."]
      ],
      FaGe: [
        ["Ein Patient reagiert nicht, atmet aber normal. Was tust du?", ["Hilfe rufen, Seitenlage, Atmung überwachen", "Mit der Herzdruckmassage beginnen", "Ihm Wasser geben"], 0, "Die Seitenlage hält die Atemwege frei."],
        ["Eine Person reagiert nicht und atmet nicht normal. Was tust du?", ["Alarmieren, Herzdruckmassage und AED", "Seitenlage", "Eine Minute lang den Puls tasten"], 0, "Das ist ein Kreislaufstillstand."],
        ["Eine Patientin mit Diabetes ist verwirrt und schwitzt, der Blutzucker beträgt 2,8 mmol/l, sie ist wach und kann schlucken. Was tust du?", ["Fachperson holen und nach Betriebsstandard rasch Zucker geben", "Insulin spritzen", "Sie schlafen lassen"], 0, "Das ist ein Unterzucker."],
        ["Ein Krampfanfall dauert länger als 5 Minuten. Was tust du?", ["Sofort die Ärztin oder den Arzt holen, es ist ein Notfall", "Weiter abwarten", "Einen Löffel in den Mund stecken"], 0, "Ein langer Anfall ist gefährlich."],
        ["Ein Bewohner wird beim Aufstehen kurz ohnmächtig. Was prüfst du zusätzlich?", ["Blutdruck liegend und stehend", "Nur die Temperatur", "Nichts, das ist normal"], 0, "Ein Blutdruckabfall beim Aufstehen kann die Ursache sein."]
      ],
      HF: [
        ["Welche Ursachen ziehst du bei einer plötzlichen Bewusstseinsveränderung in Betracht?", ["Unterzucker, Kreislauf, Krampfanfall, Schlaganfall, Medikamente", "Nur Müdigkeit", "Nur zu wenig Trinken"], 0, "Die Ursachen sind vielfältig."],
        ["Ein Patient hat plötzlich einen hängenden Mundwinkel, einen schwachen Arm und eine veränderte Sprache. Was tust du?", ["Verdacht auf Schlaganfall: sofort alarmieren und den Zeitpunkt festhalten", "Er ist müde, abwarten", "Ihm etwas zu trinken geben"], 0, "Beim Schlaganfall zählt jede Minute."],
        ["Nach einem Krampfanfall ist die Person schläfrig und atmet normal. Was tust du?", ["Seitenlage, Atmung und Bewusstsein überwachen, melden", "Aufwecken und aufsetzen", "Wasser geben"], 0, "Nach dem Anfall ist Schläfrigkeit häufig."],
        ["Wie verhältst du dich im Notfallteam?", ["Aufgaben verteilen, die Zeit festhalten und strukturiert übergeben", "Alles selbst machen", "Weggehen"], 0, "Struktur schafft Sicherheit."],
        ["Eine Person ist nach einer Ohnmacht wieder wach, ihr Puls beträgt 40. Was tust du?", ["Melden und ärztlich abklären lassen, überwachen", "Nichts, sie ist ja wach", "Aufstehen lassen"], 0, "Ein sehr langsamer Puls braucht eine Abklärung."]
      ]
    },
    transfer: "Üb die Seitenlage mit einer Kollegin oder einem Kollegen, einmal auf dem Boden und einmal im Pflegebett. Frag, wo bei euch Traubenzucker für Notfälle bereitliegt.",
    src: "Schweizerischer Samariterbund, Erste Hilfe; European Resuscitation Council Guidelines 2025, First Aid; Bildungsverordnung AGS EBA (SBFI)"
  },
  {
    id: "isolation", topic: "Hygiene", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Isolationsmassnahmen",
    teaser: "Standardmassnahmen, Kontakt-, Tröpfchen- und aerogene Isolation: wann welche Schutzmassnahme gilt.",
    lead: "Manche Erreger brauchen mehr Schutz als die Standardhygiene. Isolationsmassnahmen verhindern, dass sie auf andere Patientinnen, Patienten oder das Personal übertragen werden. Welche Massnahme gilt, hängt vom Übertragungsweg ab.",
    theory: [
      { h: "Standardmassnahmen gelten immer",
        list: ["Händehygiene nach den 5 Momenten", "Handschuhe bei möglichem Kontakt mit Körperflüssigkeiten", "Schürze, Mund-Nasen-Schutz und Brille bei Spritzgefahr", "Flächendesinfektion, sichere Entsorgung", "Husten- und Niesetikette"] },
      { h: "Zusätzliche Massnahmen nach Übertragungsweg",
        table: { head: ["Isolation", "Übertragung", "Beispiele", "Schutz"], rows: [
          ["Kontakt", "Hände, Flächen, Material", "MRSA, ESBL, Clostridioides difficile", "Schürze oder Überschürze, Handschuhe"],
          ["Tröpfchen", "Grosse Tröpfchen, etwa 1 bis 2 Meter", "Influenza, Keuchhusten", "Mund-Nasen-Schutz"],
          ["Aerogen", "Kleinste Partikel in der Luft, über grosse Distanz", "Tuberkulose, Masern, Windpocken", "FFP2-Maske, Einzelzimmer, Tür geschlossen"] ] },
        after: "Beim Norovirus gelten Kontakt- und Tröpfchenmassnahmen, weil beim Erbrechen Tröpfchen entstehen. Die genauen Regeln legt die Spitalhygiene deines Betriebs fest." },
      { h: "Organisation",
        list: ["Isolationsschild an der Tür, ohne Diagnose zu nennen", "Material möglichst im Zimmer belassen, nur Nötiges hinein", "Transporte und Therapien vorher informieren", "Besuchende instruieren", "Isolierte Person zuletzt pflegen, wenn möglich"] },
      { h: "Die Person nicht vergessen",
        p: ["Isolation kann einsam machen. Personal kommt seltener und wirkt hinter Maske und Schürze fremd. Nimm dir bewusst Zeit, erkläre die Massnahmen und plane Kontakte, damit die Person nicht vernachlässigt wird."] }
    ],
    points: ["Standardmassnahmen gelten bei allen", "Kontakt: Schürze und Handschuhe", "Tröpfchen: Mund-Nasen-Schutz", "Aerogen: FFP2, Einzelzimmer, Tür zu", "Isolierte Personen bewusst begleiten"],
    merke: "Nicht der Erreger bestimmt die Schutzmassnahme, sondern sein Übertragungsweg.",
    facts: ["Sporen von Clostridioides difficile überleben monatelang auf Flächen. Dafür braucht es spezielle sporozide Desinfektionsmittel.", "Multiresistente Keime wie MRSA sind für Gesunde meist harmlos, für geschwächte Patientinnen und Patienten aber gefährlich.", "Studien zeigen, dass isolierte Personen weniger oft besucht werden und häufiger Komplikationen wie Stürze erleiden."],
    comp: {
      AGS: { do: ["Isolationsmassnahmen nach Instruktion einhalten", "Schutzausrüstung korrekt verwenden", "Unklarheiten sofort bei der Fachperson klären"], no: ["Isolation aufheben oder ändern"] },
      FaGe: { do: ["Massnahmen nach Übertragungsweg umsetzen", "Zimmer und Material organisieren, Besuchende instruieren", "AGS anleiten"], no: ["Isolation anordnen oder aufheben: Spitalhygiene und Ärzteschaft"] },
      HF: { do: ["Isolationsmassnahmen mit der Spitalhygiene planen", "Interprofessionelle Abläufe organisieren", "Person und Angehörige informieren, psychische Folgen beachten"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Welche Massnahmen gelten bei allen Patientinnen und Patienten?", ["Keine, nur bei bekannten Erregern", "Standardmassnahmen wie Händehygiene", "Nur bei Personen mit Fieber"], 1, "Immer und überall."],
        ["An der Tür hängt ein Schild «Kontaktisolation». Was ziehst du an?", ["Nichts, Händedesinfektion genügt", "Schürze und Handschuhe nach Instruktion", "Nur eine FFP2-Maske"], 1, "Kontakt wird über Hände und Material übertragen."],
        ["Du bist unsicher, welche Isolation gilt. Was tust du?", ["Raten und vorsichtshalber alles anziehen", "Vor dem Betreten nachfragen", "Ohne Schutz hinein, nur kurz"], 1, "Lieber fragen."],
        ["Eine isolierte Patientin klingelt selten und wirkt traurig. Was tust du?", ["Nichts, sie hat ja die Klingel", "Zeit nehmen, nachfragen, melden", "Weniger hingehen, wegen der Ansteckung"], 1, "Isolation kann einsam machen."],
        ["Darfst du Material aus dem Isolationszimmer einfach mitnehmen?", ["Ja, wenn es sauber aussieht", "Nein, nur nach Desinfektion oder Regel", "Ja, kleine Dinge wie Kugelschreiber"], 1, "Material kann Erreger tragen."]
      ],
      FaGe: [
        ["Welche Isolation gilt bei Tuberkulose?", ["Kontaktisolation mit Schürze", "Tröpfchenisolation mit Mund-Nasen-Schutz", "Aerogen mit FFP2"], 2, "Kleinste Partikel in der Luft."],
        ["Welche Isolation bei Influenza?", ["Tröpfchen mit Mund-Nasen-Schutz", "Aerogen mit FFP2 und Unterdruck", "Keine, nur Händehygiene"], 0, "Grosse Tröpfchen."],
        ["Was gilt bei Norovirus?", ["Nur Händehygiene mit Alkohol", "Kontakt- und Tröpfchenmassnahmen", "Aerogene Isolation mit FFP2"], 1, "Beim Erbrechen entstehen Tröpfchen."],
        ["Ein isolierter Patient hat Physiotherapie im Gruppenraum. Was tust du?", ["Einfach schicken, Bewegung ist wichtig", "Therapie informieren, Vorgehen klären", "Therapie streichen, ohne es zu melden"], 1, "Transporte und Therapien vorher informieren."],
        ["Was steht auf dem Isolationsschild?", ["Die Diagnose und den Erreger", "Schutzmassnahmen, ohne Diagnose", "Den Namen der Patientin"], 1, "Datenschutz wahren."]
      ],
      HF: [
        ["Wer legt Isolationsmassnahmen fest?", ["Die AGS, die das Zimmer betreut", "Spitalhygiene und Ärzteschaft", "Die Angehörigen nach Wunsch"], 1, "Die Pflege HF setzt um und organisiert."],
        ["Welche psychischen Folgen kann Isolation haben?", ["Keine, die Person hat ja Ruhe", "Einsamkeit, Angst, weniger Kontakte", "Nur etwas Langeweile"], 1, "Bewusst planen und begleiten."],
        ["Warum braucht es bei C. difficile spezielle Flächendesinfektion?", ["Sporen überleben normale Desinfektion", "Wegen des starken Geruchs", "Braucht es nicht, Alkohol genügt"], 0, "Sporozide Mittel verwenden."],
        ["Wie informierst du Besuchende?", ["Gar nicht, das ist Aufgabe der Ärzte", "Massnahmen erklären, Schutz instruieren", "Die Diagnose erklären, damit sie es verstehen"], 1, "Verständnis erhöht die Einhaltung."],
        ["Was bedeutet der Übertragungsweg für die Planung?", ["Nichts, alle Isolationen sind gleich", "Er bestimmt die nötige Schutzmassnahme", "Er ist nur für die Reinigung wichtig"], 1, "Nicht der Erreger, sondern der Weg."]
      ]
    },
    transfer: "Finde heraus, wo die Isolationsrichtlinien deines Betriebs abgelegt sind, und lies die Massnahmen zu MRSA und Norovirus.",
    src: "Swissnoso; BAG, Strategie NOSO; CDC/HICPAC: Guideline for Isolation Precautions (2007)"
  },
  {
    id: "psa", topic: "Hygiene", levels: ["AGS","FaGe","HF"], min: 6,
    title: "Persönliche Schutzausrüstung",
    teaser: "Schürze, Maske, Brille, Handschuhe: in welcher Reihenfolge an- und ausziehen, ohne sich zu kontaminieren.",
    lead: "Persönliche Schutzausrüstung (PSA) schützt dich und andere nur, wenn sie richtig verwendet wird. Am meisten Fehler passieren beim Ausziehen: Dann ist die Aussenseite kontaminiert.",
    theory: [
      { h: "Die Bestandteile",
        table: { head: ["PSA", "Schützt vor", "Hinweis"], rows: [
          ["Handschuhe", "Kontakt mit Körperflüssigkeiten und Erregern", "Ersetzen keine Händehygiene"],
          ["Schürze oder Überschürze", "Kontamination der Kleidung", "Langärmlige Überschürze bei viel Körperkontakt"],
          ["Mund-Nasen-Schutz", "Tröpfchen, Spritzer", "Schützt vor allem andere und vor Spritzern"],
          ["FFP2-Maske", "Aerogene Partikel", "Muss dicht sitzen, Bart vermindert die Dichtigkeit"],
          ["Schutzbrille", "Spritzer in die Augen", "Bei Absaugen, Erbrechen, Spritzgefahr"] ] } },
      { h: "Anziehen",
        list: ["1. Händedesinfektion", "2. Schürze oder Überschürze", "3. Maske, bei FFP2 Dichtsitz prüfen", "4. Schutzbrille", "5. Handschuhe, über die Bündchen der Überschürze"] },
      { h: "Ausziehen: die Aussenseite ist schmutzig", fig: "psa", figcap: "Beim Ausziehen kommen die Handschuhe zuerst und die Maske zuletzt. Nach den Handschuhen und am Schluss werden die Hände desinfiziert.",
        list: ["1. Handschuhe ausziehen, ohne die Aussenseite zu berühren, danach die Hände desinfizieren", "2. Schürze von innen nach aussen einrollen", "3. Schutzbrille an den Bügeln abnehmen", "4. Maske an den Bändern entfernen, nicht an der Vorderseite, danach die Hände desinfizieren"],
        after: "Die Reihenfolge kann je nach Betrieb leicht abweichen. Bei aerogener Isolation wird die FFP2-Maske meist erst ausserhalb des Zimmers nach geschlossener Tür ausgezogen." }
    ],
    points: ["An: Händedesinfektion, Schürze, Maske, Brille, Handschuhe", "Aus: Handschuhe zuerst, Maske zuletzt", "Nach den Handschuhen und am Schluss Hände desinfizieren", "Aussenseite nie berühren", "FFP2: Dichtsitz prüfen"],
    merke: "Die Vorderseite der Maske ist nach der Pflege kontaminiert. Nur an den Bändern anfassen.",
    facts: ["Ein Mund-Nasen-Schutz, der unter der Nase getragen wird, schützt praktisch nicht.", "Beim Dichtsitztest atmest du kräftig aus: Wenn Luft am Rand entweicht, sitzt die FFP2-Maske nicht richtig.", "Handschuhe gehören nicht in den Gang: Sie werden direkt nach der Tätigkeit ausgezogen."],
    comp: {
      AGS: { do: ["PSA nach Instruktion korrekt an- und ausziehen", "Fehlendes Material melden", "Bei Unsicherheit nachfragen"], no: ["Auf PSA verzichten, wenn sie vorgeschrieben ist"] },
      FaGe: { do: ["PSA situationsgerecht auswählen nach Massnahme", "AGS und Mitlernende anleiten", "Material bewirtschaften"], no: ["Isolationsart festlegen"] },
      HF: { do: ["Einhaltung im Team sicherstellen und Feedback geben", "Bei Abweichungen mit der Spitalhygiene klären", "Schulungen anregen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Was ziehst du beim Ausziehen zuerst aus?", ["Maske", "Handschuhe", "Schutzbrille"], 1, "Sie sind am stärksten kontaminiert."],
        ["Wo fasst du die Maske beim Ausziehen an?", ["Vorne an der Maske", "An den Bändern", "Egal, mit Handschuhen"], 1, "Die Vorderseite ist kontaminiert."],
        ["Was tust du nach dem Ausziehen der Handschuhe?", ["Nichts, die Handschuhe haben geschützt", "Hände desinfizieren", "Neue Handschuhe anziehen"], 1, "Immer."],
        ["Wie trägst du den Mund-Nasen-Schutz richtig?", ["Unter der Nase, damit man gut atmet", "Über Mund und Nase, eng anliegend", "Am Kinn, zwischen den Tätigkeiten"], 1, "Sonst schützt er nicht."],
        ["Darfst du mit Handschuhen in den Gang gehen?", ["Ja, wenn sie sauber aussehen", "Nein, direkt ausziehen", "Nur kurz bis zum Materialraum"], 1, "Sonst verteilst du Erreger."]
      ],
      FaGe: [
        ["In welcher Reihenfolge ziehst du PSA an?", ["Handschuhe, Maske, Schürze, dann Händedesinfektion", "Händedesinfektion, Schürze, Maske, Brille, Handschuhe", "Brille, Handschuhe, Schürze, Maske"], 1, "Handschuhe zuletzt, über die Bündchen."],
        ["Wie entfernst du die Schürze?", ["Über den Kopf, Aussenseite nach aussen", "Von innen nach aussen einrollen", "Schütteln"], 1, "Kontaminierte Seite nach innen."],
        ["Welche Maske bei Tuberkulose?", ["Mund-Nasen-Schutz", "FFP2", "Keine"], 1, "Aerogene Übertragung."],
        ["Wann trägst du eine Schutzbrille?", ["Nie, eine Maske genügt", "Bei Spritzgefahr, z. B. Absaugen", "Nur bei aerogener Isolation"], 1, "Augen schützen."],
        ["Ein Kollege hat einen Vollbart und trägt FFP2. Was ist das Problem?", ["Keins, Bart schützt zusätzlich", "Die Maske sitzt nicht dicht", "Die Maske wird darunter zu warm"], 1, "Bart vermindert die Dichtigkeit."]
      ],
      HF: [
        ["Warum passieren die meisten Kontaminationen beim Ausziehen?", ["Zufall, es kann jedem passieren", "Die Aussenseite ist kontaminiert", "Das Material reisst leicht"], 1, "Reihenfolge und Technik schulen."],
        ["Du beobachtest, dass Masken oft unter der Nase getragen werden. Was tust du?", ["Nichts sagen, alle sind erwachsen", "Konkret ansprechen, Wirkung erklären", "Melden, ohne mit ihnen zu sprechen"], 1, "Feedback und Vorbild."],
        ["Wann wird die FFP2-Maske bei aerogener Isolation meist ausgezogen?", ["Im Zimmer direkt nach der Pflege", "Ausserhalb nach geschlossener Tür", "Gar nicht, sie bleibt die ganze Schicht"], 1, "Nach Betriebsstandard."],
        ["Was zeigt der Dichtsitztest?", ["Ob die Farbe der Maske stimmt", "Ob Luft am Rand entweicht", "Ob die Grösse auf der Packung passt"], 1, "Bei Leck nachjustieren."],
        ["Wer ist bei Abweichungen von PSA-Regeln Ansprechpartner?", ["Niemand, jede Station regelt es selbst", "Die Spitalhygiene", "Der Einkauf, der das Material bestellt"], 1, "Fachliche Klärung."]
      ]
    },
    transfer: "Übe das An- und Ausziehen der PSA zu zweit: Eine Person zieht aus, die andere beobachtet, ob die Aussenseite berührt wird.",
    src: "Swissnoso; WHO, Personal Protective Equipment; CDC Sequence for PPE"
  },
  {
    id: "aphasie", topic: "Kommunikation", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Kommunikation bei Aphasie",
    teaser: "Formen der Aphasie, Unterschied zur Dysarthrie und konkrete Strategien für das Gespräch.",
    lead: "Aphasie ist eine erworbene Sprachstörung, meist nach Schlaganfall oder Schädel-Hirn-Trauma. Sprechen, Verstehen, Lesen oder Schreiben können betroffen sein. Wichtig: Die Intelligenz ist nicht beeinträchtigt. Die Person weiss, was sie sagen will.",
    theory: [
      { h: "Formen",
        table: { head: ["Form", "Sprechen", "Verstehen"], rows: [
          ["Broca-Aphasie (expressiv)", "Mühsam, stockend, kurze Sätze im Telegrammstil", "Relativ gut"],
          ["Wernicke-Aphasie (rezeptiv)", "Flüssig, aber oft inhaltsleer, vertauschte Wörter", "Stark gestört"],
          ["Globale Aphasie", "Kaum möglich", "Stark gestört"],
          ["Amnestische Aphasie", "Flüssig, aber Wortfindungsstörungen", "Gut"] ] },
        after: "Davon unterscheidet sich die Dysarthrie: Hier ist die Sprechmotorik gestört. Die Sprache klingt verwaschen, aber Wortwahl und Verstehen sind normal." },
      { h: "So gelingt das Gespräch",
        list: ["Ruhige Umgebung, Fernseher aus", "Blickkontakt, normal laut sprechen, nicht schreien", "Kurze, einfache Sätze, ein Thema nach dem anderen", "Ja- oder Nein-Fragen stellen", "Zeit lassen, nicht unterbrechen", "Nicht ungefragt Sätze beenden", "Gesten, Bilder, Gegenstände, Schreiben oder Kommunikationstafeln nutzen", "Verstehen überprüfen, z. B. mit Zusammenfassen", "Wie mit Erwachsenen sprechen, nicht wie mit Kindern"] },
      { h: "Zusammenarbeit",
        p: ["Die Logopädie klärt die Art der Aphasie und gibt Empfehlungen für die Kommunikation. Wenn alle im Team dieselben Strategien verwenden, lernt die Person schneller und fühlt sich sicherer."] }
    ],
    points: ["Aphasie betrifft die Sprache, nicht die Intelligenz", "Broca: Sprechen mühsam. Wernicke: Verstehen gestört", "Dysarthrie: Sprechmotorik gestört, Sprache intakt", "Kurze Sätze, Ja- oder Nein-Fragen, Zeit lassen", "Gesten, Bilder und Logopädie-Empfehlungen nutzen"],
    merke: "Wer nicht sprechen kann, hat trotzdem etwas zu sagen. Geduld ist die wichtigste Kommunikationshilfe.",
    facts: ["Menschen mit Aphasie können oft noch singen, weil Melodie und Sprache teilweise in unterschiedlichen Hirnregionen verarbeitet werden.", "Automatisierte Sätze wie Zählen oder Grussformeln gelingen oft besser als frei formulierte Sätze.", "Laut sprechen hilft nicht, wenn das Hören intakt ist. Es wirkt eher bedrohlich."],
    comp: {
      AGS: { do: ["Kommunikationsstrategien im Alltag anwenden", "Geduldig sein und Zeit lassen", "Beobachtungen zur Verständigung weitergeben"], no: ["Diagnose der Aphasieform"] },
      FaGe: { do: ["Logopädie-Empfehlungen konsequent umsetzen", "Kommunikationshilfen einsetzen", "Wichtige Informationen auf Verständnis prüfen und dokumentieren"], no: ["Einwilligungen ohne gesichertes Verstehen einholen"] },
      HF: { do: ["Kommunikation in Planung und Information verankern", "Urteilsfähigkeit und Verständnis bei Entscheiden mit dem Team klären", "Angehörige in Strategien einführen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Ein Patient mit Aphasie findet ein Wort nicht. Was tust du?", ["Sofort das Wort sagen, damit es schneller geht", "Zeit lassen, fragen, ob du helfen darfst", "Das Gespräch beenden und später wiederkommen"], 1, "Nicht ungefragt unterbrechen."],
        ["Wie laut sprichst du?", ["Sehr laut und deutlich", "Normal laut", "Leise, fast flüsternd"], 1, "Das Hören ist meist intakt."],
        ["Welche Frage ist hilfreich?", ["«Was wollen Sie heute machen und wann?»", "«Möchten Sie Kaffee?»", "Mehrere Fragen auf einmal"], 1, "Ja- oder Nein-Fragen."],
        ["Ist ein Mensch mit Aphasie weniger intelligent?", ["Ja, die Sprache zeigt direkt die Intelligenz", "Nein, die Sprache ist gestört, nicht das Denken", "Manchmal, je nach Schwere und Form der Aphasie"], 1, "Respektvoll wie mit Erwachsenen sprechen."],
        ["Was hilft zusätzlich zur Sprache?", ["Nichts, Sprache muss geübt werden", "Gesten, Bilder, Gegenstände", "Nur schriftliche Zettel"], 1, "Mehrere Kanäle nutzen."]
      ],
      FaGe: [
        ["Eine Patientin spricht flüssig, aber ohne Sinn, und versteht Fragen nicht. Welche Form?", ["Broca", "Wernicke", "Dysarthrie"], 1, "Rezeptive Aphasie."],
        ["Was unterscheidet Dysarthrie von Aphasie?", ["Kein Unterschied, beides sind Sprachstörungen", "Dysarthrie: Sprechmotorik gestört, Sprache intakt", "Dysarthrie betrifft nur das Lesen und Schreiben"], 1, "Verwaschen, aber richtige Wörter."],
        ["Woher hast du Strategien für eine Person?", ["Aus dem Internet", "Von der Logopädie", "Von Angehörigen allein"], 1, "Einheitlich im Team umsetzen."],
        ["Wie prüfst du, ob eine Information verstanden wurde?", ["Gar nicht, die Person nickt ja freundlich", "Zusammenfassen, zeigen lassen, Kontrollfragen", "Nur am Schluss fragen: «Ist alles klar für Sie?»"], 1, "«Alles klar?» wird oft automatisch bejaht."],
        ["Was störst du bewusst nicht?", ["Eine ruhige und reizarme Umgebung", "Die Person beim Formulieren", "Den Blickkontakt während des Gesprächs"], 1, "Nicht unterbrechen."]
      ],
      HF: [
        ["Für eine Einwilligung ist unklar, ob die Person mit globaler Aphasie versteht. Was tust du?", ["Einfach die Unterschrift einholen", "Verständnis prüfen, Urteilsfähigkeit klären", "Die Angehörigen allein entscheiden lassen"], 1, "Rechtlich und ethisch wichtig."],
        ["Welche Form zeigt Telegrammstil bei gutem Verstehen?", ["Broca", "Wernicke", "Global"], 0, "Expressive Aphasie."],
        ["Warum ist Einheitlichkeit im Team wichtig?", ["Es spart Zeit bei der Pflege", "Gleiche Strategien geben Sicherheit", "Nicht wichtig, jede Person ist anders"], 1, "In der Pflegeplanung verankern."],
        ["Wie beziehst du Angehörige ein?", ["Gar nicht", "Strategien erklären und gemeinsam üben", "Sie für die Person sprechen lassen"], 1, "Angehörige sind wichtige Kommunikationspartner."],
        ["Was zeigt, dass jemand Melodie noch nutzen kann?", ["Singen gelingt oft besser als Sprechen", "Sie kann wieder flüssig vorlesen", "Sie versteht Musik nicht mehr"], 0, "Kann in der Therapie genutzt werden."]
      ]
    },
    transfer: "Frage die Logopädie nach den Kommunikationsempfehlungen für eine Person mit Aphasie und wende sie heute bewusst an.",
    src: "Aphasie Suisse; Deutsche Gesellschaft für Neurologie, Leitlinie Aphasie; Thiemes Pflege (Thieme Verlag)"
  },
  {
    id: "angehoerige", topic: "Kommunikation", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Angehörige einbeziehen",
    teaser: "Angehörige als Ressource und als Betroffene. Informieren, anleiten und dabei Schweigepflicht und Grenzen wahren.",
    lead: "Angehörige kennen die Person am besten und tragen nach dem Austritt oft einen grossen Teil der Unterstützung. Gleichzeitig sind sie selbst betroffen: Sorge, Überforderung und Trauer gehören dazu. Gute Zusammenarbeit beginnt mit Information und echtem Interesse.",
    theory: [
      { h: "Zwei Rollen",
        p: ["Angehörige sind Ressource: Sie kennen Gewohnheiten, Vorlieben und Biografie, geben Sicherheit und unterstützen beim Training im Alltag. Sie sind aber auch Betroffene, die selbst Unterstützung brauchen. Beides verdient Aufmerksamkeit."] },
      { h: "Information und Schweigepflicht",
        list: ["Auskünfte zu Gesundheitsdaten nur mit Einverständnis der Person", "Am Telefon die Identität und Berechtigung prüfen", "Bei Urteilsunfähigkeit entscheidet die vertretungsberechtigte Person nach Zivilgesetzbuch, z. B. mit Vorsorgeauftrag", "Medizinische Fragen an die zuständige Fachperson oder Ärzteschaft weiterleiten"] },
      { h: "Einbeziehen in der Reha",
        list: ["Angehörige nach Gewohnheiten und Wünschen fragen", "Mit Einverständnis bei Pflege und Training zuschauen und mitmachen lassen", "Vor dem Austritt anleiten, z. B. Transfer, Hilfsmittel, Sondennahrung", "Angehörigengespräche planen, Ziele gemeinsam festlegen", "Auf Zeichen von Überlastung achten und Entlastungsangebote zeigen"] },
      { h: "Schwierige Situationen",
        p: ["Angehörige können fordernd oder verärgert wirken. Oft stecken Angst, Hilflosigkeit oder Schuldgefühle dahinter. Zuhören, Gefühle anerkennen und konkrete nächste Schritte vereinbaren hilft mehr als Rechtfertigungen."] }
    ],
    points: ["Angehörige sind Ressource und Betroffene", "Auskünfte nur mit Einverständnis der Person", "Medizinische Fragen an Fachperson weiterleiten", "Vor dem Austritt anleiten", "Hinter Ärger steckt oft Angst"],
    merke: "Frage Angehörige: «Was sollten wir über Ihre Mutter wissen, damit es ihr bei uns gut geht?» Diese Frage öffnet Türen.",
    facts: ["In der Schweiz leisten Angehörige jedes Jahr Millionen Stunden unbezahlte Betreuungsarbeit.", "Das Erwachsenenschutzrecht im Zivilgesetzbuch regelt, wer eine urteilsunfähige Person vertreten darf.", "Gut vorbereitete Angehörige senken das Risiko für Wiedereintritte nach dem Austritt."],
    comp: {
      AGS: { do: ["Angehörige freundlich empfangen und Fragen weiterleiten", "Beobachtungen und Wünsche der Angehörigen an die Fachperson geben", "Angehörige nach Gewohnheiten der Person fragen"], no: ["Auskünfte zu Diagnosen, Befunden oder Prognose geben"] },
      FaGe: { do: ["Über eigene Pflegehandlungen informieren, mit Einverständnis der Person", "Angehörige in einfachen Handgriffen anleiten", "Belastung wahrnehmen und melden"], no: ["Medizinische Auskünfte oder Prognosen"] },
      HF: { do: ["Angehörigengespräche vorbereiten und führen", "Austritt und Edukation planen", "Bei Konflikten vermitteln, Vertretungsrecht klären"], no: ["Als Studierende HF: Gespräche nach Absprache und Ausbildungsstand"] }
    },
    quiz: {
      AGS: [
        ["Eine Tochter fragt dich nach dem Ergebnis des Röntgenbilds ihres Vaters. Was tust du?", ["Sagen, was du im Rapport gehört hast", "Freundlich an die Fachperson verweisen", "Antworten, dass alles in Ordnung sei"], 1, "Medizinische Auskünfte sind nicht deine Aufgabe."],
        ["Was fragst du Angehörige gerne?", ["Nichts", "Gewohnheiten und Vorlieben der Person", "Wie zufrieden sie mit der Ärztin sind"], 1, "Wertvolles Wissen für die Pflege."],
        ["Angehörige erzählen dir, dass die Patientin zu Hause nie Milch trinkt. Was tust du?", ["Vergessen", "An die Fachperson weitergeben", "Selbst den Menüplan ändern"], 1, "Informationen weiterleiten."],
        ["Ein Unbekannter ruft an und fragt nach einem Patienten. Was tust du?", ["Auskunft geben, wenn er freundlich ist", "Keine Auskunft, an die Fachperson weiterleiten", "Nur die Zimmernummer nennen"], 1, "Schweigepflicht."],
        ["Ein Sohn ist laut und verärgert. Was hilft?", ["Klar zurückweisen, so geht es nicht", "Ruhig bleiben, zuhören, Fachperson holen", "Weggehen, bis er sich beruhigt hat"], 1, "Hinter Ärger steckt oft Sorge."]
      ],
      FaGe: [
        ["Wann darfst du Angehörigen über die Pflege informieren?", ["Immer, Angehörige haben ein Recht darauf", "Mit Einverständnis, im Rahmen deiner Pflege", "Nie, das darf nur die Ärzteschaft"], 1, "Einverständnis zuerst."],
        ["Vor dem Austritt soll der Ehemann den Transfer lernen. Was ist deine Rolle?", ["Keine, das macht die Physiotherapie", "Anleiten, üben lassen, Rückmeldung geben", "Einmal vorzeigen, den Rest übt er zu Hause"], 1, "Anleitung mit Übung."],
        ["Eine Angehörige wirkt erschöpft und weint. Was tust du?", ["Nichts, das ist ihre private Sache", "Ansprechen, zuhören, der Fachperson HF melden", "Ihr sofort sagen, was sie anders machen soll"], 1, "Angehörige sind auch Betroffene."],
        ["Welche Auskunft gibst du nicht?", ["Wie die Nacht war, mit Einverständnis", "Prognose zur Genesung", "Wann das Mittagessen kommt"], 1, "Prognosen gehören zu Ärzteschaft."],
        ["Wie prüfst du am Telefon, wer anruft?", ["Gar nicht, Angehörige rufen ja an", "Nach Betriebsregel, z. B. Rückruf", "Nach der Stimme, die man kennt"], 1, "Identität sichern."]
      ],
      HF: [
        ["Eine Person ist urteilsunfähig. Wer entscheidet über medizinische Massnahmen?", ["Immer die ältesten Kinder der Person", "Die vertretungsberechtigte Person nach ZGB", "Das Pflegeteam nach bestem Wissen und Gewissen"], 1, "Reihenfolge gemäss Erwachsenenschutzrecht."],
        ["Wie bereitest du ein Angehörigengespräch vor?", ["Spontan, wenn die Angehörigen da sind", "Ziel, Teilnehmende, Einverständnis, Raum, Zeit", "Gar nicht, das Gespräch ergibt sich"], 1, "Struktur gibt Sicherheit."],
        ["Angehörige und Person haben unterschiedliche Wünsche zum Austritt. Was tust du?", ["Die Angehörigen entscheiden lassen, sie kennen sie besser", "Wille der urteilsfähigen Person ins Zentrum", "Ignorieren, der Sozialdienst regelt es"], 1, "Selbstbestimmung."],
        ["Was senkt Wiedereintritte nach Austritt?", ["Nichts, Wiedereintritte sind Zufall", "Gute Anleitung der Angehörigen", "Möglichst wenig Information, um nicht zu verunsichern"], 1, "Edukation wirkt."],
        ["Wie reagierst du auf fordernde Angehörige?", ["Sich rechtfertigen und alles erklären", "Gefühle anerkennen, Anliegen klären", "Den Kontakt auf das Nötigste reduzieren"], 1, "Deeskalierend und konkret."]
      ]
    },
    transfer: "Frage bei der nächsten Gelegenheit Angehörige: «Was sollten wir über die Person wissen, damit es ihr bei uns gut geht?» Gib die Antwort ans Team weiter.",
    src: "Schweizerisches Zivilgesetzbuch, Erwachsenenschutzrecht; BAG, Förderprogramm Entlastungsangebote für betreuende Angehörige"
  },
  {
    id: "deeskalation", topic: "Kommunikation", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Deeskalation",
    teaser: "Frühwarnzeichen erkennen, ruhig reagieren und sich selbst schützen, wenn eine Situation angespannt wird.",
    lead: "Aggression im Gesundheitswesen hat oft Ursachen wie Angst, Schmerzen, Überforderung, Kontrollverlust oder eine Hirnverletzung. Deeskalation heisst, die Spannung zu senken, bevor es zu Gewalt kommt, und dabei die eigene Sicherheit nie zu vergessen.",
    theory: [
      { h: "Frühwarnzeichen",
        list: ["Unruhe, Hin- und Hergehen", "Lauter werdende Stimme, Drohungen", "Angespannte Haltung, geballte Fäuste", "Starrer Blick oder Vermeiden von Blickkontakt", "Gerötetes Gesicht, schnelle Atmung"] },
      { h: "Eigene Sicherheit zuerst",
        list: ["Abstand halten, mehr als eine Armlänge", "Fluchtweg frei halten, für dich und für die Person", "Seitlich stehen, nicht frontal", "Nichts in der Hand halten, was als Waffe dienen kann, z. B. Schere oder Kugelschreiber", "Frühzeitig Hilfe holen, nie allein bleiben, wenn Gefahr droht"] },
      { h: "Deeskalierend kommunizieren",
        list: ["Ruhig und langsam sprechen, tiefe Stimme", "Person mit Namen ansprechen", "Gefühle benennen: «Ich sehe, dass Sie wütend sind.»", "Zuhören, nicht diskutieren oder belehren", "Keine Drohungen, keine Machtkämpfe", "Wahlmöglichkeiten anbieten", "Offene Hände zeigen, nicht berühren ohne Ankündigung"] },
      { h: "Nach dem Ereignis",
        p: ["Nach einem Vorfall braucht es eine Nachbesprechung im Team: Was ist passiert, was hat geholfen, was ändern wir? Vorfälle werden nach Betriebsregel gemeldet. Auch die betroffenen Mitarbeitenden brauchen Unterstützung, denn Aggression belastet."] }
    ],
    points: ["Frühwarnzeichen ernst nehmen", "Abstand, Fluchtweg, seitlich stehen", "Ruhig sprechen, Gefühle benennen, nicht diskutieren", "Früh Hilfe holen", "Nachbesprechung und Meldung"],
    merke: "Deine Sicherheit hat Vorrang. Wer sich selbst in Gefahr bringt, kann niemandem mehr helfen.",
    facts: ["In vielen Schweizer Institutionen wird das Deeskalationstraining ProDeMa angeboten.", "Menschen nach Schädel-Hirn-Trauma reagieren oft schneller gereizt, weil die Impulskontrolle gestört ist.", "Eine ruhige, tiefe Stimme wirkt nachweislich beruhigender als eine hohe, schnelle."],
    comp: {
      AGS: { do: ["Frühwarnzeichen erkennen und melden", "Ruhig bleiben, Abstand halten, Hilfe holen", "Sich selbst in Sicherheit bringen"], no: ["Allein in eine eskalierende Situation gehen", "Freiheitsbeschränkende Massnahmen"] },
      FaGe: { do: ["Deeskalierend kommunizieren", "Auslöser beobachten und dokumentieren", "Im Team nach vereinbartem Vorgehen handeln"], no: ["Über Zwangsmassnahmen entscheiden"] },
      HF: { do: ["Situation einschätzen und das Vorgehen im Team leiten", "Präventive Massnahmen planen, Auslöser reduzieren", "Nachbesprechung leiten, Vorfälle melden"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Ein Patient wird laut und ballt die Fäuste. Was tust du zuerst?", ["Näher gehen und ihn am Arm berühren", "Abstand halten, ruhig sprechen, Hilfe holen", "Laut und bestimmt Grenzen setzen"], 1, "Sicherheit zuerst."],
        ["Wo stehst du in einer angespannten Situation?", ["Zwischen Person und Tür blockierend", "Seitlich, mit freiem Fluchtweg", "Ganz nah"], 1, "Fluchtweg für beide frei."],
        ["Wie sprichst du?", ["Schnell und laut, damit er zuhört", "Ruhig, langsam, tiefe Stimme", "Gar nicht, Schweigen wirkt beruhigend"], 1, "Wirkt beruhigend."],
        ["Darfst du allein bleiben, wenn Gefahr droht?", ["Ja", "Nein, früh Hilfe holen", "Ja, wenn du die Person gut kennst"], 1, "Nie allein."],
        ["Warum kann eine Person aggressiv werden?", ["Weil sie einen schlechten Charakter hat", "Angst, Schmerz, Überforderung, Hirnverletzung", "Ohne Grund, das passiert einfach"], 1, "Ursachen verstehen."]
      ],
      FaGe: [
        ["Welche Aussage wirkt deeskalierend?", ["«Beruhigen Sie sich jetzt bitte sofort!»", "«Ich sehe, dass Sie wütend sind. Was ist passiert?»", "«Wenn Sie so weitermachen, rufe ich die Polizei.»"], 1, "Gefühle benennen statt drohen."],
        ["Was hältst du nicht in der Hand?", ["Nichts, Hände frei ist egal", "Scheren oder Kugelschreiber", "Ein Taschentuch"], 1, "Kann als Waffe dienen."],
        ["Was dokumentierst du nach einem Vorfall?", ["Nichts, um ihn nicht zu stigmatisieren", "Situation, Auslöser, Verhalten, Massnahmen", "«Patient war aggressiv»"], 1, "Beschreibend und konkret."],
        ["Warum Wahlmöglichkeiten anbieten?", ["Es spart Zeit bei der Pflege", "Gibt Kontrolle zurück, senkt Spannung", "Gar nicht, klare Anweisungen sind besser"], 1, "Kontrollverlust ist oft Auslöser."],
        ["Ein Patient nach SHT reagiert schnell gereizt. Was hilft vorbeugend?", ["Viele Reize und Besuch zur Ablenkung", "Reizarme Umgebung, Struktur, Pausen", "Häufige Zimmerwechsel für Abwechslung"], 1, "Überforderung vermeiden."]
      ],
      HF: [
        ["Was gehört nach einem aggressiven Vorfall dazu?", ["Nichts, der Vorfall ist ja vorbei und erledigt", "Nachbesprechung, Meldung, Unterstützung, Anpassung", "Nur eine kurze Meldung im Meldesystem"], 1, "Lernen und Schützen."],
        ["Welches Deeskalationstraining ist in der Schweiz verbreitet?", ["ProDeMa", "Kinästhetik", "Bobath"], 0, "Professionelles Deeskalationsmanagement."],
        ["Wie planst du präventiv bei wiederholter Aggression?", ["Gar nicht, Aggression ist grundsätzlich nicht planbar", "Auslöser analysieren, Struktur anpassen, einheitlich", "Nur ärztlich Medikamente gegen Unruhe verlangen"], 1, "Ursachenorientiert."],
        ["Wann ist eine Zwangsmassnahme zulässig?", ["Bei jeder starken Unruhe", "Nur als letztes Mittel nach Verfahren", "Nie, sie ist in der Schweiz verboten"], 1, "Verhältnismässigkeit."],
        ["Wie unterstützt du eine Lernende nach einem Übergriff?", ["Erklären, dass es zum Beruf gehört", "Gespräch anbieten, ernst nehmen, melden", "Ignorieren, damit sie nicht daran denkt"], 1, "Fürsorgepflicht."]
      ]
    },
    transfer: "Frage nach, welches Vorgehen dein Betrieb bei Aggression vorsieht: Alarmierung, Ansprechpersonen, Meldung. Wo findest du diese Informationen?",
    src: "ProDeMa; Walter G., Nau J., Oud N.: Aggression und Aggressionsmanagement"
  },
  {
    id: "transkulturell", topic: "Kommunikation", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Transkulturelle Pflege",
    teaser: "Jeder Mensch ist individuell. Stereotype vermeiden, offen fragen und professionell dolmetschen lassen.",
    lead: "In der Schweiz pflegen und werden Menschen aus vielen Ländern, Sprachen und Lebenswelten gepflegt. Transkulturelle Pflege heisst nicht, Listen über «Kulturen» auswendig zu lernen, sondern jedem Menschen offen und neugierig zu begegnen und die eigene Prägung zu reflektieren.",
    theory: [
      { h: "Kultur ist individuell",
        p: ["Kultur ist kein fester Rucksack, den alle Menschen aus einem Land gleich tragen. Sie verändert sich und mischt sich mit Bildung, Alter, Religion, Migrationsgeschichte und persönlichen Erfahrungen. Wer Menschen auf ihre Herkunft reduziert, riskiert Stereotype. Man spricht dann von Kulturalisierung."] },
      { h: "Transkulturelle Kompetenz",
        p: ["Die Schweizer Pflegewissenschaftlerin Dagmar Domenig beschreibt transkulturelle Kompetenz mit drei Säulen:"],
        list: ["Selbstreflexion: Welche Werte und Vorurteile bringe ich mit?", "Hintergrundwissen und Erfahrung: z. B. zu Migration, Gesundheitssystemen, Religion", "Narrative Empathie: Sich für die Geschichte und Sichtweise der Person interessieren"] },
      { h: "Offen fragen statt annehmen",
        list: ["«Was ist Ihnen bei der Pflege wichtig?»", "«Gibt es Gewohnheiten beim Essen, Beten oder bei der Körperpflege, die wir beachten sollen?»", "«Möchten Sie lieber von einer Frau oder einem Mann gepflegt werden?»", "«Wie erklären Sie sich Ihre Krankheit?»"] },
      { h: "Dolmetschen",
        p: ["Bei wichtigen Gesprächen, etwa zu Diagnose, Einwilligung oder Austritt, braucht es professionelle interkulturelle Dolmetschende, vor Ort oder per Telefon. Kinder oder Angehörige sollten nicht für medizinische Inhalte dolmetschen: Sie sind emotional beteiligt, übersetzen oft ungenau, und Kinder werden belastet."] }
    ],
    points: ["Kultur ist individuell und veränderlich", "Stereotype und Kulturalisierung vermeiden", "Selbstreflexion, Wissen, narrative Empathie", "Offen fragen statt annehmen", "Professionelle Dolmetschende für wichtige Gespräche"],
    merke: "Die wichtigste transkulturelle Frage ist einfach: «Was ist Ihnen wichtig?»",
    facts: ["In der Schweiz gibt es einen nationalen Telefondolmetschdienst, der rund um die Uhr in vielen Sprachen erreichbar ist.", "Auch Pflegende haben eine Kultur: Pünktlichkeit, Nähe und Distanz oder Schmerzäusserung sind kulturell geprägt.", "Gesundheitskompetenz hängt stark von Sprache ab. Wer Informationen nicht versteht, kann nicht mitentscheiden."],
    comp: {
      AGS: { do: ["Offen und respektvoll fragen, was der Person wichtig ist", "Wünsche, z. B. zur Pflege durch Frau oder Mann, weitergeben", "Eigene Vorurteile wahrnehmen"], no: ["Für medizinische Inhalte selbst dolmetschen oder Angehörige dolmetschen lassen"] },
      FaGe: { do: ["Individuelle Bedürfnisse in die Pflege einbeziehen", "Bedarf an Dolmetschenden erkennen und melden", "Kommunikationshilfen nutzen"], no: ["Wichtige Gespräche ohne gesicherte Verständigung führen"] },
      HF: { do: ["Professionelle Dolmetschende organisieren", "Transkulturelle Aspekte in der Pflegeplanung berücksichtigen", "Team zur Selbstreflexion anregen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Eine Patientin aus der Türkei ist neu bei euch. Was tust du?", ["Annehmen, dass sie kein Schweinefleisch isst", "Sie fragen, was ihr beim Essen wichtig ist", "Nichts beachten"], 1, "Fragen statt annehmen."],
        ["Was ist Kulturalisierung?", ["Kulturelle Unterschiede respektieren", "Einen Menschen auf seine Herkunft reduzieren", "Pflege, die auf die Kultur Rücksicht nimmt"], 1, "Führt zu Stereotypen."],
        ["Ein Patient wünscht sich Pflege durch einen Mann. Was tust du?", ["Erklären, dass das bei uns nicht geht", "Den Wunsch an die Fachperson weitergeben", "Den Wunsch ignorieren, alle pflegen gleich"], 1, "Wünsche ernst nehmen und weiterleiten."],
        ["Die Tochter will für ihre Mutter das Arztgespräch übersetzen. Ist das ideal?", ["Ja, die Tochter kennt die Mutter am besten", "Nein, besser professionelle Dolmetschende", "Egal, Hauptsache jemand übersetzt"], 1, "Angehörige sind emotional beteiligt."],
        ["Haben auch Pflegende eine Kultur?", ["Nein, Pflegende sind neutral", "Ja, z. B. bei Nähe und Pünktlichkeit", "Nur Pflegende aus dem Ausland"], 1, "Selbstreflexion gehört dazu."]
      ],
      FaGe: [
        ["Welche Frage ist offen und respektvoll?", ["«Bei Ihnen macht man das doch so, oder?»", "«Was ist Ihnen bei der Körperpflege wichtig?»", "«Sie verstehen sicher nichts.»"], 1, "Offen und individuell."],
        ["Eine Person versteht deine Erklärungen zur Medikation nicht. Was tust du?", ["Lauter und langsamer sprechen", "Dolmetschende melden, Hilfsmittel nutzen", "Weitermachen, sie wird schon nicken"], 1, "Sicherheit braucht Verständigung."],
        ["Was gehört zu narrativer Empathie?", ["Interesse an der Geschichte der Person", "Mitleid zeigen und die Person trösten", "Eigene ähnliche Geschichten erzählen"], 0, "Zuhören und verstehen."],
        ["Darf ein 12-jähriges Kind für medizinische Informationen dolmetschen?", ["Ja, wenn die Familie es ausdrücklich so wünscht", "Nein, das belastet das Kind und ist ungenau", "Ja, wenn es gut Deutsch kann und mitkommt"], 1, "Professionelle Lösung suchen."],
        ["Eine Patientin äussert Schmerzen sehr expressiv. Wie reagierst du?", ["Sie übertreibt, das ist kulturell", "Ernst nehmen und systematisch erfassen", "Ignorieren, bis sie sich beruhigt"], 1, "Schmerzausdruck ist kulturell geprägt, Schmerz ist real."]
      ],
      HF: [
        ["Welche drei Säulen beschreibt Domenig?", ["Sprache, Religion und Essgewohnheiten", "Selbstreflexion, Hintergrundwissen, narrative Empathie", "Wissen über Länder, Herkunft und Traditionen"], 1, "Transkulturelle Kompetenz."],
        ["Für ein Austrittsgespräch fehlt die gemeinsame Sprache. Was organisierst du?", ["Den Nachbarn, der die Sprache spricht", "Professionelle Dolmetschende", "Ein Übersetzungsprogramm auf dem Handy"], 1, "Für Einwilligung und Verständnis zentral."],
        ["Was ist das Risiko von «Kultur-Checklisten»?", ["Keines, sie sparen Zeit", "Stereotype, die Person wird übersehen", "Zu viel Wissen verwirrt die Pflege"], 1, "Individuum vor Gruppe."],
        ["Wie förderst du Selbstreflexion im Team?", ["Gar nicht, das ist Privatsache", "Fallbesprechungen zu Werten und Vorannahmen", "Nur Schulungen über einzelne Länder"], 1, "Eigene Prägung bewusst machen."],
        ["Warum ist Gesundheitskompetenz in der Transkulturellen Pflege wichtig?", ["Ist sie nicht, die Pflege erklärt ja", "Wer nicht versteht, kann nicht mitentscheiden", "Sie ist nur für die Ärzteschaft wichtig"], 1, "Verständliche Information ist Chancengleichheit."]
      ]
    },
    transfer: "Frage heute eine Person bewusst: «Was ist Ihnen bei der Pflege wichtig?» Notiere, was du dabei Neues erfährst.",
    src: "Domenig D.: Transkulturelle Kompetenz; INTERPRET Schweiz; BAG, Chancengleichheit in der Gesundheitsversorgung"
  },
  {
    id: "lernen", topic: "Berufsrolle", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Lernen in der Praxis",
    teaser: "Drei Lernorte, Lernziele, Reflexion und wie du Lernbegleitungen und Fehler für dich nutzt.",
    lead: "In der Pflegeausbildung lernst du an mehreren Orten. Die Praxis ist dabei kein Ort, an dem du einfach mitarbeitest, sondern ein Lernort. Wer aktiv fragt, reflektiert und Ziele setzt, lernt schneller und sicherer.",
    theory: [
      { h: "Die Lernorte",
        table: { head: ["Ausbildung", "Lernorte"], rows: [
          ["AGS EBA und FaGe EFZ", "Lehrbetrieb, Berufsfachschule und überbetriebliche Kurse (üK)"],
          ["Pflege HF", "Höhere Fachschule, Praxis in Praktika und Lernbereich Training und Transfer (LTT)"] ] },
        after: "Die Lernorte arbeiten zusammen. Was du in der Schule lernst, übst du in der Praxis, und Fragen aus der Praxis nimmst du in die Schule mit." },
      { h: "Lernziele und Lernbegleitung",
        list: ["Setze dir konkrete Ziele für Woche oder Einsatz, z. B. «Ich führe bis Ende Monat selbständig einen Transfer mit Drehscheibe durch»", "Bespreche Ziele mit deiner Berufsbildnerin oder deinem Berufsbildner", "Nutze Lernbegleitungen aktiv: Bereite Fragen vor", "Hole Feedback ein und dokumentiere deinen Fortschritt, z. B. im Lernjournal"] },
      { h: "Reflexion",
        p: ["Reflexion heisst, eine Situation bewusst nachzudenken: Was ist passiert? Was habe ich gedacht und gefühlt? Was lief gut, was nicht? Was mache ich beim nächsten Mal anders? Ein einfaches Modell dafür ist der Reflexionskreis nach Gibbs."] },
      { h: "Fehler als Lernchance",
        p: ["Fehler passieren allen, auch erfahrenen Fachpersonen. Wichtig ist, sie sofort zu melden, damit Schaden verhindert wird, und daraus zu lernen. Eine gute Fehlerkultur fragt nicht «Wer war es?», sondern «Wie konnte es passieren und wie verhindern wir es?»"] }
    ],
    points: ["Praxis ist ein Lernort", "Konkrete Lernziele setzen und besprechen", "Lernbegleitungen vorbereiten, Feedback einholen", "Reflektieren: Was, warum, was nächstes Mal?", "Fehler sofort melden und daraus lernen"],
    merke: "Es gibt keine dummen Fragen. Gefährlich ist nur, was du nicht fragst.",
    facts: ["Der Reflexionskreis von Graham Gibbs stammt aus dem Jahr 1988 und hat sechs Schritte: Beschreibung, Gefühle, Bewertung, Analyse, Schlussfolgerung, Aktionsplan.", "Lernende, die ihre Lernziele schriftlich festhalten, erreichen sie häufiger.", "Auch in der Luftfahrt gilt: Gemeldete Fehler machen das System sicherer."],
    comp: {
      AGS: { do: ["Eigenes Verhalten beschreiben und daraus Folgerungen ziehen", "Prüfen, ob die eigenen Ressourcen für einen Auftrag reichen, sonst Hilfe holen", "Rollen im Team kennen"], no: ["Aufträge ausführen, für die du nicht ausgebildet bist"] },
      FaGe: { do: ["Lernziele selbst formulieren und verfolgen", "Lernsituationen und Praxisaufträge reflektieren", "Wissen aus Schule und üK in die Praxis übertragen"], no: ["Verrichtungen ausführen, bei denen du unsicher bist: Du darfst und sollst ablehnen"] },
      HF: { do: ["Lernprozess selbständig steuern", "Praxis wissenschaftlich begründet reflektieren", "Zunehmend Verantwortung übernehmen und andere Lernende anleiten"], no: ["Verantwortung ohne Absprache übernehmen, die deinem Ausbildungsstand nicht entspricht"] }
    },
    quiz: {
      AGS: [
        ["Du sollst eine Aufgabe übernehmen, die du noch nie gemacht hast. Was tust du?", ["Einfach machen, so lernt man am schnellsten", "Sagen, dass du es nicht kannst, Hilfe holen", "Heimlich ein Video im Internet anschauen"], 1, "Ressourcen prüfen und Hilfe holen gehört zu deiner Kompetenz."],
        ["Was ist ein Lernort?", ["Nur die Berufsfachschule", "Lehrbetrieb, Berufsfachschule und üK", "Nur die Lernplattform im Internet"], 1, "Drei Lernorte."],
        ["Dir ist ein Fehler passiert. Was tust du?", ["Verschweigen", "Sofort melden", "Abwarten, ob es jemand merkt"], 1, "So wird Schaden verhindert."],
        ["Wie bereitest du eine Lernbegleitung vor?", ["Gar nicht, sie ergibt sich spontan", "Fragen und Situationen notieren", "Nur zuhören, was gesagt wird"], 1, "Aktiv lernen."],
        ["Was heisst reflektieren?", ["Die Situation genau gleich wiederholen", "Nachdenken und daraus lernen", "Andere für ihre Fehler kritisieren"], 1, "Was lief gut, was nächstes Mal anders?"]
      ],
      FaGe: [
        ["Welches Lernziel ist konkret?", ["«Ich möchte in diesem Monat in allem besser werden.»", "«Ich führe bis Ende Monat eine s.c. Injektion selbständig durch.»", "«Ich will mehr lernen und mich weiterentwickeln.»"], 1, "Konkret und überprüfbar."],
        ["Was sind die Schritte nach Gibbs?", ["Beschreibung, Gefühle, Bewertung, Analyse, Schluss, Plan", "Planen, Durchführen, Kontrollieren, Verbessern", "Beobachten, Messen, Melden, Dokumentieren"], 0, "Sechs Schritte."],
        ["Wozu dient ein Lernjournal?", ["Für die Zeugnisnoten der Berufsfachschule", "Lernfortschritt und Reflexion festhalten", "Für Patientendaten und gemessene Werte"], 1, "Ohne Patientennamen führen."],
        ["Was fragt eine gute Fehlerkultur?", ["Wer war es und welche Konsequenzen folgen?", "Wie konnte es passieren, wie verhindern wir es?", "Gar nichts, Fehler passieren einfach im Alltag"], 1, "Systemisch lernen."],
        ["Du bist bei einer Verrichtung unsicher. Was ist richtig?", ["Trotzdem machen, das ist eine gute Übung", "Ablehnen oder Begleitung verlangen", "Die Aufgabe an eine AGS weitergeben"], 1, "Sicherheit vor Tempo."]
      ],
      HF: [
        ["Was ist der LTT?", ["Ein Test am Ende des Semesters", "Lernbereich Training und Transfer", "Ein Lehrbuch für die Praxis"], 1, "Brücke zwischen Schule und Praxis."],
        ["Wie begründest du dein Handeln in der Reflexion?", ["Mit der Gewohnheit und Routine der Station", "Mit Fachwissen, Evidenz, Situation der Person", "Mit der eigenen Meinung und Erfahrung"], 1, "Wissenschaftlich begründet."],
        ["Eine FaGe-Lernende fragt dich etwas, das du nicht weisst. Was tust du?", ["Eine plausible Antwort raten", "Ehrlich sagen, gemeinsam nachschauen", "Ausweichen und das Thema wechseln"], 1, "Vorbild für Lernkultur."],
        ["Was tust du nach einem Medikationsfehler?", ["Verschweigen, wenn nichts passiert ist", "Melden, Person schützen, Ursachen suchen", "Allein korrigieren und weiterarbeiten"], 1, "Meldesysteme machen sicherer."],
        ["Wie übernimmst du zunehmend Verantwortung?", ["Sofort alles allein übernehmen", "Schrittweise und in Absprache", "Gar nicht, das kommt nach dem Diplom"], 1, "Begleitete Entwicklung."]
      ]
    },
    transfer: "Formuliere heute ein konkretes Lernziel für diese Woche und besprich es mit deiner Berufsbildnerin oder deinem Berufsbildner.",
    src: "Bildungspläne AGS EBA und FaGe EFZ (OdASanté); Rahmenlehrplan Pflege HF; Gibbs G.: Learning by Doing (1988)"
  },
  {
    id: "dokumentation", topic: "Berufsrolle", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Pflegedokumentation",
    teaser: "Warum dokumentieren, und wie schreibe ich beschreibend statt wertend, präzise und rechtlich sicher?",
    lead: "Die Pflegedokumentation ist das Gedächtnis des Teams. Sie sichert die Kontinuität zwischen den Diensten, macht Pflege nachvollziehbar und ist ein rechtliches Dokument.",
    theory: [
      { h: "Wozu dokumentieren?",
        list: ["Informationsweitergabe zwischen Diensten und Berufsgruppen", "Nachweis der erbrachten Pflege, auch rechtlich", "Grundlage für Pflegeplanung und Evaluation", "Qualitätssicherung und Leistungserfassung"] },
      { h: "Beschreiben statt bewerten",
        table: { head: ["Wertend", "Beschreibend"], rows: [
          ["«Patient ist aggressiv.»", "«Patient schreit beim Waschen ‹Lassen Sie mich in Ruhe›, schlägt mit der rechten Hand in Richtung Pflegeperson.»"],
          ["«Hat gut gegessen.»", "«Hat das Mittagessen zu etwa drei Vierteln gegessen.»"],
          ["«Ist schlecht drauf.»", "«Spricht wenig, antwortet kurz, sagt: ‹Ich mag heute nicht.›»"],
          ["«Wunde sieht gut aus.»", "«Wunde trocken, Wundränder reizlos, keine Rötung.»"] ] } },
      { h: "Grundsätze",
        list: ["Zeitnah, idealerweise direkt nach der Tätigkeit", "Objektiv, konkret, mit Zahlen und Zeiten", "Aussagen der Person wörtlich in Anführungszeichen", "Nur selbst Beobachtetes und Durchgeführtes dokumentieren", "Nur betrieblich erlaubte Abkürzungen", "Nichts löschen oder unleserlich machen: Korrekturen nachvollziehbar"] },
      { h: "Rechtliche Bedeutung",
        p: ["Im Streitfall gilt oft der Grundsatz: Was nicht dokumentiert ist, gilt als nicht gemacht. Die Dokumentation ist vertraulich und unterliegt dem Berufsgeheimnis und dem Datenschutz."] }
    ],
    points: ["Dokumentation ist das Gedächtnis des Teams", "Beschreibend statt wertend", "Zeitnah, konkret, mit Zahlen", "Zitate in Anführungszeichen", "Was nicht dokumentiert ist, gilt als nicht gemacht"],
    merke: "Schreibe so, dass eine Kollegin, die die Person nie gesehen hat, genau versteht, was passiert ist.",
    facts: ["Wertende Begriffe wie «unkooperativ» begleiten eine Person oft durch alle Dienste und prägen das Bild, das andere sich machen.", "In der elektronischen Dokumentation ist jede Änderung mit Benutzerkennung und Zeit nachvollziehbar.", "Gute Dokumentation spart Zeit beim Rapport."],
    comp: {
      AGS: { do: ["Eigene Beobachtungen und durchgeführte Tätigkeiten nach Betriebsregel dokumentieren oder weitergeben", "Beschreibend formulieren", "Werte wie Gewicht und Vitalzeichen korrekt eintragen"], no: ["Pflegeplanung ändern", "Für andere dokumentieren"] },
      FaGe: { do: ["Pflegehandlungen und Beobachtungen im Verlaufsbericht dokumentieren", "Medizinaltechnische Verrichtungen und Medikamentengaben dokumentieren", "Bilanzen und Assessments erfassen"], no: ["Pflegediagnosen festlegen"] },
      HF: { do: ["Pflegeprozess vollständig dokumentieren, inklusive Planung und Evaluation", "Dokumentationsqualität im Team fördern", "Rechtlich relevante Ereignisse sorgfältig festhalten"], no: ["Als Studierende HF: Einträge nach Betriebsregel gegenlesen lassen"] }
    },
    quiz: {
      AGS: [
        ["Welcher Eintrag ist beschreibend?", ["«Frau B. war heute schwierig und unkooperativ.»", "«Frau B. lehnte das Duschen zweimal ab: ‹Mir ist kalt.›»", "«Frau B. ist mühsam bei der Körperpflege.»"], 1, "Konkret und mit Zitat."],
        ["Wann dokumentierst du?", ["Am Ende der Woche zusammengefasst", "Zeitnah nach der Tätigkeit", "Nur wenn etwas Besonderes war"], 1, "Sonst gehen Details verloren."],
        ["Darfst du für eine Kollegin dokumentieren, was sie gemacht hat?", ["Ja, wenn sie keine Zeit hat", "Nein, nur selbst Durchgeführtes", "Ja, wenn sie es dir genau sagt"], 1, "Jede Person dokumentiert ihre eigene Arbeit."],
        ["Wie notierst du das Essen?", ["«Gut und mit Appetit gegessen»", "«Etwa die Hälfte gegessen»", "«Hatte Hunger, alles gut»"], 1, "Mengen angeben."],
        ["Was gilt, wenn etwas nicht dokumentiert ist?", ["Es gilt trotzdem als gemacht", "Es gilt oft als nicht gemacht", "Das ist egal, wenn es gemacht wurde"], 1, "Dokumentation ist ein rechtliches Dokument."]
      ],
      FaGe: [
        ["Wie dokumentierst du eine Aussage der Person?", ["Sinngemäss in eigenen Worten", "Wörtlich in Anführungszeichen", "Gar nicht, nur Beobachtungen"], 1, "So bleibt sie unverfälscht."],
        ["Welcher Wundeintrag ist präzise?", ["«Wunde sieht heute gut aus, heilt schön»", "«Wunde 2 × 3 cm, reizlos, wenig seröses Exsudat»", "«Wunde ok, Verband gewechselt, alles in Ordnung»"], 1, "Messbar und beschreibend."],
        ["Du hast einen Fehler im elektronischen Eintrag. Was tust du?", ["Löschen, ohne Spuren zu hinterlassen", "Nachvollziehbar korrigieren", "Ignorieren, es ist ja nur klein"], 1, "Nachvollziehbarkeit."],
        ["Welche Abkürzungen darfst du verwenden?", ["Alle, die du aus der Schule kennst", "Nur betrieblich festgelegte", "Eigene, wenn sie verständlich sind"], 1, "Sonst entstehen Missverständnisse."],
        ["Wann dokumentierst du eine Medikamentengabe?", ["Vorher, damit es nicht vergessen geht", "Direkt nach der Gabe", "Am Ende des Dienstes"], 1, "Nie im Voraus."]
      ],
      HF: [
        ["Warum sind wertende Begriffe wie «unkooperativ» problematisch?", ["Sie sind zu lang für die Dokumentation", "Sie sind wertend und nicht überprüfbar", "Sie sind korrekt, wenn es stimmt"], 1, "Beschreibung statt Etikett."],
        ["Was gehört zur vollständigen Prozessdokumentation?", ["Nur der tägliche Verlaufsbericht der Pflege", "Assessment, Diagnosen, Ziele, Massnahmen, Evaluation", "Nur die Vitalzeichen und die Medikamentenliste"], 1, "Der ganze Pflegeprozess."],
        ["Nach einem Sturz: Was dokumentierst du?", ["«Gestürzt, keine Verletzung, Bett tief»", "Zeitpunkt, Umstände, Befunde, Massnahmen, Information", "Nichts, das separate Sturzprotokoll reicht aus"], 1, "Rechtlich relevant und vollständig."],
        ["Wie förderst du Dokumentationsqualität?", ["Gar nicht, alle schreiben eben anders", "Feedback, Beispiele, gemeinsame Standards", "Nur strenge Kontrollen mit Sanktionen"], 1, "Lernen im Team."],
        ["Welchem Schutz unterliegt die Dokumentation?", ["Keinem, es sind interne Notizen", "Berufsgeheimnis und Datenschutz", "Nur dem Urheberrecht"], 1, "Gesundheitsdaten sind besonders schützenswert."]
      ]
    },
    transfer: "Lies deine letzten drei Einträge. Findest du wertende Begriffe? Formuliere einen davon beschreibend um.",
    src: "Thiemes Pflege (Thieme Verlag); SBK, Ethik und Recht in der Pflege; Bundesgesetz über den Datenschutz (DSG)"
  },
  {
    id: "datenschutz", topic: "Berufsrolle", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Berufsgeheimnis und Datenschutz",
    teaser: "Was du wem sagen darfst, warum Gesundheitsdaten besonders geschützt sind und typische Fallen im Alltag.",
    lead: "Wer im Gesundheitswesen arbeitet, erfährt sehr persönliche Dinge. Patientinnen und Patienten vertrauen darauf, dass diese Informationen geschützt bleiben. Das Berufsgeheimnis gilt auch für Lernende und Studierende.",
    theory: [
      { h: "Rechtliche Grundlagen",
        p: ["Das Strafgesetzbuch (Art. 321 StGB) schützt das Berufsgeheimnis. Es gilt für Gesundheitsfachpersonen, ihre Hilfspersonen und ausdrücklich auch für Studierende. Wer ein Geheimnis unbefugt weitergibt, kann bestraft werden.",
            "Das Datenschutzgesetz (DSG) bezeichnet Gesundheitsdaten als besonders schützenswerte Personendaten. Für sie gelten strenge Regeln."] },
      { h: "Was ist erlaubt?",
        list: ["Informationen im Behandlungsteam, soweit sie für die Behandlung nötig sind", "Weitergabe mit Einwilligung der Person", "Weitergabe bei gesetzlicher Pflicht oder Entbindung durch die Aufsichtsbehörde"] },
      { h: "Typische Fallen im Alltag",
        list: ["Gespräche über Patientinnen und Patienten im Lift, in der Kantine, im Zug", "Fotos oder Posts in sozialen Medien, auch ohne Namen", "Bildschirm nicht gesperrt, Akten offen liegen gelassen", "Telefonauskünfte an Unbekannte", "Dossiers von Personen anschauen, die man nicht betreut, z. B. Bekannte", "Patientennamen in Lernjournal, Praxisauftrag oder Chat mit Kolleginnen"] },
      { h: "Auch nach der Arbeit",
        p: ["Das Berufsgeheimnis gilt zeitlich unbeschränkt, auch nach Ende der Ausbildung oder Anstellung. Für Lernaufträge werden Daten anonymisiert: keine Namen, keine Geburtsdaten, keine Details, die eine Person erkennbar machen."] }
    ],
    points: ["Berufsgeheimnis gilt auch für Lernende und Studierende", "Gesundheitsdaten sind besonders schützenswert", "Weitergabe nur im Team nach Bedarf, mit Einwilligung oder gesetzlicher Grundlage", "Keine Gespräche in der Öffentlichkeit, keine Fotos, Bildschirm sperren", "Lernaufträge anonymisieren"],
    merke: "Frage dich vor jeder Weitergabe: Braucht diese Person diese Information für die Behandlung?",
    facts: ["Elektronische Dossiers protokollieren jeden Zugriff. Wer ohne Grund ins Dossier einer bekannten Person schaut, kann ermittelt werden.", "Auch ein Foto vom Stationszimmer kann Patientendaten zeigen, zum Beispiel auf einem Bildschirm im Hintergrund.", "Seit September 2023 gilt in der Schweiz das revidierte Datenschutzgesetz."],
    comp: {
      AGS: { do: ["Schweigepflicht einhalten, auch nach der Arbeit", "Telefonanfragen an die Fachperson weiterleiten", "Keine Fotos oder Posts"], no: ["Auskünfte an Angehörige oder Dritte zu Gesundheitsdaten"] },
      FaGe: { do: ["Daten nur im nötigen Umfang weitergeben", "Bildschirm sperren, Akten sichern", "Lernaufträge anonymisieren"], no: ["Dossiers ohne Behandlungsauftrag öffnen"] },
      HF: { do: ["Informationsflüsse im Team datenschutzkonform gestalten", "Einwilligungen und Vertretungsrechte klären", "Bei Verstössen handeln und melden"], no: ["Weitergabe ohne Rechtsgrundlage, z. B. an Arbeitgeber oder Versicherungen ohne Einwilligung"] }
    },
    quiz: {
      AGS: [
        ["Gilt das Berufsgeheimnis auch für dich als Lernende?", ["Nein", "Ja", "Nur nach dem Abschluss"], 1, "Auch für Lernende und Hilfspersonen."],
        ["Im Bus erzählst du einer Kollegin von einem Patienten, ohne Namen. Ist das in Ordnung?", ["Ja, wenn du keinen Namen nennst", "Nein, Personen sind trotzdem erkennbar", "Ja, wenn du leise sprichst"], 1, "Keine Patientengespräche in der Öffentlichkeit."],
        ["Darfst du ein lustiges Foto vom Stationsalltag posten, auf dem im Hintergrund ein Bildschirm zu sehen ist?", ["Ja", "Nein", "Nur in Stories"], 1, "Patientendaten können sichtbar sein."],
        ["Eine Nachbarin fragt dich, ob Herr M. bei euch liegt. Was sagst du?", ["Ja, er liegt bei uns auf der Station", "Darüber darf ich keine Auskunft geben", "Er liegt im Zimmer 12, aber nicht mehr lange"], 1, "Schon der Aufenthalt ist geschützt."],
        ["Wie lange gilt das Berufsgeheimnis?", ["Bis Dienstende", "Bis zum Lehrabschluss", "Zeitlich unbeschränkt"], 2, "Auch nach der Ausbildung."]
      ],
      FaGe: [
        ["Darfst du das Dossier deiner Tante öffnen, die auf einer anderen Station liegt?", ["Ja, aus Sorge um die Familie", "Nein, nur mit Behandlungsauftrag", "Ja, wenn du nur liest"], 1, "Zugriffe werden protokolliert."],
        ["Was gehört in dein Lernjournal?", ["Name und Diagnose der Person", "Anonymisierte Beschreibung", "Ein Foto der Wunde"], 1, "Anonymisieren."],
        ["Was bezeichnet das DSG als besonders schützenswert?", ["Lieblingsessen", "Gesundheitsdaten", "Wetter"], 1, "Strenge Regeln."],
        ["Du verlässt kurz den Computer im Stationszimmer. Was tust du?", ["Offen lassen, du bist gleich zurück", "Bildschirm sperren", "Den Computer ganz ausschalten"], 1, "Schützt vor unbefugtem Einblick."],
        ["Im Team-Chat auf dem privaten Handy werden Patientennamen ausgetauscht. Was ist richtig?", ["Erlaubt, es ist praktisch und schnell", "Nicht erlaubt, nur sichere betriebliche Kanäle", "Erlaubt, wenn nur Initialen verwendet werden"], 1, "Private Chats sind nicht datenschutzkonform."]
      ],
      HF: [
        ["Welches Gesetz schützt das Berufsgeheimnis?", ["Art. 321 Strafgesetzbuch", "Strassenverkehrsgesetz", "Arbeitsgesetz"], 0, "Gilt auch für Studierende."],
        ["Der Arbeitgeber eines Patienten ruft an und fragt nach der Diagnose. Was tust du?", ["Auskunft geben, er zahlt den Lohn", "Keine Auskunft ohne Einwilligung", "Nur die Prognose mitteilen"], 1, "Arbeitgeber haben kein Auskunftsrecht."],
        ["Wann ist eine Weitergabe ohne Einwilligung erlaubt?", ["Nie, unter keinen Umständen", "Bei gesetzlicher Pflicht oder Entbindung", "Wenn es dringend und wichtig erscheint"], 1, "Klare Rechtsgrundlage nötig."],
        ["Du merkst, dass eine Kollegin Dossiers ohne Grund öffnet. Was tust du?", ["Nichts, das ist allein ihre Sache", "Ansprechen und nach Betriebsregel melden", "Mitmachen, das machen ohnehin alle"], 1, "Verstoss gegen Berufsgeheimnis."],
        ["Was gilt bei einer urteilsunfähigen Person für Auskünfte an Angehörige?", ["Alle Angehörigen erhalten alles", "Die vertretungsberechtigte Person", "Niemand erhält Auskunft"], 1, "Nach Erwachsenenschutzrecht."]
      ]
    },
    transfer: "Prüfe dein Handy: Gibt es Fotos oder Chats mit Patientendaten? Lösche sie und sprich im Team über sichere Kanäle.",
    src: "Schweizerisches Strafgesetzbuch Art. 321; Bundesgesetz über den Datenschutz (DSG, 2023); SBK, Ethik und Recht"
  },
  {
    id: "resilienz", topic: "Berufsrolle", levels: ["AGS","FaGe","HF"], min: 7,
    title: "Selbstpflege und Resilienz",
    teaser: "Belastung erkennen, Grenzen setzen und Unterstützung holen. Gesund bleiben in der Ausbildung.",
    lead: "Pflege ist sinnvoll und schön, aber auch körperlich und emotional fordernd. Schichtarbeit, schwierige Situationen und Lernen gleichzeitig kosten Kraft. Wer gut für sich sorgt, kann auch gut für andere sorgen.",
    theory: [
      { h: "Was ist Resilienz?",
        p: ["Resilienz ist die Fähigkeit, mit Belastungen umzugehen und sich nach schwierigen Situationen wieder zu erholen. Sie ist nicht angeboren und fertig, sondern lässt sich stärken, zum Beispiel durch gute Beziehungen, Selbstwirksamkeit und gesunde Gewohnheiten."] },
      { h: "Warnzeichen für Überlastung",
        list: ["Dauernde Müdigkeit, schlechter Schlaf", "Gereiztheit, Rückzug, weniger Freude", "Kopfschmerzen, Magenprobleme, häufige Infekte", "Konzentrationsprobleme, mehr Fehler", "Gedanken an die Arbeit lassen nicht los"] },
      { h: "Was hilft",
        list: ["Pausen wirklich machen, trinken und essen", "Schlaf schützen, besonders nach Nachtdiensten", "Bewegung und Ausgleich in der Freizeit", "Mit Vertrauenspersonen reden", "Grenzen setzen und Nein sagen lernen", "Belastende Situationen nachbesprechen", "Früh Hilfe holen bei Berufsbildner, Lehrperson oder Beratungsstelle"] },
      { h: "Nach belastenden Ereignissen",
        p: ["Ein Todesfall, ein Notfall, ein eigener Fehler oder ein aggressiver Vorfall können lange nachwirken. Das ist eine normale Reaktion. Wer nach einem Fehler stark leidet, wird manchmal als «Second Victim» bezeichnet. Sprich darüber und nimm Nachbesprechungen und Unterstützungsangebote an. In einer akuten Krise erreichst du die Dargebotene Hand rund um die Uhr unter der Nummer 143."] }
    ],
    points: ["Resilienz lässt sich stärken", "Warnzeichen: Müdigkeit, Rückzug, Gereiztheit, Fehler", "Pausen, Schlaf, Bewegung, Austausch", "Grenzen setzen, Nein sagen", "Früh Hilfe holen, belastende Situationen besprechen"],
    merke: "Um Hilfe zu bitten ist kein Zeichen von Schwäche, sondern von Professionalität.",
    facts: ["Mitgefühlserschöpfung (Compassion Fatigue) entsteht, wenn man lange viel Mitgefühl gibt, ohne selbst aufzutanken.", "Schon kurze, echte Pausen ohne Handy senken nachweislich das Stresserleben.", "Die Dargebotene Hand ist in der Schweiz unter 143 rund um die Uhr erreichbar, anonym und kostenlos."],
    comp: {
      AGS: { do: ["Eigene Grenzen wahrnehmen und Hilfe holen", "Pausen einhalten", "Belastende Erlebnisse ansprechen"], no: ["Aufträge übernehmen, die dich überfordern, ohne es zu sagen"] },
      FaGe: { do: ["Belastung früh erkennen und ansprechen", "Nachbesprechungen nutzen", "Mitlernende unterstützen"], no: ["Dauerhaft Zusatzschichten übernehmen, ohne auf Erholung zu achten"] },
      HF: { do: ["Eigene Gesundheit bewusst pflegen", "Belastung im Team wahrnehmen und ansprechen", "Nachbesprechungen anregen, Lernende begleiten"], no: ["Belastungszeichen bei Lernenden übersehen oder bagatellisieren"] }
    },
    quiz: {
      AGS: [
        ["Du fühlst dich seit Wochen erschöpft und schläfst schlecht. Was tust du?", ["Durchbeissen, die Lehre dauert ja nicht ewig", "Mit der Berufsbildung oder Vertrauensperson sprechen", "Nichts sagen, um nicht schwach oder unfähig zu wirken"], 1, "Früh Hilfe holen."],
        ["Was ist eine echte Pause?", ["Am Handy Nachrichten beantworten", "Essen, trinken, kurz abschalten", "Im Sitzen Dokumentation nachführen"], 1, "Erholung braucht Abschalten."],
        ["Eine Patientin, die du betreut hast, ist gestorben. Du bist traurig. Ist das normal?", ["Nein, du bist zu empfindlich", "Ja, sprich darüber", "Nur bei Anfängern"], 1, "Gefühle gehören dazu."],
        ["Du sollst eine Aufgabe übernehmen und fühlst dich überfordert. Was tust du?", ["Trotzdem machen, irgendwie geht es", "Es sagen und Hilfe holen", "Sich für den Rest des Tages krank melden"], 1, "Ehrlichkeit schützt alle."],
        ["Welche Nummer erreicht die Dargebotene Hand?", ["117", "143", "144"], 1, "Rund um die Uhr, anonym."]
      ],
      FaGe: [
        ["Welches ist ein Warnzeichen für Überlastung?", ["Mehr Freude an der Arbeit", "Gereiztheit, Rückzug, mehr Fehler", "Guter und erholsamer Schlaf"], 1, "Ernst nehmen."],
        ["Was ist Compassion Fatigue?", ["Müdigkeit nach körperlicher Anstrengung", "Erschöpfung durch Mitgefühl ohne Auftanken", "Langeweile bei wenig Arbeit"], 1, "Mitgefühlserschöpfung."],
        ["Dir ist ein Fehler passiert und du kannst nicht mehr schlafen. Was hilft?", ["Verdrängen und nach vorne schauen", "Darüber sprechen, Unterstützung annehmen", "Mehr arbeiten, um sich abzulenken"], 1, "Second Victim braucht Unterstützung."],
        ["Eine Mitlernende wirkt seit Tagen bedrückt. Was tust du?", ["Nichts, sie soll sich selbst melden", "Ansprechen und Unterstützung anbieten", "Anderen davon erzählen"], 1, "Achtsam im Team."],
        ["Wie schützt du deinen Schlaf nach Nachtdienst?", ["Sofort Termine erledigen und später schlafen", "Dunkler, ruhiger Raum, feste Schlafzeit", "Kaffee trinken, um wach zu bleiben"], 1, "Erholung planen."]
      ],
      HF: [
        ["Was ist Resilienz?", ["Eine psychische Erkrankung nach Stress", "Belastungen bewältigen und sich erholen", "Ein Medikament gegen Stress und Angst"], 1, "Sie lässt sich stärken."],
        ["Wie unterstützt du das Team nach einem belastenden Notfall?", ["Gar nicht, alle sind Profis", "Nachbesprechung anregen, Raum für Gefühle", "Sofort zur Tagesordnung übergehen"], 1, "Debriefing hilft."],
        ["Was bedeutet Second Victim?", ["Ein zweiter Patient im selben Zimmer", "Fachperson, die nach einem Fehler leidet", "Eine Zeugin eines Zwischenfalls"], 1, "Braucht Unterstützung, nicht Schuld."],
        ["Eine Lernende macht seit Wochen mehr Fehler und wirkt erschöpft. Was tust du?", ["Nur die Fehler konsequent kritisieren", "Gespräch suchen, Unterstützung organisieren", "Ignorieren, das geht von selbst vorbei"], 1, "Fehler können ein Warnzeichen sein."],
        ["Warum ist Selbstpflege eine professionelle Aufgabe?", ["Ist sie nicht, das ist Privatsache", "Nur gesunde Fachpersonen pflegen sicher", "Wegen der Freizeitgestaltung"], 1, "Patientensicherheit beginnt bei dir."]
      ]
    },
    transfer: "Überlege dir: Was gibt dir nach einem anstrengenden Dienst Kraft? Plane diese Woche bewusst eine Sache davon ein.",
    src: "WHO, Burn-out; Dargebotene Hand Schweiz; Stiftung Patientensicherheit Schweiz, Second Victim"
  },
  {
    id: "ipa", topic: "Berufsrolle", levels: ["AGS","FaGe"], min: 10,
    title: "IPA-Vorbereitung: dein Weg zum Abschluss",
    teaser: "Was die individuelle praktische Arbeit ist, wie sie abläuft, wie sie bewertet wird und wie du dich gut vorbereitest.",
    lead: "Die IPA ist der praktische Teil deiner Abschlussprüfung. Du zeigst an deinem eigenen Arbeitsplatz, dass du deinen Beruf beherrschst. Wer weiss, was auf ihn zukommt, kann ruhiger und besser arbeiten.",
    theory: [
      { h: "Wichtig: Dein Kanton regelt die Details", warn: true,
        p: ["Schweizweit gleich sind die Grundregeln aus der Bildungsverordnung: Dauer der IPA, Gewichtung der Noten und die Bedingungen zum Bestehen. Wie die IPA in der Praxis abläuft, regelt jedoch jeder Kanton selbst. Diese Seite gibt dir einen Überblick, sie ersetzt nicht die Vorgaben deines Kantons."],
        list: ["Termine und Anmeldung", "Formulare, Planung und Aufgabenstellung", "Ablauf von Präsentation und Fachgespräch", "Bewertungsraster und Kriterien", "Hilfsmittel im Detail und Nachteilsausgleich"],
        after: "Informiere dich früh: beim kantonalen Amt für Berufsbildung, an deiner Berufsfachschule und bei deiner Berufsbildnerin oder deinem Berufsbildner. Massgebend sind immer die Unterlagen für dein Prüfungsjahr." },
      { h: "Was ist die IPA?",
        p: ["IPA heisst individuelle praktische Arbeit. Sie ist ein Teil des Qualifikationsverfahrens (QV) am Ende deiner Ausbildung. Du arbeitest an deinem gewohnten Arbeitsplatz, mit echten Klientinnen und Klienten, und zwei Prüfungsexpertinnen oder Prüfungsexperten beurteilen deine Leistung.",
            "Das QV besteht aus mehreren Teilen: der praktischen Arbeit (IPA), der schriftlichen Prüfung in Berufskenntnissen, der Allgemeinbildung und der Erfahrungsnote aus Betrieb und Schule. Die Regeln stehen in der Bildungsverordnung deines Berufs."] },
      { h: "AGS und FaGe im Vergleich",
        table: { head: ["", "AGS EBA", "FaGe EFZ"], rows: [
          ["Dauer der IPA", "3 bis 4 Stunden, mit integriertem Fachgespräch", "4 bis 6 Stunden"],
          ["Fachgespräch", "Im Rahmen der IPA", "Präsentation und Fachgespräch, zählen ein Drittel der IPA-Note"],
          ["Schriftliche Prüfung", "Berufskenntnisse, 2 Stunden", "Berufskenntnisse, 3 Stunden"],
          ["Erlaubte Hilfsmittel", "Lerndokumentation und Unterlagen der üK", "Lerndokumentation und Unterlagen der üK"],
          ["Bestanden, wenn", "IPA mindestens 4 und Gesamtnote mindestens 4", "IPA mindestens 4 und Gesamtnote mindestens 4"] ] },
        fig: "qvgewichtung", figcap: "So zählen die Teile zur Gesamtnote, gemäss Bildungsverordnung (Stand 2026)." },
      { h: "Der Ablauf",
        list: ["Vorbereitung: Deine vorgesetzte Fachkraft plant die IPA und legt fest, welche Handlungskompetenzen geprüft werden. Bei FaGe sind es mindestens vier", "Aufgabenstellung: Die Prüfungsexpertinnen oder Prüfungsexperten prüfen und genehmigen die Planung", "Durchführung: Du arbeitest an deinem Arbeitsplatz, die Pflegedokumentation gehört zur Prüfung", "Fachgespräch: Du erklärst und begründest dein Handeln. Ob eine Präsentation dazugehört und wie lange sie dauert, legt dein Kanton fest", "Bewertung: Die vorgesetzte Fachkraft schlägt eine Bewertung vor, das Expertenteam entscheidet"],
        after: "Die genauen Schritte, Fristen und Formulare unterscheiden sich von Kanton zu Kanton." },
      { h: "Gut vorbereitet",
        list: ["Führe deine Lerndokumentation laufend nach, du darfst sie in der IPA benutzen", "Übe Tätigkeiten, die oft geprüft werden, bis sie Routine sind, inklusive Händehygiene und Dokumentation", "Mach eine Probe-IPA und übe das Fachgespräch mit deiner Berufsbildnerin oder deinem Berufsbildner", "Begründe dein Handeln: Warum machst du es so? Was beobachtest du?", "Kenne deine Station: Abläufe, Material, Notfallnummern, Ansprechpersonen", "Kenne deine Grenzen: Was ausserhalb deiner Kompetenzen liegt, gibst du auch in der IPA ab", "Schlaf genug, iss vor der Prüfung und plane den Arbeitsweg"] },
      { h: "Am Prüfungstag",
        p: ["Stell dich den Expertinnen und Experten kurz vor und arbeite so, wie du es im Alltag tust. Sie wollen sehen, wie du sicher und personenzentriert handelst, nicht eine Show. Passiert dir ein Fehler, sprich ihn an und korrigiere ihn: Fehler erkennen und richtig reagieren zeigt Professionalität.",
            "Wenn du eine Lernschwierigkeit hast, zum Beispiel eine Legasthenie, kannst du einen Nachteilsausgleich beantragen. Kläre das früh mit deiner Berufsfachschule und deinem Betrieb."] }
    ],
    points: ["Grundregeln gelten schweizweit, Ablauf und Details regelt dein Kanton", "Die IPA ist der praktische Teil des QV an deinem Arbeitsplatz", "AGS: 3 bis 4 Stunden. FaGe: 4 bis 6 Stunden", "Bestanden mit IPA mindestens 4 und Gesamtnote mindestens 4", "Lerndokumentation und üK-Unterlagen sind erlaubte Hilfsmittel", "Handeln begründen, Grenzen kennen, Fehler ansprechen"],
    merke: "Prüfe die Vorgaben deines Kantons für dein Prüfungsjahr. Und am Prüfungstag gilt: Die IPA ist keine Show. Arbeite so sorgfältig wie im Alltag und begründe, warum du es so machst.",
    facts: ["Die IPA ist eine Fallnote: Ist sie unter 4, ist das QV nicht bestanden, auch wenn alle anderen Noten gut sind.", "Muss ein Teil des QV wiederholt werden, wird er ganz wiederholt, nicht nur einzelne Aufgaben.", "Die Prüfungsexpertinnen und Prüfungsexperten sind erfahrene Berufsleute. Sie wollen sehen, was du kannst, nicht dich hereinlegen."],
    comp: {
      AGS: { do: ["Lerndokumentation aktuell halten und mitbringen", "Pflege und Begleitung nach Auftrag sicher durchführen", "Beobachtungen weitergeben und dokumentieren nach Betriebsregel", "Im Fachgespräch dein Handeln erklären"], no: ["Tätigkeiten ausserhalb der AGS-Kompetenzen übernehmen, zum Beispiel Medikamente oder Injektionen, auch nicht in der IPA"] },
      FaGe: { do: ["Mehrere Handlungskompetenzen in einer echten Situation zeigen, auch medizinaltechnische Verrichtungen", "Pflegeprozess und Dokumentation sauber umsetzen", "Präsentation vorbereiten und im Fachgespräch fachlich begründen"], no: ["Aufgaben ausserhalb deiner Kompetenzen oder der betrieblichen Kompetenzregelung übernehmen, um zu beeindrucken"] }
    },
    quiz: {
      AGS: [
        ["Wie lange dauert die IPA bei AGS EBA?", ["1 Stunde ohne Fachgespräch", "3 bis 4 Stunden mit Fachgespräch", "2 Tage mit Präsentation"], 1, "So steht es in der Bildungsverordnung AGS EBA."],
        ["Welche Hilfsmittel darfst du in der IPA benutzen?", ["Das Handy mit eigenen Notizen", "Lerndokumentation und üK-Unterlagen", "Keine Hilfsmittel, alles auswendig"], 1, "Deshalb lohnt es sich, die Lerndokumentation laufend nachzuführen."],
        ["Wann hast du das QV bestanden?", ["Gesamtnote mindestens 4, die IPA zählt dazu", "IPA mindestens 4 und Gesamtnote mindestens 4", "Wenn alle Schulnoten mindestens 4 sind"], 1, "Die IPA ist eine Fallnote."],
        ["In der IPA soll eine Patientin eine Tablette nehmen. Was tust du?", ["Ich gebe sie, um zu zeigen, was ich kann", "Fachperson informieren, Medikamente sind nicht AGS", "Ich lasse es aus und sage nichts"], 1, "Grenzen kennen und abgeben ist auch in der IPA richtig."],
        ["Wo erfährst du, wie die IPA in deinem Kanton genau abläuft?", ["Nur hier auf der Website von Pflegepedia", "Beim kantonalen Amt, der Schule und der Berufsbildung", "Bei Mitlernenden aus anderen Kantonen"], 1, "Ablauf, Termine und Formulare regelt jeder Kanton selbst."]
      ],
      FaGe: [
        ["Wie lange dauert die praktische Arbeit (IPA) bei FaGe EFZ?", ["2 bis 3 Stunden", "4 bis 6 Stunden", "2 Tage mit Präsentation"], 1, "So steht es in der Bildungsverordnung FaGe EFZ."],
        ["Wie viel zählen Präsentation und Fachgespräch an der IPA-Note?", ["Gar nicht", "Ein Drittel", "Die Hälfte"], 1, "Zwei Drittel zählen Ausführung, Resultat und Dokumentation."],
        ["Wie stark zählt die praktische Arbeit an der Gesamtnote?", ["10 %", "30 %", "50 %"], 1, "Berufskenntnisse 30 %, Allgemeinbildung 20 %, Erfahrungsnote 20 %."],
        ["Was ist schweizweit gleich geregelt?", ["Termine, Formulare und genaue Abläufe", "Dauer, Gewichtung, Bedingungen zum Bestehen", "Ablauf und Dauer der Präsentation vor Ort"], 1, "Diese Grundregeln stehen in der Bildungsverordnung, die Details regelt der Kanton."],
        ["Deine IPA-Note ist 3,5, alle anderen Noten sind 5. Hast du bestanden?", ["Ja, der Durchschnitt reicht dafür aus", "Nein, die IPA muss mindestens 4 sein", "Ja, aber mit einer Auflage der Schule"], 1, "Die praktische Arbeit ist eine Fallnote."]
      ]
    },
    transfer: "Suche die QV-Unterlagen deines Kantons für dein Prüfungsjahr, zum Beispiel auf der Website des kantonalen Amts für Berufsbildung. Besprich sie mit deiner Berufsbildnerin oder deinem Berufsbildner und vereinbare eine Probe-IPA.",
    src: "Verordnung des SBFI über die berufliche Grundbildung FaGe EFZ, Art. 18 und 19 (Stand 1.1.2026); Verordnung des SBFI über die berufliche Grundbildung AGS EBA, Art. 16 und 17 (Stand 1.1.2026); kantonale Ausführungsbestimmungen zum QV"
  },
  {
    id: "koerperpflege", topic: "Pflegetechniken", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Körperpflege",
    teaser: "Waschen, Mundpflege und Hautbeobachtung: Körperpflege ist Pflege, Beobachtung und Training zugleich.",
    lead: "Die Körperpflege gehört zu den persönlichsten Momenten in der Pflege. Sie ist mehr als Sauberkeit: Du beobachtest Haut und Befinden, förderst die Selbständigkeit und schützt die Würde der Person.",
    theory: [
      { h: "Grundsätze",
        list: ["Ressourcen nutzen: Die Person wäscht, was sie selbst kann, du ergänzt", "Gewohnheiten erfragen: Duschen oder Waschen, morgens oder abends, welche Produkte", "Intimsphäre schützen: Tür zu, nur den Körperteil aufdecken, der gerade gewaschen wird", "Jeden Schritt ankündigen und Zeit lassen", "Hygiene: von sauber nach weniger sauber, für den Intimbereich einen eigenen Waschlappen"] },
      { h: "Ganzkörperwäsche im Bett",
        list: ["Material vorbereiten, Zimmer warm, Fenster zu", "Bett auf Arbeitshöhe, Händedesinfektion, Handschuhe bei Kontakt mit Ausscheidungen oder Schleimhaut", "Reihenfolge: Gesicht, Hals, Arme, Oberkörper, Beine, Rücken, zuletzt der Intimbereich", "Wasser wechseln, wenn es kalt oder verschmutzt ist, und vor dem Intimbereich", "Gut abtrocknen, besonders Hautfalten und Zehenzwischenräume", "Haut nach Hauttyp pflegen, nicht kräftig reiben"] },
      { h: "Haut beobachten",
        table: { head: ["Beobachtung", "Mögliche Bedeutung"], rows: [
          ["Rötung über Knochenvorsprüngen, zum Beispiel am Kreuzbein oder an der Ferse", "Beginnender Dekubitus: Fingertest, melden"],
          ["Gerötete, nässende Haut im Intimbereich bei Inkontinenz", "Inkontinenz-assoziierte Dermatitis durch Urin und Stuhl"],
          ["Rötung oder wunde Stellen in Hautfalten", "Intertrigo durch Feuchtigkeit und Reibung"],
          ["Trockene, schuppige Haut", "Flüssigkeitsmangel oder zu häufiges Waschen mit Seife"],
          ["Blaue Flecken", "Sturz, Blutverdünner, in seltenen Fällen Gewalt"] ] } },
      { h: "Mundpflege",
        p: ["Ein gepflegter Mund schützt vor Infektionen und vor Lungenentzündung, besonders bei Menschen mit Schluckstörung. Die Zähne werden zweimal täglich geputzt, Zahnprothesen herausgenommen und gereinigt.",
            "Kontrolliere dabei die Mundschleimhaut auf Beläge, Wunden, Druckstellen und Trockenheit. Bei Schluckstörung arbeitest du mit wenig Wasser und in aufrechter Position, damit nichts in die Atemwege gelangt."] },
      { h: "Besondere Situationen",
        list: ["Halbseitenlähmung: beim Anziehen zuerst die betroffene Seite, beim Ausziehen zuerst die gesunde", "Demenz: kurze Sätze, ein Schritt nach dem anderen, den Waschlappen in die Hand geben und die Bewegung anstossen", "Schmerzen: Körperpflege planen, wenn das Schmerzmittel wirkt, Pausen einbauen", "Diabetes: Füsse und Zehenzwischenräume genau ansehen und gut abtrocknen, keine heissen Fussbäder"] }
    ],
    points: ["So viel Unterstützung wie nötig, so wenig wie möglich", "Intimsphäre schützen, nur aufdecken, was gerade gewaschen wird", "Von sauber nach weniger sauber, Intimbereich zuletzt", "Haut beobachten, besonders über Knochen und in Hautfalten", "Mundpflege zweimal täglich, auch bei Zahnprothesen"],
    merke: "Bei der Körperpflege siehst du die ganze Haut. Was du dabei beobachtest, gehört in die Dokumentation und an die Fachperson.",
    facts: ["Die Inkontinenz-assoziierte Dermatitis entsteht durch Urin und Stuhl auf der Haut. Sie ist kein Dekubitus, wird aber oft damit verwechselt.", "Die Basale Stimulation nutzt die Körperpflege, um Menschen mit wenig Körperwahrnehmung zu erreichen, zum Beispiel mit einer belebenden oder einer beruhigenden Waschung.", "Schlechte Mundhygiene erhöht bei älteren und pflegebedürftigen Menschen das Risiko für eine Lungenentzündung."],
    comp: {
      AGS: { do: ["Körperpflege nach Pflegeplan durchführen und Ressourcen fördern", "Mund- und Prothesenpflege durchführen", "Haut und Befinden beobachten, Veränderungen melden und dokumentieren"], no: ["Hautveränderungen einschätzen und Behandlungen festlegen: Das macht die Fachperson"] },
      FaGe: { do: ["Körperpflege auch in komplexeren Situationen übernehmen, zum Beispiel bei Halbseitenlähmung oder Schmerzen", "Hautzustand einschätzen, dokumentieren und Prophylaxen einbauen", "AGS anleiten und Anpassungen des Plans mit der Fachperson besprechen"], no: ["Behandlung von Hautschäden ohne Verordnung oder Absprache festlegen"] },
      HF: { do: ["Unterstützungsbedarf einschätzen und die Körperpflege im Pflegeplan festlegen", "Konzepte wie Basale Stimulation oder Bobath gezielt einsetzen", "Hautschäden wie Inkontinenz-assoziierte Dermatitis und Dekubitus unterscheiden und Massnahmen planen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Welche Reihenfolge ist bei der Ganzkörperwäsche richtig?", ["Intimbereich zuerst, dann das Gesicht", "Gesicht zuerst, Intimbereich zuletzt", "Die Reihenfolge spielt keine Rolle"], 1, "Von sauber nach weniger sauber."],
        ["Wie schützt du die Intimsphäre beim Waschen?", ["Die Person ganz aufdecken, damit es schneller geht", "Tür schliessen und nur den Körperteil aufdecken, den du gerade wäschst", "Die Tür offen lassen, damit du Hilfe rufen kannst"], 1, "So schützt du Würde und Wärme."],
        ["Du siehst beim Waschen eine Rötung am Kreuzbein. Was tust du?", ["Die Stelle kräftig einmassieren", "Der Fachperson melden und dokumentieren", "Nichts, Rötungen sind normal"], 1, "Eine Rötung über Knochen kann ein beginnender Dekubitus sein. Massieren schadet."],
        ["Eine Patientin kann ihr Gesicht selbst waschen, braucht aber lange. Was tust du?", ["Du übernimmst, damit es schneller geht", "Du lässt ihr Zeit und unterstützt nur, wo es nötig ist", "Du lässt das Gesicht heute weg"], 1, "Jede eigene Bewegung ist Training."],
        ["Wie oft gehört die Mundpflege dazu?", ["Einmal pro Woche", "Mindestens zweimal täglich", "Nur wenn die Person danach fragt"], 1, "Ein gepflegter Mund schützt vor Infektionen."]
      ],
      FaGe: [
        ["Ein Patient mit Halbseitenlähmung links zieht ein Hemd an. Welcher Arm kommt zuerst in den Ärmel?", ["Der rechte, gesunde Arm", "Der linke, betroffene Arm", "Das spielt keine Rolle"], 1, "Anziehen: betroffene Seite zuerst. Ausziehen: gesunde Seite zuerst."],
        ["Die Haut im Intimbereich einer inkontinenten Patientin ist gerötet und nässend. Was liegt nahe?", ["Ein Dekubitus Kategorie 3", "Eine Inkontinenz-assoziierte Dermatitis", "Eine Allergie auf das Duschmittel"], 1, "Hautschutz und rasches Wechseln der Inkontinenzmaterialien sind zentral."],
        ["Was beachtest du bei der Mundpflege bei Schluckstörung?", ["Mit viel Wasser gründlich spülen", "Aufrechte Position und wenig Wasser", "Die Mundpflege weglassen"], 1, "Gerade hier ist Mundpflege wichtig, aber so, dass nichts aspiriert wird."],
        ["Wie unterstützt du eine Person mit Demenz beim Waschen?", ["Alles auf einmal erklären", "Kurze Sätze, ein Schritt nach dem anderen, Waschlappen in die Hand geben", "Alles übernehmen, das ist schneller"], 1, "Vertraute Bewegungen anzustossen erhält Fähigkeiten."],
        ["Worauf achtest du bei einer Person mit Diabetes besonders?", ["Auf ein heisses Fussbad für die Durchblutung", "Füsse und Zehenzwischenräume ansehen und gut abtrocknen", "Auf eine besonders kräftige Hautmassage"], 1, "Wegen Nervenschäden werden Verletzungen oft nicht gespürt."]
      ],
      HF: [
        ["Wie unterscheidest du einen Dekubitus von einer Inkontinenz-assoziierten Dermatitis?", ["Dekubitus: über Knochenvorsprüngen durch Druck. IAD: flächig im Intimbereich durch Feuchtigkeit", "Beides ist dasselbe Krankheitsbild", "IAD liegt immer an der Ferse"], 0, "Die Unterscheidung bestimmt die Massnahmen."],
        ["Ein Patient wehrt sich jeden Morgen gegen die Ganzkörperwäsche. Was ist sinnvoll?", ["Die Wäsche trotzdem vollständig durchsetzen", "Gründe und Gewohnheiten klären und die Körperpflege anpassen", "Die Körperpflege ganz streichen"], 1, "Scham, Schmerzen oder andere Gewohnheiten können dahinterstecken."],
        ["Was ist das Ziel einer belebenden Waschung nach Basaler Stimulation?", ["Die Haut desinfizieren", "Wachheit und Körperwahrnehmung fördern", "Fieber senken"], 1, "Gewaschen wird gegen die Haarwuchsrichtung und mit etwas kühlerem Wasser."],
        ["Wie planst du die Körperpflege bei starken Schmerzen?", ["Schmerzmittel nach Verordnung rechtzeitig vorher geben und Pausen einplanen", "Möglichst schnell arbeiten, dann ist es vorbei", "Körperpflege nur noch alle drei Tage"], 0, "Die Wirkung braucht Zeit, je nach Medikament."],
        ["Eine AGS meldet blaue Flecken an beiden Oberarmen einer Patientin. Was tust du?", ["Nichts, das kommt bei älteren Menschen vor", "Ursache klären, dokumentieren und bei Verdacht auf Gewalt nach Betriebsvorgabe vorgehen", "Die Angehörigen direkt darauf ansprechen und beschuldigen"], 1, "Mögliche Ursachen sind Sturz, Blutverdünner oder Gewalt."]
      ]
    },
    transfer: "Frage bei der nächsten Körperpflege eine Person nach ihren Gewohnheiten und passe die Pflege an. Achte bewusst auf die Haut an Kreuzbein, Fersen und Hüften und dokumentiere, was du siehst.",
    src: "DNQP Expertenstandard Erhaltung und Förderung der Mundgesundheit in der Pflege; Bienstein und Fröhlich, Basale Stimulation in der Pflege; Ghent Global IAD Categorisation Tool (GLOBIAD); Thieme Verlag, I care Pflege"
  },
  {
    id: "ernaehrung", topic: "Beobachten", levels: ["AGS","FaGe","HF"], min: 9,
    title: "Essen und Trinken unterstützen",
    teaser: "Mangelernährung und Flüssigkeitsmangel früh erkennen, beim Essen richtig unterstützen und Mahlzeiten bewusst gestalten.",
    lead: "Rund jede fünfte Person im Spital ist mangelernährt oder gefährdet. Mangelernährung verzögert die Heilung, schwächt die Muskeln und erhöht das Sturzrisiko. Die Pflege sieht jeden Tag, was gegessen und getrunken wird, und kann früh reagieren.",
    theory: [
      { h: "Mangelernährung erkennen",
        list: ["Ungewollter Gewichtsverlust, zum Beispiel mehr als 5 % in 3 Monaten", "Deutlich kleinere Essmengen als sonst, Teller gehen halb voll zurück", "Kleider werden weiter, Kraft und Ausdauer nehmen ab", "Risikofaktoren: Schluckstörung, Schmerzen, Zahnprobleme, Übelkeit, Depression, Demenz"],
        after: "Im Spital wird häufig das NRS 2002 als Screening eingesetzt, bei älteren Menschen auch das MNA. Ein auffälliges Screening führt zur Ernährungsberatung." },
      { h: "Flüssigkeitsmangel",
        p: ["Ältere Menschen spüren weniger Durst. Fieber, Durchfall, Diuretika und die Angst vor Inkontinenz erhöhen das Risiko zusätzlich. Als Orientierung gelten für Erwachsene etwa 1,5 Liter Trinkmenge pro Tag, sofern ärztlich nichts anderes verordnet ist, zum Beispiel bei Herzinsuffizienz."],
        list: ["Trockene Mundschleimhaut, Durst", "Wenig, dunkler Urin", "Neue Verwirrtheit, Schwindel, Sturz", "Tiefer Blutdruck, schneller Puls", "Verstopfung"] },
      { h: "Beim Essen unterstützen",
        list: ["Aufrecht sitzen, wenn möglich am Tisch", "Brille, Hörgerät und Zahnprothese bereit", "Auf Augenhöhe sitzen, Zeit lassen, nicht drängen", "Kleine Bissen, erst nachgeben, wenn der Mund leer ist", "Hilfsmittel nutzen: Tellerranderhöhung, Besteck mit Griffverdickung, Becher mit Nasenausschnitt", "Nach dem Essen 20 bis 30 Minuten aufrecht bleiben", "Kostform beachten: Diät, Allergien und Konsistenz nach IDDSI"] },
      { h: "Erfassen und dokumentieren",
        list: ["Tellerprotokoll: Anteil der Portion festhalten, zum Beispiel in Vierteln", "Trinkprotokoll oder Flüssigkeitsbilanz nach Verordnung", "Gewicht regelmässig: gleiche Waage, gleiche Tageszeit, ähnliche Kleidung", "Abweichungen sofort melden"] }
    ],
    points: ["Ungewollter Gewichtsverlust ist ein Warnzeichen", "Ältere Menschen spüren weniger Durst: Getränke aktiv anbieten", "Aufrecht sitzen, Hilfsmittel bereit, Zeit lassen", "Kostform und Konsistenz nach Verordnung einhalten", "Ess- und Trinkmengen genau dokumentieren"],
    merke: "Ein Teller, der voll zurückgeht, ist eine Beobachtung. Schreib auf, wie viel gegessen wurde, nicht nur, dass serviert wurde.",
    facts: ["Bei Bettlägerigkeit geht Muskelmasse schnell verloren. Eiweiss ist in der Rehabilitation darum besonders wichtig.", "Ein Becher mit Nasenausschnitt erlaubt das Trinken, ohne den Kopf nach hinten zu neigen. Das senkt das Aspirationsrisiko.", "Trinknahrung und angereicherte Speisen werden nach Ernährungsberatung oder ärztlicher Verordnung eingesetzt."],
    comp: {
      AGS: { do: ["Beim Essen und Trinken unterstützen und Hilfsmittel bereitstellen", "Getränke aktiv anbieten, Ess- und Trinkmengen dokumentieren", "Veränderungen wie Husten beim Essen oder wenig Appetit melden"], no: ["Kostform oder Konsistenz selbst ändern"] },
      FaGe: { do: ["Ernährungs- und Flüssigkeitszustand beobachten, Gewicht und Bilanz erheben", "Screening nach Betriebsvorgabe durchführen und Auffälligkeiten weiterleiten", "AGS beim Unterstützen anleiten"], no: ["Trinkmengenbegrenzung oder Trinknahrung ohne Verordnung festlegen"] },
      HF: { do: ["Ernährungsrisiko einschätzen und Massnahmen planen", "Ernährungsberatung, Logopädie und Ärzteschaft einbeziehen", "Ziele überprüfen und den Plan anpassen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Wie sitzt eine Person idealerweise beim Essen?", ["Halb liegend im Bett", "Aufrecht, wenn möglich am Tisch", "Seitlich liegend"], 1, "Aufrechtes Sitzen erleichtert das Schlucken."],
        ["Ein älterer Patient sagt, er habe keinen Durst. Was tust du?", ["Nichts, er weiss es selbst am besten", "Regelmässig Getränke anbieten, die er mag, und die Menge dokumentieren", "Die Getränke wegräumen"], 1, "Ältere Menschen spüren Durst schlechter."],
        ["Eine Patientin hustet beim Trinken häufig. Was tust du?", ["Mehr Wasser geben", "Das Trinken unterbrechen und der Fachperson melden", "Den Kopf beim Trinken nach hinten neigen"], 1, "Husten beim Trinken kann auf eine Schluckstörung hinweisen."],
        ["Wie dokumentierst du, was gegessen wurde?", ["«Hat gegessen»", "Den Anteil der Portion, zum Beispiel ein Viertel", "Gar nicht, die Küche weiss es"], 1, "Nur genaue Angaben zeigen einen Verlauf."],
        ["Was legst du vor dem Essen bereit?", ["Nur das Besteck", "Brille, Hörgerät und Zahnprothese", "Den Fernseher als Ablenkung"], 1, "Wer gut sieht, hört und kauen kann, isst besser."]
      ],
      FaGe: [
        ["Welcher Gewichtsverlust gilt als Warnzeichen für Mangelernährung?", ["Mehr als 5 % in 3 Monaten", "1 kg in einem Jahr", "Jeder Verlust nach einem Toilettengang"], 0, "Das erfassen Screenings wie NRS 2002 und MNA."],
        ["Was ist kein typisches Zeichen von Flüssigkeitsmangel?", ["Trockene Mundschleimhaut", "Heller, reichlicher Urin", "Neue Verwirrtheit"], 1, "Bei Flüssigkeitsmangel ist der Urin wenig und dunkel."],
        ["Wie wiegst du für einen verlässlichen Verlauf?", ["Mit irgendeiner Waage, wann es gerade passt", "Gleiche Waage, gleiche Tageszeit, ähnliche Kleidung", "Nur beim Eintritt"], 1, "Sonst vergleichst du Messfehler."],
        ["Eine Patientin mit Herzinsuffizienz hat eine verordnete Trinkmenge von höchstens 1,5 Litern. Was tust du?", ["Ihr so viel geben, wie sie möchte", "Einhalten, dokumentieren und Durst mit Mundpflege lindern", "Die Grenze selbst auf 2 Liter erhöhen"], 1, "Die Begrenzung ist ärztlich verordnet."],
        ["Wofür steht IDDSI?", ["Für ein Schmerzassessment", "Für einen internationalen Standard der Konsistenzstufen von Speisen und Getränken", "Für eine Diabetesdiät"], 1, "So verstehen alle unter «angedickt» dasselbe."]
      ],
      HF: [
        ["Das NRS 2002 eines Patienten ist auffällig. Was folgt?", ["Nichts, es ist nur ein Screening", "Ernährungsberatung einbeziehen und Massnahmen planen", "Sofort eine PEG-Sonde anfordern"], 1, "Das Screening ist der Einstieg ins Assessment."],
        ["Warum ist Eiweiss in der Rehabilitation wichtig?", ["Es macht schnell satt", "Es hilft, Muskelmasse zu erhalten und aufzubauen", "Es senkt den Blutzucker"], 1, "Ohne genug Eiweiss bringt das Training weniger."],
        ["Eine Patientin isst seit drei Tagen kaum. Welche Ursachen klärst du?", ["Nur, ob ihr das Essen schmeckt", "Schmerzen, Zähne, Schlucken, Übelkeit, Stimmung, Medikamente", "Nur ihr Gewicht"], 1, "Mangelernährung hat oft mehrere Ursachen."],
        ["Welches Ernährungsziel ist gut formuliert?", ["«Isst besser»", "«Trinkt bis Freitag täglich mindestens 1,5 Liter, dokumentiert im Trinkprotokoll»", "«Soll mehr essen und trinken»"], 1, "Ziele müssen überprüfbar sein."],
        ["Wer gehört bei Schluckstörung und Mangelernährung ins Team?", ["Nur die Pflege", "Logopädie, Ernährungsberatung, Ärzteschaft und Pflege", "Nur die Küche"], 1, "Interprofessionell geht es schneller und sicherer."]
      ]
    },
    transfer: "Führe für eine Person deiner Bezugsgruppe einen Tag lang ein genaues Teller- und Trinkprotokoll. Besprich das Ergebnis mit deiner Berufsbildnerin oder deinem Berufsbildner.",
    src: "ESPEN Guideline on clinical nutrition and hydration in geriatrics; Kondrup et al., NRS 2002, ESPEN; IDDSI Framework; DNQP Expertenstandard Ernährungsmanagement zur Sicherung und Förderung der oralen Ernährung in der Pflege; Schweizerische Gesellschaft für Ernährung SGE"
  },
  {
    id: "positionierung", topic: "Pflegetechniken", levels: ["AGS","FaGe","HF"], min: 8,
    title: "Positionieren im Bett",
    teaser: "30-Grad-Seitenlage, Oberkörperhochlage und Mikropositionierung: Druck verteilen, Atmung erleichtern, Wahrnehmung fördern.",
    lead: "Wer sich nicht selbst bewegen kann, ist auf Positionswechsel angewiesen. Eine gute Position verteilt Druck, erleichtert die Atmung und gibt Halt. Heute spricht man meist von Positionieren statt Lagern, weil die Person aktiv einbezogen wird.",
    theory: [
      { h: "Ziele",
        list: ["Druck verteilen und Dekubitus vorbeugen", "Atmung erleichtern und Aspiration vorbeugen", "Kontrakturen und Spitzfuss vorbeugen", "Schmerzen lindern und Wohlbefinden fördern", "Körperwahrnehmung fördern, zum Beispiel nach einem Schlaganfall"] },
      { h: "Häufige Positionen",
        table: { head: ["Position", "Wofür", "Worauf achten"], rows: [
          ["30-Grad-Seitenlage", "Entlastet Kreuzbein und Hüftknochen", "Kissen im Rücken, Becken leicht gedreht, Fersen frei"],
          ["Oberkörperhochlage", "Atmung, Essen, Aspirationsprophylaxe", "Gesäss im Knick des Bettes, Rutschen verhindern, nicht länger als nötig über 30 Grad"],
          ["Rückenlage", "Erholung, Untersuchungen", "Fersen frei, Knie leicht unterstützt"],
          ["135-Grad-Lage", "Atmung, Entlastung von Rücken und Gesäss", "Nur nach Plan und gemeinsam mit einer Fachperson"],
          ["Sitzen im Stuhl oder Rollstuhl", "Aktivierung, Kreislauf, Essen", "Füsse am Boden, Sitzkissen nach Plan, Sitzzeit bei Dekubitusrisiko begrenzen"] ] } },
      { h: "Mikropositionierung",
        p: ["Kleine Veränderungen bewirken viel: das Kissen unter dem Schulterblatt leicht verschieben, die Ferse anheben, das Becken etwas drehen. Mikropositionierung entlastet Druckstellen, ohne die Person zu wecken. Sie eignet sich gut in der Nacht oder bei Schmerzen."] },
      { h: "Nach einem Schlaganfall",
        p: ["Bei Halbseitenlähmung wird die betroffene Seite gut unterstützt und nicht übersehen. Der betroffene Arm liegt im Blickfeld, die Schulter wird nie gezogen. Viele Betriebe arbeiten nach dem Bobath-Konzept oder mit LiN (Lagerung in Neutralstellung). Halte dich an das Konzept deiner Station."] },
      { h: "Ablauf",
        list: ["Plan prüfen: Position und Intervall stehen im Pflegeplan, angepasst an Haut, Risiko und Unterlage", "Ankündigen und die Person mithelfen lassen", "Bett auf Arbeitshöhe, Bremsen fest", "Kissen in die Zwischenräume legen, nicht direkt unter Knochenvorsprünge", "Haut kontrollieren, bei Rötung den Fingertest machen", "Klingel, Getränk und Brille in Reichweite", "Position und Uhrzeit dokumentieren"] }
    ],
    points: ["Positionswechsel nach Plan, angepasst an Haut und Risiko", "Die 30-Grad-Seitenlage entlastet Kreuzbein und Hüfte", "Oberkörper hoch beim Essen, Fersen frei", "Mikropositionierung entlastet auch nachts", "Klingel in Reichweite, Position dokumentieren"],
    merke: "Die beste Position ist die nächste. Auch eine gute Position wird mit der Zeit zur Belastung.",
    facts: ["In der Oberkörperhochlage rutschen Menschen leicht nach unten. Die Scherkräfte schädigen die Haut am Kreuzbein, auch wenn man von aussen kaum etwas sieht.", "Die Fersen gehören zu den häufigsten Dekubitusstellen. Ein Kissen unter der Wade lässt sie frei schweben.", "Eine Wechseldruckmatratze ersetzt Positionswechsel nicht automatisch. Wie oft positioniert wird, legt das Team nach Einschätzung fest."],
    comp: {
      AGS: { do: ["Positionswechsel nach Plan durchführen und dokumentieren", "Haut beim Positionieren beobachten und Rötungen melden", "Klingel, Getränk und Hilfsmittel in Reichweite lassen"], no: ["Positionierungsplan oder Intervalle selbst ändern"] },
      FaGe: { do: ["Positionen passend zur Situation wählen und Hilfsmittel einsetzen", "Fingertest durchführen und Hautzustand einschätzen", "AGS anleiten, Wirkung beobachten und dem Team melden"], no: ["Positionen entgegen ärztlichen oder therapeutischen Vorgaben wählen, zum Beispiel nach einer Operation"] },
      HF: { do: ["Positionierungsplan nach Risikoeinschätzung festlegen", "Konzepte wie Bobath oder LiN mit Physio- und Ergotherapie abstimmen", "Wirkung evaluieren und Hilfsmittel wie spezielle Matratzen anfordern"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Warum wird die Position regelmässig gewechselt?", ["Damit das Bett ordentlich aussieht", "Um Druck zu verteilen und Dekubitus vorzubeugen", "Weil es im Dienstplan steht"], 1, "Dauernder Druck schädigt die Haut."],
        ["Wohin legst du die Kissen?", ["Direkt unter die Knochenvorsprünge", "In die Zwischenräume, zum Beispiel unter die Wade", "Am besten gar keine Kissen"], 1, "So schweben die Fersen frei."],
        ["Was gehört nach dem Positionieren in Reichweite?", ["Nur die Fernbedienung", "Klingel, Getränk und Brille", "Nichts, die Person soll schlafen"], 1, "Wer klingeln kann, steht nicht allein auf."],
        ["Du siehst beim Positionieren eine Rötung an der Ferse. Was tust du?", ["Die Stelle einmassieren", "Ferse frei lagern, melden und dokumentieren", "Nichts, das geht von selbst weg"], 1, "Rötungen über Knochen sind ein Warnzeichen."],
        ["Was dokumentierst du nach dem Positionieren?", ["Nur, wenn etwas schiefgeht", "Uhrzeit, Position und Hautbeobachtung", "Den Namen der Matratze"], 1, "So sieht das Team den Verlauf."]
      ],
      FaGe: [
        ["Welche Position entlastet Kreuzbein und Hüftknochen?", ["90-Grad-Seitenlage", "30-Grad-Seitenlage", "Oberkörperhochlage 90 Grad"], 1, "In der 90-Grad-Seitenlage liegt der ganze Druck auf dem Hüftknochen."],
        ["Wie führst du den Fingertest durch?", ["Kurz mit dem Finger auf die Rötung drücken: Bleibt sie rot, ist es ein Dekubitus Kategorie 1", "Mit dem Finger kräftig über die Haut reiben", "Die Temperatur der Rötung fühlen"], 0, "Eine nicht wegdrückbare Rötung zeigt eine Schädigung."],
        ["Warum soll der Oberkörper nicht länger als nötig über 30 Grad erhöht sein?", ["Weil die Person sonst einschläft", "Weil Druck und Scherkräfte am Kreuzbein steigen", "Weil die Matratze sonst schneller abnutzt"], 1, "Ausnahme: beim Essen und bei Atemnot."],
        ["Was ist Mikropositionierung?", ["Positionieren nur mit sehr kleinen Kissen", "Kleine Gewichtsverschiebungen, die Druck entlasten", "Positionieren nur der Hände und Füsse"], 1, "Ideal in der Nacht und bei Schmerzen."],
        ["Ein Patient mit Halbseitenlähmung rechts liegt im Bett. Worauf achtest du?", ["Den rechten Arm unter der Decke verstecken", "Den rechten Arm unterstützt im Blickfeld lagern, die Schulter nicht ziehen", "Ihn am rechten Arm im Bett hochziehen"], 1, "Die betroffene Seite soll wahrgenommen werden."]
      ],
      HF: [
        ["Wovon hängt das Intervall der Positionswechsel ab?", ["Nur vom Dienstplan", "Von Hautzustand, Risiko, Unterlage und Toleranz der Person", "Es sind immer genau 2 Stunden"], 1, "Starre Intervalle passen nicht für alle."],
        ["Was ist LiN?", ["Lagerung in Neutralstellung, ein Konzept zur Positionierung", "Ein Schmerzmittel gegen Spastik", "Eine Marke für Wechseldruckmatratzen"], 0, "Gelenke werden in Neutralstellung stabil unterstützt."],
        ["Eine Patientin mit Atemnot liegt flach. Welche Position planst du?", ["Bauchlage ohne Überwachung", "Oberkörperhochlage, Arme unterstützt", "Kopftieflage"], 1, "Das erleichtert die Atemarbeit."],
        ["Eine Wechseldruckmatratze ist installiert. Braucht es noch Positionswechsel?", ["Nein, nie mehr", "Ja, je nach Einschätzung, Mikropositionierung bleibt sinnvoll", "Nur bei Fieber"], 1, "Die Matratze ist eine Massnahme unter mehreren."],
        ["Wie stimmst du die Positionierung interprofessionell ab?", ["Jede Berufsgruppe macht es auf ihre Art", "Gemeinsames Konzept mit Physio- und Ergotherapie, im Plan beschrieben", "Nur die Pflege entscheidet"], 1, "Einheitliches Vorgehen fördert das Lernen."]
      ]
    },
    transfer: "Positioniere eine Person gemeinsam mit einer Fachperson in der 30-Grad-Seitenlage. Prüfe danach Fersen, Kreuzbein und Hüfte und frage die Person, ob sie bequem liegt.",
    src: "DNQP Expertenstandard Dekubitusprophylaxe in der Pflege; EPUAP, NPIAP und PPPIA, Prevention and Treatment of Pressure Ulcers, International Guideline 2019; Kinaesthetics Schweiz; Pickenbrock, LiN Lagerung in Neutralstellung, Thieme Verlag"
  },
  {
    id: "wundversorgung", topic: "Pflegetechniken", levels: ["FaGe","HF"], min: 10,
    title: "Wundversorgung",
    teaser: "Wunden beobachten und beschreiben, aseptisch verbinden und Wundheilungsstörungen früh erkennen.",
    lead: "Wunden heilen am besten, wenn sie geschützt, sauber und angemessen feucht gehalten werden. Die Pflege beobachtet die Wunde, wechselt den Verband sicher und dokumentiert so, dass alle den Verlauf erkennen.",
    theory: [
      { h: "Wundarten",
        table: { head: ["Wundart", "Beispiele", "Heilung"], rows: [
          ["Akute Wunde", "Operationswunde, Schnitt, Schürfung", "Meist primär, wenn die Wundränder gut aneinanderliegen"],
          ["Chronische Wunde", "Dekubitus, Ulcus cruris, diabetisches Fussulcus", "Sekundär, heilt trotz Behandlung über Wochen nicht ab"] ] } },
      { h: "Phasen der Wundheilung",
        list: ["Reinigungsphase, erste Tage: Blutstillung und Entzündung, die Wunde reinigt sich", "Granulationsphase: neues, rotes, körniges Gewebe füllt die Wunde auf", "Epithelisierungsphase: die Wunde schliesst sich vom Rand her"] },
      { h: "Wunde beschreiben",
        list: ["Lage und Grösse in Zentimetern: Länge, Breite, Tiefe, mit Foto nach Betriebsvorgabe", "Wundgrund: rot (Granulation), gelb (Belag), schwarz (Nekrose)", "Exsudat: Menge, Farbe, Geruch", "Wundrand und Umgebung: gerötet, aufgeweicht, überwärmt", "Schmerzen vor, während und nach dem Verbandwechsel"] },
      { h: "Zeichen einer Infektion", warn: true,
        list: ["Rötung, Schwellung, Überwärmung, zunehmender Schmerz", "Eitriges oder übel riechendes Exsudat", "Fieber", "Die Wunde wird grösser statt kleiner"],
        after: "Bei Infektzeichen informierst du sofort die Fachperson. Sie zieht die Ärztin oder den Arzt bei." },
      { h: "Verbandwechsel aseptisch",
        list: ["Verordnung und Wundprotokoll prüfen, bei Bedarf vorher Schmerzmittel nach Verordnung", "Händedesinfektion, Arbeitsfläche desinfizieren, Material bereitlegen", "Alten Verband mit unsterilen Handschuhen entfernen, ansehen und entsorgen", "Handschuhe ausziehen, Händedesinfektion", "Wunde mit Non-Touch-Technik oder sterilen Handschuhen versorgen", "Aseptische Wunden von innen nach aussen reinigen, septische von aussen nach innen", "Wundauflage nach Verordnung, Wundrand schützen, Datum auf den Verband, dokumentieren"] },
      { h: "Feuchte Wundbehandlung",
        p: ["Chronische Wunden heilen in einem feuchten Milieu besser als unter trockenen Kompressen. Welche Wundauflage passt, hängt von der Wundphase und der Exsudatmenge ab. Das legen die Fachperson, die Wundexpertin oder der Wundexperte und die Ärzteschaft fest."] }
    ],
    points: ["Wunde beschreiben: Lage, Grösse, Wundgrund, Exsudat, Rand, Schmerz", "Aseptisch arbeiten: Non-Touch-Technik oder sterile Handschuhe", "Aseptische Wunden von innen nach aussen reinigen", "Infektzeichen sofort melden", "Verbandwechsel nach Wundprotokoll und Verordnung"],
    merke: "Eine Wunde heilt nicht durch den Verband allein. Die Ursache muss mitbehandelt werden: beim Dekubitus die Druckentlastung, beim Ulcus cruris venosum meist die Kompression nach Verordnung.",
    facts: ["Die Farben rot, gelb und schwarz helfen, den Wundgrund schnell zu beschreiben.", "Unnötig häufige Verbandwechsel kühlen die Wunde ab und können die Heilung stören.", "Rauchen, Mangelernährung und Diabetes verzögern die Wundheilung deutlich."],
    comp: {
      FaGe: { do: ["Verbandwechsel bei regelrechtem Wundheilungsverlauf nach Wundprotokoll und Verordnung durchführen, auch Kompressionsverband bei Ulcus cruris", "Wunde beobachten, beschreiben und dokumentieren", "Infektzeichen erkennen und sofort melden"], no: ["Wundauflage oder Wundbehandlung ohne Verordnung ändern"] },
      HF: { do: ["Wunden systematisch einschätzen und den Verlauf beurteilen", "Wundbehandlung mit Ärzteschaft und Wundexpertise planen und anpassen", "Einflussfaktoren wie Druck, Ernährung oder Durchblutung einbeziehen und Patientinnen und Patienten schulen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      FaGe: [
        ["In welche Richtung reinigst du eine aseptische Wunde?", ["Von aussen nach innen", "Von innen nach aussen", "Kreuz und quer"], 1, "So trägst du keine Keime von der Haut in die Wunde."],
        ["Der Wundgrund ist gelb belegt. Was bedeutet das?", ["Gut granulierendes Gewebe", "Belag, zum Beispiel Fibrin: Die Wunde braucht Reinigung", "Die Wunde ist verheilt"], 1, "Rot steht für Granulation, schwarz für Nekrose."],
        ["Welche Zeichen weisen auf eine Wundinfektion hin?", ["Rosige, trockene Wundränder", "Rötung, Schwellung, Wärme, Schmerz, eitriges Exsudat", "Leichter Juckreiz am Rand einer kleiner werdenden Wunde"], 1, "Melde Infektzeichen sofort."],
        ["Wie entfernst du den alten Verband?", ["Mit sterilen Handschuhen", "Mit unsterilen Handschuhen, danach Händedesinfektion", "Ohne Handschuhe, damit du mehr spürst"], 1, "Der alte Verband ist kontaminiert."],
        ["Was gehört in die Dokumentation?", ["«Verband gewechselt, alles gut»", "Grösse, Wundgrund, Exsudat, Wundrand, Schmerz, Material", "Nur das Datum"], 1, "Nur so ist der Verlauf erkennbar."]
      ],
      HF: [
        ["Wann spricht man von einer chronischen Wunde?", ["Nach drei Tagen", "Wenn sie trotz Behandlung über Wochen nicht abheilt, häufig wird 8 Wochen genannt", "Erst nach einem Jahr"], 1, "Dekubitus und Ulcus cruris gelten unabhängig davon als chronisch."],
        ["Warum ist feuchte Wundbehandlung bei chronischen Wunden üblich?", ["Ein feuchtes Milieu fördert die Zellbildung", "Trockene Kompressen sind teurer", "Feuchtigkeit tötet alle Keime ab"], 0, "Die Wunde trocknet nicht aus, neues Gewebe bildet sich besser."],
        ["Ein Ulcus cruris venosum heilt nicht. Welche Massnahme ist oft entscheidend?", ["Häufigere Verbandwechsel", "Kompressionstherapie nach Verordnung", "Das Bein tief lagern"], 1, "Die Ursache, der venöse Stau, muss behandelt werden."],
        ["Welche Faktoren klärst du bei schlechter Wundheilung?", ["Nur das Verbandmaterial", "Ernährung, Durchblutung, Diabetes, Druck, Rauchen, Medikamente", "Nur das Alter"], 1, "Wundheilung ist ein Spiegel des ganzen Menschen."],
        ["Die Wundränder sind weiss und aufgeweicht. Was ist wahrscheinlich?", ["Mazeration durch zu viel Feuchtigkeit", "Die Wunde trocknet aus", "Normale Heilung"], 0, "Wundrand schützen und das Exsudatmanagement anpassen."]
      ]
    },
    transfer: "Beschreibe bei einem Verbandwechsel die Wunde gemeinsam mit einer Fachperson nach Lage, Grösse, Wundgrund, Exsudat, Rand und Schmerz. Vergleiche deine Beschreibung mit der letzten Dokumentation.",
    src: "DNQP Expertenstandard Pflege von Menschen mit chronischen Wunden; SAfW, Schweizerische Gesellschaft für Wundbehandlung; Swissnoso; Thieme Verlag, I care Pflege"
  },
  {
    id: "palliative-care", topic: "Kommunikation", levels: ["AGS","FaGe","HF"], min: 9,
    title: "Palliative Care und Sterbebegleitung",
    teaser: "Lebensqualität bis zuletzt: Symptome lindern, Wünsche achten, Angehörige begleiten und Zeichen des nahen Sterbens erkennen.",
    lead: "Palliative Care begleitet Menschen mit einer unheilbaren, fortschreitenden Krankheit. Das Ziel ist nicht mehr Heilung, sondern die bestmögliche Lebensqualität. Palliative Care beginnt nicht erst in den letzten Tagen und schliesst die Angehörigen mit ein.",
    theory: [
      { h: "Was Palliative Care umfasst",
        p: ["Palliative Care richtet sich nach den Bedürfnissen der Person in vier Bereichen. Sie ist nicht auf Krebs beschränkt: Auch Menschen mit Herzinsuffizienz, COPD, Demenz oder neurologischen Krankheiten profitieren."],
        list: ["Körperlich: Schmerzen, Atemnot, Übelkeit, Müdigkeit", "Psychisch: Angst, Trauer, Unruhe", "Sozial: Familie, Wohnen, Finanzen, Abschied", "Spirituell: Sinn, Hoffnung, Glaube, Rituale"] },
      { h: "Symptome lindern",
        table: { head: ["Symptom", "Was die Pflege tun kann"], rows: [
          ["Schmerzen", "Regelmässig erfassen, Reservemedikation nach Verordnung, bequem positionieren"],
          ["Atemnot", "Oberkörper hoch, Luftzug mit einem Handventilator, Ruhe vermitteln, Medikamente nach Verordnung"],
          ["Mundtrockenheit", "Häufige Mundpflege, Lieblingsgetränk tupfen, Lippen pflegen"],
          ["Übelkeit", "Gerüche meiden, kleine Portionen, Medikamente nach Verordnung"],
          ["Unruhe und Angst", "Da sein, vertraute Menschen, ruhige Umgebung, Ursachen wie Schmerzen oder Harnverhalt prüfen lassen"] ] } },
      { h: "Wünsche und Entscheidungen",
        p: ["Was ist der Person wichtig? Viele Menschen haben eine Patientenverfügung oder ihre Wünsche in einer gesundheitlichen Vorausplanung festgehalten. Kann sich die Person nicht mehr äussern, entscheidet die vertretungsberechtigte Person nach der Patientenverfügung und dem mutmasslichen Willen. So regelt es das Zivilgesetzbuch.",
            "Der Reanimationsstatus muss allen im Team bekannt und dokumentiert sein."] },
      { h: "Zeichen des nahen Sterbens",
        list: ["Zunehmende Schwäche und Schlaf, wenig Interesse an Essen und Trinken", "Veränderte Atmung: Pausen, unregelmässig, rasselnd", "Kühle, marmorierte Haut an Händen, Füssen und Knien", "Weniger Urin", "Unruhe oder Rückzug"],
        after: "Die Rasselatmung entsteht durch Sekret im Rachen. Für Angehörige klingt sie bedrohlich, die sterbende Person leidet meist nicht darunter. Eine seitliche Position hilft oft mehr als Absaugen." },
      { h: "Essen und Trinken am Lebensende",
        p: ["Sterbende Menschen haben oft keinen Hunger und Durst mehr. Künstlich zugeführte Flüssigkeit kann dann mehr belasten als helfen, zum Beispiel durch Ödeme oder mehr Sekret. Gegen das Durstgefühl hilft vor allem eine gute Mundpflege."] },
      { h: "Angehörige und Abschied",
        list: ["Erklären, was geschieht und was normal ist", "Ermutigen, da zu sein, zu sprechen und zu berühren: Das Gehör bleibt wahrscheinlich lange erhalten", "Rituale und kulturelle oder religiöse Wünsche erfragen und ermöglichen", "Nach dem Tod Zeit für den Abschied lassen und die verstorbene Person nach Betriebsvorgabe würdevoll versorgen", "Eigene Gefühle ernst nehmen und im Team darüber sprechen"] }
    ],
    points: ["Ziel ist Lebensqualität, nicht Heilung", "Körperliche, psychische, soziale und spirituelle Bedürfnisse beachten", "Symptome regelmässig erfassen und nach Verordnung lindern", "Wünsche, Patientenverfügung und Reanimationsstatus kennen", "Angehörige informieren, begleiten und einbeziehen"],
    merke: "Wenn nichts mehr zu machen ist, ist noch viel zu tun: Mundpflege, eine bequeme Position, Zeit und Dasein sind Pflege.",
    facts: ["Die moderne Hospizbewegung geht auf Cicely Saunders zurück. Sie eröffnete 1967 in London das St Christopher's Hospice.", "Viele Menschen in der Schweiz möchten zu Hause sterben. Die meisten sterben jedoch im Spital oder im Pflegeheim.", "Ein kleiner Handventilator, der Luft ins Gesicht bläst, lindert das Gefühl von Atemnot nachweislich."],
    comp: {
      AGS: { do: ["Grund- und Mundpflege bei Menschen in der letzten Lebensphase übernehmen", "Veränderungen wie Unruhe, Schmerzen oder Atemnot beobachten und melden", "Da sein, zuhören und Fragen von Angehörigen an die Fachperson weiterleiten"], no: ["Angehörigen Auskunft über Prognose oder Medikamente geben"] },
      FaGe: { do: ["Symptome erfassen und Massnahmen nach Plan umsetzen, Reservemedikation nach Verordnung und Rücksprache verabreichen", "Menschen in der Sterbephase und ihre Angehörigen begleiten", "Bei der Versorgung Verstorbener nach Betriebsvorgabe mitwirken"], no: ["Therapieziele oder Reanimationsstatus festlegen"] },
      HF: { do: ["Palliative Situationen einschätzen, zum Beispiel mit dem ESAS, und die Pflege planen", "Gespräche zu Wünschen und Zielen mit Angehörigen und dem interprofessionellen Team mitgestalten", "Symptomkontrolle evaluieren und bei Bedarf spezialisierte Palliativdienste beiziehen"], no: ["Als Studierende HF: unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Was ist das Ziel von Palliative Care?", ["Die Krankheit doch noch heilen", "Die bestmögliche Lebensqualität", "Möglichst viele Untersuchungen"], 1, "Im Mittelpunkt steht, was der Person wichtig ist."],
        ["Eine sterbende Patientin hat einen trockenen Mund. Was hilft?", ["Nichts mehr tun", "Häufige Mundpflege und Lippen pflegen", "Sie zum Trinken drängen"], 1, "Mundpflege lindert das Durstgefühl am besten."],
        ["Ein Angehöriger fragt dich, wie lange seine Mutter noch lebt. Was tust du?", ["Eine Schätzung abgeben", "Zuhören und die Frage an die Fachperson weiterleiten", "Sagen, dass du keine Zeit hast"], 1, "Auskünfte zur Prognose gibt die Fachperson oder die Ärzteschaft."],
        ["Ein Patient wird plötzlich unruhig und stöhnt. Was tust du?", ["Nichts, das gehört zum Sterben", "Bei ihm bleiben und sofort die Fachperson informieren", "Die Tür schliessen, damit es ruhig bleibt"], 1, "Unruhe kann ein Zeichen von Schmerzen oder Harnverhalt sein."],
        ["Darf eine Angehörige die sterbende Person berühren und mit ihr sprechen?", ["Nein, das stört die Person", "Ja, das Gehör bleibt wahrscheinlich lange erhalten", "Nur mit Handschuhen"], 1, "Nähe und vertraute Stimmen tun gut."]
      ],
      FaGe: [
        ["Welche vier Bereiche berücksichtigt Palliative Care?", ["Körperlich, psychisch, sozial, spirituell", "Atmung, Kreislauf, Ernährung, Ausscheidung", "Pflege, Ärzteschaft, Therapie, Küche"], 0, "Der ganze Mensch steht im Mittelpunkt."],
        ["Ein sterbender Patient hat eine Rasselatmung. Was hilft oft?", ["Häufiges tiefes Absaugen", "Seitliche Position und die Angehörigen informieren", "Viel Flüssigkeit geben"], 1, "Absaugen reizt und fördert neues Sekret."],
        ["Was hilft bei Atemnot in einer palliativen Situation?", ["Flach positionieren", "Oberkörper hoch, Luftzug mit Handventilator, Ruhe, Medikamente nach Verordnung", "Fenster schliessen und die Person allein lassen"], 1, "Ruhe vermitteln ist selbst eine Massnahme."],
        ["Welches Zeichen weist auf das nahe Sterben hin?", ["Warme, rosige Füsse", "Kühle, marmorierte Haut an Knien und Füssen", "Starker Appetit"], 1, "Der Kreislauf zieht sich zurück."],
        ["Wer entscheidet, wenn eine sterbende Person nicht mehr urteilsfähig ist?", ["Das Pflegeteam allein", "Die vertretungsberechtigte Person nach Patientenverfügung und mutmasslichem Willen", "Immer die jüngste Angehörige"], 1, "So regelt es das Zivilgesetzbuch."]
      ],
      HF: [
        ["Wofür wird das ESAS eingesetzt?", ["Zur Einschätzung des Sturzrisikos", "Zur Erfassung von Symptomen wie Schmerz, Müdigkeit und Atemnot", "Als Ernährungsscreening"], 1, "Die Person schätzt ihre Symptome selbst ein, wenn sie kann."],
        ["Ein Patient am Lebensende trinkt kaum noch. Die Tochter verlangt eine Infusion. Wie gehst du vor?", ["Sofort eine Infusion anhängen", "Ihr Anliegen ernst nehmen, Nutzen und Belastung erklären und ein Gespräch mit der Ärztin oder dem Arzt organisieren", "Ihr sagen, dass sie das nicht zu entscheiden hat"], 1, "Künstliche Flüssigkeit kann am Lebensende mehr belasten als helfen."],
        ["Wann beginnt Palliative Care idealerweise?", ["Erst in den letzten Lebenstagen", "Möglichst früh im Verlauf einer unheilbaren Krankheit, auch parallel zur Behandlung", "Erst nach dem Abbruch aller Therapien"], 1, "Frühe Palliative Care verbessert die Lebensqualität."],
        ["Warum muss der Reanimationsstatus bekannt sein?", ["Er regelt die Besuchszeiten", "Im Notfall muss klar sein, ob reanimiert werden soll", "Er ist nur für die Versicherung wichtig"], 1, "Er gehört gut sichtbar in die Dokumentation."],
        ["Eine Kollegin ist nach einem Todesfall sehr belastet. Was tust du?", ["Nichts, das gehört zum Beruf", "Sie ansprechen, Raum zum Reden geben und Unterstützung wie eine Nachbesprechung anbieten", "Sie sofort nach Hause schicken"], 1, "Auch Fachpersonen brauchen Raum für Trauer."]
      ]
    },
    transfer: "Frage eine Person in einer palliativen Situation oder ihre Angehörigen, was ihnen heute wichtig ist. Besprich danach mit deiner Berufsbildnerin oder deinem Berufsbildner, wie ihr das umsetzen könnt.",
    src: "BAG und GDK, Nationale Leitlinien Palliative Care; palliative ch, Schweizerische Gesellschaft für Palliative Medizin, Pflege und Begleitung; Zivilgesetzbuch, Erwachsenenschutzrecht (Art. 360 ff.); WHO, Definition of Palliative Care"
  }
];
/* Kompetenzen und Quiz pro Stufe für die bestehenden Nuggets. Frage: [Frage, [Optionen], Index richtig, Erklärung] */
const OVERLAY = {
  haendehygiene: {
    comp: {
      AGS: { do: ["Händedesinfektion nach den 5 Momenten bei jeder Unterstützung im Alltag und in der Körperpflege", "Voraussetzungen einhalten: kurze Nägel, kein Schmuck", "Flächen und Material nach Hygienerichtlinie desinfizieren"], no: ["Unsicherheit bei speziellen Erregern oder Isolation: bei der Fachperson nachfragen"] },
      FaGe: { do: ["Händehygiene auch bei aseptischen Tätigkeiten wie Verbandwechsel, Injektion oder Blutentnahme", "AGS und Mitlernende in der korrekten Technik anleiten", "Massnahmen bei Clostridioides difficile kennen und umsetzen"], no: ["Festlegen von Isolationsmassnahmen: Das entscheidet die Fachperson HF mit der Spitalhygiene"] },
      HF: { do: ["Händehygiene im Team beobachten und Lücken wertschätzend ansprechen", "Hygienemassnahmen bei multiresistenten Erregern planen, mit der Spitalhygiene", "Patientinnen, Patienten und Angehörige zur Händehygiene anleiten"], no: ["Als Studierende HF arbeitest du unter Anleitung: Entscheide zu Isolationen mit der diplomierten Fachperson absprechen"] }
    },
    quiz: {
      AGS: [
        ["Du hast das Bett frisch bezogen, die Patientin war nicht im Zimmer. Ist eine Händedesinfektion nötig?", ["Nein, es gab keinen direkten Kontakt mit der Patientin", "Ja, Moment 5: Kontakt mit der Patientenumgebung", "Nur wenn die Bettwäsche sichtbar verschmutzt war"], 1, "Die Patientenumgebung ist mit den Keimen der Patientin besiedelt."],
        ["Wie lange reibst du das Desinfektionsmittel ein?", ["10 Sekunden, dann an der Luft trocknen", "30 Sekunden, bis die Hände trocken sind", "1 Minute, danach mit Papier abtrocknen"], 1, "Erst trockene Hände sind vollständig desinfiziert."],
        ["Welche Aussage stimmt?", ["Ein glatter Ehering ohne Stein ist erlaubt", "Kurze, gepflegte Gelnägel sind erlaubt", "Kurze Naturnägel, kein Schmuck"], 2, "Schmuck und künstliche Nägel verhindern eine wirksame Desinfektion."],
        ["Du ziehst nach dem Wechseln einer Inkontinenzeinlage die Handschuhe aus. Was folgt?", ["Nichts", "Hände desinfizieren", "Hände mit Wasser abspülen"], 1, "Beim Ausziehen werden die Hände leicht kontaminiert."],
        ["Welche Stellen werden beim Einreiben am häufigsten vergessen?", ["Handflächen und Fingerzwischenräume", "Daumen, Fingerkuppen, Handrücken", "Handgelenke und Unterarme"], 1, "Genau dort bleiben dann Keime zurück."]
      ],
      FaGe: [
        ["Vor welcher Tätigkeit gilt Moment 2, die aseptische Tätigkeit?", ["Vor dem Bettenmachen", "Vor einer subkutanen Injektion", "Vor dem Servieren des Essens"], 1, "Bei Injektionen, Verbandwechseln und Blutentnahmen gelangen Keime sonst direkt in den Körper."],
        ["Warum wäschst du bei Clostridioides difficile die Hände zusätzlich?", ["Weil Alkohol die Sporen nicht abtötet", "Weil Waschen hautschonender ist", "Weil Desinfektionsmittel dort verboten ist"], 0, "Sporen überleben den Alkohol, Waschen entfernt sie mechanisch."],
        ["Eine AGS-Lernende desinfiziert nur 10 Sekunden. Was tust du?", ["Nichts, das ist ihre Sache", "Sie freundlich auf die 30 Sekunden hinweisen und die Technik zeigen", "Es der Bildungsverantwortlichen melden, ohne mit ihr zu sprechen"], 1, "Anleiten gehört zu deiner Rolle. Direkt und wertschätzend wirkt am besten."],
        ["Was unterscheidet residente und transiente Hautflora?", ["Transiente Flora wird durch Kontakt aufgenommen und lässt sich gut entfernen", "Die residente Flora ist gefährlicher und wird durch Desinfektion vollständig entfernt", "Beide gehören zur Haut und unterscheiden sich nur in der Menge"], 0, "Die transiente Flora kann Erreger enthalten und wird durch Desinfektion gut entfernt."],
        ["Du ziehst nach dem Verbandwechsel die Handschuhe aus. Was folgt?", ["Neue Handschuhe anziehen", "Hände desinfizieren", "Nichts, die Hände waren geschützt"], 1, "Handschuhe können undicht sein, und beim Ausziehen werden die Hände kontaminiert."]
      ],
      HF: [
        ["Du beobachtest, dass eine erfahrene Kollegin Moment 1 oft auslässt. Wie gehst du vor?", ["Nichts sagen, sie hat mehr Berufserfahrung als ich", "Unter vier Augen ansprechen, konkret und wertschätzend", "Sofort im Zimmer darauf hinweisen, damit es alle hören"], 1, "Hygiene ist Teamaufgabe. Feedback unter vier Augen mit konkreter Beobachtung."],
        ["Ein Patient hat MRSA. Welche Massnahme ist zusätzlich zur Händehygiene typisch?", ["Aerogene Isolation mit FFP2-Maske", "Kontaktisolation nach Spitalhygiene", "Keine, Händehygiene reicht immer"], 1, "MRSA wird über Kontakt übertragen. Die Details legt die Spitalhygiene fest."],
        ["Warum ist Hautpflege Teil der Händehygiene?", ["Gepflegte Haut nimmt das Desinfektionsmittel schneller auf und wirkt länger", "Rissige Haut ist schwerer zu desinfizieren und wird stärker besiedelt", "Hautpflege ersetzt bei trockenen Händen die Desinfektion vor Moment 1"], 1, "Intakte Haut ist Voraussetzung für eine wirksame Desinfektion."],
        ["Wie beziehst du Patientinnen und Patienten in die Händehygiene ein?", ["Gar nicht, Händehygiene ist allein Aufgabe des Personals", "Sie ermutigen, auch das Personal anzusprechen", "Ihnen erklären, dass sie sich nicht einmischen sollen"], 1, "Informierte Patientinnen und Patienten unterstützen die Infektionsprävention."],
        ["Wie viele Patientinnen und Patienten erkranken in der Schweiz jährlich an einer Spitalinfektion, laut BAG?", ["Rund 6'000", "Rund 60'000", "Rund 600'000"], 1, "Ein grosser Teil davon wäre durch Händehygiene vermeidbar."]
      ]
    }
  },
  vitalzeichen: {
    comp: {
      AGS: { do: ["Puls, Atmung, Blutdruck, Temperatur, Gewicht und Grösse korrekt messen", "Werte dokumentieren", "Abweichungen sofort der Fachperson melden"], no: ["Werte interpretieren und Massnahmen ableiten: Das macht die Fachperson"] },
      FaGe: { do: ["Vitalzeichen kontrollieren und im Verlauf interpretieren", "Flüssigkeitsbilanz erstellen", "Massnahmen nach Verordnung einleiten und die Fachperson HF informieren"], no: ["Ärztliche Verordnungen anpassen oder selbst festlegen"] }
    },
    quiz: {
      AGS: [
        ["Ein Patient hat eine Atemfrequenz von 26 pro Minute. Was tust du?", ["Nichts, das ist normal", "Sofort der Fachperson melden", "In einer Stunde nochmals messen"], 1, "Über 20 pro Minute ist erhöht, ab 25 ein deutliches Warnzeichen."],
        ["Mit welchen Fingern misst du den Puls?", ["Mit dem Daumen, weil er am empfindlichsten ist", "Mit Zeige-, Mittel- und Ringfinger", "Mit dem kleinen Finger und dem Ringfinger"], 1, "Mit dem Daumen spürst du deinen eigenen Puls."],
        ["Warum zählst du die Atmung möglichst unbemerkt?", ["Weil es so schneller geht", "Weil die Person sonst anders atmet", "Weil es so vorgeschrieben ist und dokumentiert wird"], 1, "Wer sich beobachtet fühlt, verändert seine Atmung."],
        ["Was gehört vor die Blutdruckmessung?", ["Etwa 5 Minuten Ruhe", "Ein kurzer Spaziergang im Gang", "Ein Glas Wasser trinken lassen"], 0, "Nach Bewegung wären die Werte falsch erhöht."],
        ["Der Puls ist unregelmässig. Wie lange zählst du?", ["15 Sekunden mal vier", "30 Sekunden mal zwei", "Eine volle Minute"], 2, "Nur eine volle Minute ergibt einen zuverlässigen Wert."]
      ],
      FaGe: [
        ["Puls 120 pro Minute, Blutdruck 100/60 mmHg. Wie hoch ist der Schockindex?", ["0,8", "1,2", "2,0"], 1, "Über 1 weist auf einen drohenden Schock hin: sofort melden."],
        ["Du verwendest eine zu kleine Blutdruckmanschette. Was passiert?", ["Falsch hoher Wert", "Falsch tiefer Wert", "Kein Einfluss"], 0, "Es braucht mehr Druck, um die Arterie zu verschliessen."],
        ["Die Temperatur war gestern rektal 37,8 °C, heute axillär 37,4 °C. Was schliesst du?", ["Das Fieber ist gesunken, die Behandlung wirkt also gut", "Die Werte sind wegen des Messorts nicht vergleichbar", "Das Thermometer ist defekt und muss ersetzt werden"], 1, "Rektal liegt etwa 0,5 °C höher. Messort dokumentieren und beibehalten."],
        ["Das Pulsoxymeter zeigt 86 %, die Person ist rosig und spricht normal, die Finger sind kalt. Was tust du?", ["Sofort Sauerstoff geben und den Notfallalarm auslösen", "Finger wärmen, Pulskurve prüfen, nochmals messen", "Den Wert dokumentieren und in zwei Stunden kontrollieren"], 1, "Kalte Finger verfälschen die Messung. Bei bestätigtem Wert sofort melden."],
        ["Was ist wichtiger als ein einzelner Messwert?", ["Die genaue Uhrzeit der Messung", "Der Verlauf im Vergleich zu den Vorwerten", "Das Modell des verwendeten Messgeräts"], 1, "Auch ein Normalwert kann eine deutliche Veränderung bedeuten."]
      ]
    }
  },
  dekubitus: {
    levels: ["AGS","FaGe","HF"],
    comp: {
      AGS: { do: ["Positionswechsel nach Plan unterstützen", "Haut bei der Körperpflege beobachten und Rötungen sofort melden", "Haut trocken halten und pflegen", "Bewegung im Alltag fördern"], no: ["Braden-Einschätzung und Massnahmenplanung: Das machen FaGe und HF"] },
      FaGe: { do: ["Braden-Einschätzung durchführen", "Fingertest und Hautinspektion, Befunde dokumentieren", "Geplante Massnahmen und Hilfsmittel umsetzen", "Verbandwechsel bei regelrechtem Verlauf nach Verordnung und Wundprotokoll"], no: ["Behandlungsplan für einen Dekubitus festlegen: Das erfolgt durch HF und Ärzteschaft, oft mit der Wundexpertin"] },
      HF: { do: ["Risiko im Gesamtbild beurteilen", "Massnahmen interprofessionell planen und evaluieren", "Dekubitus kategorisieren und Wundexpertise beiziehen"], no: ["Als Studierende HF unter Anleitung: Planungen mit der diplomierten Fachperson besprechen"] }
    },
    quiz: {
      AGS: [
        ["Bei der Körperpflege siehst du eine Rötung am Steiss. Was tust du?", ["Die Stelle kräftig einmassieren, das fördert die Durchblutung", "Der Fachperson sofort zeigen und melden", "Nichts tun, eine Rötung nach dem Liegen ist normal"], 1, "Du beobachtest, die Fachperson beurteilt. Massieren schadet."],
        ["Welche Stelle ist im Rollstuhl besonders gefährdet?", ["Hinterkopf und Ohren", "Sitzbeinhöcker", "Schulterblätter"], 1, "Im Sitzen liegt das Gewicht auf Sitzbeinhöckern und Steissbein."],
        ["Wie lagerst du die Fersen frei?", ["Kissen direkt unter die Ferse legen", "Kissen unter die Wade, Ferse frei", "Fersen mit einem Gummiring polstern"], 1, "So liegt kein Druck auf der Ferse."],
        ["Warum hältst du die Haut trocken?", ["Feuchte Haut wird schneller geschädigt", "Wegen des unangenehmen Geruchs", "Damit die Hautcreme besser einzieht"], 0, "Feuchtigkeit macht die Haut empfindlich für Druck und Reibung."],
        ["Darfst du gerötete Haut mit Eis kühlen?", ["Ja, Kälte lindert die Rötung schnell", "Nein, das schädigt das Gewebe", "Ja, aber nur etwa 5 Minuten lang"], 1, "Eis und Föhnen sind nicht empfohlen."]
      ],
      FaGe: [
        ["Eine Patientin hat 14 Punkte auf der Braden-Skala. Was bedeutet das?", ["Kein Risiko, ab 10 Punkten ist alles gut", "Erhöhtes Dekubitusrisiko", "Sehr hohes Risiko, Bettruhe nötig"], 1, "18 und tiefer zeigt ein Risiko an."],
        ["Die Rötung bleibt beim Fingertest bestehen. Welche Kategorie?", ["Keine", "Kategorie 1", "Kategorie 3"], 1, "Nicht wegdrückbare Rötung bei intakter Haut."],
        ["Am Sakrum findest du eine Blase. Welche Kategorie?", ["Kategorie 1", "Kategorie 2", "Kategorie 4"], 1, "Teilverlust der Haut entspricht Kategorie 2."],
        ["Welche Positionierung entlastet Sakrum und Trochanter?", ["90-Grad-Seitenlage", "30-Grad-Seitenlage", "Flache Rückenlage"], 1, "In der 30-Grad-Lage liegt das Gewicht auf der Gesässmuskulatur."],
        ["Was verursacht Scherkräfte?", ["Hochrutschen im Bett", "Ein zu weiches Kissen unter dem Kopf", "Zu wenig Trinken über den Tag"], 0, "Die Haut bleibt an der Unterlage, das Skelett verschiebt sich."]
      ],
      HF: [
        ["Am Sakrum liegt freiliegendes Fettgewebe, kein Knochen sichtbar. Welche Kategorie?", ["Kategorie 2", "Kategorie 3", "Kategorie 4"], 1, "Verlust aller Hautschichten mit sichtbarem Fett entspricht Kategorie 3."],
        ["Der Wundgrund ist vollständig mit Belag bedeckt. Wie kategorisierst du?", ["Kategorie 1, da keine offene Wunde sichtbar", "Nicht kategorisierbar", "Kategorie 2, da der Belag oberflächlich ist"], 1, "Die Tiefe ist nicht beurteilbar, solange der Wundgrund bedeckt ist."],
        ["Welche Faktoren gehören zusätzlich zur Braden-Skala ins Gesamtbild?", ["Nur der Braden-Wert, weitere Faktoren verfälschen das Bild", "Ernährung, Durchblutung, Medizinprodukte, klinischer Eindruck", "Vor allem das Alter und das Körpergewicht der Person"], 1, "Die Skala ersetzt nicht die klinische Beurteilung."],
        ["Eine Sauerstoffbrille verursacht eine Druckstelle am Ohr. Was ist das?", ["Ein medizinproduktbedingter Dekubitus", "Eine allergische Reaktion auf das Material", "Kein Problem, das gehört zur Sauerstofftherapie"], 0, "Auch Medizinprodukte können Dekubitus verursachen. Polstern und kontrollieren."],
        ["Wie evaluierst du die Wirksamkeit der Prophylaxe?", ["Gar nicht, die Prophylaxe wirkt nach Standard sicher", "Hautinspektion, Re-Assessment, Plan anpassen", "Einmal beim Austritt im Austrittsbericht beurteilen"], 1, "Der Plan wird laufend an den Zustand angepasst."]
      ]
    }
  },
  sturz: {
    comp: {
      AGS: { do: ["Umgebung bei jedem Verlassen sichern: Bremsen, Klingel, Licht, Hilfsmittel", "Beim Aufstehen und Gehen begleiten", "Nach einem Sturz bei der Person bleiben und Hilfe holen"], no: ["Nach einem Sturz die Person allein hochheben", "Verletzungen beurteilen: Das macht die Fachperson"] },
      FaGe: { do: ["Risikofaktoren erkennen, auch bei Medikamenten", "Nach einem Sturz Vitalzeichen und Verletzungen erfassen und dokumentieren", "Sturzprotokoll ausfüllen"], no: ["Über freiheitsbeschränkende Massnahmen wie Bettgitter entscheiden"] },
      HF: { do: ["Sturzrisiko systematisch einschätzen", "Massnahmen interprofessionell mit Physio- und Ergotherapie planen", "Nach einem Sturz die Ursachenanalyse leiten"], no: ["Freiheitsbeschränkende Massnahmen nur nach betrieblichem Verfahren und mit Begründung"] }
    },
    quiz: {
      AGS: [
        ["Du findest einen Patienten am Boden. Was tust du zuerst?", ["Ihn sofort ins Bett zurückheben", "Ansprechen, bei ihm bleiben, Hilfe holen", "Zuerst das Sturzprotokoll ausfüllen"], 1, "Erst beurteilen lassen, dann gemeinsam aufhelfen."],
        ["Was prüfst du, bevor du das Zimmer verlässt?", ["Ob das Fenster gut geschlossen ist", "Bremsen, Klingel, Licht, Hilfsmittel", "Ob der Fernseher ausgeschaltet ist"], 1, "So bleibt die Person sicher, wenn sie aufstehen will."],
        ["Wann passieren die meisten Stürze?", ["Beim Essen am Tisch im Speisesaal", "Beim Aufstehen und auf dem Weg zur Toilette", "Während der Physiotherapie mit Begleitung"], 1, "Besonders nachts."],
        ["Welche Schuhe sind sicher?", ["Offene Pantoffeln, die bequem sind", "Geschlossene, rutschfeste Schuhe", "Antirutschsocken ohne Schuhe genügen immer"], 1, "Rutschfeste, gut sitzende Schuhe geben Halt."],
        ["Eine Patientin wird beim Aufstehen schwindlig. Was hilft?", ["Schnell aufstehen, damit der Kreislauf in Schwung kommt", "Zuerst an der Bettkante sitzen, dann langsam aufstehen", "Liegen lassen und das Aufstehen für heute streichen"], 1, "So kann sich der Kreislauf anpassen."]
      ],
      FaGe: [
        ["Welches Medikament erhöht das Sturzrisiko?", ["Schlafmittel wie Benzodiazepine", "Vitamin C", "Augentropfen mit Tränenersatz"], 0, "Auch Neuroleptika, Opioide, Antihypertensiva und Diuretika."],
        ["Ein Patient mit Blutverdünner hat sich beim Sturz den Kopf angeschlagen und sagt, es gehe ihm gut. Was ist richtig?", ["Weiter wie bisher, da er beschwerdefrei ist", "Ärztliche Beurteilung und neurologische Überwachung", "Ein Kühlbeutel auf die Beule genügt"], 1, "Hirnblutungen können sich verzögert zeigen."],
        ["Was erfasst du nach einem Sturz?", ["Nur die Uhrzeit und den Ort des Sturzes", "Vitalzeichen, Bewusstsein, Schmerzen, Verletzungen, Umstände", "Nur, ob die Person danach wieder selbständig geht"], 1, "Diese Angaben braucht es für die ärztliche Beurteilung und das Protokoll."],
        ["Was ist ein Sturz?", ["Nur ein Fall, bei dem eine sichtbare Verletzung entsteht", "Jedes unbeabsichtigte Zuliegenkommen auf einer tieferen Ebene", "Nur ein Fall aus dem Bett, Stuhl oder Rollstuhl auf den Boden"], 1, "Auch sanftes Hinunterrutschen zählt und wird dokumentiert."],
        ["Eine Patientin will nachts Bettgitter, ein Kollege stellt sie einfach hoch. Was stimmt?", ["Das ist in Ordnung, weil die Patientin es selbst ausdrücklich wünscht", "Bettgitter sind freiheitsbeschränkend und brauchen Begründung und Dokumentation", "Bettgitter sind in der Schweiz grundsätzlich und in jedem Fall verboten"], 1, "Auch auf Wunsch der Person braucht es eine klare Regelung und Dokumentation."]
      ],
      HF: [
        ["Der Timed Up and Go Test dauert 18 Sekunden. Wie interpretierst du das?", ["Normal für ältere Menschen", "Erhöhtes Sturzrisiko", "Der Test ist ungültig, über 15 Sekunden"], 1, "Über etwa 12 bis 14 Sekunden weist auf ein erhöhtes Risiko hin."],
        ["Warum sind Bettgitter keine zuverlässige Sturzprophylaxe?", ["Sie lassen sich nicht an allen Betten anbringen", "Wer darüber klettert, fällt aus grösserer Höhe", "Sie sind zu niedrig für grosse Personen"], 1, "Zudem sind sie eine freiheitsbeschränkende Massnahme."],
        ["Was ist das Post-Fall-Syndrom?", ["Eine typische Fraktur nach einem Sturz", "Sturzangst mit Rückzug und Bewegungsmangel", "Ein Kreislaufabfall unmittelbar nach dem Sturz"], 1, "Es erhöht das Risiko für weitere Stürze. Gezielt ansprechen und üben."],
        ["Wen beziehst du in die Sturzprophylaxe ein?", ["Nur die Pflege, sie ist rund um die Uhr da", "Therapien, Ärzteschaft, Person und Angehörige", "Nur die Ärzteschaft, sie verordnet die Massnahmen"], 1, "Sturzprophylaxe ist eine interprofessionelle Aufgabe."],
        ["Nach einem Sturz: Was gehört zur Ursachenanalyse?", ["Herausfinden, wer im Dienst einen Fehler gemacht hat", "Umstände, Medikamente, Umgebung und Zustand systematisch prüfen", "Nichts, Stürze lassen sich in der Reha nicht vermeiden"], 1, "Ziel ist Lernen und Vorbeugen, nicht Schuldzuweisung."]
      ]
    }
  },
  pflegeprozess: {
    comp: {
      FaGe: { do: ["Informationen sammeln und beobachten", "Pflegemassnahmen nach Plan durchführen und dokumentieren", "Wirkung beobachten und der Fachperson HF zurückmelden"], no: ["Pflegediagnosen stellen und die Pflegeplanung verantworten: Das ist Aufgabe der Pflegefachperson HF"] },
      HF: { do: ["Den ganzen Pflegeprozess verantworten", "Pflegediagnosen und SMART-Ziele formulieren", "Massnahmen planen, delegieren und evaluieren"], no: ["Als Studierende HF erstellst du Planungen unter Anleitung und lässt sie gegenlesen"] }
    },
    quiz: {
      FaGe: [
        ["Beim Eintritt misst du Blutdruck und fragst nach Gewohnheiten. Welcher Schritt ist das?", ["Informationssammlung", "Durchführung der Pflege", "Evaluation der Ziele"], 0, "Alles, was du zu Beginn erfasst, gehört zur Informationssammlung."],
        ["«Die Tochter hilft täglich beim Essen.» Was ist das?", ["Ein Pflegeproblem der Patientin", "Eine äussere Ressource", "Ein mit ihr vereinbartes Pflegeziel"], 1, "Unterstützung durch das Umfeld ist eine äussere Ressource."],
        ["Du stellst fest, dass eine geplante Massnahme nicht wirkt. Was tust du?", ["Die Massnahme einfach weglassen", "Dokumentieren und der Fachperson HF melden", "Selbst eine neue Pflegeplanung schreiben"], 1, "Deine Beobachtung ist wichtig für die Evaluation durch die Fachperson HF."],
        ["Was folgt auf die Evaluation?", ["Der Pflegeprozess ist abgeschlossen", "Der Kreis beginnt von vorn", "Die Planung wird archiviert"], 1, "Der Pflegeprozess ist ein Regelkreis."],
        ["«Mobilität fördern» ist...", ["ein Ziel", "eine Massnahme", "eine Ressource"], 1, "Ziele beschreiben den Zustand der Person, nicht die Handlung der Pflege."]
      ],
      HF: [
        ["Welches Ziel ist SMART formuliert?", ["Frau M. fühlt sich bis zum Austritt sicherer und besser", "Frau M. geht bis Freitag mit Rollator 20 m zur Toilette", "Die Mobilität von Frau M. wird täglich gezielt gefördert"], 1, "Spezifisch, messbar, terminiert."],
        ["Wofür steht PES bei Pflegediagnosen?", ["Problem, Einflussfaktoren, Symptome", "Plan, Evaluation, Ziel", "Person, Erkrankung, Situation"], 0, "Problem, Ätiologie und Symptome."],
        ["Wofür steht das A in SMART?", ["Aktiv, die Person handelt selbst", "Akzeptiert, mit der Person vereinbart", "Anspruchsvoll, damit es motiviert"], 1, "Ziele werden mit der Person vereinbart."],
        ["Du delegierst eine Massnahme an eine FaGe. Was musst du beachten?", ["Nichts, die Verantwortung bleibt immer bei dir", "Ausbildung und Kompetenzregelung", "Nur ob sie in der Schicht genug Zeit hat"], 1, "Die Verantwortung für die Auswahl der Person bleibt bei dir."],
        ["Wie unterscheiden sich Nah- und Fernziele?", ["Nahziele betreffen die Pflege, Fernziele die Ärzteschaft", "Nahziele für Tage, Fernziele für Wochen", "Fernziele sind wichtiger, Nahziele sind optional"], 1, "Nahziele führen schrittweise zum Fernziel."]
      ]
    }
  },
  sbar: {
    comp: {
      FaGe: { do: ["Rapport nach SBAR strukturieren", "Veränderungen an die Fachperson HF in SBAR melden", "Werte und Beobachtungen bereithalten"], no: ["Telefonische ärztliche Verordnungen entgegennehmen: nach Betriebsregel meist Aufgabe der Fachperson HF"] },
      HF: { do: ["SBAR in akuten Situationen und gegenüber der Ärzteschaft anwenden", "Telefonische Verordnungen mit Read back entgegennehmen und dokumentieren", "Lernende in SBAR anleiten"], no: ["Als Studierende HF: Verordnungen nur nach Betriebsregel und unter Aufsicht entgegennehmen"] }
    },
    quiz: {
      FaGe: [
        ["«Er hatte vor zwei Jahren einen Herzinfarkt.» Wohin gehört das?", ["Situation", "Background", "Recommendation"], 1, "Vorgeschichte gehört in den Background."],
        ["Eine Patientin hat plötzlich Atemnot. Wem meldest du in SBAR?", ["Den Angehörigen per Telefon", "Der zuständigen Fachperson HF", "Niemandem, zuerst selbst beobachten"], 1, "Du meldest strukturiert, die Fachperson HF beurteilt und eskaliert."],
        ["Welche Aussage gehört zu A, Assessment?", ["«Ich bin FaGe auf Station 3 und rufe wegen Frau B. an.»", "«AF 28, SpO2 89 %, ich denke, es geht ihr schlechter.»", "«Bitte kommen Sie in den nächsten 20 Minuten vorbei.»"], 1, "Aktuelle Werte und deine Einschätzung."],
        ["Was hilft dir beim Rapport nach SBAR?", ["Alles erzählen, was dir gerade einfällt", "Vorbereitung pro Person nach SBAR", "Nur die Diagnose und das Alter nennen"], 1, "Die Struktur macht die Übergabe kürzer und vollständiger."],
        ["Was bedeutet R?", ["Rapport: die mündliche Übergabe", "Recommendation: was du brauchst", "Ressource: was die Person selbst kann"], 1, "Sag klar, was du brauchst."]
      ],
      HF: [
        ["Zu welchem Teil gehört «Ich schlage vor, dass Sie den Patienten in 30 Minuten anschauen»?", ["Situation", "Assessment (Einschätzung)", "Recommendation"], 2, "Eine konkrete Empfehlung."],
        ["Der Arzt verordnet am Telefon ein Medikament. Was tust du?", ["Notieren und das Gespräch rasch beenden", "Vollständig wiederholen, bestätigen lassen", "Später schriftlich bei der Ärztin nachfragen"], 1, "Read back sichert Name, Dosis und Weg."],
        ["Wofür steht das I in ISBAR?", ["Information", "Identify", "Intervention"], 1, "Dich und die Person identifizieren."],
        ["Was bereitest du vor einem Anruf vor?", ["Nur den Namen und das Zimmer der Person", "Vitalzeichen, Diagnosen, Medikamente, Anliegen", "Die Telefonnummer der Angehörigen"], 1, "Ohne diese Angaben kann die Gegenseite nicht beurteilen."],
        ["Was ist Closed Loop Communication?", ["Ein geschlossenes internes Telefonnetz", "Auftrag, Wiederholung, Bestätigung", "Ein Rapport hinter geschlossener Tür"], 1, "So werden Missverständnisse vermieden."]
      ]
    }
  },
  "6r": {
    comp: {
      FaGe: { do: ["Medikamente richten und verabreichen nach Verordnung und 6R", "Subkutane und intramuskuläre Injektionen", "Wirkung und Nebenwirkungen beobachten und melden"], no: ["Intravenöse Injektionen geben oder einer Infusion Medikamente beimischen", "Verordnungen ändern oder Reservemedikamente ohne Rücksprache geben, je nach Betriebsregel"] },
      HF: { do: ["Verordnungen auf Plausibilität prüfen", "Wechselwirkungen und Kontraindikationen erkennen", "Intravenöse Medikation nach Betriebsregel", "Doppelkontrollen bei Hochrisikomedikamenten"], no: ["Als Studierende HF: Medikamente nur unter Aufsicht nach Ausbildungsstand"] }
    },
    quiz: {
      FaGe: [
        ["Wie identifizierst du die Patientin vor der Abgabe?", ["Zimmernummer und Bettnummer", "Zwei Merkmale, z. B. Name und Geburtsdatum", "Sie kennt mich, ich frage nicht nach"], 1, "Zwei unabhängige Merkmale sind Standard."],
        ["Darfst du eine Retardtablette mörsern?", ["Ja, wenn sie schwer zu schlucken ist", "Nein, Rücksprache halten", "Ja, wenn du sie in Joghurt mischst"], 1, "Die ganze Dosis würde auf einmal frei."],
        ["Die Patientin sagt: «Diese Tablette kenne ich nicht.» Was tust du?", ["Trotzdem geben, sie vergisst es oft", "Abgabe stoppen und Verordnung prüfen", "Weglassen, ohne es jemandem zu sagen"], 1, "Ihr Hinweis kann einen Fehler aufdecken."],
        ["Du wirst beim Richten unterbrochen. Was ist richtig?", ["Weitermachen", "Neu beginnen", "Kollegin fertig machen lassen"], 1, "Sonst ist unklar, welche Schritte erledigt sind."],
        ["Wann dokumentierst du die Abgabe?", ["Vor dem Gang ins Zimmer", "Sofort nach der Abgabe", "Am Ende des Dienstes"], 1, "Nie im Voraus, sonst entstehen Fehler bei Nichtabgabe."]
      ],
      HF: [
        ["Welches ist ein Hochrisikomedikament?", ["Insulin", "Vitamin D", "Paracetamol in Normaldosis"], 0, "Fehler können zu lebensgefährlichen Unterzuckerungen führen."],
        ["Eine Verordnung lautet «Enoxaparin 400 mg s.c.». Was tust du?", ["Verabreichen, es ist ärztlich verordnet", "Als unplausibel erkennen und klären", "Die halbe Dosis geben und dokumentieren"], 1, "Plausibilitätsprüfung: Die Dosis passt nicht zum Präparat."],
        ["Was bedeutet Look-alike, Sound-alike?", ["Ähnlich aussehende oder klingende Medikamente", "Generika mit gleichem Wirkstoff und anderem Namen", "Neue Medikamente, die erst kurz zugelassen sind"], 0, "Getrennte Lagerung und bewusstes Lesen helfen."],
        ["Wozu dient die Doppelkontrolle?", ["Zur Zeitersparnis bei der Abgabe", "Zwei Personen prüfen unabhängig", "Für die korrekte Abrechnung der Kosten"], 1, "Unabhängig heisst: jede Person rechnet und prüft selbst."],
        ["Was gehört nach der Verabreichung zu deiner Rolle?", ["Nichts mehr, die Aufgabe ist erledigt", "Wirkung und Nebenwirkungen überwachen", "Nur die Abgabe dokumentieren"], 1, "Die Überwachung ist Teil des Medikationsprozesses."]
      ]
    }
  },
  feedback: {
    comp: {
      AGS: { do: ["Feedback offen annehmen", "Feedback aktiv bei der Berufsbildnerin oder dem Berufsbildner einholen", "Eigenes Verhalten beschreiben und daraus lernen"], no: ["Andere vor Patientinnen oder Patienten kritisieren"] },
      FaGe: { do: ["Mitlernenden und AGS konstruktiv nach dem WWW-Modell Rückmeldung geben", "Feedback einholen und umsetzen"], no: ["Qualifikationen anderer Lernender bewerten: Das macht die Berufsbildnerin oder der Berufsbildner"] },
      HF: { do: ["Strukturiertes Feedback in der Anleitung von Lernenden geben", "Feedbackkultur im Team fördern", "Feedback zu eigenem Handeln reflektieren"], no: ["Beurteilungen ohne konkrete Beobachtungen abgeben"] }
    },
    quiz: {
      AGS: [
        ["Du bekommst kritisches Feedback. Was hilft?", ["Sofort erklären, warum du so gehandelt hast", "Zuhören, nachfragen, danken", "Das Thema wechseln und weiterarbeiten"], 1, "Entscheiden, was du annimmst, kannst du später."],
        ["Wie holst du aktiv Feedback ein?", ["Gar nicht, Feedback kommt von selbst", "«Kannst du mich beim Waschen beobachten?»", "Erst im Qualifikationsgespräch fragen"], 1, "Konkrete Bitten führen zu konkretem Feedback."],
        ["Was ist Feedback?", ["Ein Urteil über dich als ganze Person", "Eine Rückmeldung zu deinem Verhalten", "Eine Strafe für einen Fehler"], 1, "Es geht um Verhalten, nicht um die Person."],
        ["Was ist der blinde Fleck?", ["Was niemand über mich weiss", "Was andere sehen, ich selbst aber nicht", "Was ich bewusst vor anderen verberge"], 1, "Feedback macht ihn kleiner."],
        ["Kritisches Feedback fühlt sich zuerst unangenehm an. Ist das normal?", ["Nein, dann war es falsch", "Ja, nimm dir Zeit zum Nachdenken", "Nur bei schlechten Lernenden"], 1, "Das ist normal und gehört zum Lernen."]
      ],
      FaGe: [
        ["Welche Formulierung ist eine Ich-Botschaft?", ["«Du bist heute wieder sehr hektisch und unkonzentriert.»", "«Ich habe beobachtet, dass die Klingel nicht in Reichweite lag.»", "«Man macht das bei uns auf der Station nicht so.»"], 1, "Konkrete Beobachtung aus deiner Sicht."],
        ["In welcher Reihenfolge läuft WWW?", ["Wunsch, Wirkung, Wahrnehmung", "Wahrnehmung, Wirkung, Wunsch", "Wirkung, Wunsch, Wahrnehmung"], 1, "Beobachtung, Wirkung, Wunsch."],
        ["Wann und wo gibst du einer AGS-Lernenden kritisches Feedback?", ["Sofort im Patientenzimmer", "Zeitnah, unter vier Augen", "Im nächsten Quartalsgespräch"], 1, "Nie vor Patientinnen, Patienten oder Angehörigen."],
        ["Was ist an «Du machst das immer falsch» problematisch?", ["Nichts, es ist ehrlich und direkt", "Es verallgemeinert und bewertet", "Es ist zu kurz und zu wenig konkret"], 1, "Besser: eine konkrete Situation beschreiben."],
        ["Warum benennst du auch Positives?", ["Aus Höflichkeit, damit die Kritik weniger weh tut", "Damit klar ist, was beibehalten werden soll", "Es ist unnötig, Lob macht bequem"], 1, "Positives Feedback ist genauso konkret und wertvoll."]
      ],
      HF: [
        ["Warum gilt die Sandwich-Methode als umstritten?", ["Sie dauert zu lange für den Stationsalltag", "Die eigentliche Botschaft geht oft unter", "Sie ist zu direkt und verletzt die Person"], 1, "Klar und konkret ist wirksamer."],
        ["Was ist Feedforward?", ["Feedback an die Vorgesetzten weiterleiten", "Fokus auf das, was nächstes Mal hilft", "Feedback schriftlich per E-Mail geben"], 1, "Es öffnet den Blick nach vorn."],
        ["Eine FaGe-Lernende reagiert auf Feedback mit Tränen. Wie gehst du vor?", ["Das Gespräch abbrechen und nie mehr ansprechen", "Raum geben, nachfragen, später weiterführen", "Das Feedback zurücknehmen, damit es ihr besser geht"], 1, "Emotionen sind normal. Haltung und Beziehung tragen das Gespräch."],
        ["Was fördert eine Feedbackkultur im Team?", ["Feedback nur von Vorgesetzten an Mitarbeitende", "Regelmässige, gegenseitige Rückmeldungen", "Keine Fehler zulassen und alles kontrollieren"], 1, "Gegenseitigkeit und Vertrauen sind zentral."],
        ["Worauf stützt du eine Beurteilung von Lernenden?", ["Dein Bauchgefühl nach mehreren Wochen", "Konkrete, dokumentierte Beobachtungen", "Aussagen aus dem Team über die Lernende"], 1, "Nachvollziehbare Beobachtungen machen Beurteilungen fair."]
      ]
    }
  },
  schlaganfall: {
    comp: {
      AGS: { do: ["Warnzeichen nach BE FAST erkennen und sofort Hilfe holen", "Bei der Körperpflege und Mobilisation nach Konzept unterstützen", "Mit Menschen mit Aphasie geduldig kommunizieren"], no: ["Essen und Trinken anbieten, solange die Schluckfähigkeit nicht geklärt ist", "Am gelähmten Arm ziehen"] },
      FaGe: { do: ["Kau- und Schluckakt beobachten, Konsistenz nach Vorgabe einhalten", "Pflege nach Konzept, z. B. Bobath, und Selbständigkeit fördern", "Vitalzeichen, Bewusstsein und neue Ausfälle beobachten"], no: ["Diagnostik und Therapieentscheide"] },
      HF: { do: ["Pflege interprofessionell planen", "Komplikationen erkennen: Aspiration, Depression, Schulterschmerz", "Person und Angehörige zur Sekundärprävention schulen"], no: ["Als Studierende HF: Planungen unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Wofür steht das F in BE FAST?", ["Fieber, plötzlich hohe Temperatur", "Face, hängender Mundwinkel", "Fatigue, starke Müdigkeit"], 1, "Bitte die Person zu lächeln."],
        ["Eine Patientin zeigt plötzlich eine neue Armschwäche. Was tust du?", ["Abwarten, ob es sich bessert", "Sofort Hilfe holen, Uhrzeit merken", "Den Arm hochlagern und beobachten"], 1, "Time is brain."],
        ["Darfst du am gelähmten Arm ziehen, um beim Aufsetzen zu helfen?", ["Ja, sonst kann sie nicht aufsitzen", "Nein, die Schulter ist instabil", "Nur leicht, wenn sie keine Schmerzen hat"], 1, "Unterstütze am Rumpf und Becken."],
        ["Ein Patient hat Aphasie. Wie sprichst du mit ihm?", ["Laut und schnell sprechen, damit er folgt", "Kurze Sätze, Zeit lassen, Gesten", "Nur noch schriftlich kommunizieren"], 1, "Aphasie betrifft die Sprache, nicht die Intelligenz."],
        ["Ein frisch eingetretener Patient nach Schlaganfall möchte Wasser. Was tust du?", ["Sofort geben, Trinken ist wichtig", "Zuerst klären, ob Trinken erlaubt ist", "Mit dem Strohhalm geben, das ist sicherer"], 1, "Bei Schluckstörungen droht Aspiration."]
      ],
      FaGe: [
        ["Ein Patient isst nur die rechte Tellerhälfte. Woran denkst du?", ["Appetitlosigkeit", "Neglect", "Aphasie"], 1, "Meist nach Schädigung der rechten Hirnhälfte."],
        ["Was gilt vor dem ersten Essen nach Schlaganfall?", ["Mit Suppe beginnen", "Schluckscreening", "Nichts"], 1, "Dünnflüssiges ist oft am gefährlichsten."],
        ["Welche Hirnhälfte ist bei Aphasie meist geschädigt?", ["Links", "Rechts", "Beide"], 0, "Das Sprachzentrum liegt bei den meisten Menschen links."],
        ["Was bedeutet «Selbständigkeit fördern» in der Reha?", ["Alles abnehmen, damit die Person Kraft spart", "So viel wie möglich selbst machen lassen", "Selbständigkeit wird nur in der Therapie gefördert"], 1, "Jede Alltagshandlung ist Training."],
        ["Während der Pflege werden die Worte eines Patienten plötzlich verwaschen. Was tust du?", ["Später bei der Visite melden", "Sofort alarmieren, Uhrzeit notieren", "Ihn schlafen lassen, er ist sicher müde"], 1, "Ein neuer Schlaganfall ist auch in der Reha möglich."]
      ],
      HF: [
        ["Welche Komplikation wird nach Schlaganfall häufig übersehen?", ["Depression", "Haarausfall", "Kurzsichtigkeit"], 0, "Sie hemmt die Rehabilitation und muss erkannt werden."],
        ["Was ist eine TIA?", ["Ein harmloses Ereignis ohne Folgen", "Vorübergehende Symptome, ein Warnsignal", "Eine Therapieform in der Neuro-Reha"], 1, "Das Risiko für einen Schlaganfall ist danach erhöht."],
        ["Was ist eine stille Aspiration?", ["Aspiration ohne Husten", "Ein leises Husten", "Aspiration im Schlaf allein"], 0, "Fehlender Hustenreflex macht sie gefährlich. Logopädie einbeziehen."],
        ["Welche Risikofaktoren sind für die Sekundärprävention zentral?", ["Bluthochdruck, Vorhofflimmern, Rauchen, Diabetes", "Vor allem das Alter und das Geschlecht", "Vor allem die Ernährung und das Körpergewicht"], 0, "Die Pflege schult die Person zu Medikamenten und Lebensstil."],
        ["Warum ist interprofessionelle Planung in der Neuro-Reha so wichtig?", ["Sie ist vor allem für die korrekte Abrechnung nötig", "Alle verfolgen gemeinsame Ziele, der Alltag wird Training", "Weil es in Rehakliniken seit jeher so gemacht wird"], 1, "Einheitliches Vorgehen verstärkt den Therapieeffekt."]
      ]
    }
  },
  sht: {
    comp: {
      AGS: { do: ["Vereinbarte Tagesstruktur einhalten", "Ruhig und in kurzen Sätzen sprechen", "Veränderungen wie Erbrechen, Kopfschmerzen oder Verwirrtheit sofort melden"], no: ["GCS und Pupillen beurteilen"] },
      FaGe: { do: ["Bewusstsein und Pupillen nach Verordnung kontrollieren", "Reizarme Umgebung gestalten, Orientierung fördern", "Pausen und Belastung beobachten"], no: ["Therapeutische Entscheide bei Verhaltensveränderungen allein treffen"] },
      HF: { do: ["Hirndruckzeichen erkennen und eskalieren", "Pflege bei kognitiven und Verhaltensveränderungen planen", "Angehörige begleiten und informieren"], no: ["Als Studierende HF: Entscheide unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Eine Patientin mit SHT erbricht und klagt über zunehmende Kopfschmerzen. Was tust du?", ["Ein Glas Wasser und Ruhe geben", "Sofort der Fachperson melden", "Bei der nächsten Gelegenheit erwähnen"], 1, "Das können Hirndruckzeichen sein."],
        ["Wie gibst du Informationen?", ["Alles auf einmal, damit nichts fehlt", "Kurze Sätze, eins nach dem anderen", "Nur schriftlich, das ist klarer"], 1, "Aufmerksamkeit und Gedächtnis sind oft eingeschränkt."],
        ["Ein Patient wird laut und beleidigend. Was hilft?", ["Ihn klar und laut zurechtweisen", "Ruhig bleiben, Reize reduzieren, Hilfe holen", "Weggehen und erst am Abend wiederkommen"], 1, "Das Verhalten ist oft eine Folge der Hirnverletzung."],
        ["Warum hilft eine feste Tagesstruktur?", ["Sicherheit und Orientierung", "Sie spart Personal und Zeit", "Sie ist gesetzlich vorgeschrieben"], 0, "Vorhersehbarkeit reduziert Überforderung."],
        ["Die Person wirkt sehr erschöpft. Was tust du?", ["Weiter fordern, das ist gutes Training", "Pause ermöglichen und beobachten", "Ignorieren, das gehört zur Reha"], 1, "Fatigue ist nach SHT häufig."]
      ],
      FaGe: [
        ["Ein Patient hat GCS 14. Wie wird das SHT eingeteilt?", ["Leicht", "Mittelschwer", "Schwer"], 0, "13 bis 15 Punkte gelten als leicht."],
        ["Du stellst neu ungleich grosse Pupillen fest. Was tust du?", ["Später kontrollieren", "Sofort melden", "Licht dimmen"], 1, "Ein mögliches Hirndruckzeichen."],
        ["Was beurteilt die Glasgow Coma Scale?", ["Augen, verbale und motorische Reaktion", "Puls, Blutdruck, Atmung und Sättigung", "Schmerzstärke, Schmerzort und Schmerzdauer"], 0, "3 bis 15 Punkte."],
        ["Was gestaltest du für eine reizempfindliche Person?", ["Fernseher laufen lassen zur Ablenkung", "Reizarme Umgebung, wenig Lärm", "Viele Besuchende gleichzeitig zur Anregung"], 1, "Reizüberflutung führt zu Überforderung."],
        ["Was hilft der Orientierung?", ["Kalender, Tagesplan, vertraute Fotos", "Häufig wechselnde Zimmer für Abwechslung", "Uhren entfernen, damit kein Stress entsteht"], 0, "Orientierungshilfen geben Halt."]
      ],
      HF: [
        ["Welche Kombination gehört zur Cushing-Trias?", ["Tiefer Blutdruck, schneller Puls, Fieber", "Hoher Blutdruck, langsamer Puls, unregelmässige Atmung", "Hoher Blutdruck, schneller Puls, tiefe Atmung"], 1, "Spätzeichen eines stark erhöhten Hirndrucks."],
        ["Ein Patient hat GCS 7. Wie wird das SHT eingeteilt?", ["Leicht", "Mittelschwer", "Schwer"], 2, "8 und weniger ist schwer."],
        ["Was ist ein sekundärer Hirnschaden?", ["Der Schaden direkt im Moment des Unfalls", "Schaden durch Schwellung, Sauerstoffmangel, tiefen Blutdruck", "Eine zweite Kopfverletzung bei einem späteren Sturz"], 1, "Ihn zu verhindern ist ein Hauptziel der Akutphase."],
        ["Angehörige sagen: «Er ist nicht mehr derselbe.» Wie reagierst du?", ["Widersprechen, er macht gute Fortschritte", "Zuhören, Folgen erklären, Unterstützung anbieten", "Das Thema wechseln, um sie nicht zu belasten"], 1, "Angehörige brauchen Information und Begleitung, z. B. durch FRAGILE Suisse."],
        ["Warum ist einheitliches Handeln im Team bei SHT wichtig?", ["Es spart Zeit bei der täglichen Pflege", "Widersprüche verstärken Unsicherheit und Verhalten", "Es entspricht der langjährigen Tradition im Team"], 1, "Konsequenz gibt Struktur."]
      ]
    }
  },
  herzinsuffizienz: {
    comp: {
      AGS: { do: ["Täglich korrekt wiegen", "Atemnot und Beinödeme beobachten und melden", "Trinkmengen notieren nach Auftrag"], no: ["Diuretika verabreichen", "Trinkmenge selbst festlegen"] },
      FaGe: { do: ["Gewicht, Flüssigkeitsbilanz und Vitalzeichen überwachen", "Medikamente nach Verordnung verabreichen", "Zeichen einer Verschlechterung erkennen und melden"], no: ["Diuretikadosis anpassen"] },
      HF: { do: ["Verlauf beurteilen, akute Dekompensation erkennen", "Person im Selbstmanagement schulen", "Interprofessionell planen, z. B. Training und Ernährung"], no: ["Als Studierende HF: Eskalationen mit der diplomierten Fachperson"] }
    },
    quiz: {
      AGS: [
        ["Wann wiegst du die Person?", ["Abends nach dem Essen, mit Schuhen", "Morgens nach dem Wasserlassen, vor dem Frühstück", "Einmal pro Woche zu einer beliebigen Zeit"], 1, "Nur so sind die Werte vergleichbar."],
        ["Die Person schläft nur mit drei Kissen. Was meldest du?", ["Nichts, viele schlafen gern hoch", "Dass sie im Liegen schlecht Luft bekommt", "Dass sie Rückenschmerzen haben könnte"], 1, "Atemnot im Liegen ist typisch."],
        ["Die Beine sind beidseits stärker geschwollen als gestern. Was tust du?", ["Die Beine kräftig massieren", "Der Fachperson melden", "Nichts, das ist am Abend normal"], 1, "Ödeme können eine Verschlechterung zeigen."],
        ["Eine Person hat akute Atemnot. Wie hilfst du bis die Fachperson kommt?", ["Flach lagern, damit sie sich entspannt", "Oberkörper hoch, Beine tief, Hilfe holen", "Beine hochlagern, das entlastet das Herz"], 1, "Herzbettlage entlastet."],
        ["Ein Liter eingelagerte Flüssigkeit entspricht etwa...", ["100 g", "1 kg", "5 kg"], 1, "Darum ist die Waage so wichtig."]
      ],
      FaGe: [
        ["Beidseits Unterschenkelödeme und gestaute Halsvenen: Woran denkst du?", ["Linksherzinsuffizienz", "Rechtsherzinsuffizienz", "Pneumonie"], 1, "Rückstau in den Körperkreislauf."],
        ["Gewicht +2,5 kg in drei Tagen. Was tust du?", ["Nichts", "Melden", "Weniger Essen"], 1, "Mehr als 2 kg in drei Tagen ist ein Warnzeichen."],
        ["Worauf achtest du bei Diuretika?", ["Toilette, Sturzgefahr, Kalium, Bilanz", "Nur auf die genaue Uhrzeit der Gabe", "Auf viel Trinken, um den Verlust zu ersetzen"], 0, "Häufiges Wasserlassen erhöht das Sturzrisiko."],
        ["Was zeigt NYHA III?", ["Keine Beschwerden im Alltag", "Beschwerden schon bei leichter Belastung", "Beschwerden nur bei starker Belastung"], 1, "Z. B. beim Anziehen."],
        ["Was erfasst die Flüssigkeitsbilanz?", ["Nur die getrunkene Menge in ml", "Einfuhr und Ausfuhr über einen Zeitraum", "Nur die Urinmenge über 24 Stunden"], 1, "Die Differenz zeigt Einlagerung oder Verlust."]
      ],
      HF: [
        ["Brodelnde Atmung, schaumiger Auswurf, starke Atemnot. Was liegt nahe?", ["Lungenödem, Notfall", "Ein schwerer Infekt der oberen Atemwege", "Eine Panikattacke mit Hyperventilation"], 0, "Sofort eskalieren, Herzbettlage."],
        ["Was gehört zur Schulung im Selbstmanagement?", ["Nur die aktuelle Medikamentenliste mitgeben", "Wiegen, Warnzeichen, Medikamente, Trinkmenge, Bewegung", "Strenge Bettruhe und körperliche Schonung erklären"], 1, "Selbstmanagement senkt Spitaleintritte."],
        ["Warum wird heute angepasstes Training empfohlen?", ["Es verbessert Leistung und Lebensqualität", "Es heilt die Herzinsuffizienz vollständig", "Es ersetzt die Medikamente"], 0, "Früher empfahl man Schonung."],
        ["Was ist Orthopnoe?", ["Atemnot im Liegen", "Atemnot nur beim Treppensteigen", "Husten am Morgen"], 0, "Typisch bei Linksherzinsuffizienz."],
        ["Häufigste Ursachen der Herzinsuffizienz?", ["Koronare Herzkrankheit und Bluthochdruck", "Allergien und Hautkrankheiten", "Asthma und chronische Bronchitis"], 0, "Weitere: Klappenfehler, Vorhofflimmern."]
      ]
    }
  },
  epilepsie: {
    comp: {
      AGS: { do: ["Bei der Person bleiben, vor Verletzungen schützen, Zeit messen", "Hilfe holen", "Nach dem Anfall stabile Seitenlage mit Unterstützung"], no: ["Notfallmedikament verabreichen", "Etwas in den Mund stecken"] },
      FaGe: { do: ["Anfall strukturiert beobachten und dokumentieren", "Regelmässige Medikamenteneinnahme sicherstellen", "Notfallmedikament nach Verordnung und Betriebsregel bereitstellen oder verabreichen"], no: ["Antiepileptika selbst anpassen"] },
      HF: { do: ["Status epilepticus erkennen und Notfallmassnahmen leiten", "Zustand nach dem Anfall beurteilen", "Auslöser analysieren und Person schulen"], no: ["Als Studierende HF: im Notfall unter Anleitung"] }
    },
    quiz: {
      AGS: [
        ["Steckst du etwas zwischen die Zähne?", ["Ja", "Nein", "Nur etwas Weiches"], 1, "Das verursacht Verletzungen."],
        ["Was tust du während des Anfalls?", ["Die Person festhalten, damit sie sich nicht verletzt", "Gegenstände weg, Kopf polstern, Zeit messen", "Etwas Wasser geben, damit sie nicht austrocknet"], 1, "Schützen, nicht festhalten."],
        ["Der Anfall ist vorbei. Was dann?", ["Sofort aufsetzen und Wasser geben", "Stabile Seitenlage, bei der Person bleiben", "Allein lassen, damit sie schlafen kann"], 1, "Atemwege frei halten."],
        ["Warum misst du die Zeit?", ["Für die Statistik der Station", "Ab 5 Minuten ist es ein Notfall", "Weil es in der Doku ein Pflichtfeld ist"], 1, "Anfälle wirken länger, als sie sind."],
        ["Darfst du das Notfallmedikament geben?", ["Ja, immer", "Nein, das macht die Fachperson", "Ja, wenn die Fachperson am Telefon zustimmt"], 1, "Das gehört nicht zu den AGS-Kompetenzen."]
      ],
      FaGe: [
        ["Der Anfall dauert 6 Minuten. Was gilt?", ["Abwarten, Anfälle hören von selbst auf", "Status epilepticus: Notfall alarmieren", "Die Person festhalten, bis es vorbei ist"], 1, "Lebensbedrohlich."],
        ["Was dokumentierst du?", ["Nur die Uhrzeit des Beginns", "Beginn, Ablauf, Seite, Dauer, Zustand danach", "Nur die Namen der anwesenden Personen"], 1, "Hilft der Diagnose und Therapie."],
        ["Was ist die postiktale Phase?", ["Die Warnzeichen kurz vor dem Anfall", "Verwirrtheit und Müdigkeit nach dem Anfall", "Ein Medikament zur Anfallsunterbrechung"], 1, "Bei der Person bleiben, bis sie orientiert ist."],
        ["Welcher Faktor kann einen Anfall auslösen?", ["Vergessene Medikamente", "Regelmässige Mahlzeiten", "Spazieren"], 0, "Auch Schlafmangel, Alkohol, Fieber."],
        ["Eine Person zeigt Nesteln und starren Blick, reagiert kaum. Was kann das sein?", ["Fokaler Anfall mit Bewusstseinsstörung", "Starke Müdigkeit nach der Therapie", "Langeweile und fehlende Beschäftigung"], 0, "Nicht jeder Anfall zeigt Zuckungen."]
      ],
      HF: [
        ["Was gehört zum Notfallmanagement beim Status epilepticus?", ["Abwarten, bis der Anfall von selbst endet, dann alarmieren", "Alarmieren, Atemwege sichern, Notfallmedikament nach Verordnung", "Die Person festhalten und etwas zwischen die Zähne legen"], 1, "Strukturiertes Vorgehen rettet Leben."],
        ["Warum ist Epilepsie in der Neuro-Reha relevant?", ["Gar nicht, Epilepsie ist immer angeboren", "Sie kann nach Schlaganfall oder SHT entstehen", "Nur bei Kindern und Jugendlichen in der Reha"], 1, "Teils erst Monate später."],
        ["Was unterscheidet eine Absence?", ["Lange Krämpfe am ganzen Körper", "Kurze Bewusstseinspause", "Lähmung einer Körperseite"], 1, "Wird leicht übersehen."],
        ["Was ist nach einem ersten Anfall wichtig?", ["Nichts, ein Anfall ist nicht bedeutsam", "Ärztliche Abklärung", "Nur Ruhe und viel Schlaf"], 1, "Ein erster Anfall muss immer abgeklärt werden."],
        ["Wie unterstützt du die Person langfristig?", ["Gar nicht, das macht die Neurologie", "Schulung zu Medikamenten, Auslösern, Schlaf", "Bettruhe und Verzicht auf Aktivitäten"], 1, "Regelmässige Einnahme macht viele anfallsfrei."]
      ]
    }
  },
  diabetes: {
    comp: {
      AGS: { do: ["Zeichen einer Unterzuckerung erkennen und sofort melden", "Bei der Fusspflege unterstützen und Veränderungen melden", "Bei Mahlzeiten unterstützen"], no: ["Insulin spritzen", "Blutzucker messen, ausser der Betrieb hat es nach Schulung ausdrücklich geregelt", "Kohlenhydrate bei bewusstloser Person geben"] },
      FaGe: { do: ["Kapillären Blutzucker messen", "Insulin s.c. nach Verordnung verabreichen", "Bei Hypoglykämie nach Schema handeln"], no: ["Insulindosis selbst anpassen, ausser nach verordnetem Schema"] },
      HF: { do: ["Blutzuckerverläufe beurteilen", "Komplikationen wie Ketoazidose erkennen", "Person zum Selbstmanagement schulen"], no: ["Als Studierende HF: Insulin nur nach Betriebsregel und unter Aufsicht"] }
    },
    quiz: {
      AGS: [
        ["Eine Patientin mit Diabetes zittert und schwitzt plötzlich. Was tust du?", ["Abwarten, ob es von selbst besser wird", "Sofort melden, bei ihr bleiben", "Mit ihr an die frische Luft gehen"], 1, "Möglicherweise eine Unterzuckerung."],
        ["Eine Person mit Diabetes ist bewusstlos. Was ist falsch?", ["Hilfe holen und alarmieren", "Traubenzucker in den Mund", "Bei ihr bleiben und die Atmung beobachten"], 1, "Erstickungsgefahr."],
        ["Warum kontrollierst du die Füsse?", ["Für eine schöne und gepflegte Nagelpflege", "Verletzungen werden oft nicht gespürt", "Weil die Füsse bei Diabetes oft kalt sind"], 1, "Nervenschäden verhindern das Spüren."],
        ["Darfst du eine Wärmflasche an die Füsse legen?", ["Ja, kalte Füsse sind unangenehm", "Nein, Verbrennungsgefahr", "Ja, aber nur für kurze Zeit"], 1, "Hitze wird oft nicht gespürt."],
        ["Was meldest du bei der Fusspflege?", ["Nichts, die Podologie schaut es an", "Rötungen, Blasen, Risse, Wunden", "Nur, wenn die Person Schmerzen hat"], 1, "Früh erkannt, früh behandelt."]
      ],
      FaGe: [
        ["Blutzucker 3,2 mmol/l, Person wach. Was tust du?", ["Insulin geben, um den Wert zu stabilisieren", "15 bis 20 g schnelle Kohlenhydrate, nachmessen", "Schlafen lassen und in einer Stunde messen"], 1, "Danach langsame Kohlenhydrate."],
        ["Warum Hände vor der Messung waschen?", ["Nur aus allgemeiner Hygiene", "Zuckerreste verfälschen den Wert", "Damit der Stich weniger weh tut"], 1, "Falsch hohe Werte möglich."],
        ["Warum Injektionsstellen wechseln?", ["Damit es weniger blaue Flecken gibt", "Sonst entstehen Verhärtungen", "Weil es die Vorschrift so verlangt"], 1, "Lipohypertrophien stören die Aufnahme."],
        ["Wo stichst du für die kapilläre Messung?", ["In der Mitte der Fingerkuppe", "Seitlich an der Fingerbeere", "Immer am Ohrläppchen"], 1, "Seitlich ist weniger schmerzhaft."],
        ["Nach intensiver Therapie am Nachmittag: Worauf achtest du?", ["Nichts Besonderes, Bewegung ist gesund", "Unterzuckerung, auch Stunden später", "Fieber durch Überanstrengung"], 1, "Bewegung senkt den Blutzucker."]
      ],
      HF: [
        ["Obstgeruch der Atemluft, tiefe Atmung, Bauchschmerzen bei Typ 1. Was liegt nahe?", ["Ketoazidose, Notfall", "Eine Grippe mit Magen-Darm-Beteiligung", "Starker Hunger nach dem Fasten"], 0, "Sofort eskalieren."],
        ["Was zeigt der HbA1c?", ["Den aktuellen Blutzuckerwert am Morgen", "Den Durchschnitt der letzten 2 bis 3 Monate", "Den Cholesterinwert und die Blutfette"], 1, "Ab 6,5 % spricht man von Diabetes."],
        ["Welche Diabetesform ist am häufigsten?", ["Typ 1", "Typ 2, etwa 90 %", "Schwangerschaftsdiabetes"], 1, "Insulinresistenz."],
        ["Was gehört zur Schulung im Selbstmanagement?", ["Nur die Technik des Insulinspritzens", "Messen, Hypoglykämie, Fusspflege, Ernährung, Bewegung", "Eine strenge zuckerfreie Diät ohne Ausnahmen"], 1, "Ziel ist Sicherheit im Alltag nach Austritt."],
        ["Eine verwirrte Person mit Diabetes: Was zuerst?", ["Abwarten und in einer Stunde nochmals schauen", "Blutzucker messen", "Ärztlich ein Beruhigungsmittel verlangen"], 1, "Im Zweifel ist es eine Unterzuckerung."]
      ]
    }
  }
};

NUGGETS.forEach(n => {
  const o = OVERLAY[n.id];
  if (o) { if (o.levels) n.levels = o.levels; n.comp = o.comp; n.quiz = o.quiz; }
  Object.keys(n.quiz).forEach(l => { n.quiz[l] = n.quiz[l].map(q => Array.isArray(q) ? { q: q[0], o: q[1], a: q[2], e: q[3] } : q); });
});


const TOPIC = {
  "Hygiene": { c: "#1e3a5c", bg: "#e8eef4", d: "#d3dfea" },
  "Beobachten": { c: "#1e3a5c", bg: "#f3ebdf", d: "#e6d6c0" },
  "Prophylaxen": { c: "#1e3a5c", bg: "#e7eee8", d: "#d0dfd3" },
  "Pflegetechniken": { c: "#1e3a5c", bg: "#f6ebe5", d: "#eacfc4" },
  "Medikamente": { c: "#1e3a5c", bg: "#e8eef4", d: "#d3dfea" },
  "Notfälle": { c: "#1e3a5c", bg: "#f6ebe5", d: "#eacfc4" },
  "Kommunikation": { c: "#1e3a5c", bg: "#f3ebdf", d: "#e6d6c0" },
  "Teamarbeit": { c: "#1e3a5c", bg: "#e7eee8", d: "#d0dfd3" },
  "Krankheitsbilder": { c: "#1e3a5c", bg: "#e8eef4", d: "#d3dfea" },
  "Berufsrolle": { c: "#1e3a5c", bg: "#f3ebdf", d: "#e6d6c0" }
};
const ICON = {
  "Notfälle": '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
  "Hygiene": '<path d="M12 3c3 4 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5 5-9z"/>',
  "Beobachten": '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  "Prophylaxen": '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/>',
  "Pflegetechniken": '<circle cx="10" cy="4" r="1.6"/><path d="M10 7v6h6l2 5"/><path d="M10 10h5"/><path d="M7 11a6 6 0 1 0 8 7"/>',
  "Berufsrolle": '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  "Kommunikation": '<path d="M4 5h12v8H9l-4 3v-3H4z"/><path d="M16 9h4v8h-1v3l-3-3h-5v-2"/>',
  "Teamarbeit": '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-4 3-7 6-7s6 3 6 7M10 20c0-4 3-7 6-7s6 3 6 7"/>',
  "Krankheitsbilder": '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-1"/><circle cx="20" cy="12" r="2"/>',
  "Medikamente": '<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)"/><path d="m9.5 8 5 9"/>'
};
const ico = (t, color) => `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="${color || "currentColor"}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICON[t]}</svg>`;
const UI = {
  src: '<path d="M7 4h10v16l-5-3-5 3z"/><path d="M10 9h4"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  go: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  play: '<path d="M8 5.5v13l11-6.5z"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
  print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>'
};
const ui = k => `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${UI[k]}</svg>`;

/* Illustrationen, 320 x 200 */
/* Schemazeichnungen für Nuggets */
const FIG = {
  druckstellen: () => {
    const F = "Atkinson Hyperlegible,sans-serif", D = "Plus Jakarta Sans,sans-serif", red = "#c0463b";
    const IMG = "/assets/illustrations/dekubitus/";
    /* Zeilen: Bild, Zuschnitt im Originalbild (Anzeigekoordinaten), Punkte, Titel, Legende */
    const rows = [
      { f: "rueckenlage", w: 1300, h: 506, box: [100, 480, 1900, 1180], dots: [[383, 720], [585, 830], [800, 872], [997, 835], [1712, 820]], t: "Rückenlage", l: ["Hinterkopf", "Schulterblätter", "Ellbogen", "Kreuzbein (Sakrum)", "Fersen"] },
      { f: "seitenlage", w: 1300, h: 664, box: [100, 380, 1900, 1300], dots: [[413, 590], [528, 770], [944, 895], [1290, 670], [1592, 818]], t: "Seitenlage", l: ["Ohr", "Schulter", "Rollhügel (Trochanter)", "Knie, Innenseite", "Knöchel"] },
      { f: "sitzen", w: 700, h: 758, box: [420, 100, 1620, 1400], dots: [[704, 570], [748, 832], [937, 933], [1283, 1277]], t: "Sitzen", l: ["Schulterblätter, Wirbelsäule", "Steissbein", "Sitzbeinhöcker", "Fersen"] }
    ];
    let y = 12, out = "";
    rows.forEach((r, ri) => {
      const ih = ri === 2 ? 210 : (ri === 0 ? 168 : 214), iw = ih * r.w / r.h, ix = ri === 2 ? 10 + (430 - iw) / 2 : 10;
      const sw = ri === 2 ? iw : 430, sh = ri === 2 ? ih : 430 * r.h / r.w;
      out += `<image href="${IMG}${r.f}.webp" x="${ix}" y="${y}" width="${sw}" height="${sh}" preserveAspectRatio="xMidYMid meet"/>`;
      const [x0, y0, x1, y1] = r.box;
      r.dots.forEach(([dx, dy], i) => {
        const cx = ix + (dx - x0) / (x1 - x0) * sw, cy = y + (dy - y0) / (y1 - y0) * sh;
        out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10.5" fill="${red}" stroke="#fff" stroke-width="2"/><text x="${cx.toFixed(1)}" y="${(cy + 3.8).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="${D}">${i + 1}</text>`;
      });
      out += `<text x="470" y="${y + 24}" font-size="16" font-weight="800" fill="#1b2a3a" font-family="${D}">${r.t}</text>`;
      out += r.l.map((t, i) => `<g transform="translate(470 ${y + 48 + i * 25})"><circle cx="9" cy="-5" r="9" fill="${red}"/><text x="9" y="-1.4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="${D}">${i + 1}</text><text x="26" y="0" font-size="13.5" fill="#1b2a3a" font-family="${F}">${t}</text></g>`).join("");
      y += sh + 18;
      if (ri < 2) out += `<path d="M10 ${y - 9}H710" stroke="#e3e8ee" stroke-width="2"/>`;
    });
    return `<svg viewBox="0 0 720 ${Math.round(y)}" role="img" aria-label="Gefährdete Körperstellen in Rückenlage, Seitenlage und im Sitzen"><rect width="720" height="${Math.round(y)}" fill="#fbf8f3"/>${out}</svg>`;
  },
  kategorien: () => {
    const F = "Atkinson Hyperlegible,sans-serif", D = "Plus Jakarta Sans,sans-serif";
    const ix = 86, iw = 628, ih = iw * 506 / 1300, iy = 40;
    const X = d => ix + (d - 50) / 1900 * iw, Y = d => iy + (d - 380) / 740 * ih;
    const labels = [["Oberhaut", 612], ["Lederhaut", 745], ["Fettgewebe", 862], ["Muskel", 972], ["Knochen", 1075]];
    const caps = [["Nicht wegdrückbare", "Rötung, Haut intakt"], ["Teilverlust der Haut,", "Blase oder flache Wunde"], ["Alle Hautschichten weg,", "Fettgewebe sichtbar"], ["Knochen, Sehne oder", "Muskel liegen frei"]];
    const centers = [285, 760, 1237, 1714];
    let o = `<image href="/assets/illustrations/dekubitus/kategorien.webp" x="${ix}" y="${iy}" width="${iw}" height="${ih.toFixed(1)}"/>`;
    o += labels.map(([t, d]) => `<text x="${ix - 8}" y="${(Y(d) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#5d6b7a" font-family="${F}">${t}</text>`).join("");
    centers.forEach((c, i) => {
      const cx = X(c).toFixed(1);
      o += `<text x="${cx}" y="26" text-anchor="middle" font-size="15" font-weight="800" fill="#1b2a3a" font-family="${D}">Kategorie ${i + 1}</text>`;
      o += caps[i].map((t, j) => `<text x="${cx}" y="${(iy + ih + 22 + j * 17).toFixed(1)}" text-anchor="middle" font-size="12.5" fill="#1b2a3a" font-family="${F}">${t}</text>`).join("");
    });
    const H = Math.round(iy + ih + 64);
    return `<svg viewBox="0 0 720 ${H}" role="img" aria-label="Dekubitus Kategorie 1 bis 4 im Hautschnitt"><rect width="720" height="${H}" fill="#fbf8f3"/>${o}</svg>`;
  }
};

const FN = "Atkinson Hyperlegible,sans-serif", FD = "Plus Jakarta Sans,sans-serif", NV = "#1d3f66", SF = "#eef3f8", LN = "#d6e2ee", RD = "#c0463b", GR = "#1e7f4a", YE = "#f2b33d";
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.s || 13}" font-weight="${o.w || 400}" fill="${o.c || "#17283b"}" font-family="${o.f || FN}">${t}</text>`;
const NUM = (x, y, n, c = NV) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/>${T(x, y + 4.5, n, { s: 13, w: 800, c: "#fff", f: FD })}`;
Object.assign(FIG, {
  momente: () => {
    const card = (x, y, n, l1, l2) => `<rect x="${x}" y="${y}" width="178" height="50" rx="10" fill="#fff" stroke="${LN}" stroke-width="2"/>${NUM(x + 22, y + 25, n)}${T(x + 42, y + 21, l1, { a: "start", w: 700, s: 13 })}${T(x + 42, y + 38, l2, { a: "start", s: 12.5, c: "#5b6878" })}`;
    return `<svg viewBox="0 0 720 330" role="img" aria-label="Die 5 Momente der Händehygiene"><rect width="720" height="330" fill="#fff"/>
      <ellipse cx="360" cy="168" rx="150" ry="118" fill="${SF}" stroke="${NV}" stroke-width="2.5" stroke-dasharray="8 7"/>${T(360, 70, "Patientenzone", { s: 13, w: 800, c: NV, f: FD })}
      <rect x="300" y="100" width="120" height="150" rx="14" fill="#fff" stroke="${NV}" stroke-width="3"/><rect x="322" y="110" width="76" height="26" rx="10" fill="${LN}"/><circle cx="360" cy="152" r="16" fill="#9db0c4"/><rect x="332" y="170" width="56" height="70" rx="14" fill="#9db0c4"/><rect x="312" y="196" width="96" height="48" rx="8" fill="#c9d6e4" opacity=".9"/>
      <rect x="436" y="128" width="30" height="40" rx="5" fill="#fff" stroke="${NV}" stroke-width="2.5"/>${T(451, 186, "Nachttisch", { s: 10.5, c: "#5b6878" })}
      ${card(14, 70, 1, "Vor dem", "Patientenkontakt")}${card(14, 200, 2, "Vor aseptischen", "Tätigkeiten")}${card(528, 50, 3, "Nach Kontakt mit", "Körperflüssigkeiten")}${card(528, 140, 4, "Nach dem", "Patientenkontakt")}${card(528, 230, 5, "Nach Kontakt mit der", "Patientenumgebung")}
      <path d="M192 95C240 100 262 128 300 140M192 225C240 222 270 210 318 214M528 75C470 80 430 120 396 150M528 165C480 166 440 172 404 186M528 255C500 250 480 220 466 168" fill="none" stroke="${NV}" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>
    </svg>`;
  },
  psa: () => {
    const ico = {
      hand: `<path d="M-8 10V-4a3 3 0 0 1 6 0v6V-9a3 3 0 0 1 6 0V2-6a3 3 0 0 1 6 0V4c0 8-5 13-12 13S-12 14-8 10z" fill="#fff" stroke="${NV}" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 -16c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8z" fill="#7fb2e5"/>`,
      apron: `<path d="M-6 -18h12v6l10 4v28h-32V-8l10-4z" fill="${LN}" stroke="${NV}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-6 -18c0-4 12-4 12 0" fill="none" stroke="${NV}" stroke-width="2.4"/>`,
      mask: `<path d="M-18 -6c8-6 28-6 36 0v8c0 9-9 15-18 15s-18-6-18-15z" fill="#9ec5ee" stroke="${NV}" stroke-width="2.4"/><path d="M-18 -2h-6M18 -2h6M-10 2h20M-8 8h16" stroke="${NV}" stroke-width="2" stroke-linecap="round"/>`,
      goggles: `<rect x="-22" y="-9" width="44" height="18" rx="8" fill="#c7e0f6" stroke="${NV}" stroke-width="2.4"/><path d="M-2 0h4" stroke="${NV}" stroke-width="3"/><path d="M-22 -2h-5M22 -2h5" stroke="${NV}" stroke-width="2.4" stroke-linecap="round"/>`,
      glove: `<path d="M-10 18V-2-8a3 3 0 0 1 6 0v6-12a3 3 0 0 1 6 0v12-9a3 3 0 0 1 6 0V8l3-5a3 3 0 0 1 5 3l-6 10c-2 3-5 4-8 4h-9z" fill="#9ec5ee" stroke="${NV}" stroke-width="2.4" stroke-linejoin="round"/>`
    };
    const row = (y, title, steps, col) => `${T(20, y - 54, title, { a: "start", s: 15, w: 800, c: col, f: FD })}` + steps.map(([k, l], i) => { const x = 62 + i * 100; return `<circle cx="${x}" cy="${y}" r="34" fill="${SF}" stroke="${LN}" stroke-width="2"/><g transform="translate(${x} ${y})">${ico[k]}</g>${NUM(x - 26, y - 26, i + 1, col)}${T(x, y + 54, l, { s: 12 })}${i < steps.length - 1 ? `<path d="M${x + 38} ${y}h22" stroke="${LN}" stroke-width="3"/><path d="M${x + 56} ${y - 5}l6 5-6 5" fill="none" stroke="${LN}" stroke-width="3"/>` : ""}`; }).join("");
    return `<svg viewBox="0 0 720 340" role="img" aria-label="Reihenfolge beim An- und Ausziehen der PSA"><rect width="720" height="340" fill="#fff"/>
      ${row(92, "Anziehen", [["hand", "Hände desinf."], ["apron", "Schürze"], ["mask", "Maske"], ["goggles", "Brille"], ["glove", "Handschuhe"]], GR)}
      <path d="M14 168h692" stroke="${LN}" stroke-width="2"/>
      ${row(262, "Ausziehen", [["glove", "Handschuhe"], ["apron", "Schürze"], ["goggles", "Brille"], ["mask", "Maske"]], RD)}
      ${T(470, 248, "Nach den Handschuhen und", { a: "start", s: 12.5, w: 700, c: NV, f: FD })}${T(470, 266, "am Schluss: Hände desinfizieren", { a: "start", s: 12.5, w: 700, c: NV, f: FD })}<g transform="translate(446 256) scale(.8)">${ico.hand}</g>
    </svg>`;
  },
  injektionsstellen: () => {
    const body = `<circle cx="150" cy="44" r="22" fill="#c9d6e4"/><path d="M118 74h64l18 10 14 92-14 4-14-72v60l6 112h-30l-12-100-12 100h-30l6-112v-60l-14 72-14-4 14-92z" fill="#c9d6e4"/>`;
    const zones = `<ellipse cx="150" cy="148" rx="30" ry="22" fill="${YE}" opacity=".75"/><circle cx="150" cy="148" r="8" fill="#c9d6e4"/><circle cx="150" cy="148" r="2.5" fill="#5b6878"/><ellipse cx="126" cy="214" rx="11" ry="26" fill="${YE}" opacity=".75"/><ellipse cx="174" cy="214" rx="11" ry="26" fill="${YE}" opacity=".75"/><ellipse cx="108" cy="104" rx="7" ry="18" fill="${YE}" opacity=".75" transform="rotate(10 108 104)"/><ellipse cx="192" cy="104" rx="7" ry="18" fill="${YE}" opacity=".75" transform="rotate(-10 192 104)"/>`;
    const skin = (x, ang, lab) => { const cx = x + 90; const rad = ang * Math.PI / 180, L = 74, tipx = cx, tipy = 150, sx = tipx - L * Math.cos(rad), sy = tipy - L * Math.sin(rad);
      return `<rect x="${x}" y="96" width="180" height="10" fill="#f6d9c4"/><rect x="${x}" y="106" width="180" height="20" fill="#efbfa6"/><rect x="${x}" y="126" width="180" height="44" fill="#f7e4a6"/><rect x="${x}" y="170" width="180" height="20" fill="#d98f86"/><path d="M${x} 96h180" stroke="${NV}" stroke-width="2"/>
        <path d="M${sx.toFixed(1)} ${sy.toFixed(1)}L${tipx} ${tipy}" stroke="${NV}" stroke-width="3" stroke-linecap="round"/><path d="M${(sx - 26 * Math.cos(rad)).toFixed(1)} ${(sy - 26 * Math.sin(rad)).toFixed(1)}L${sx.toFixed(1)} ${sy.toFixed(1)}" stroke="${NV}" stroke-width="12" stroke-linecap="round"/><circle cx="${tipx}" cy="${tipy}" r="5" fill="#7fb2e5"/>
        ${T(cx, 222, lab, { s: 15, w: 800, c: NV, f: FD })}`; };
    return `<svg viewBox="0 0 720 300" role="img" aria-label="Injektionsstellen und Einstichwinkel"><rect width="720" height="300" fill="#fff"/>
      ${T(150, 296, "Injektionsstellen (gelb)", { s: 12.5, c: "#5b6878" })}${body}${zones}
      ${T(214, 152, "Bauch", { a: "start", s: 12.5, w: 700 })}<path d="M182 148h28" stroke="${NV}" stroke-width="1.5"/>${T(214, 222, "Oberschenkel", { a: "start", s: 12.5, w: 700 })}<path d="M186 214h24" stroke="${NV}" stroke-width="1.5"/>${T(28, 100, "Oberarm", { a: "start", s: 12.5, w: 700 })}<path d="M80 102h20" stroke="${NV}" stroke-width="1.5"/>
      ${T(144, 164, "", {})}${T(104, 136, "", {})}
      ${skin(320, 90, "90° Standard")}${skin(520, 45, "45° bei dünner Person")}
      ${T(326, 118, "Haut", { a: "start", s: 11, c: "#5b6878" })}${T(326, 160, "Subkutis", { a: "start", s: 11, c: "#5b6878" })}${T(326, 184, "Muskel", { a: "start", s: 11, c: "#5b6878" })}
      ${T(510, 262, "Ziel: das Unterhautfettgewebe, nicht den Muskel", { s: 13, c: "#5b6878" })}
    </svg>`;
  },
  virchow: () => {
    const v = gimg("thrombose-virchow", 10, 10, 420, 262);
    const P = (fx, fy) => gpt(v, fx, fy);
    const [tx, ty] = P(.625, .253), [lx, ly] = P(.2775, .917), [rx, ry] = P(.725, .917), [cx, cy] = P(.5, .575);
    const lab = (x, y, t1, l1, l2) => T(x, y, t1, { s: 14, w: 800, c: NV, f: FD }) + T(x, y + 17, l1, { s: 12, c: "#5b6878" }) + (l2 ? T(x, y + 33, l2, { s: 12, c: "#5b6878" }) : "");
    return `<svg viewBox="0 0 720 350" role="img" aria-label="Virchow-Trias und Muskelpumpe"><rect width="720" height="350" fill="#fbf8f3"/>${v.svg}
      ${T(tx + 12, ty - 4, "Langsamer", { a: "start", s: 14, w: 800, c: NV, f: FD })}${T(tx + 12, ty + 14, "Blutfluss", { a: "start", s: 14, w: 800, c: NV, f: FD })}
      ${T(cx, cy + 36, "Thrombose", { s: 13.5, w: 800, c: RD, f: FD })}
      ${lab(lx, ly + 22, "Gefässwand", "geschädigt, z. B.", "nach Operation")}${lab(rx, ry + 22, "Gerinnbarkeit", "erhöht, z. B. bei", "Flüssigkeitsmangel")}
      <g><path d="M440 20v310" stroke="${LN}" stroke-width="2"/>
      ${T(590, 26, "Muskelpumpe", { s: 15, w: 800, c: NV, f: FD })}${(() => {
        const m = gimg("thrombose-muskelpumpe", 470, 40, 240, 276), [vx, vy] = gpt(m, .455, .09), [wx, wy] = gpt(m, .4, .43);
        return m.svg + `<path d="M${vx.toFixed(1)} ${(vy + 14).toFixed(1)}v-24" stroke="${GR}" stroke-width="4"/><path d="M${(vx - 8).toFixed(1)} ${(vy - 2).toFixed(1)}l8-10 8 10" fill="none" stroke="${GR}" stroke-width="4" stroke-linejoin="round"/>` + T(vx + 14, vy + 2, "zum Herzen", { a: "start", s: 12.5, w: 700, c: GR }) + GLN(wx, wy, 466, wy, "#5b6878") + T(462, wy + 4, "Wade", { a: "end", s: 12.5, c: "#5b6878" });
      })()}
      ${T(590, 336, "Venenklappen verhindern den Rückfluss", { s: 12, c: "#5b6878" })}</g>
    </svg>`;
  },
  essen: () => {
    const person = (x, ok) => {
      const head = ok ? `<circle cx="${x + 12}" cy="68" r="20" fill="#9db0c4"/>` : `<circle cx="${x - 14}" cy="82" r="20" fill="#9db0c4"/>`;
      const torso = ok ? `<path d="M${x} 94L${x - 4} 174" stroke="#9db0c4" stroke-width="30" stroke-linecap="round"/>` : `<path d="M${x - 6} 106L${x + 18} 174" stroke="#9db0c4" stroke-width="30" stroke-linecap="round"/>`;
      const chair = ok ? `<path d="M${x - 26} 90v104M${x - 26} 194h86M${x - 20} 194v40M${x + 54} 194v40" stroke="#c7d2de" stroke-width="7" stroke-linecap="round"/>` : `<path d="M${x - 50} 90l30 104M${x - 20} 194h86M${x - 14} 194v40M${x + 60} 194v40" stroke="#c7d2de" stroke-width="7" stroke-linecap="round"/>`;
      const legs = ok ? `<path d="M${x} 180h58l6 50" stroke="#9db0c4" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` : `<path d="M${x + 18} 180h52l6 50" stroke="#9db0c4" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      const table = `<path d="M${x + 76} 150h86M${x + 140} 150v84" stroke="#c7d2de" stroke-width="7" stroke-linecap="round"/><path d="M${x + 96} 128h22l-3 22h-16z" fill="#9ec5ee" stroke="${NV}" stroke-width="2"/>`;
      const arm = ok ? `<path d="M${x + 2} 112l30 22 34-4" stroke="#9db0c4" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` : `<path d="M${x + 6} 120l26 24 30-4" stroke="#9db0c4" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      return chair + legs + torso + arm + head + table;
    };
    return `<svg viewBox="0 0 720 300" role="img" aria-label="Sichere und unsichere Sitzposition beim Essen"><rect width="720" height="300" fill="#fff"/>
      <rect x="10" y="10" width="340" height="280" rx="16" fill="#f1f9f4"/><rect x="370" y="10" width="340" height="280" rx="16" fill="#fdf1ef"/>
      ${person(110, true)}
      <path d="M418 236V258M668 236V258" stroke="#c7d2de" stroke-width="7" stroke-linecap="round"/><rect x="410" y="214" width="268" height="20" rx="8" fill="#dfe6ee"/>
      <path d="M520 214L430 162" stroke="#dfe6ee" stroke-width="20" stroke-linecap="round"/>
      <path d="M526 196H656" stroke="#9db0c4" stroke-width="20" stroke-linecap="round"/><path d="M656 196l4-18" stroke="#9db0c4" stroke-width="10" stroke-linecap="round"/>
      <path d="M520 194L452 156" stroke="#9db0c4" stroke-width="30" stroke-linecap="round"/><circle cx="430" cy="134" r="20" fill="#9db0c4"/>
      <path d="M470 160l40 -6 34 -10" stroke="#9db0c4" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M540 130h110M640 130v84" stroke="#c7d2de" stroke-width="7" stroke-linecap="round"/><path d="M572 108h22l-3 22h-16z" fill="#9ec5ee" stroke="#1d3f66" stroke-width="2"/>
      <circle cx="40" cy="40" r="16" fill="${GR}"/><path d="M32 40l6 6 11-12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${T(64, 46, "Sicher", { a: "start", s: 15, w: 800, c: GR, f: FD })}
      <circle cx="400" cy="40" r="16" fill="${RD}"/><path d="M393 33l14 14M407 33l-14 14" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>${T(424, 46, "Gefährlich", { a: "start", s: 15, w: 800, c: RD, f: FD })}
      ${T(180, 262, "Aufrecht, etwa 90 Grad, Kopf leicht nach vorne", { s: 12.5 })}${T(180, 280, "Danach 30 Minuten aufrecht bleiben", { s: 12.5, c: "#5b6878" })}
      ${T(540, 262, "Halb liegend im Bett, Kopf nach hinten", { s: 12.5 })}${T(540, 280, "Flüssigkeit gelangt leichter in die Luftröhre", { s: 12.5, c: "#5b6878" })}
    </svg>`;
  },
  pflegeprozess: () => {
    const steps = ["Informationen sammeln", "Probleme und Ressourcen", "Ziele festlegen", "Massnahmen planen", "Durchführen", "Evaluieren"];
    const cx = 360, cy = 178, R = 110;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${LN}" stroke-width="12"/>`;
    for (let i = 0; i < 6; i++) { const a0 = (i / 6) * 2 * Math.PI - Math.PI / 2 + 0.28, a1 = ((i + 1) / 6) * 2 * Math.PI - Math.PI / 2 - 0.28; s += `<path d="M${(cx + R * Math.cos(a0)).toFixed(1)} ${(cy + R * Math.sin(a0)).toFixed(1)}A${R} ${R} 0 0 1 ${(cx + R * Math.cos(a1)).toFixed(1)} ${(cy + R * Math.sin(a1)).toFixed(1)}" fill="none" stroke="${NV}" stroke-width="4" marker-end="url(#ar)"/>`; }
    steps.forEach((t, i) => { const a = (i / 6) * 2 * Math.PI - Math.PI / 2, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); const lx = cx + (R + 34) * Math.cos(a), ly = cy + (R + 34) * Math.sin(a); const anc = Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="${i === 0 ? NV : "#fff"}" stroke="${NV}" stroke-width="3"/>${T(x, y + 5, i + 1, { s: 15, w: 800, c: i === 0 ? "#fff" : NV, f: FD })}${T(lx, ly + (Math.sin(a) < -0.9 ? -6 : Math.sin(a) > 0.9 ? 16 : 5), t, { a: anc, s: 13.5, w: 700 })}`; });
    return `<svg viewBox="0 0 720 350" role="img" aria-label="Pflegeprozess in sechs Schritten"><defs><marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${NV}"/></marker></defs><rect width="720" height="350" fill="#fff"/>${s}${T(cx, cy - 4, "Regelkreis", { s: 15, w: 800, c: NV, f: FD })}${T(cx, cy + 16, "mit der Person", { s: 12.5, c: "#5b6878" })}</svg>`;
  }
});

const DK = (() => {
  const F = "Atkinson Hyperlegible,sans-serif", D = "Plus Jakarta Sans,sans-serif";
  const lab = (x, y, tx, ty, t, anchor = "middle") => `<path d="M${x} ${y}L${tx} ${ty + (ty > y ? -12 : 4)}" stroke="#7a8796" stroke-width="1.2"/><text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="12.5" font-weight="700" fill="#17283b" font-family="${F}">${t}</text>`;
  const spot = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#hot)"/>`;
  const defs = `<defs>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d3bb"/><stop offset=".55" stop-color="#e2b394"/><stop offset="1" stop-color="#c99677"/></linearGradient>
    <linearGradient id="skinS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c99677"/><stop offset=".45" stop-color="#e8c0a2"/><stop offset="1" stop-color="#d7a586"/></linearGradient>
    <linearGradient id="gown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0f0"/><stop offset="1" stop-color="#9fbcd8"/></linearGradient>
    <linearGradient id="gownS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fbcd8"/><stop offset=".5" stop-color="#cfe0f0"/><stop offset="1" stop-color="#b3cbe3"/></linearGradient>
    <linearGradient id="mat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f6f9"/><stop offset="1" stop-color="#c9d3de"/></linearGradient>
    <linearGradient id="frame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a99a9"/><stop offset="1" stop-color="#5e6d7d"/></linearGradient>
    <radialGradient id="hot"><stop offset="0" stop-color="#d63a2a" stop-opacity=".95"/><stop offset=".55" stop-color="#e2553f" stop-opacity=".55"/><stop offset="1" stop-color="#e2553f" stop-opacity="0"/></radialGradient>
    <radialGradient id="hair" cx=".3" cy=".6"><stop offset="0" stop-color="#6b5446"/><stop offset="1" stop-color="#4a3a30"/></radialGradient>
    <filter id="sh" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#17283b" flood-opacity=".18"/></filter>
  </defs>`;
  const bed = (x, y, w) => `<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${w}" height="24" rx="11" fill="url(#mat)"/></g><rect x="${x + 6}" y="${y + 24}" width="${w - 12}" height="8" rx="3" fill="url(#frame)"/>`;
  const rueck = () => `<g>
    ${bed(20, 148, 440)}<ellipse cx="62" cy="144" rx="42" ry="9" fill="#fff" stroke="#dfe6ee"/>
    <path d="M84 112C96 108 108 104 124 102C150 98 170 100 190 106C214 110 232 104 250 106C280 108 300 112 330 114C356 116 376 120 396 122C402 112 406 102 412 98C418 96 421 104 417 112C414 124 412 138 410 146C406 152 396 152 392 148C376 146 356 146 340 145C330 142 322 142 314 145C290 148 266 150 246 150C232 151 222 150 214 146C200 141 186 140 172 144C156 149 130 150 112 147C100 145 90 142 84 138Z" fill="url(#skin)"/>
    <path d="M96 108C120 100 150 96 190 104C214 109 236 104 262 107L268 148C246 151 226 151 214 146C200 141 186 140 172 144C150 150 120 150 98 144Z" fill="url(#gown)"/>
    <path d="M118 126Q150 140 180 141Q212 140 238 134" fill="none" stroke="#c48f70" stroke-width="15" stroke-linecap="round"/><path d="M118 125Q150 138 180 138.5Q212 137.5 238 132" fill="none" stroke="#e6bea0" stroke-width="9" stroke-linecap="round"/>
    <path d="M150 106c10 12 30 12 44 4M210 112c8 10 24 10 36 2" fill="none" stroke="#8fb0cf" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="62" cy="124" rx="25" ry="22" fill="url(#skin)"/><path d="M40 132c-2-16 8-30 26-32-14 6-20 18-18 32z" fill="url(#hair)"/><path d="M72 102q6-4 8 2" fill="none" stroke="#c48f70" stroke-width="3" stroke-linecap="round"/>
    ${spot(48, 146)}${spot(118, 149)}${spot(180, 145, 11)}${spot(222, 150, 15)}${spot(400, 150)}
    ${lab(48, 152, 44, 202, "Hinterkopf")}${lab(118, 154, 128, 220, "Schulterblätter")}${lab(180, 150, 200, 202, "Ellbogen")}${lab(222, 156, 262, 220, "Kreuzbein")}${lab(400, 156, 400, 202, "Fersen")}
  </g>`;
  const seite = () => `<g transform="translate(0 210)">
    ${bed(20, 148, 440)}<ellipse cx="62" cy="142" rx="42" ry="11" fill="#fff" stroke="#dfe6ee"/>
    <path d="M86 118C96 100 108 90 128 88C150 86 168 96 186 104C204 112 216 96 236 88C262 80 280 92 300 110C318 124 340 124 360 126C380 128 396 128 410 130C420 132 424 140 418 146C410 152 396 150 386 149C366 148 344 150 328 150C304 150 282 150 262 151C244 152 226 151 210 146C196 141 182 140 168 144C146 150 120 151 104 148C94 146 88 138 86 128Z" fill="url(#skinS)"/>
    <path d="M100 100C120 88 150 86 186 104C206 114 220 94 244 86C268 80 284 96 296 108L282 150C262 151 238 152 210 146C190 141 176 140 160 146C140 150 118 151 102 146Z" fill="url(#gownS)"/>
    <path d="M300 112C292 124 280 132 262 136" fill="none" stroke="#c48f70" stroke-width="2" opacity=".6"/>
    <path d="M140 96Q170 116 200 120Q224 122 246 116" fill="none" stroke="#c48f70" stroke-width="15" stroke-linecap="round"/><path d="M140 96Q170 114 200 117Q224 119 246 113" fill="none" stroke="#e6bea0" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="62" cy="118" rx="22" ry="25" fill="url(#skinS)"/><path d="M44 106c4-16 22-24 36-14-14-2-24 6-28 20z" fill="url(#hair)"/><ellipse cx="64" cy="138" rx="5" ry="7" fill="#c99677"/>
    ${spot(64, 146)}${spot(118, 149)}${spot(240, 151, 16)}${spot(338, 150, 12)}${spot(408, 148, 12)}
    ${lab(64, 152, 54, 202, "Ohr")}${lab(118, 154, 124, 202, "Schulter")}${lab(240, 156, 232, 202, "Rollhügel (Trochanter)")}${lab(338, 155, 340, 216, "Knie")}${lab(408, 154, 418, 202, "Knöchel")}
  </g>`;
  const sitz = () => `<g>
    <rect x="518" y="112" width="16" height="160" rx="7" fill="url(#frame)"/><path d="M526 262h150" stroke="#6f7e8e" stroke-width="14" stroke-linecap="round"/><path d="M534 268V360M664 268V360" stroke="#7e8d9d" stroke-width="8" stroke-linecap="round"/>
    <rect x="530" y="244" width="136" height="20" rx="9" fill="url(#mat)" filter="url(#sh)"/><path d="M622 352h70" stroke="#7e8d9d" stroke-width="8" stroke-linecap="round"/><path d="M540 362h150" stroke="#dfe6ee" stroke-width="4"/>
    <path d="M548 114C560 110 572 112 576 116C590 128 594 150 594 176C596 200 598 222 600 236C620 238 640 238 652 240C664 244 668 258 666 270C664 292 664 318 666 336C670 342 680 344 688 346C694 350 690 354 680 354C668 354 656 354 648 352C640 348 640 340 642 332C644 312 642 292 640 268C618 266 590 266 566 264C548 262 538 252 536 236C534 210 538 186 540 162C542 140 544 124 548 114Z" fill="url(#skinS)"/>
    <path d="M542 124C556 116 578 116 588 130C596 150 596 190 600 238C624 238 648 240 656 244L654 262C624 264 590 264 566 262C548 260 538 250 536 234C534 200 538 150 542 124Z" fill="url(#gownS)"/>
    <path d="M572 132Q578 176 592 198Q612 210 632 206" fill="none" stroke="#c48f70" stroke-width="15" stroke-linecap="round"/><path d="M572 132Q578 174 592 195Q612 206 632 203" fill="none" stroke="#e6bea0" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="564" cy="90" rx="22" ry="25" fill="url(#skinS)"/><path d="M542 92c-2-20 12-30 28-28-14 4-22 14-20 30z" fill="url(#hair)"/><path d="M584 86q6 4 2 8" fill="none" stroke="#c48f70" stroke-width="3" stroke-linecap="round"/>
    ${spot(538, 150)}${spot(538, 238, 14)}${spot(566, 264, 15)}${spot(646, 352, 12)}
    ${lab(528, 150, 512, 146, "Schulterblätter", "end")}${lab(528, 238, 512, 234, "Steissbein", "end")}${lab(566, 270, 566, 302, "Sitzbeinhöcker")}${lab(646, 358, 604, 386, "Fersen")}
  </g>`;
  const druck = () => `<svg viewBox="0 0 720 470" role="img" aria-label="Gefährdete Körperstellen in Rückenlage, Seitenlage und im Sitzen"><rect width="720" height="470" fill="#fff"/>${defs}
    <text x="20" y="34" font-size="15" font-weight="800" fill="#1d3f66" font-family="${D}">Rückenlage</text><text x="20" y="244" font-size="15" font-weight="800" fill="#1d3f66" font-family="${D}">Seitenlage</text><text x="604" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#1d3f66" font-family="${D}">Sitzen</text>
    ${rueck()}${seite()}${sitz()}</svg>`;

  const kat = () => {
    const W = 140, layers = (x) => {
      let s = `<rect x="${x}" y="70" width="${W}" height="190" fill="url(#bone)"/>`;
      s += `<rect x="${x}" y="70" width="${W}" height="150" fill="url(#muscle)"/><rect x="${x}" y="70" width="${W}" height="150" fill="url(#muscleLines)"/>`;
      s += `<rect x="${x}" y="70" width="${W}" height="108" fill="#f7e2a3"/><rect x="${x}" y="70" width="${W}" height="108" fill="url(#fat)"/>`;
      s += `<path d="M${x} 70H${x + W}V104C${x + W - 12} 100 ${x + W - 24} 108 ${x + W - 36} 104S${x + W - 60} 100 ${x + W - 72} 104 ${x + W - 96} 108 ${x + W - 108} 104 ${x + 12} 100 ${x} 104Z" fill="#efc1a7"/>`;
      s += `<path d="M${x + 20} 102c0-12 2-22 6-30M${x + 96} 102c2-10 0-20-4-30" fill="none" stroke="#c98b6e" stroke-width="1.6"/><path d="M${x} 92c30 6 60-8 90 0s40 4 50 0" fill="none" stroke="#c0463b" stroke-width="1.6" opacity=".7"/><path d="M${x} 96c30 5 60-6 90 2s40 4 50 0" fill="none" stroke="#4a73b0" stroke-width="1.6" opacity=".6"/>`;
      s += `<path d="M${x} 70H${x + W}V76C${x + W - 20} 79 ${x + W - 40} 74 ${x + W - 70} 77S${x + 20} 74 ${x} 77Z" fill="#f3d2bd"/><path d="M${x} 70H${x + W}" stroke="#b07a5e" stroke-width="1.5"/>`;
      return s;
    };
    const wound = (x, k) => {
      const c = x + W / 2;
      if (k === 1) return `<ellipse cx="${c}" cy="80" rx="46" ry="16" fill="url(#ery)"/><path d="M${x} 70H${x + W}" stroke="#b07a5e" stroke-width="1.5"/>`;
      if (k === 2) return `<path d="M${c - 40} 70C${c - 36} 92 ${c + 36} 92 ${c + 40} 70Z" fill="url(#woundA)"/><path d="M${c - 40} 70C${c - 36} 92 ${c + 36} 92 ${c + 40} 70" fill="none" stroke="#8c2b20" stroke-width="1.6"/><path d="M${c - 52} 70C${c - 46} 58 ${c - 30} 58 ${c - 26} 70" fill="#fbe9dc" stroke="#c98b6e" stroke-width="1.4" opacity=".95"/>`;
      if (k === 3) return `<path d="M${c - 46} 70C${c - 42} 150 ${c + 42} 150 ${c + 46} 70Z" fill="url(#woundB)"/><path d="M${c - 30} 128c10 8 50 8 60 0" fill="none" stroke="#e8c45a" stroke-width="7" stroke-linecap="round" opacity=".9"/><path d="M${c - 46} 70C${c - 42} 150 ${c + 42} 150 ${c + 46} 70" fill="none" stroke="#8c2b20" stroke-width="1.6"/>`;
      return `<path d="M${c - 50} 70C${c - 52} 250 ${c + 52} 250 ${c + 50} 70Z" fill="url(#woundB)"/><ellipse cx="${c}" cy="226" rx="30" ry="10" fill="#f6f1e6" stroke="#b9ad97" stroke-width="1.5"/><path d="M${c - 50} 70C${c - 52} 250 ${c + 52} 250 ${c + 50} 70" fill="none" stroke="#8c2b20" stroke-width="1.6"/>`;
    };
    const caps = { 1: ["Nicht wegdrückbare", "Rötung, Haut intakt"], 2: ["Teilverlust der Haut,", "Blase oder flache Wunde"], 3: ["Alle Hautschichten weg,", "Fettgewebe sichtbar"], 4: ["Knochen, Sehne oder", "Muskel liegen frei"] };
    const col = (x, k) => `${layers(x)}${wound(x, k)}<rect x="${x}" y="70" width="${W}" height="190" fill="none" stroke="#c7d2de" stroke-width="1.5"/>
      <text x="${x + W / 2}" y="52" text-anchor="middle" font-size="15" font-weight="800" fill="#1d3f66" font-family="${D}">Kategorie ${k}</text>
      ${caps[k].map((t, i) => `<text x="${x + W / 2}" y="${284 + i * 17}" text-anchor="middle" font-size="12.5" fill="#17283b" font-family="${F}">${t}</text>`).join("")}`;
    const lbl = [["Oberhaut", 74], ["Lederhaut", 92], ["Fettgewebe", 142], ["Muskel", 200], ["Knochen", 244]].map(([t, y]) => `<text x="88" y="${y + 4}" text-anchor="end" font-size="12" fill="#5b6878" font-family="${F}">${t}</text>`).join("");
    return `<svg viewBox="0 0 720 320" role="img" aria-label="Dekubitus Kategorie 1 bis 4 im Hautschnitt"><rect width="720" height="320" fill="#fff"/>
      <defs>
        <pattern id="fat" width="22" height="18" patternUnits="userSpaceOnUse"><ellipse cx="11" cy="9" rx="9.5" ry="7.5" fill="#fbecc0" stroke="#e5c977" stroke-width="1.2"/></pattern>
        <linearGradient id="muscle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9675d"/><stop offset="1" stop-color="#a94a42"/></linearGradient>
        <pattern id="muscleLines" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><path d="M0 5h10" stroke="#8f3a33" stroke-width="1" opacity=".5"/></pattern>
        <linearGradient id="bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe8da"/><stop offset="1" stop-color="#d7cdb9"/></linearGradient>
        <radialGradient id="ery"><stop offset="0" stop-color="#d9493a" stop-opacity=".75"/><stop offset="1" stop-color="#e46a55" stop-opacity="0"/></radialGradient>
        <radialGradient id="woundA" cy=".2"><stop offset="0" stop-color="#e46a5e"/><stop offset="1" stop-color="#b23b2c"/></radialGradient>
        <radialGradient id="woundB" cy=".25"><stop offset="0" stop-color="#d4554a"/><stop offset=".7" stop-color="#a33328"/><stop offset="1" stop-color="#7d241b"/></radialGradient>
      </defs>
      ${lbl}${col(96, 1)}${col(252, 2)}${col(408, 3)}${col(564, 4)}
    </svg>`;
  };
  return { druck, kat };
})();

const RL = (() => {
  const F = "Atkinson Hyperlegible,sans-serif", D = "Plus Jakarta Sans,sans-serif";
  const defs = `<defs>
    <linearGradient id="r-skin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c99677"/><stop offset=".45" stop-color="#e8c0a2"/><stop offset="1" stop-color="#d7a586"/></linearGradient>
    <linearGradient id="r-gown" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fbcd8"/><stop offset=".5" stop-color="#cfe0f0"/><stop offset="1" stop-color="#b3cbe3"/></linearGradient>
    <linearGradient id="r-mat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f6f9"/><stop offset="1" stop-color="#c9d3de"/></linearGradient>
    <linearGradient id="r-frame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a99a9"/><stop offset="1" stop-color="#5e6d7d"/></linearGradient>
    <linearGradient id="r-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf2"/><stop offset="1" stop-color="#b9c4d0"/></linearGradient>
    <radialGradient id="r-hair" cx=".3" cy=".6"><stop offset="0" stop-color="#6b5446"/><stop offset="1" stop-color="#4a3a30"/></radialGradient>
    <radialGradient id="r-zone"><stop offset="0" stop-color="#f2b33d" stop-opacity=".9"/><stop offset=".7" stop-color="#f2b33d" stop-opacity=".55"/><stop offset="1" stop-color="#f2b33d" stop-opacity="0"/></radialGradient>
    <linearGradient id="r-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfeefb"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe3f5"/></linearGradient>
    <linearGradient id="r-barrel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6edf4"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#d3dde8"/></linearGradient>
    <pattern id="r-fat" width="20" height="16" patternUnits="userSpaceOnUse"><ellipse cx="10" cy="8" rx="8.5" ry="6.5" fill="#fbecc0" stroke="#e5c977" stroke-width="1.1"/></pattern>
    <pattern id="r-musc" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><path d="M0 5h10" stroke="#8f3a33" stroke-width="1" opacity=".5"/></pattern>
    <filter id="r-sh" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#17283b" flood-opacity=".18"/></filter>
  </defs>`;
  const seated = (headFwd) => `
    <rect x="518" y="112" width="16" height="160" rx="7" fill="url(#r-frame)"/><path d="M526 262h150" stroke="#6f7e8e" stroke-width="14" stroke-linecap="round"/><path d="M534 268V360M664 268V360" stroke="#7e8d9d" stroke-width="8" stroke-linecap="round"/>
    <rect x="530" y="244" width="136" height="20" rx="9" fill="url(#r-mat)" filter="url(#r-sh)"/>
    <path d="M548 114C560 110 572 112 576 116C590 128 594 150 594 176C596 200 598 222 600 236C620 238 640 238 652 240C664 244 668 258 666 270C664 292 664 318 666 336C670 342 680 344 688 346C694 350 690 354 680 354C668 354 656 354 648 352C640 348 640 340 642 332C644 312 642 292 640 268C618 266 590 266 566 264C548 262 538 252 536 236C534 210 538 186 540 162C542 140 544 124 548 114Z" fill="url(#r-skin)"/>
    <path d="M542 124C556 116 578 116 588 130C596 150 596 190 600 238C624 238 648 240 656 244L654 262C624 264 590 264 566 262C548 260 538 250 536 234C534 200 538 150 542 124Z" fill="url(#r-gown)"/>
    <path d="M572 132Q584 172 602 190Q626 200 652 196" fill="none" stroke="#c48f70" stroke-width="15" stroke-linecap="round"/><path d="M572 132Q584 170 602 187Q626 196 652 193" fill="none" stroke="#e6bea0" stroke-width="9" stroke-linecap="round"/>
    <g transform="rotate(${headFwd ? 10 : -22} 562 112)"><ellipse cx="564" cy="88" rx="22" ry="25" fill="url(#r-skin)"/><path d="M542 90c-2-20 12-30 28-28-14 4-22 14-20 30z" fill="url(#r-hair)"/><path d="M584 84q6 4 2 8" fill="none" stroke="#c48f70" stroke-width="3" stroke-linecap="round"/><path d="M578 102q5 2 8-1" fill="none" stroke="#a8705a" stroke-width="2" stroke-linecap="round"/></g>`;
  const table = `<path d="M628 206h120" stroke="#c3ccd7" stroke-width="10" stroke-linecap="round"/><path d="M728 212V360" stroke="#9aa7b5" stroke-width="7" stroke-linecap="round"/><path d="M658 172h26l-3 30h-20z" fill="url(#r-glass)" stroke="#8fa9c2" stroke-width="1.5"/><path d="M661 184h20l-2 18h-16z" fill="#9ec5ee" opacity=".8"/>`;
  const bedScene = () => `
    <path d="M524 300h222" stroke="#6f7e8e" stroke-width="10" stroke-linecap="round"/><path d="M536 304V352M736 304V352" stroke="#7e8d9d" stroke-width="8" stroke-linecap="round"/><circle cx="536" cy="358" r="7" fill="#5e6d7d"/><circle cx="736" cy="358" r="7" fill="#5e6d7d"/>
    <rect x="598" y="262" width="152" height="26" rx="10" fill="url(#r-mat)" filter="url(#r-sh)"/>
    <g transform="rotate(30 604 275)"><rect x="500" y="262" width="108" height="26" rx="10" fill="url(#r-mat)" filter="url(#r-sh)"/>
      <path d="M604 262C580 262 540 262 512 262C506 256 506 236 512 230C540 226 580 226 604 230Z" fill="url(#r-gown)"/>
      <path d="M520 240Q556 252 590 246" fill="none" stroke="#c48f70" stroke-width="14" stroke-linecap="round"/><path d="M520 239Q556 250 590 244" fill="none" stroke="#e6bea0" stroke-width="8" stroke-linecap="round"/>
      <rect x="500" y="236" width="16" height="18" fill="url(#r-skin)"/>
      <g transform="rotate(-28 504 246)"><ellipse cx="482" cy="244" rx="24" ry="21" fill="url(#r-skin)"/><path d="M490 264c-18 2-32-8-32-22 6 10 16 16 32 22z" fill="url(#r-hair)"/><path d="M476 224q4-6 10-2" fill="none" stroke="#c48f70" stroke-width="3" stroke-linecap="round"/><path d="M466 230q-2-5 3-7" fill="none" stroke="#a8705a" stroke-width="2" stroke-linecap="round"/></g></g>
    <path d="M600 232C630 232 680 234 720 236C730 236 736 232 738 224C742 218 750 220 748 230C746 246 742 256 734 260C700 262 640 262 604 262Z" fill="url(#r-skin)"/>
    <path d="M600 230C626 230 650 232 668 234L668 262C646 262 624 262 604 262Z" fill="url(#r-gown)"/>
    <path d="M588 214Q616 214 640 208" fill="none" stroke="#c48f70" stroke-width="13" stroke-linecap="round"/><path d="M588 213Q616 212 640 206" fill="none" stroke="#e6bea0" stroke-width="7" stroke-linecap="round"/>
    <path d="M630 196h112" stroke="#c3ccd7" stroke-width="9" stroke-linecap="round"/><path d="M736 200V300" stroke="#9aa7b5" stroke-width="7" stroke-linecap="round"/>
    <path d="M664 162h26l-3 30h-20z" fill="url(#r-glass)" stroke="#8fa9c2" stroke-width="1.5"/><path d="M667 174h20l-2 18h-16z" fill="#9ec5ee" opacity=".8"/>`;
  const essen = () => {
    const panel = (x, ok) => `<g transform="translate(${x} 0)">
      <rect x="0" y="10" width="340" height="300" rx="16" fill="${ok ? "#f1f9f4" : "#fdf1ef"}"/>
      <g transform="translate(84 56) scale(.74) translate(-518 -64)">${ok ? `${seated(true)}${table}` : bedScene()}</g>
      <circle cx="30" cy="40" r="16" fill="${ok ? "#1e7f4a" : "#c0463b"}"/>${ok ? `<path d="M22 40l6 6 11-12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M23 33l14 14M37 33l-14 14" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`}
      <text x="54" y="46" font-size="15" font-weight="800" fill="${ok ? "#1e7f4a" : "#c0463b"}" font-family="${D}">${ok ? "Sicher" : "Gefährlich"}</text>
      <text x="170" y="282" text-anchor="middle" font-size="12.5" fill="#17283b" font-family="${F}">${ok ? "Aufrecht, etwa 90 Grad, Kopf leicht nach vorne" : "Halb liegend im Bett, Kopf nach hinten"}</text>
      <text x="170" y="299" text-anchor="middle" font-size="12.5" fill="#5b6878" font-family="${F}">${ok ? "Danach 30 Minuten aufrecht bleiben" : "Flüssigkeit gelangt leichter in die Luftröhre"}</text></g>`;
    return `<svg viewBox="0 0 720 320" role="img" aria-label="Sichere und unsichere Sitzposition beim Essen"><rect width="720" height="320" fill="#fff"/>${defs}${panel(10, true)}${panel(370, false)}</svg>`;
  };
  const inj = () => {
    const half = `M150 72L158 72C160 80 166 84 180 86C196 88 206 96 208 110C212 140 214 160 218 176C222 200 224 224 226 246C227 254 218 258 214 250C210 226 206 200 202 180C198 160 194 140 190 122C188 140 186 160 180 178C178 190 186 200 188 214C190 240 186 270 182 300C180 320 180 340 176 366C176 376 182 382 178 388L156 388C156 372 158 340 158 300C158 270 156 248 152 228L150 226Z`;
    const body = `<circle cx="150" cy="44" r="22" fill="#c9d6e4"/><path d="M118 74h64l18 10 14 92-14 4-14-72v60l6 112h-30l-12-100-12 100h-30l6-112v-60l-14 72-14-4 14-92z" fill="#c9d6e4"/>
      <ellipse cx="150" cy="148" rx="30" ry="22" fill="#f2b33d" opacity=".75"/><circle cx="150" cy="148" r="8" fill="#c9d6e4"/><circle cx="150" cy="148" r="2.5" fill="#5b6878"/><ellipse cx="126" cy="214" rx="11" ry="26" fill="#f2b33d" opacity=".75"/><ellipse cx="174" cy="214" rx="11" ry="26" fill="#f2b33d" opacity=".75"/><ellipse cx="108" cy="104" rx="7" ry="18" fill="#f2b33d" opacity=".75" transform="rotate(10 108 104)"/><ellipse cx="192" cy="104" rx="7" ry="18" fill="#f2b33d" opacity=".75" transform="rotate(-10 192 104)"/>`;
    const lab = (x1, y1, x2, y2, t, a) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#7a8796" stroke-width="1.2"/><text x="${x2 + (a === "end" ? -4 : 4)}" y="${y2 + 4}" text-anchor="${a || "start"}" font-size="12.5" font-weight="700" fill="#17283b" font-family="${F}">${t}</text>`;
    const skin = (x, ang, t) => {
      const W = 180, c = x + 90, rad = ang * Math.PI / 180, tipY = 150, len = 70, sx = c - len * Math.cos(rad), sy = tipY - len * Math.sin(rad);
      const bx = sx - 44 * Math.cos(rad), by = sy - 44 * Math.sin(rad);
      return `<rect x="${x}" y="96" width="${W}" height="96" fill="#a94a42"/><rect x="${x}" y="96" width="${W}" height="96" fill="url(#r-musc)"/>
        <rect x="${x}" y="96" width="${W}" height="78" fill="#f7e2a3"/><rect x="${x}" y="96" width="${W}" height="78" fill="url(#r-fat)"/>
        <path d="M${x} 96H${x + W}V120C${x + W - 20} 116 ${x + W - 40} 124 ${x + W - 60} 120S${x + 40} 116 ${x + 20} 122 ${x} 120Z" fill="#efc1a7"/>
        <path d="M${x} 96H${x + W}V101C${x + W - 40} 104 ${x + 40} 99 ${x} 102Z" fill="#f3d2bd"/><path d="M${x} 96H${x + W}" stroke="#b07a5e" stroke-width="1.5"/>
        <path d="M${sx.toFixed(1)} ${sy.toFixed(1)}L${c} ${tipY}" stroke="#8c99a8" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M${bx.toFixed(1)} ${by.toFixed(1)}L${sx.toFixed(1)} ${sy.toFixed(1)}" stroke="url(#r-barrel)" stroke-width="16" stroke-linecap="round"/><path d="M${bx.toFixed(1)} ${by.toFixed(1)}L${sx.toFixed(1)} ${sy.toFixed(1)}" stroke="#7f97ae" stroke-width="16" stroke-linecap="round" fill="none" opacity=".25"/>
        <circle cx="${c}" cy="${tipY}" r="6" fill="#9ec5ee" opacity=".85"/>
        <text x="${c}" y="216" text-anchor="middle" font-size="15" font-weight="800" fill="#1d3f66" font-family="${D}">${t}</text>`;
    };
    return `<svg viewBox="0 0 720 336" role="img" aria-label="Injektionsstellen und Einstichwinkel"><rect width="720" height="336" fill="#fff"/>${defs}
      ${body}
      ${lab(182, 148, 210, 148, "Bauch")}${lab(186, 214, 210, 214, "Oberschenkel")}${lab(100, 104, 76, 104, "Oberarm", "end")}
      <text x="150" y="326" text-anchor="middle" font-size="12.5" fill="#5b6878" font-family="${F}">Geeignete Stellen (gelb)</text>
      ${skin(320, 90, "90° Standard")}${skin(520, 45, "45° bei dünner Person")}
      <text x="326" y="112" font-size="11" fill="#5b6878" font-family="${F}">Haut</text><text x="326" y="152" font-size="11" fill="#5b6878" font-family="${F}">Subkutis</text><text x="326" y="186" font-size="11" fill="#5b6878" font-family="${F}">Muskel</text>
      <text x="510" y="250" text-anchor="middle" font-size="13" fill="#5b6878" font-family="${F}">Ziel: das Unterhautfettgewebe, nicht den Muskel</text>
    </svg>`;
  };
  return { essen, inj };
})();
Object.assign(FIG, { injektionsstellen: RL.inj });
Object.assign(FIG, {
  normwerte: () => {
    const rows = [
      ["Puls", "/min", 30, 150, [[60, 100, GR]], [40, 60, 80, 100, 120, 140]],
      ["Atemfrequenz", "/min", 4, 36, [[12, 20, GR]], [8, 12, 16, 20, 24, 28, 32]],
      ["Blutdruck systolisch", "mmHg", 70, 200, [[100, 140, GR]], [80, 100, 120, 140, 160, 180]],
      ["Temperatur", "°C", 34.5, 40.5, [[36, 37.5, GR], [37.5, 38, YE]], [35, 36, 37, 38, 39, 40]],
      ["Sauerstoffsättigung", "%", 84, 100, [[95, 100, GR]], [85, 90, 95, 100]]
    ];
    const X0 = 200, X1 = 690;
    let s = "";
    rows.forEach(([name, unit, mn, mx, zones, ticks], i) => {
      const y = 40 + i * 56, sx = v => X0 + (v - mn) / (mx - mn) * (X1 - X0);
      s += T(186, y + 15, name, { a: "end", s: 13.5, w: 700 }) + T(186, y + 31, unit, { a: "end", s: 11.5, c: "#5b6878" });
      s += `<rect x="${X0}" y="${y}" width="${X1 - X0}" height="18" rx="9" fill="#f6d0cb"/>`;
      zones.forEach(([a, b, c]) => s += `<rect x="${sx(a)}" y="${y}" width="${sx(b) - sx(a)}" height="18" fill="${c}" opacity="${c === GR ? .85 : .9}"/>`);
      s += `<rect x="${X0}" y="${y}" width="${X1 - X0}" height="18" rx="9" fill="none" stroke="#fff" stroke-width="2"/>`;
      ticks.forEach(v => s += `<path d="M${sx(v)} ${y + 20}v5" stroke="#9aa7b5" stroke-width="1.5"/>` + T(sx(v), y + 38, String(v).replace(".", ","), { s: 11, c: "#5b6878" }));
    });
    s += `<rect x="200" y="322" width="14" height="10" rx="3" fill="${GR}" opacity=".85"/>${T(220, 331, "Normbereich", { a: "start", s: 12 })}<rect x="320" y="322" width="14" height="10" rx="3" fill="${YE}"/>${T(340, 331, "subfebril", { a: "start", s: 12 })}<rect x="420" y="322" width="14" height="10" rx="3" fill="#f6d0cb"/>${T(440, 331, "Abweichung: melden", { a: "start", s: 12 })}`;
    return `<svg viewBox="0 0 720 345" role="img" aria-label="Normbereiche der Vitalzeichen"><rect width="720" height="345" fill="#fff"/>${s}</svg>`;
  },
  zimmer: () => {
    const chk = (x, y, n) => NUM(x, y, n, GR);
    return `<svg viewBox="0 0 720 340" role="img" aria-label="Sturzsicheres Patientenzimmer"><rect width="720" height="340" fill="#fff"/>
      <rect x="20" y="20" width="440" height="300" rx="6" fill="${SF}" stroke="${NV}" stroke-width="4"/>
      <rect x="300" y="20" width="160" height="110" fill="#fff" stroke="${NV}" stroke-width="4"/>${T(380, 50, "WC", { s: 14, w: 800, c: NV, f: FD })}<rect x="410" y="70" width="34" height="44" rx="14" fill="#fff" stroke="${NV}" stroke-width="2.5"/><path d="M316 130a40 40 0 0 1 40-40" fill="none" stroke="${NV}" stroke-width="2" stroke-dasharray="3 4"/><path d="M300 130h48" stroke="#fff" stroke-width="6"/>
      <rect x="60" y="150" width="96" height="150" rx="10" fill="#fff" stroke="${NV}" stroke-width="3"/><rect x="74" y="160" width="68" height="24" rx="8" fill="${LN}"/><rect x="64" y="196" width="88" height="98" rx="6" fill="#c9d6e4"/>
      <circle cx="66" cy="300" r="5" fill="${NV}"/><circle cx="150" cy="300" r="5" fill="${NV}"/><circle cx="66" cy="152" r="5" fill="${NV}"/><circle cx="150" cy="152" r="5" fill="${NV}"/>
      <rect x="166" y="160" width="30" height="34" rx="5" fill="#fff" stroke="${NV}" stroke-width="2.5"/><circle cx="181" cy="177" r="6" fill="${RD}"/><path d="M181 183c0 14-14 18-24 26" fill="none" stroke="${NV}" stroke-width="1.6"/>
      <path d="M170 250h40l4 40M170 250l-4 40M168 270h44" fill="none" stroke="${NV}" stroke-width="4" stroke-linecap="round"/>
      <path d="M200 304h20c4 0 6 3 6 6h-28c0-4 0-6 2-6zM230 304h20c4 0 6 3 6 6h-28c0-4 0-6 2-6z" fill="${NV}"/>
      <path d="M176 128c40-10 80-30 140-6" fill="none" stroke="${GR}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/><path d="M304 114l14 8-14 8" fill="none" stroke="${GR}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="40" cy="306" r="9" fill="${YE}"/><path d="M40 296v-6M30 306h-6M50 306h6" stroke="${YE}" stroke-width="2.5" stroke-linecap="round"/>
      ${chk(108, 318, 1)}${chk(181, 146, 2)}${chk(226, 250, 3)}${chk(242, 290, 4)}${chk(246, 118, 5)}${chk(40, 280, 6)}
      ${[["Bett tief, Bremsen fest", 1], ["Klingel in Reichweite", 2], ["Hilfsmittel neben dem Bett", 3], ["Rutschfeste Schuhe bereit", 4], ["Freier Weg zum WC, keine Kabel", 5], ["Nachtlicht eingeschaltet", 6]].map(([t, n], i) => `${NUM(498, 52 + i * 44, n, GR)}${T(520, 57 + i * 44, t, { a: "start", s: 13.5 })}`).join("")}
    </svg>`;
  },
  transfer: () => `<svg viewBox="0 0 720 330" role="img" aria-label="Transfer vom Bett in den Rollstuhl, Ansicht von oben"><rect width="720" height="330" fill="#fff"/>
      ${T(200, 26, "Ansicht von oben", { s: 13, w: 800, c: NV, f: FD })}
      <rect x="40" y="50" width="150" height="250" rx="12" fill="#fff" stroke="${NV}" stroke-width="3"/><rect x="58" y="62" width="114" height="34" rx="10" fill="${LN}"/><rect x="48" y="110" width="134" height="180" rx="8" fill="#c9d6e4"/>
      <circle cx="160" cy="190" r="18" fill="#9db0c4"/>${T(118, 196, "Person", { s: 11.5, c: "#3d4a59" })}
      <g transform="rotate(-38 290 196)"><rect x="250" y="150" width="80" height="92" rx="10" fill="#fff" stroke="${NV}" stroke-width="3"/><rect x="240" y="146" width="12" height="100" rx="5" fill="${NV}"/><rect x="328" y="146" width="12" height="100" rx="5" fill="${NV}"/><rect x="250" y="142" width="80" height="14" rx="5" fill="${NV}"/>
        <rect x="236" y="208" width="10" height="20" rx="3" fill="${RD}"/><rect x="334" y="208" width="10" height="20" rx="3" fill="${RD}"/><path d="M262 248v20M318 248v20" stroke="#c7d2de" stroke-width="5" stroke-dasharray="4 4"/></g>
      <path d="M190 236A110 110 0 0 1 214 156" fill="none" stroke="${YE}" stroke-width="3"/>${T(196, 268, "30 bis 45°", { a: "start", s: 13, w: 800, c: "#9a6a00", f: FD })}
      <path d="M176 190c40 0 70 6 90 0" fill="none" stroke="${GR}" stroke-width="4" stroke-linecap="round"/><path d="M256 182l12 8-12 8" fill="none" stroke="${GR}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      ${[["Rollstuhl schräg, 30 bis 45 Grad", NV], ["Bremsen fest (rot)", RD], ["Fussstützen weg (gestrichelt)", NV], ["Über die stärkere Seite transferieren", NV], ["Bett auf Höhe des Rollstuhlsitzes", NV], ["Nie an Armen oder unter den Achseln ziehen", RD]].map(([t, c], i) => `${NUM(420, 60 + i * 44, i + 1, c)}${T(442, 65 + i * 44, t, { a: "start", s: 13.5 })}`).join("")}
    </svg>`,
  befast: () => {
    const icons = {
      B: `<path d="M-14 16l14-30 14 30" fill="none" stroke="${NV}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 0c6-4 14 4 20 0s14-4 20 0" fill="none" stroke="${RD}" stroke-width="3" stroke-linecap="round"/>`,
      E: `<path d="M-22 0c10-14 34-14 44 0-10 14-34 14-44 0z" fill="#fff" stroke="${NV}" stroke-width="3"/><circle cx="0" cy="0" r="7" fill="${NV}"/><path d="M-18 16l36-32" stroke="${RD}" stroke-width="3" stroke-linecap="round"/>`,
      F: `<circle r="22" fill="#fff" stroke="${NV}" stroke-width="3"/><circle cx="-8" cy="-6" r="2.6" fill="${NV}"/><circle cx="8" cy="-4" r="2.6" fill="${NV}"/><path d="M-10 8c4 2 8 2 12 0l8 6" fill="none" stroke="${RD}" stroke-width="3" stroke-linecap="round"/>`,
      A: `<path d="M-22 -10h22M-22 6h18" stroke="${NV}" stroke-width="7" stroke-linecap="round"/><path d="M-4 6l18 10" stroke="${RD}" stroke-width="7" stroke-linecap="round"/><path d="M0 -10h18" stroke="${NV}" stroke-width="7" stroke-linecap="round"/>`,
      S: `<path d="M-22 -16h44v24h-26l-10 10v-10h-8z" fill="#fff" stroke="${NV}" stroke-width="3" stroke-linejoin="round"/><path d="M-14 -4c3-4 6 4 9 0s6 4 9 0 6 4 9 0" fill="none" stroke="${RD}" stroke-width="2.6" stroke-linecap="round"/>`,
      T: `<circle r="20" fill="#fff" stroke="${RD}" stroke-width="3"/><path d="M0 -12V0l9 6" stroke="${RD}" stroke-width="3" stroke-linecap="round"/>`
    };
    const items = [["B", "Balance", "Schwindel, unsicherer Gang"], ["E", "Eyes", "Plötzliche Sehstörung"], ["F", "Face", "Hängender Mundwinkel"], ["A", "Arm", "Ein Arm sinkt ab"], ["S", "Speech", "Verwaschene Sprache"], ["T", "Time", "Sofort 144 oder Notfallteam"]];
    return `<svg viewBox="0 0 720 210" role="img" aria-label="BE FAST"><rect width="720" height="210" fill="#fff"/>${items.map(([k, w, d], i) => { const x = 14 + i * 117; const last = k === "T";
      return `<rect x="${x}" y="14" width="107" height="182" rx="14" fill="${last ? "#fdf1ef" : SF}" stroke="${last ? RD : LN}" stroke-width="2"/>${T(x + 53.5, 50, k, { s: 30, w: 800, c: last ? RD : NV, f: FD })}<g transform="translate(${x + 53.5} 96)">${icons[k]}</g>${T(x + 53.5, 146, w, { s: 14, w: 800, f: FD, c: last ? RD : "#17283b" })}${d.split(", ").length > 1 ? "" : ""}${(() => { const words = d.split(" "); const l1 = [], l2 = []; words.forEach(wd => ((l1.join(" ") + " " + wd).length < 15 && !l2.length ? l1 : l2).push(wd)); return T(x + 53.5, 168, l1.join(" "), { s: 11.5, c: "#5b6878" }) + T(x + 53.5, 183, l2.join(" "), { s: 11.5, c: "#5b6878" }); })()}`; }).join("")}</svg>`;
  },
  sbarfig: () => {
    const st = [["S", "Situation", "Wer ruft an, um wen geht es,|was ist das Problem?"], ["B", "Background", "Vorgeschichte, Diagnosen,|Medikamente"], ["A", "Assessment", "Aktuelle Werte und|deine Einschätzung"], ["R", "Recommendation", "Was brauchst du,|was schlägst du vor?"]];
    return `<svg viewBox="0 0 720 250" role="img" aria-label="SBAR mit Read back"><rect width="720" height="250" fill="#fff"/>
      ${st.map(([k, w, d], i) => { const x = 20 + i * 168; return `<rect x="${x}" y="30" width="150" height="120" rx="14" fill="${SF}" stroke="${LN}" stroke-width="2"/><circle cx="${x + 75}" cy="60" r="20" fill="${NV}"/>${T(x + 75, 68, k, { s: 21, w: 800, c: "#fff", f: FD })}${T(x + 75, 100, w, { s: 14, w: 800, f: FD })}${T(x + 75, 120, d.split("|")[0], { s: 11.5, c: "#5b6878" })}${T(x + 75, 135, d.split("|")[1] || "", { s: 11.5, c: "#5b6878" })}${i < 3 ? `<path d="M${x + 152} 90h14" stroke="${NV}" stroke-width="3"/><path d="M${x + 160} 84l7 6-7 6" fill="none" stroke="${NV}" stroke-width="3"/>` : ""}`; }).join("")}
      <path d="M650 152c0 50-40 64-120 64H190c-80 0-120-14-120-64" fill="none" stroke="${GR}" stroke-width="3" stroke-dasharray="6 6"/><path d="M62 160l8-10 8 10" fill="none" stroke="${GR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="250" y="200" width="220" height="34" rx="17" fill="#fff" stroke="${GR}" stroke-width="2"/>${T(360, 222, "Read back: Verordnung wiederholen", { s: 13, w: 700, c: GR })}
    </svg>`;
  },
  sechsr: () => {
    const R = [["Richtige Person", "Name und Geburtsdatum"], ["Richtiges Medikament", "Name und Wirkstoff"], ["Richtige Dosierung", "Stärke und Menge"], ["Richtige Applikation", "oral, s.c., i.v. ..."], ["Richtiger Zeitpunkt", "Uhrzeit, Abstände"], ["Richtige Dokumentation", "sofort danach"]];
    const cx = 360, cy = 168, r = 118;
    return `<svg viewBox="0 0 720 362" role="img" aria-label="Die 6R-Regel"><rect width="720" height="362" fill="#fff"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${LN}" stroke-width="3" stroke-dasharray="4 8"/>
      <circle cx="${cx}" cy="${cy}" r="80" fill="#fbf8f3"/><clipPath id="r6c"><circle cx="${cx}" cy="${cy}" r="78"/></clipPath><image href="/assets/illustrations/nuggets/6r-zentrum.webp" x="${cx - 86}" y="${cy - 80}" width="214" height="160" clip-path="url(#r6c)"/><circle cx="${cx}" cy="${cy}" r="78" fill="none" stroke="${NV}" stroke-width="3"/>
      ${R.map(([t, d], i) => { const a = (i / 6) * 2 * Math.PI - Math.PI / 2, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), right = Math.cos(a) > 0.2, left = Math.cos(a) < -0.2, anc = right ? "start" : left ? "end" : "middle", lx = x + (right ? 30 : left ? -30 : 0), ly = y + (Math.sin(a) < -0.9 ? -40 : Math.sin(a) > 0.9 ? 42 : -4);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="${NV}"/>${T(x, y + 6, "R", { s: 17, w: 800, c: "#fff", f: FD })}${T(lx, ly, t, { a: anc, s: 13.5, w: 800, f: FD })}${T(lx, ly + 17, d, { a: anc, s: 12, c: "#5b6878" })}`; }).join("")}
    </svg>`;
  }
});

Object.assign(FIG, {
  qvgewichtung: () => {
    const parts = { AGS: [["Praktische Arbeit (IPA)", 30], ["Berufskenntnisse", 20], ["Allgemeinbildung", 20], ["Erfahrungsnote", 30]], FaGe: [["Praktische Arbeit (IPA)", 30], ["Berufskenntnisse", 30], ["Allgemeinbildung", 20], ["Erfahrungsnote", 20]] };
    const col = [YE, NV, "#6f8fb3", "#b9cbe0"], X0 = 110, W = 590;
    let s = "";
    ["AGS", "FaGe"].forEach((l, r) => { const y = 40 + r * 92; let x = X0;
      s += T(96, y + 30, l === "AGS" ? "AGS EBA" : "FaGe EFZ", { a: "end", s: 15, w: 800, f: FD, c: l === "AGS" ? "#d9480f" : "#1971c2" });
      parts[l].forEach(([t, v], i) => { const w = W * v / 100; s += `<rect x="${x + 1}" y="${y}" width="${w - 2}" height="46" rx="8" fill="${col[i]}"/>` + T(x + w / 2, y + 29, v + " %", { s: 15, w: 800, f: FD, c: i === 0 || i === 3 ? "#17283b" : "#fff" }); x += w; }); });
    s += [["Praktische Arbeit (IPA)", 0], ["Berufskenntnisse", 1], ["Allgemeinbildung", 2], ["Erfahrungsnote", 3]].map(([t, i]) => `<rect x="${110 + i * 150}" y="232" width="16" height="16" rx="4" fill="${col[i]}"/>` + T(132 + i * 150, 245, t, { a: "start", s: 12.5 })).join("");
    s += T(405, 284, "Bestanden: IPA mindestens 4 und Gesamtnote mindestens 4", { s: 13.5, w: 700, c: NV, f: FD });
    return `<svg viewBox="0 0 720 300" role="img" aria-label="Gewichtung der Noten im Qualifikationsverfahren"><rect width="720" height="300" fill="#fff"/>${s}</svg>`;
  }
});
Object.assign(FIG, {
  fingerbeere: () => {
    const sk = "#f3d2bd", skl = "#d9a98c", G = "#2f9e5b";
    const fingers = [[118, 150, 30, 74, false, "Daumen"], [168, 52, 30, 112, false, "Zeige"], [208, 40, 30, 124, true, "Mittel"], [248, 52, 30, 112, true, "Ring"], [286, 78, 26, 92, false, "Klein"]];
    let s = `<path d="M150 150h150v70c0 30-20 50-60 50h-30c-40 0-60-20-60-50z" fill="${sk}" stroke="${skl}" stroke-width="3"/>`;
    fingers.forEach(([x, y, w, h, ok, t], i) => {
      if (i === 0) s += `<rect x="${x - 4}" y="${y}" width="${w + 6}" height="${h}" rx="${w / 2 + 3}" transform="rotate(-38 ${x + w / 2} ${y + h})" fill="${sk}" stroke="${skl}" stroke-width="3"/>`;
      else s += `<rect x="${x}" y="${y}" width="${w}" height="${h + 40}" rx="${w / 2}" fill="${sk}" stroke="${skl}" stroke-width="3"/>`;
      if (ok) s += `<path d="M${x + 3} ${y + 22}a${w / 2 - 3} ${w / 2 - 3} 0 0 1 4-15M${x + w - 3} ${y + 22}a${w / 2 - 3} ${w / 2 - 3} 0 0 0-4-15" stroke="${G}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    });
    s += `<path d="M150 186h150" stroke="${sk}" stroke-width="6"/>`;
    s += T(222, 20, "Mittel- und Ringfinger", { s: 13, w: 800, c: G, f: FD }) + `<path d="M222 26v10" stroke="${G}" stroke-width="2"/>`;
    s += T(70, 112, "Daumen und", { s: 12.5, c: "#5b6878" }) + T(70, 128, "Zeigefinger meiden", { s: 12.5, c: "#5b6878" });
    // Nahansicht
    const cx = 520, cy = 140;
    s += `<rect x="${cx - 70}" y="${cy - 30}" width="140" height="190" fill="${sk}"/><path d="M${cx - 70} ${cy - 30}a70 70 0 0 1 140 0" fill="${sk}"/>`;
    s += `<path d="M${cx - 70} ${cy + 160}V${cy - 30}a70 70 0 0 1 140 0V${cy + 160}" fill="none" stroke="${skl}" stroke-width="3"/>`;
    s += `<path d="M${cx - 30} ${cy - 76}q30-14 60 0" fill="#fff" stroke="${skl}" stroke-width="2.5" opacity=".9"/>`;
    s += `<path d="M${cx - 62} ${cy + 20}a62 70 0 0 1 22-78" stroke="${G}" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="M${cx + 62} ${cy + 20}a62 70 0 0 0-22-78" stroke="${G}" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/>`;
    s += `<path d="M${cx - 12} ${cy - 18}l24 24M${cx + 12} ${cy - 18}l-24 24" stroke="${RD}" stroke-width="6" stroke-linecap="round"/>`;
    s += `<path d="M${cx + 54} ${cy + 26}c6 8 8 14 8 18a8 8 0 0 1-16 0c0-4 2-10 8-18z" fill="${RD}"/>`;
    s += T(cx + 80, cy - 40, "seitlich stechen", { a: "start", s: 13.5, w: 800, c: G, f: FD }) + `<path d="M${cx + 78} ${cy - 44}l-14 6" stroke="${G}" stroke-width="2"/>`;
    s += T(cx + 80, cy - 4, "nicht in die Mitte", { a: "start", s: 13.5, w: 800, c: RD, f: FD }) + `<path d="M${cx + 78} ${cy - 8}h-58" stroke="${RD}" stroke-width="2" stroke-dasharray="4 3"/>`;
    s += T(cx + 80, cy + 54, "kleiner Tropfen,", { a: "start", s: 12.5, c: "#5b6878" }) + T(cx + 80, cy + 70, "ohne Quetschen", { a: "start", s: 12.5, c: "#5b6878" });
    s += T(cx, 296, "Fingerkuppe von vorne", { s: 12.5, w: 700, c: NV, f: FD }) + T(222, 296, "Handinnenfläche", { s: 12.5, w: 700, c: NV, f: FD });
    return `<svg viewBox="0 0 720 310" role="img" aria-label="Geeignete Stellen für die kapilläre Blutentnahme an der Fingerbeere"><rect width="720" height="310" fill="#fff"/>${s}</svg>`;
  },
  ellenbeuge: () => {
    const sk = "#f3d2bd", skl = "#d9a98c", V = "#4a78b8";
    let s = `<path d="M40 112C200 100 330 104 420 110C520 116 610 118 690 112V198C610 196 520 196 420 200C330 204 200 206 40 196Z" fill="${sk}" stroke="${skl}" stroke-width="3"/>`;
    s += `<path d="M418 112q-8 44 2 88" stroke="${skl}" stroke-width="2" fill="none" stroke-dasharray="5 5"/>`;
    s += `<path d="M40 128C180 124 300 126 380 130C440 134 520 130 690 126" stroke="${V}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>`;
    s += `<path d="M40 184C180 186 300 184 380 180C450 176 540 182 690 186" stroke="${V}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>`;
    s += `<path d="M372 132C400 146 440 166 470 179" stroke="${V}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>`;
    s += `<rect x="236" y="96" width="26" height="118" rx="6" fill="${NV}"/><rect x="232" y="138" width="34" height="34" rx="6" fill="#2d5d93"/>`;
    s += `<circle cx="422" cy="156" r="12" fill="none" stroke="${RD}" stroke-width="3.5"/><circle cx="422" cy="156" r="3.5" fill="${RD}"/>`;
    s += `<path d="M268 236H410" stroke="${NV}" stroke-width="2.5"/><path d="M268 228v16M410 228v16" stroke="${NV}" stroke-width="2.5"/>` + T(339, 258, "etwa eine Handbreit (7 bis 10 cm)", { s: 13, w: 700, c: NV, f: FD });
    s += T(249, 86, "Stauschlauch", { s: 13.5, w: 800, c: NV, f: FD }) + T(249, 70, "max. etwa 1 Minute", { s: 12, c: "#5b6878" });
    s += T(470, 52, "V. mediana cubiti", { s: 13.5, w: 800, c: RD, f: FD }) + T(470, 68, "erste Wahl", { s: 12, c: "#5b6878" }) + `<path d="M458 74l-28 72" stroke="${RD}" stroke-width="2"/>`;
    s += T(610, 112, "V. cephalica", { a: "start", s: 12.5, w: 700, c: V, f: FD }) + T(610, 216, "V. basilica", { a: "start", s: 12.5, w: 700, c: V, f: FD });
    s += T(60, 236, "Oberarm", { a: "start", s: 12.5, c: "#5b6878" }) + T(680, 236, "Unterarm, Hand", { a: "end", s: 12.5, c: "#5b6878" });
    return `<svg viewBox="0 0 720 280" role="img" aria-label="Venen der Ellenbeuge und Lage des Stauschlauchs"><rect width="720" height="280" fill="#fff"/>${s}</svg>`;
  },
  roehrchen: () => {
    const tubes = [["Blutkultur", "Bakterien", null, null], ["Citrat", "Gerinnung", "#2f9e5b", "#7cc3ea"], ["Serum", "Klinische Chemie", "#ffffff", "#d64040"], ["Heparin", "Klinische Chemie", "#f08a24", "#2f9e5b"], ["EDTA", "Blutbild", "#d64040", "#9b6fc6"], ["Fluorid", "Glukose, Laktat", "#f2c230", "#9aa3ad"]];
    let s = "";
    tubes.forEach(([n, u, c1, c2], i) => {
      const x = 70 + i * 116;
      s += NUM(x, 26, i + 1);
      if (!c1) {
        s += `<rect x="${x - 22}" y="68" width="44" height="120" rx="12" fill="#eef3f8" stroke="${NV}" stroke-width="2.5"/><rect x="${x - 10}" y="48" width="20" height="22" rx="3" fill="#8aa0b8"/><rect x="${x - 22}" y="120" width="44" height="66" rx="10" fill="#c0463b" opacity=".8"/><rect x="${x - 16}" y="88" width="32" height="22" rx="3" fill="#fff" stroke="${LN}"/>`;
        s += T(x, 214, "Flaschen", { s: 12, c: "#5b6878" });
      } else {
        s += `<rect x="${x - 15}" y="48" width="30" height="30" rx="5" fill="${c1}" stroke="${NV}" stroke-width="2.5"/>`;
        s += `<path d="M${x - 13} 78v96a13 13 0 0 0 26 0V78" fill="#f4f7fa" stroke="${NV}" stroke-width="2.5"/><path d="M${x - 11.5} 122v52a11.5 11.5 0 0 0 23 0V122z" fill="#c0463b" opacity=".85"/>`;
        s += `<rect x="${x - 15}" y="200" width="30" height="14" rx="4" fill="${c2}" stroke="${NV}" stroke-width="1.5"/>`;
      }
      s += T(x, 240, n, { s: 14, w: 800, c: NV, f: FD }) + T(x, 258, u, { s: 12, c: "#5b6878" });
    });
    s += `<path d="M40 286H690" stroke="${NV}" stroke-width="2.5" marker-end="url(#ra)"/>` + T(365, 304, "Reihenfolge der Entnahme", { s: 12.5, w: 700, c: NV, f: FD });
    return `<svg viewBox="0 0 720 316" role="img" aria-label="Reihenfolge der Blutentnahmeröhrchen"><defs><marker id="ra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${NV}"/></marker></defs><rect width="720" height="316" fill="#fff"/>${s}</svg>`;
  }
});
// ===== Vertiefung =====
const FG = "#1971c2", FGB = "#e8f2fc", MU = "#5b6878";
Object.assign(FIG, {
  medprozess: () => {
    const st = [["Verordnen", ["Ärztin, Arzt"], 0], ["Richten", ["FaGe, HF"], 1], ["Kontrollieren", ["diplomierte", "Pflegefachperson"], 0], ["Verabreichen", ["FaGe, HF"], 1], ["Dokumentieren", ["wer verabreicht,", "sofort danach"], 1], ["Überwachen", ["ganzes Team"], 1]];
    const err = [["unleserlich,", "mündlich"], ["Unterbrechung,", "Verwechslung"], ["nur abgehakt,", "nicht geprüft"], ["falsche Person,", "falscher Weg"], ["im Voraus,", "vergessen"], ["Wirkung nicht", "erfasst"]];
    let s = "";
    st.forEach(([t, r, f], i) => {
      const x = 14 + i * 118;
      s += `<rect x="${x}" y="58" width="104" height="100" rx="12" fill="${f ? FGB : SF}" stroke="${f ? FG : LN}" stroke-width="2"/>${NUM(x + 52, 58, i + 1, f ? FG : NV)}${T(x + 52, 100, t, { s: 13, w: 800, f: FD })}${r.map((l, k) => T(x + 52, 122 + k * 16, l, { s: 11.5, c: MU })).join("")}`;
      if (i < 5) s += `<path d="M${x + 105} 108h9" stroke="${NV}" stroke-width="2.5"/><path d="M${x + 110} 103l5 5-5 5" fill="none" stroke="${NV}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<path d="M${x + 52} 176l10 17h-20z" fill="${RD}"/>${T(x + 52, 191, "!", { s: 11, w: 800, c: "#fff", f: FD })}${err[i].map((l, k) => T(x + 52, 212 + k * 16, l, { s: 11.5, c: RD })).join("")}`;
    });
    return `<svg viewBox="0 0 720 300" role="img" aria-label="Der Medikationsprozess in sechs Schritten mit typischen Fehlerquellen"><rect width="720" height="300" fill="#fff"/>
      ${T(14, 26, "Der Medikationsprozess", { a: "start", s: 15, w: 800, c: NV, f: FD })}
      <rect x="486" y="14" width="14" height="14" rx="4" fill="${FGB}" stroke="${FG}" stroke-width="2"/>${T(506, 26, "Hier bist du als FaGe beteiligt", { a: "start", s: 12, c: MU })}
      ${s}
      <rect x="14" y="252" width="694" height="38" rx="19" fill="#fff8e1" stroke="#f1dea0"/>${T(361, 276, "Die Person selbst ist die letzte Sicherheitsstufe: informieren, zuhören, Hinweise ernst nehmen", { s: 12.5, w: 700, c: "#845f00" })}
    </svg>`;
  },
  verordnung: () => {
    const B = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" fill="${YE}"/>${T(x, y + 4, n, { s: 11, w: 800, f: FD })}`;
    const cols = [44, 152, 206, 264, 316, 342, 368, 394, 418];
    const head = ["Präparat", "Stärke", "Form", "Weg", "Mo", "Mi", "Ab", "Na", "Hinweis"];
    const rows = [["Torasemid", "10 mg", "Tbl.", "p.o.", "1", "0", "0", "0", "morgens"], ["Oxycodon ret.", "10 mg", "Ret.-Tbl.", "p.o.", "1", "0", "1", "0", "nicht mörsern"], ["Enoxaparin", "40 mg", "Fertigspr.", "s.c.", "0", "0", "1", "0", "Bauch"]];
    const cell = (r, y, bold) => r.map((t, k) => T(k >= 4 && k <= 7 ? cols[k] : cols[k], y, t, { a: k >= 4 && k <= 7 ? "middle" : "start", s: 11.5, w: bold || k === 0 ? 700 : 400, c: bold ? MU : "#17283b" })).join("");
    let s = cell(head, 106, true) + `<path d="M24 114H496" stroke="${LN}" stroke-width="2"/>`;
    rows.forEach((r, i) => { const y = 138 + i * 28; s += cell(r, y) + `<path d="M24 ${y + 9}H496" stroke="${LN}"/>`; });
    const items = [["Person: zwei Merkmale", "Name und Geburtsdatum"], ["Wirkstoff und Stärke", "mg, µg und IE genau lesen"], ["Form und Weg", "Tbl., Ret.-Tbl., p.o., s.c."], ["Zeitschema 1-0-1-0", "Morgen, Mittag, Abend, Nacht"], ["Reserve", "Indikation, Abstand, Maximum"], ["Datum und Visum", "gültige, aktuelle Verordnung"]];
    const legend = items.map(([a, b], i) => { const y = 64 + i * 44; return B(534, y - 4, i + 1) + T(552, y, a, { a: "start", s: 12.5, w: 700 }) + T(552, y + 16, b, { a: "start", s: 11.5, c: MU }); }).join("");
    return `<svg viewBox="0 0 720 330" role="img" aria-label="Muster einer Medikamentenverordnung mit Erklärungen"><rect width="720" height="330" fill="#fff"/>
      <rect x="12" y="12" width="494" height="306" rx="12" fill="#fff" stroke="${LN}" stroke-width="2"/><path d="M12 24a12 12 0 0 1 12-12h470a12 12 0 0 1 12 12v28H12z" fill="${SF}"/>
      ${T(24, 37, "Medikamentenverordnung", { a: "start", s: 13, w: 800, f: FD, c: NV })}${T(494, 37, "Muster, fiktive Person", { a: "end", s: 11, c: MU })}
      ${B(30, 68, 1)}${T(46, 72, "Muster Hans, geb. 12.03.1946, Zimmer 214", { a: "start", s: 12, w: 700 })}
      ${B(178, 88, 2)}${B(276, 88, 3)}${B(355, 88, 4)}
      ${s}
      ${B(30, 222, 5)}${T(46, 226, "Reserve", { a: "start", s: 12, w: 800, c: NV, f: FD })}
      ${T(44, 250, "Paracetamol", { a: "start", s: 11.5, w: 700 })}${T(152, 250, "1 g", { a: "start", s: 11.5 })}${T(206, 250, "Tbl.", { a: "start", s: 11.5 })}${T(264, 250, "p.o.", { a: "start", s: 11.5 })}${T(316, 250, "bei Bedarf", { a: "start", s: 11.5 })}
      <rect x="40" y="260" width="456" height="24" rx="6" fill="#fff8e1"/>${T(48, 276, "Indikation: Schmerz ab NRS 4 · Abstand mind. 6 h · max. 4 g in 24 h", { a: "start", s: 11.5, c: "#845f00" })}
      ${B(30, 302, 6)}${T(46, 306, "Verordnet 02.11.2026, Dr. med. A. Beispiel, Visum", { a: "start", s: 11.5, c: MU })}
      ${T(522, 30, "So liest du sie", { a: "start", s: 14, w: 800, c: NV, f: FD })}${legend}
    </svg>`;
  },
  arzneiformen: () => {
    const icon = {
      bruch: `<circle r="22" fill="#fff" stroke="${NV}" stroke-width="2.5"/><path d="M-22 0H22" stroke="${NV}" stroke-width="2.5"/>`,
      film: `<ellipse rx="28" ry="16" fill="#cfe1f3" stroke="${NV}" stroke-width="2.5"/><path d="M-14 -7c6-3 14-3 20 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
      retard: `<ellipse rx="30" ry="16" fill="#f2d39b" stroke="${NV}" stroke-width="2.5"/><ellipse rx="20" ry="9" fill="none" stroke="${NV}" stroke-width="1.6" opacity=".55"/><ellipse rx="10" ry="4" fill="none" stroke="${NV}" stroke-width="1.6" opacity=".55"/>`,
      msr: `<ellipse rx="30" ry="16" fill="#d6ecd9" stroke="${NV}" stroke-width="4.5"/><ellipse rx="20" ry="8" fill="none" stroke="${NV}" stroke-width="1.6" stroke-dasharray="3 3"/>`,
      kapsel: `<g transform="rotate(-20)"><rect x="-30" y="-12" width="60" height="24" rx="12" fill="#fff" stroke="${NV}" stroke-width="2.5"/><path d="M0 -12h-18a12 12 0 0 0 0 24H0z" fill="#e8a19a" stroke="${NV}" stroke-width="2.5"/></g>`,
      schmelz: `<circle r="18" fill="#fff" stroke="${NV}" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="-26" cy="-14" r="2.5" fill="#7fb2e5"/><circle cx="27" cy="-10" r="3" fill="#7fb2e5"/><circle cx="24" cy="16" r="2" fill="#7fb2e5"/>`,
      tropfen: `<rect x="-18" y="-14" width="28" height="34" rx="6" fill="#cfe1f3" stroke="${NV}" stroke-width="2.5"/><rect x="-10" y="-24" width="12" height="10" rx="2" fill="${NV}"/><path d="M22 -8c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z" fill="#7fb2e5"/>`,
      pflaster: `<rect x="-26" y="-20" width="52" height="40" rx="8" fill="#f6d9c4" stroke="${NV}" stroke-width="2.5"/><rect x="-13" y="-9" width="26" height="18" rx="4" fill="#fff" stroke="${NV}" stroke-width="1.6"/>`
    };
    const C = { g: GR, y: "#e0a800", r: RD };
    const tiles = [["bruch", "Bruchrille", ["Rille heisst nicht", "immer teilbar"], "y"], ["film", "Filmtablette", ["Teilen oder mörsern", "nur nach Prüfung"], "y"], ["retard", "Retardtablette", ["ret., CR, XR, LA, Depot:", "nie mörsern"], "r"], ["msr", "Magensaftresistent", ["MSR, gastroresistent:", "nie mörsern oder teilen"], "r"],
      ["kapsel", "Kapsel", ["nicht öffnen ohne", "Freigabe der Pharmazie"], "y"], ["schmelz", "Schmelztablette", ["auf der Zunge zergehen", "lassen, trocken anfassen"], "g"], ["tropfen", "Tropfen, Sirup", ["Anbruchdatum notieren,", "genau abmessen"], "g"], ["pflaster", "Pflaster", ["nie zerschneiden, altes", "Pflaster entfernen"], "r"]];
    const s = tiles.map(([k, t, l, c], i) => { const x = 14 + (i % 4) * 176, y = 44 + Math.floor(i / 4) * 142;
      return `<rect x="${x}" y="${y}" width="166" height="130" rx="12" fill="#fff" stroke="${LN}" stroke-width="2"/><path d="M${x} ${y + 12}a12 12 0 0 1 12-12h142a12 12 0 0 1 12 12z" fill="${C[c]}"/><g transform="translate(${x + 83} ${y + 46})">${icon[k]}</g>${T(x + 83, y + 90, t, { s: 13, w: 800, f: FD })}${l.map((z, j) => T(x + 83, y + 107 + j * 15, z, { s: 11.5, c: MU })).join("")}`; }).join("");
    const lg = [["g", "einfach, mit Regel"], ["y", "nur nach Prüfung"], ["r", "nicht verändern"]].map(([c, t], i) => `<circle cx="${190 + i * 150}" cy="342" r="7" fill="${C[c]}"/>${T(202 + i * 150, 346, t, { a: "start", s: 12.5 })}`).join("");
    return `<svg viewBox="0 0 720 360" role="img" aria-label="Arzneiformen und ob sie geteilt oder gemörsert werden dürfen"><rect width="720" height="360" fill="#fff"/>
      ${T(14, 26, "Darf ich das teilen oder mörsern?", { a: "start", s: 15, w: 800, c: NV, f: FD })}${s}${lg}</svg>`;
  },
  richten: () => {
    const eye = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 0c6-9 22-9 28 0c-6 9-22 9-28 0z" fill="#fff" stroke="${NV}" stroke-width="2"/><circle r="4.5" fill="${NV}"/></g>`;
    const box = (x, n, t, l) => `<rect x="${x}" y="44" width="210" height="104" rx="12" fill="${FGB}" stroke="${FG}" stroke-width="2"/>${NUM(x + 26, 74, n, FG)}${T(x + 48, 79, t, { a: "start", s: 13.5, w: 800, f: FD })}${eye(x + 184, 74)}${l.map((z, j) => T(x + 20, 112 + j * 18, z, { a: "start", s: 12.5, c: MU })).join("")}`;
    const arrow = x => `<path d="M${x} 96h16" stroke="${NV}" stroke-width="2.5"/><path d="M${x + 11} 91l5 5-5 5" fill="none" stroke="${NV}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    const pill = (x, y, ret) => ret ? `<ellipse cx="${x}" cy="${y}" rx="13" ry="8" fill="#f2d39b" stroke="${NV}" stroke-width="2"/>` : `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${NV}" stroke-width="2"/>`;
    const comp = ["Morgen", "Mittag", "Abend", "Nacht"].map((t, i) => { const x = 132 + i * 117; return `<rect x="${x}" y="230" width="105" height="62" rx="10" fill="${SF}" stroke="${LN}" stroke-width="2"/>${T(x + 52, 312, t, { s: 12.5, w: 700 })}`; }).join("");
    return `<svg viewBox="0 0 720 336" role="img" aria-label="Dreimal lesen beim Richten und beschrifteter Dispenser"><rect width="720" height="336" fill="#fff"/>
      ${T(14, 28, "Dreimal lesen", { a: "start", s: 15, w: 800, c: NV, f: FD })}
      ${box(14, 1, "Herausnehmen", ["Packung mit der", "Verordnung vergleichen"])}${arrow(230)}${box(255, 2, "Richten", ["Stärke, Menge und", "Zeitpunkt prüfen"])}${arrow(471)}${box(496, 3, "Zurückstellen", ["Name und Stärke", "nochmals lesen"])}
      <rect x="120" y="186" width="480" height="140" rx="14" fill="#fff" stroke="${NV}" stroke-width="3"/><path d="M120 200a14 14 0 0 1 14-14h452a14 14 0 0 1 14 14v18H120z" fill="${FGB}"/>${T(360, 208, "Muster Hans · 12.03.1946 · Mi 04.11.", { s: 12.5, w: 700, c: NV })}
      ${comp}${pill(172, 262)}${pill(198, 262, 1)}${pill(399, 262, 1)}
      ${T(14, 236, "Beschriftet mit", { a: "start", s: 12, c: MU })}${T(14, 252, "Name und", { a: "start", s: 12, c: MU })}${T(14, 268, "Geburtsdatum", { a: "start", s: 12, c: MU })}
      ${T(612, 236, "Tropfen erst", { a: "start", s: 12, c: MU })}${T(612, 252, "kurz vor der", { a: "start", s: 12, c: MU })}${T(612, 268, "Abgabe richten", { a: "start", s: 12, c: MU })}
    </svg>`;
  },
  wirkung: () => {
    const ticks = [["0", 170], ["5 Min", 230], ["15 Min", 300], ["30 Min", 370], ["1 h", 440], ["3 h", 520], ["12 h", 620], ["24 h", 700]];
    const rows = [["Sublingual", 178, 230, "wenige Minuten", 1], ["Intramuskulär", 262, 370, "10 bis 30 Min", 1], ["Subkutan", 300, 370, "15 bis 30 Min", 1], ["Oral", 370, 440, "30 bis 60 Min", 1], ["Rektal", 300, 440, "sehr unterschiedlich", 0], ["Pflaster", 520, 700, "Stunden, Fentanyl 12 bis 24 h", 2]];
    let s = ticks.map(([t, x]) => `<path d="M${x} 50V276" stroke="${LN}" stroke-dasharray="3 4"/>${T(x, 294, t, { s: 11.5, c: MU })}`).join("");
    rows.forEach(([t, a, b, l, k], i) => { const y = 64 + i * 38;
      s += T(150, y + 5, t, { a: "end", s: 13, w: 700 }) + `<rect x="${a}" y="${y - 9}" width="${b - a}" height="18" rx="9" fill="${k === 0 ? "#b9cbe0" : FG}"/>` + (k === 2 ? T(a - 8, y + 4, l, { a: "end", s: 11.5, c: MU }) : T(b + 8, y + 4, l, { a: "start", s: 11.5, c: MU })); });
    return `<svg viewBox="0 0 720 336" role="img" aria-label="Ungefährer Wirkungseintritt je nach Applikationsweg"><rect width="720" height="336" fill="#fff"/>
      ${T(14, 28, "Wann setzt die Wirkung ungefähr ein?", { a: "start", s: 15, w: 800, c: NV, f: FD })}${T(706, 28, "Richtwerte, je nach Medikament", { a: "end", s: 12, c: MU })}
      ${s}<path d="M170 276H700" stroke="${NV}" stroke-width="2"/>
      <rect x="170" y="306" width="370" height="24" rx="12" fill="${GR}" opacity=".12"/>${T(355, 322, "Wirkung prüfen: oral meist nach 30 bis 60 Minuten", { s: 12.5, w: 700, c: GR })}
    </svg>`;
  },
  rechnen: () => {
    const x0 = 420, w = 260, k = w / 20, fill = 12.5 * k;
    let sc = "";
    for (let m = 0; m <= 20; m++) { const x = x0 + m * k; sc += `<path d="M${x} 154v${m % 5 ? -7 : -13}" stroke="${NV}" stroke-width="${m % 5 ? 1 : 1.8}"/>`; if (!(m % 5)) sc += T(x, 194, m, { s: 11.5, c: MU }); }
    return `<svg viewBox="0 0 720 320" role="img" aria-label="Grundformel für Dosierungsrechnen mit Beispiel"><rect width="720" height="320" fill="#fff"/>
      ${T(177, 32, "Die Grundformel", { s: 15, w: 800, c: NV, f: FD })}
      <rect x="14" y="50" width="326" height="116" rx="14" fill="${SF}"/>${T(100, 116, "Menge =", { s: 20, w: 800, f: FD, c: NV })}${T(250, 98, "verordnete Dosis", { s: 15, w: 700 })}<path d="M172 110H328" stroke="${NV}" stroke-width="2.5"/>${T(250, 136, "Konzentration", { s: 15, w: 700 })}
      ${T(177, 204, "Beispiel: Paracetamol Sirup 40 mg/ml", { s: 13, w: 700 })}${T(177, 226, "verordnet sind 500 mg", { s: 13, c: MU })}
      ${T(177, 262, "500 mg ÷ 40 mg/ml = 12.5 ml", { s: 17, w: 800, c: FG, f: FD })}${T(177, 290, "Probe: 12.5 ml × 40 mg/ml = 500 mg ✓", { s: 12.5, w: 700, c: GR })}
      <path d="M368 40V300" stroke="${LN}" stroke-width="2"/>
      ${T(548, 32, "Abmessen", { s: 15, w: 800, c: NV, f: FD })}
      <rect x="400" y="140" width="22" height="14" rx="3" fill="#fff" stroke="${NV}" stroke-width="2"/>
      <rect x="${x0}" y="124" width="${w}" height="46" rx="8" fill="#fff" stroke="${NV}" stroke-width="2.5"/>
      <rect x="${x0 + 2}" y="126" width="${fill - 2}" height="42" rx="6" fill="#f7e4a6"/>
      ${sc}
      <rect x="${x0 + fill}" y="126" width="7" height="42" fill="${NV}"/><rect x="${x0 + fill + 7}" y="142" width="${w - fill + 10}" height="10" fill="#9db0c4"/><rect x="${x0 + w + 17}" y="122" width="9" height="50" rx="3" fill="${NV}"/>
      <path d="M${x0 + fill + 3} 96v18" stroke="${RD}" stroke-width="2.5"/><path d="M${x0 + fill - 3} 108l6 7 6-7" fill="none" stroke="${RD}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${T(x0 + fill + 3, 88, "12.5 ml", { s: 14, w: 800, c: RD, f: FD })}
      ${T(548, 226, "Orale Lösungen mit einer Oral-Dosierspritze", { s: 12.5, c: MU })}${T(548, 244, "abmessen, nie mit einer Injektionsspritze", { s: 12.5, c: MU })}
      ${T(548, 282, "ml nach Skala, nicht nach Augenmass", { s: 12.5, w: 700, c: NV })}
    </svg>`;
  },
  kaese: () => {
    const holes = [[[110, 9, 13], [170, 10, 15], [226, 8, 12]], [[124, 8, 12], [170, 10, 15], [242, 9, 13]], [[98, 9, 14], [170, 10, 15], [232, 8, 11]], [[126, 9, 13], [224, 9, 14]]];
    const xs = [110, 250, 390, 530], names = [["Verordnung"], ["Lieferung,", "Apotheke"], ["Richten"], ["Abgabe: 6R,", "Person fragt nach"]];
    let s = `<path d="M24 170H${xs[3] + 20}" stroke="${RD}" stroke-width="4" stroke-linecap="round"/>${T(24, 154, "Fehler", { a: "start", s: 13, w: 800, c: RD, f: FD })}`;
    let sl = "";
    xs.forEach((x, i) => {
      sl += `<path d="M${x} 74l50-22v216l-50 22z" fill="#f7e4a6" stroke="#d9a72e" stroke-width="2"/>`;
      sl += holes[i].map(([y, rx, ry]) => `<ellipse cx="${x + 25}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="#d9a72e" stroke-width="1.5"/>`).join("");
      sl += names[i].map((t, j) => T(x + 25, 312 + j * 16, t, { s: 12, w: j ? 400 : 700, c: j ? MU : "#17283b" })).join("");
    });
    const seg = xs.slice(0, 3).map(x => `<path d="M${x + 16} 170h18" stroke="${RD}" stroke-width="4"/>`).join("");
    return `<svg viewBox="0 0 720 350" role="img" aria-label="Schweizer-Käse-Modell: Fehler passieren, wenn Lücken zusammentreffen"><rect width="720" height="350" fill="#fff"/>
      ${T(14, 28, "Fehler erreichen die Person, wenn Lücken zusammentreffen", { a: "start", s: 15, w: 800, c: NV, f: FD })}
      ${s}${sl}${seg}
      <path d="M${xs[3] + 6} 170h14" stroke="${RD}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="${xs[3] + 25}" cy="170" r="17" fill="${GR}"/><path d="M${xs[3] + 17} 170l6 6 11-12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${T(xs[3] + 25, 50, "abgefangen", { s: 13, w: 800, c: GR, f: FD })}
      <circle cx="664" cy="138" r="16" fill="#9db0c4"/><rect x="646" y="158" width="36" height="58" rx="14" fill="#9db0c4"/>${T(664, 238, "Person", { s: 12.5, w: 700 })}${T(664, 254, "geschützt", { s: 12, c: GR })}
    </svg>`;
  }
});

const DEEP = {
  "6r": {
    level: "FaGe", min: 80,
    title: "Medikamente richten und verabreichen: Vertiefung",
    intro: "Die Vertiefung geht über die 6R hinaus. Du lernst, eine Verordnung vollständig zu lesen, Arzneiformen richtig zu behandeln, Medikamente nach einem sicheren Ablauf zu richten und zu verabreichen, Dosierungen zu berechnen und richtig zu reagieren, wenn doch ein Fehler passiert.",
    how: "Bearbeite die acht Etappen in deinem Tempo, gern in mehreren Sitzungen. Hake jede Etappe ab, wenn du sie bearbeitet hast. Am Schluss prüfst du dein Wissen im Selbstcheck und hältst mit den Reflexionsfragen fest, was du in deinen Alltag mitnimmst. Lies vorher die Theorie zur 6R-Regel oben.",
    goals: [
      "Du liest eine Verordnung vollständig und erkennst fehlende, unklare oder unplausible Angaben.",
      "Du weisst, welche Arzneiformen nicht geteilt oder gemörsert werden dürfen, und kennst wichtige Einnahmeregeln.",
      "Du richtest Medikamente nach einem sicheren Ablauf und liest dabei jede Packung dreimal.",
      "Du verabreichst Medikamente korrekt, beobachtest Wirkung und Nebenwirkungen und meldest Auffälligkeiten.",
      "Du berechnest einfache Dosierungen und handelst richtig bei einem Medikationsfehler."
    ],
    steps: [
      { h: "Der Medikationsprozess und deine Rolle", min: 8, b: [
        { p: "Medikation ist Teamarbeit. Die Ärztin oder der Arzt verordnet, die Apotheke liefert, die Pflege richtet, kontrolliert, verabreicht, dokumentiert und beobachtet. Als FaGe richtest und verabreichst du Medikamente, dokumentierst und beobachtest. Die Kontrolle der gerichteten Medikamente macht nach Bildungsverordnung eine diplomierte Pflegefachperson. Fehler entstehen besonders oft an Übergängen: bei Eintritt oder Verlegung, beim Schichtwechsel und wenn eine Verordnung geändert wird." },
        { fig: "medprozess", cap: "Sechs Schritte, sechs typische Fehlerquellen. Blau markiert, wo du als FaGe beteiligt bist." },
        { comp: { do: ["Medikamente nach gültiger Verordnung richten und verabreichen: oral, rektal, transdermal, subkutan, intramuskulär, inhalativ, in Augen und Ohren", "Reservemedikamente geben, wenn alle Kriterien der Verordnung erfüllt sind und die Betriebsregel es erlaubt", "Wirkung und Nebenwirkungen beobachten, dokumentieren und melden", "Die Person über ihre Medikamente informieren und ihre Fragen ernst nehmen"], no: ["Verordnungen ändern, Dosierungen anpassen oder Medikamente absetzen", "Intravenöse Injektionen geben oder einer Infusion Medikamente beimischen, ausser Betriebsregel und Zusatzausbildung erlauben es ausdrücklich", "Mündliche Verordnungen entgegennehmen, wenn dein Betrieb das nicht vorsieht", "Gerichtete Medikamente kontrollieren oder Doppelkontrollen als kontrollierende Person durchführen: Das ist Aufgabe der diplomierten Pflegefachperson"] } },
        { warn: "Betäubungsmittel", p: "Opioide wie Morphin, Oxycodon oder Fentanyl unterstehen in der Schweiz dem Betäubungsmittelgesetz. Sie werden verschlossen gelagert, und jede Entnahme wird lückenlos dokumentiert: Datum, Person, Menge und Visum. Stimmt der Bestand nicht, meldest du das sofort." },
        { think: "In welchem der sechs Schritte passieren auf deiner Station wohl die meisten Fehler? Halte deine Vermutung fest und frag im Team nach, ob andere es ähnlich sehen." }
      ] },
      { h: "Die Verordnung lesen", min: 10, b: [
        { p: "Du richtest nur nach einer gültigen, schriftlichen Verordnung. Gültig heisst: aktuell, vollständig, mit Datum und Visum. Ist etwas unklar, unleserlich oder unplausibel, gibst du das Medikament nicht ab und klärst es mit der zuständigen Fachperson oder der Ärzteschaft." },
        { fig: "verordnung", cap: "Muster mit fiktiver Person. Aufbau und Darstellung sind je nach Betrieb und Klinikinformationssystem anders, die Elemente bleiben gleich." },
        { h: "Fixverordnung und Reserve" },
        { p: "Eine Fixverordnung gibst du zu festen Zeiten. Eine Reserve gibst du nur bei Bedarf. Eine vollständige Reserveverordnung enthält immer: Medikament, Einzeldosis, Weg, Indikation (wofür und ab wann), Mindestabstand und Maximaldosis in 24 Stunden. Fehlt eine dieser Angaben, klärst du sie vor der ersten Gabe." },
        { table: { head: ["Abkürzung", "Bedeutung", "Worauf du achtest"], rows: [
          ["p.o.", "per os, über den Mund", "Kann die Person sicher schlucken?"],
          ["s.l.", "sublingual, unter die Zunge", "zergehen lassen, nicht schlucken"],
          ["s.c.", "subkutan, ins Unterhautfettgewebe", "Injektionsstelle wechseln"],
          ["i.m.", "intramuskulär, in den Muskel", "bei Blutverdünnern Rücksprache"],
          ["i.v.", "intravenös, in die Vene", "als FaGe in der Regel nicht deine Aufgabe"],
          ["rect.", "rektal, als Zäpfchen", "Linksseitenlage, Intimsphäre wahren"],
          ["TTS", "transdermales Pflaster", "Datum und Stelle dokumentieren"],
          ["1-0-1-0", "Morgen, Mittag, Abend, Nacht", "Die Zahl ist die Anzahl Einheiten"],
          ["i.R., b.B.", "in Reserve, bei Bedarf", "nur mit Indikation, Abstand, Maximum"],
          ["IE", "Internationale Einheiten, z. B. Insulin", "nie «U» schreiben oder lesen"],
          ["mg, µg", "Milligramm, Mikrogramm", "Unterschied: Faktor 1000"] ] } },
        { warn: "Gefährliche Schreibweisen", list: ["«U» für Units kann als Null gelesen werden: Aus 4U wird 40. Richtig ist IE oder Einheiten.", "Eine überflüssige Null hinter der Zahl täuscht: 1.0 mg wird leicht als 10 mg gelesen. Richtig ist 1 mg.", "Eine fehlende Null davor täuscht: .5 mg wird als 5 mg gelesen. Richtig ist 0.5 mg.", "µg und mg unterscheiden sich um den Faktor 1000. Im Zweifel ausgeschrieben: Mikrogramm."] },
        { think: "Nimm die Muster-Verordnung oben. Welche Tabletten kommen am Mittwochmorgen in den Dispenser, welche am Abend? Was prüfst du, bevor du Herrn Muster die Reserve gibst?" }
      ] },
      { h: "Arzneiformen und Einnahme", min: 10, b: [
        { p: "Die Arzneiform bestimmt, wie und wann ein Wirkstoff frei wird. Wird sie verändert, also geteilt, gemörsert oder geöffnet, kann das die Wirkung verstärken, abschwächen oder den Wirkstoff zerstören." },
        { fig: "arzneiformen", cap: "Im Zweifel gilt die Fachinformation oder die Teilbarkeitsliste deines Betriebs." },
        { list: ["Retardformen erkennst du an Zusätzen wie ret., retard, CR, XR, SR, LA oder Depot im Namen. Gemörsert wird die ganze Dosis auf einmal frei.", "Magensaftresistente Tabletten schützen den Wirkstoff vor der Magensäure oder den Magen vor dem Wirkstoff. Ohne Schutzschicht wirkt das Medikament nicht wie geplant.", "Eine Bruchrille dient manchmal nur dem leichteren Schlucken. Ob geteilt werden darf, steht in der Fachinformation.", "Bei Sondengabe jedes Medikament einzeln mörsern und auflösen, nie zusammen, und vor, zwischen und nach den Medikamenten mit Wasser spülen.", "Zytostatika und hormonell wirksame Medikamente nie offen mörsern oder teilen: Der Staub ist auch für dich gefährlich."] },
        { h: "Der richtige Einnahmezeitpunkt" },
        { table: { head: ["Zeitpunkt", "Bedeutet", "Beispiel"], rows: [
          ["Nüchtern", "etwa 30 bis 60 Minuten vor dem Essen", "Magenschutz wie Pantoprazol, etwa 30 Minuten vor dem Frühstück"],
          ["Zum Essen", "während oder direkt nach dem Essen", "Entzündungshemmer wie Ibuprofen, schont den Magen"],
          ["Feste Abstände", "gleichmässig über 24 Stunden verteilt", "Antibiotika, z. B. alle 8 Stunden"],
          ["Besondere Regeln", "steht in der Fachinformation", "Alendronat: nüchtern, grosses Glas Wasser, danach 30 Minuten aufrecht bleiben"] ] } },
        { tip: "Gib Tabletten wenn möglich mit Wasser. Grapefruitsaft kann den Abbau einiger Medikamente hemmen und ihre Wirkung verstärken. Milch und Kalzium können bestimmte Antibiotika binden, sodass weniger Wirkstoff aufgenommen wird." },
        { think: "Schau auf deiner Station drei Medikamente an, die du oft richtest. Welche Arzneiform haben sie? Dürften sie geteilt oder gemörsert werden? Wo findest du das heraus?" }
      ] },
      { h: "Richten Schritt für Schritt", min: 10, b: [
        { p: "Richten ist Konzentrationsarbeit. Die meisten Fehler beim Richten entstehen nicht aus Unwissen, sondern durch Ablenkung und Routine." },
        { fig: "richten", cap: "Dreimal lesen und ein klar beschrifteter Dispenser verhindern viele Verwechslungen. Die Pillen passen zur Muster-Verordnung aus Etappe 2." },
        { ol: ["Ruhigen Platz wählen, Störungen vermeiden, Hände desinfizieren.", "Aktuelle Verordnung öffnen: Gibt es Änderungen seit dem letzten Richten?", "Medikament herausnehmen und mit der Verordnung vergleichen: Name oder Wirkstoff, Stärke, Form.", "Verfalldatum prüfen, bei Tropfen, Säften, Salben und Insulin auch das Anbruchdatum.", "Richtige Menge in den beschrifteten Dispenser geben, ohne die Tabletten mit blossen Händen zu berühren.", "Packung zurückstellen und dabei nochmals lesen.", "Bei einer Unterbrechung neu beginnen. Die gerichteten Medikamente kontrolliert danach eine diplomierte Pflegefachperson, Hochrisikomedikamente nach Betriebsregel doppelt."] },
        { h: "Generika: anderer Name, gleicher Wirkstoff" },
        { p: "Die Apotheke liefert oft ein anderes Präparat mit gleichem Wirkstoff, ein Generikum. Vergleiche dann Wirkstoff, Stärke und Form. Stimmen alle drei überein, gibst du es nach Betriebsregel ab. Achtung: Liegen Original und Generikum nebeneinander im Fach, droht eine doppelte Gabe des gleichen Wirkstoffs." },
        { tip: "Viele Tropfen, Säfte und angebrochene Insulinpens sind nach dem Öffnen nur wenige Wochen haltbar. Schreib das Anbruchdatum auf die Packung. Die genaue Frist steht in der Packungsbeilage." },
        { think: "Was lenkt dich beim Richten auf deiner Station am meisten ab? Welche eine Massnahme würde das verbessern?" }
      ] },
      { h: "Verabreichen und beobachten", min: 12, b: [
        { p: "Die Verabreichung ist der letzte Moment, in dem ein Fehler noch abgefangen werden kann. Hier prüfst du die Person, informierst sie und bleibst dabei, bis das Medikament eingenommen ist." },
        { list: ["Person mit zwei Merkmalen identifizieren, Allergien kennen.", "Informieren: Was ist das Medikament und wofür?", "Oral: Person sitzt aufrecht, bekommt genug Wasser. Du bleibst dabei, bis alles eingenommen ist. Medikamente nie auf dem Nachttisch liegen lassen.", "Bei Schluckstörung: Vorgaben der Logopädie beachten und vor jeder Änderung der Arzneiform Rücksprache halten.", "Pflaster: altes Pflaster entfernen, neue Stelle wählen, Datum notieren, keine Wärme wie Wärmflasche oder Heizkissen darauf.", "Sofort dokumentieren. Auch ein nicht gegebenes Medikament wird dokumentiert, mit Grund."] },
        { h: "Wenn die Person ablehnt" },
        { p: "Jede urteilsfähige Person darf ein Medikament ablehnen. Frag nach dem Grund, zum Beispiel Nebenwirkungen, Angst oder Schluckprobleme, und informiere sie über mögliche Folgen. Respektiere die Entscheidung, dokumentiere sie und melde sie der zuständigen Fachperson. Medikamente nie heimlich ins Essen mischen: Das ist nur in seltenen Ausnahmefällen nach ärztlicher Abklärung zulässig und nie deine Entscheidung." },
        { fig: "wirkung", cap: "Je schneller ein Weg wirkt, desto früher beobachtest du Wirkung und Nebenwirkungen. Beim Pflaster dauert es Stunden bis zur vollen Wirkung." },
        { h: "Was du nach der Gabe beobachtest" },
        { table: { head: ["Medikamente", "Beobachten", "Melden, wenn"], rows: [
          ["Opioide, z. B. Oxycodon, Morphin", "Schmerz, Wachheit, Atmung, Stuhlgang, Übelkeit", "sehr schläfrig, Atmung langsam oder flach, seit mehreren Tagen kein Stuhlgang"],
          ["Blutverdünner, z. B. Enoxaparin, Rivaroxaban", "Blutungszeichen: Hämatome, Zahnfleisch, Nase, Urin, Stuhl", "Blut im Urin, schwarzer Stuhl, grosse Hämatome, Sturz mit Kopfanprall"],
          ["Blutdrucksenker, Diuretika", "Blutdruck, Puls, Schwindel, Ausscheidung, Gewicht", "Schwindel beim Aufstehen, tiefer Blutdruck, starke Gewichtsveränderung"],
          ["Insulin, orale Antidiabetika", "Blutzucker, Zeichen der Unterzuckerung, Essmenge", "tiefer Blutzucker, Person isst kaum oder erbricht"],
          ["Schlaf- und Beruhigungsmittel", "Wachheit, Gangbild, Orientierung", "Sturz, neue Verwirrtheit, starke Schläfrigkeit am Tag"],
          ["Paracetamol", "Schmerz, Gesamtmenge in 24 Stunden", "Maximaldosis erreicht, auch durch Kombipräparate"] ] } },
        { think: "Wähle eine Person, die du gut kennst. Welche ihrer Medikamente beobachtest du nach der Gabe besonders, und worauf genau achtest du?" }
      ] },
      { h: "Dosierungen sicher berechnen", min: 8, b: [
        { p: "Als FaGe rechnest du meist einfache Mengen: wie viele Milliliter, Tropfen oder Tabletten einer verordneten Dosis entsprechen. Rechne schriftlich, achte auf gleiche Einheiten und mach immer die Probe." },
        { fig: "rechnen", cap: "Die Formel funktioniert für Säfte, Tropfen und Injektionslösungen. Die Einheiten müssen zusammenpassen, also mg mit mg." },
        { calc: [
          { q: "Verordnet ist Paracetamol 500 mg. Der Sirup enthält 40 mg pro ml. Wie viele ml gibst du?", a: "500 mg ÷ 40 mg/ml = 12.5 ml. Probe: 12.5 × 40 = 500 mg. Abmessen mit der Oral-Dosierspritze." },
          { q: "Metamizol-Tropfen enthalten 500 mg pro ml, laut Packungsbeilage entspricht 1 ml 20 Tropfen. Verordnet sind 250 mg. Wie viele Tropfen?", a: "250 mg ÷ 500 mg/ml = 0.5 ml. 0.5 ml × 20 Tropfen = 10 Tropfen. Die Tropfenzahl pro ml ist je nach Präparat verschieden: immer die Packungsbeilage prüfen." },
          { q: "Verordnet ist Bisoprolol 2.5 mg. Vorhanden sind Tabletten zu 5 mg mit Bruchrille. Was gibst du?", a: "Eine halbe Tablette. Vorher prüfen, ob die Tablette teilbar ist, und mit einem Tablettenteiler teilen. Die zweite Hälfte nach Betriebsregel aufbewahren oder entsorgen." },
          { q: "Verordnet sind 8 IE Insulin mit dem Pen. Was stellst du ein und was machst du vorher?", a: "Vorher die Funktion prüfen: 2 IE einstellen und nach oben gerichtet abgeben, bis ein Tropfen erscheint. Dann 8 IE einstellen. Insulin ist ein Hochrisikomedikament: Die Kontrolle macht eine diplomierte Pflegefachperson nach Betriebsregel." } ] },
        { tip: "Ergibt deine Rechnung 10 Tabletten, 0.05 ml oder 80 ml Sirup, stimmt etwas nicht. Unplausible Ergebnisse nie abgeben: nachrechnen lassen und nachfragen." }
      ] },
      { h: "Wenn ein Fehler passiert", min: 7, b: [
        { p: "Fehler passieren auch erfahrenen Fachpersonen. Entscheidend ist, wie du reagierst. Das Schweizer-Käse-Modell zeigt: Ein Fehler erreicht die Person erst, wenn mehrere Sicherheitsstufen gleichzeitig Lücken haben. Jeder Sicherheitsschritt, den du sorgfältig machst, schliesst eine Lücke." },
        { fig: "kaese", cap: "Jede Schicht hat Lücken. Sicherheit entsteht, wenn mehrere Schichten zuverlässig prüfen." },
        { ol: ["Person sichern und beobachten: Vitalzeichen, Bewusstsein, Befinden.", "Sofort die zuständige Fachperson und die Ärzteschaft informieren: welches Medikament, welche Dosis, wann.", "Anweisungen umsetzen und die Person engmaschig beobachten.", "Sachlich und vollständig dokumentieren.", "Nach Betriebsregel eine CIRS-Meldung erfassen.", "Im Team nachbesprechen: Was hat dazu geführt, was ändern wir?"] },
        { p: "CIRS steht für Critical Incident Reporting System. Die Meldung ist anonym oder vertraulich und dient dem Lernen, nicht der Bestrafung. Auch Beinahe-Fehler, die rechtzeitig bemerkt wurden, sind wertvolle Meldungen, denn sie zeigen Lücken, bevor jemand zu Schaden kommt." },
        { think: "Hast du schon einen Beinahe-Fehler erlebt oder beobachtet? Welche Sicherheitsstufe hat ihn abgefangen? Notiere die Situation ohne Namen." }
      ] },
      { h: "Fallarbeit", min: 10, b: [
        { p: "Bearbeite jeden Fall zuerst selbst, am besten schriftlich. Öffne erst dann den Lösungsvorschlag und vergleiche." },
        { cases: [
          { t: "Reserve gegen Schmerzen", s: "Herr B., 78 Jahre, ist nach einer Hüftprothese bei euch. Verordnet sind Oxycodon ret. 10 mg 1-0-1-0. Reserve: Oxycodon 5 mg p.o. bei Schmerz ab NRS 4, Mindestabstand 4 Stunden, höchstens 4 Dosen in 24 Stunden. Um 14 Uhr gibt Herr B. Schmerz 7 von 10 an. Die letzte Reserve bekam er um 11.30 Uhr.", q: "Darfst du jetzt die Reserve geben? Was tust du?", a: ["Nein. Der Mindestabstand von 4 Stunden ist erst um 15.30 Uhr erreicht.", "Schmerz genauer erfassen: Ort, Art, neu oder bekannt, Wunde, Lagerung.", "Nichtmedikamentöse Massnahmen anbieten, z. B. Positionierung oder Kälte nach Verordnung.", "Die zuständige Fachperson informieren: Der Schmerz ist trotz Reserve hoch, die Therapie muss vielleicht angepasst werden.", "Bei Opioiden Wachheit, Atmung und Stuhlgang beobachten. Alles dokumentieren."] },
          { t: "Schluckstörung", s: "Frau K., 71 Jahre, hat nach einem Schlaganfall eine Schluckstörung und erhält pürierte Kost. Verordnet ist Pantoprazol 40 mg, eine magensaftresistente Tablette. Sie kann die Tablette nicht schlucken. Eine Kollegin sagt: «Mörser sie halt und gib sie ins Apfelmus.»", q: "Wie reagierst du?", a: ["Nicht mörsern: Ohne die magensaftresistente Schicht wird der Wirkstoff von der Magensäure zerstört.", "Rücksprache mit der zuständigen Fachperson und der Ärzteschaft, Pharmazie nach einer anderen Darreichungsform fragen.", "Logopädie einbeziehen: Wie kann Frau K. Medikamente sicher einnehmen?", "Die Kollegin freundlich auf die Regel hinweisen.", "Dokumentieren, warum das Medikament nicht wie verordnet gegeben wurde."] },
          { t: "Anderer Name im Fach", s: "Beim Richten für Herrn S. findest du statt «Torem 10 mg» eine Packung «Torasemid Sandoz 10 mg» im Fach. Auf der Verordnung steht Torem.", q: "Darfst du das Medikament richten? Worauf achtest du?", a: ["Torasemid Sandoz ist ein Generikum: gleicher Wirkstoff Torasemid, gleiche Stärke, gleiche Form.", "Stimmen Wirkstoff, Stärke und Form überein, richtest du es nach Betriebsregel.", "Prüfen, ob noch eine Packung Torem im Fach liegt: Sonst droht eine doppelte Gabe.", "Bei jeder Abweichung, z. B. andere Stärke oder retard statt normal, nachfragen."] },
          { t: "Verwechslung", s: "Nach der Abendrunde merkst du, dass du Frau L. die Abendmedikamente von Frau M. aus dem Nachbarbett gegeben hast.", q: "Was tust du, und in welcher Reihenfolge?", a: ["Ruhe bewahren und Frau L. beobachten: Vitalzeichen, Bewusstsein, Befinden.", "Sofort die zuständige Fachperson und die Ärzteschaft informieren: welche Medikamente, welche Dosis, wann.", "Anweisungen umsetzen. Frau M. erhält ihre Medikamente nach Rücksprache.", "Ehrlich und sachlich dokumentieren, CIRS-Meldung erfassen. Wie die Person informiert wird, regelt der Betrieb.", "Nachbesprechen: Die Identifikation mit zwei Merkmalen hätte die Verwechslung verhindert."] }
        ] }
      ] }
    ],
    quiz: [
      ["Auf der Verordnung steht «1-0-1-0». Was bedeutet das?", ["Morgens und abends je eine Einheit", "Einmal täglich 10 mg am Morgen", "Alle 10 Stunden eine Einheit, auch nachts"], 0, "Die Stellen stehen für Morgen, Mittag, Abend und Nacht."],
      ["Was fehlt bei der Reserve «Paracetamol 1 g p.o. bei Bedarf»?", ["Der Name des Herstellers, die Packungsgrösse und die Charge", "Indikation, Mindestabstand und Tageshöchstdosis", "Die Farbe und Form der Tablette"], 1, "Ohne diese Angaben weisst du nicht, wann und wie oft du geben darfst."],
      ["Eine Verordnung lautet «Insulin 4U». Was ist das Risiko?", ["Keines, U ist eine gängige und sichere Abkürzung für Einheiten", "Das U kann als Null gelesen werden, dann wären es 40 Einheiten", "Das Insulin wirkt langsamer, weil U für «ultralang» steht"], 1, "Richtig ist IE oder Einheiten. Unklare Verordnungen immer klären."],
      ["Wann vergleichst du beim Richten die Packung mit der Verordnung?", ["Nur einmal beim Herausnehmen der Packung aus dem Schrank", "Beim Herausnehmen, Richten und Zurückstellen", "Erst direkt bei der Abgabe am Bett"], 1, "Dreimal lesen fängt Verwechslungen ab."],
      ["Welche Tablette darfst du nicht mörsern?", ["Eine Tablette mit dem Zusatz «retard»", "Eine Schmelztablette für unter die Zunge", "Jede Tablette mit einer Bruchrille"], 0, "Retardformen geben den Wirkstoff über Stunden ab. Gemörsert wird alles auf einmal frei."],
      ["Wann gibst du einen Magenschutz wie Pantoprazol?", ["Zum Abendessen, damit es über Nacht wirkt", "Nüchtern, etwa 30 Minuten vor dem Frühstück", "Nur wenn die Person Magenschmerzen hat"], 1, "Pantoprazol wirkt am besten, wenn es vor der ersten Mahlzeit eingenommen wird."],
      ["Eine Person hat ein Fentanylpflaster. Was ist richtig?", ["Bei zu starker Wirkung das Pflaster in der Mitte halbieren und neu kleben", "Altes Pflaster entfernen, neue Stelle wählen, keine Wärme darauf", "Das neue Pflaster direkt auf das alte Pflaster kleben"], 1, "Wärme erhöht die Aufnahme, Pflaster nie zerschneiden."],
      ["Eine urteilsfähige Person lehnt ihre Tablette ab. Was tust du?", ["Die Tablette unbemerkt ins Essen mischen, es ist zu ihrem Besten", "Grund erfragen, informieren, Entscheidung respektieren, dokumentieren und melden", "Die Tablette auf dem Nachttisch liegen lassen und später nachfragen"], 1, "Die Person entscheidet selbst. Die Fachperson muss davon wissen."],
      ["Womit misst du 12.5 ml Sirup ab?", ["Mit einer Oral-Dosierspritze", "Mit einem gewöhnlichen Esslöffel aus der Küche", "Mit einer Injektionsspritze ohne Nadel"], 0, "Oral-Dosierspritzen verhindern Verwechslungen mit Injektionen und sind genau."],
      ["Du bemerkst einen Medikationsfehler. Was ist der erste Schritt?", ["Zuerst die CIRS-Meldung vollständig ausfüllen", "Person beobachten und sofort die zuständige Fachperson informieren", "Abwarten und schauen, ob überhaupt etwas passiert"], 1, "Die Sicherheit der Person kommt zuerst, die Meldung danach."],
      ["Wer kontrolliert die Medikamente, die du als FaGe gerichtet hast?", ["Niemand, du bist allein verantwortlich", "Eine diplomierte Pflegefachperson", "Eine andere FaGe"], 1, "Die Kontrolle ist nach Bildungsverordnung Aufgabe der diplomierten Pflegefachperson."],
      ["Was bedeutet die Abkürzung «s.c.»?", ["Sublingual, unter die Zunge zergehen lassen", "Subkutan, ins Unterhautfettgewebe", "Als Zäpfchen, rektal verabreicht"], 1, "Subkutane Injektionen gehen ins Unterhautfettgewebe, die Stelle wird gewechselt."],
      ["Verordnet sind 250 mg Metamizol. Die Tropfen enthalten 500 mg pro ml, 1 ml entspricht 20 Tropfen. Wie viele Tropfen gibst du?", ["5 Tropfen", "10 Tropfen", "20 Tropfen"], 1, "250 mg ÷ 500 mg/ml = 0.5 ml, das sind 10 Tropfen."],
      ["Die Apotheke liefert statt des Originals ein Generikum. Was vergleichst du?", ["Nur den Preis und die Krankenkasse", "Wirkstoff, Stärke und Form", "Nur die Farbe der Packung und der Tablette"], 1, "Stimmen alle drei überein, gibst du es nach Betriebsregel ab. Achte auf doppelte Gabe."],
      ["Worauf achtest du nach der Gabe eines Blutverdünners besonders?", ["Auf Blutungszeichen wie Hämatome, Blut im Urin oder schwarzen Stuhl", "Auf die Körpertemperatur und mögliches Fieber", "Auf den Appetit und die Trinkmenge"], 0, "Blutungen sind die wichtigste Nebenwirkung von Antikoagulanzien."]
    ],
    pass: 12, time: 15,
    notes: ["Wo im Medikationsprozess fühlst du dich sicher, wo unsicher?", "Welche Situation aus deinem Alltag passt zu einem der Fälle? Beschreibe sie ohne Namen.", "Was nimmst du dir für deinen nächsten Dienst konkret vor?"],
    praesenz: ["Besprich mit deiner Berufsbildnerin, deinem Berufsbildner oder einer Fachperson eine Situation, in der du beim Richten oder Verabreichen unsicher warst.", "Kläre auf deiner Station: Welche Medikamente brauchen eine Doppelkontrolle, und wer kontrolliert deine gerichteten Medikamente? Wo findest du die Teilbarkeitsliste?", "Setze dir eines deiner Ziele aus der Reflexion für die nächsten Dienste und überprüfe es danach."],
    src: "Stiftung Patientensicherheit Schweiz, Medikationssicherheit; Swissmedic, Arzneimittelinformation; Betäubungsmittelgesetz BetmG; Bildungsplan Fachfrau, Fachmann Gesundheit EFZ"
  }
};

const deepAll = () => { try { return JSON.parse(localStorage.getItem("pp-deep") || "{}"); } catch (e) { return {}; } };
const deepGet = id => Object.assign({ steps: {}, notes: {}, score: null, doneAt: null }, deepAll()[id] || {});
const deepPut = (id, v) => { const d = deepAll(); d[id] = v; try { localStorage.setItem("pp-deep", JSON.stringify(d)); } catch (e) {} };
const deepShown = (n, force) => !!DEEP[n.id] && (force || state.level === "Alle" || state.level === DEEP[n.id].level);
const tblHtml = t => `<div class="tbl"><table><thead><tr>${t.head.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((x, k) => `<td data-label="${esc(t.head[k])}">${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

function deepBlock(b) {
  if (b.h) return `<h4>${esc(b.h)}</h4>`;
  if (b.fig) return `<figure class="fig"><div class="fig-scroll">${FIG[b.fig]()}</div>${b.cap ? `<figcaption>${esc(b.cap)}</figcaption>` : ""}</figure>`;
  if (b.table) return tblHtml(b.table);
  if (b.ol) return `<ol class="dp-ol">${b.ol.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
  if (b.warn) return `<div class="dp-warn"><b>${esc(b.warn)}</b>${b.p ? `<p>${esc(b.p)}</p>` : ""}${b.list ? `<ul>${b.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`;
  if (b.list) return `<ul>${b.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  if (b.tip) return `<div class="dp-tip"><b>Gut zu wissen</b><p>${esc(b.tip)}</p></div>`;
  if (b.think) return `<div class="dp-think"><b>Denkpause</b><p>${esc(b.think)}</p></div>`;
  if (b.comp) return `<div class="comp multi"><div class="role FaGe"><b>Das machst du als FaGe</b><ul class="do">${b.comp.do.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div class="role dp-no"><b>Das ist nicht deine Aufgabe</b><ul class="no">${b.comp.no.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>`;
  if (b.calc) return `<div class="dp-calc">${b.calc.map((c, i) => `<div class="dp-case"><h5>Aufgabe ${i + 1}</h5><p>${esc(c.q)}</p><details><summary>Lösung anzeigen</summary><p>${esc(c.a)}</p></details></div>`).join("")}</div>`;
  if (b.cases) return b.cases.map((c, i) => `<div class="dp-case"><h5>Fall ${i + 1}: ${esc(c.t)}</h5><p>${esc(c.s)}</p><p class="dp-task"><b>Deine Aufgabe:</b> ${esc(c.q)}</p><details><summary>Lösungsvorschlag anzeigen</summary><ul>${c.a.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details></div>`).join("");
  if (b.p) return `<p>${esc(b.p)}</p>`;
  return "";
}

function deepHtml(n) {
  const D = DEEP[n.id], st = deepGet(n.id), cnt = D.steps.filter((_, i) => st.steps[i]).length;
  return `<div class="panel deep" id="s-vertiefung">
    <h2><i>${ui("star")}</i>Vertiefung <span class="lv ${D.level}">${LEVEL_LABEL[D.level]}</span></h2>
    <div class="dp-intro">
      <h3>${esc(D.title)}</h3>
      <p>${esc(D.intro)}</p>
      <div class="dp-goals"><b>Lernziele</b><ul>${D.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ul></div>
      <p class="dp-how">${esc(D.how)}</p>
      <div class="dp-prog"><div class="bar"><i id="dp-bar" style="transform:scaleX(${cnt / D.steps.length})"></i></div><small id="dp-progtxt">${cnt} von ${D.steps.length} Etappen bearbeitet</small></div>
    </div>
    <div class="dp-steps">${D.steps.map((s, i) => `<details class="dp-step${st.steps[i] ? " done" : ""}" data-i="${i}"${i === 0 && !cnt ? " open" : ""}>
      <summary><span class="dp-n">${st.steps[i] ? "✓" : i + 1}</span><span class="dp-t">${esc(s.h)}<small>Etappe ${i + 1} · ${s.min} Min.</small></span><span class="dp-chev" aria-hidden="true">▾</span></summary>
      <div class="dp-body">${s.b.map(deepBlock).join("")}
        <label class="dp-check"><input type="checkbox" data-step="${i}"${st.steps[i] ? " checked" : ""}> Etappe ${i + 1} bearbeitet</label></div></details>`).join("")}</div>
    <h3 class="dp-h">Reflexion</h3>
    <div class="dp-notes">${D.notes.map((q, i) => `<label><span>${i + 1}. ${esc(q)}</span><textarea data-note="${i}" rows="3" placeholder="Deine Notizen, ohne Namen und Patientendaten">${esc(st.notes[i] || "")}</textarea></label>`).join("")}</div>
    <p class="note">Deine Notizen bleiben nur in diesem Browser auf diesem Gerät gespeichert. Sie erscheinen auch im PDF-Lernnachweis.</p>
    <div class="dp-actions"><button class="dp-btn ghost" id="dp-copy">Notizen kopieren</button><span id="dp-msg" role="status"></span></div>
    <div class="dp-auftrag"><b>Auftrag für die Praxis</b><ul>${D.praesenz.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <h3 class="dp-h" id="dp-quiz-h">Abschlussquiz</h3>
    <div id="dp-quizbox"></div>
    <p class="src">Grundlagen: ${esc(D.src)}</p>
  </div>`;
}

const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
let dpRun = null;
function dpStop() { if (dpRun) { clearInterval(dpRun.iv); document.removeEventListener("visibilitychange", dpRun.vis); dpRun = null; } document.body.classList.remove("dp-exam"); const o = $("#dp-exam"); if (o) o.remove(); }

function dpStartCard(n, msg) {
  const D = DEEP[n.id], st = deepGet(n.id), P = st.passed, box = $("#dp-quizbox"); if (!box) return;
  box.innerHTML = `${msg ? `<div class="dp-alert">${esc(msg)}</div>` : ""}
    <div class="dp-start">
      <div class="dp-rules">
        <div><b>${D.quiz.length}</b><span>Fragen</span></div>
        <div><b>${D.time}</b><span>Minuten</span></div>
        <div><b>${D.pass}</b><span>richtig zum Bestehen</span></div>
      </div>
      <ul class="dp-rulelist">
        <li>Der Quiz lässt sich erst starten, wenn alle Etappen abgehakt sind.</li>
        <li>Während des Quiz ist der Lerninhalt ausgeblendet.</li>
        <li>Läuft die Zeit ab, wird der Quiz zurückgesetzt und du beginnst von vorne.</li>
        <li>Verlässt du die Seite oder wechselst du die App, wird der Quiz ebenfalls zurückgesetzt.</li>
        <li>Nach dem Bestehen kannst du deinen Lernnachweis als PDF herunterladen und ausdrucken.</li>
      </ul>
      <label class="dp-name"><span>Dein Name für den Lernnachweis</span><input id="dp-name" type="text" autocomplete="name" maxlength="60" placeholder="Vorname Nachname" value="${esc(st.name || "")}"></label>
      <button class="dp-btn big" id="dp-go">${P ? "Quiz nochmals starten" : "Quiz starten"}</button>
      <p class="dp-gate" id="dp-gate"></p>
    </div>
    <div class="dp-cert${P ? " ok" : ""}">
      <div><b>Lernnachweis als PDF</b><small>${P ? `Bestanden am ${esc(P.date)} mit ${P.score} von ${P.total} Punkten.` : "Wird aktiv, sobald du das Abschlussquiz bestanden hast."}</small></div>
      <button class="dp-btn" id="dp-pdf"${P ? "" : " disabled"}>PDF herunterladen</button>
    </div>`;
  $("#dp-name").addEventListener("input", e => { const s = deepGet(n.id); s.name = e.target.value; deepPut(n.id, s); });
  $("#dp-go").addEventListener("click", () => { if (dpReady(n)) dpExam(n); });
  dpGate(n);
  $("#dp-pdf").addEventListener("click", () => { const s = deepGet(n.id); if (s.passed) dpPdf(n, s); });
}

function dpReady(n) { const D = DEEP[n.id], st = deepGet(n.id); return D.steps.every((_, i) => st.steps[i]); }
function dpGate(n) {
  const D = DEEP[n.id], st = deepGet(n.id), b = $("#dp-go"), g = $("#dp-gate"); if (!b) return;
  const open = D.steps.map((_, i) => i + 1).filter(i => !st.steps[i - 1]);
  b.disabled = open.length > 0;
  g.textContent = open.length ? `Der Quiz wird aktiv, sobald du alle Etappen abgehakt hast. Noch offen: Etappe ${open.join(", ")}.` : "";
  g.style.display = open.length ? "" : "none";
}
function dpExam(n) {
  const D = DEEP[n.id];
  const qs = D.quiz.map(([q, o, a, e]) => { const ord = o.map((_, i) => i).sort(() => Math.random() - .5); return { q, e, o: ord.map(i => o[i]), a: ord.indexOf(a), pick: null }; }).sort(() => Math.random() - .5);
  const total = D.time * 60, t0 = Date.now();
  dpStop();
  const ov = document.createElement("div"); ov.id = "dp-exam"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Abschlussquiz");
  ov.innerHTML = `<div class="dx-top"><div class="dx-in"><div><b>Abschlussquiz</b><small id="dx-count">0 von ${qs.length} beantwortet</small></div><div class="dx-time" id="dx-time">${fmtTime(total)}</div></div><div class="dx-bar"><i id="dx-bar"></i></div></div>
    <div class="dx-body">${qs.map((q, qi) => `<div class="q" id="dxq${qi}"><p><small>Frage ${qi + 1} von ${qs.length}</small>${esc(q.q)}</p>
      <div class="opts">${q.o.map((o, j) => `<button data-q="${qi}" data-o="${j}" aria-pressed="false"><span class="k">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`).join("")}</div></div>`).join("")}
      <div class="dx-end"><p id="dx-left"></p><button class="dp-btn big" id="dx-submit">Quiz abgeben</button><button class="dp-btn ghost" id="dx-cancel">Abbrechen</button></div></div>`;
  document.body.appendChild(ov); document.body.classList.add("dp-exam"); window.scrollTo(0, 0); ov.scrollTop = 0;
  const upd = () => { const a = qs.filter(q => q.pick !== null).length; $("#dx-count").textContent = `${a} von ${qs.length} beantwortet`; $("#dx-left").textContent = a < qs.length ? `Noch ${qs.length - a} Frage${qs.length - a > 1 ? "n" : ""} offen. Offene Fragen zählen als falsch.` : "Alle Fragen beantwortet."; };
  upd();
  ov.querySelectorAll(".opts button").forEach(b => b.addEventListener("click", () => {
    const q = qs[+b.dataset.q]; q.pick = +b.dataset.o;
    b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); upd();
  }));
  const back = msg => { dpStop(); route(); setTimeout(() => { const h = $("#dp-quiz-h"); if (h) h.scrollIntoView(); if (msg) dpStartCard(n, msg); }, 40); };
  const tick = () => {
    const left = total - Math.floor((Date.now() - t0) / 1000);
    if (left <= 0) return back(`Die Zeit von ${D.time} Minuten ist abgelaufen. Der Quiz wurde zurückgesetzt. Du kannst ihn jederzeit neu starten.`);
    $("#dx-time").textContent = fmtTime(left); $("#dx-time").classList.toggle("low", left <= 120);
    $("#dx-bar").style.transform = "scaleX(" + (left / total) + ")";
  };
  const vis = () => { if (document.hidden) back("Du hast die Seite während des Quiz verlassen. Der Quiz wurde zurückgesetzt."); };
  dpRun = { iv: setInterval(tick, 1000), vis }; document.addEventListener("visibilitychange", vis);
  $("#dx-cancel").addEventListener("click", () => back("Quiz abgebrochen. Du kannst ihn jederzeit neu starten."));
  $("#dx-submit").addEventListener("click", () => {
    const open = qs.filter(q => q.pick === null).length;
    if (open && !confirmOpen(open)) return;
    const used = Math.min(total, Math.round((Date.now() - t0) / 1000)), score = qs.filter(q => q.pick === q.a).length;
    dpStop(); route();
    setTimeout(() => dpResult(n, qs, score, used), 40);
  });
  function confirmOpen(k) { const b = $("#dx-submit"); if (b.dataset.sure) return true; b.dataset.sure = 1; b.textContent = `Trotzdem abgeben (${k} offen)`; return false; }
}

function dpResult(n, qs, score, used) {
  const D = DEEP[n.id], pass = score >= D.pass, st = deepGet(n.id);
  if (pass) {
    const d = new Date();
    st.passed = { score, total: qs.length, used, date: d.toLocaleDateString("de-CH"), time: d.toLocaleTimeString("de-CH", { hour: "2-digit", minute: "2-digit" }),
      items: qs.map(q => ({ q: q.q, given: q.pick === null ? "" : q.o[q.pick], right: q.o[q.a], ok: q.pick === q.a })) };
    deepPut(n.id, st);
  }
  dpStartCard(n);
  const box = $("#dp-quizbox");
  const res = document.createElement("div"); res.className = "dp-result " + (pass ? "good" : "try");
  res.innerHTML = pass
    ? `<b>Bestanden: ${score} von ${qs.length} richtig</b><p>Bearbeitungszeit ${fmtTime(used)} Minuten. Dein Lernnachweis ist bereit: Lade ihn unten als PDF herunter und drucke ihn aus.</p>
       <details><summary>Auswertung anzeigen</summary><ol>${qs.map(q => `<li class="${q.pick === q.a ? "r" : "w"}"><b>${esc(q.q)}</b><span>${q.pick === q.a ? "✓ " + esc(q.o[q.a]) : `✕ ${q.pick === null ? "keine Antwort" : esc(q.o[q.pick])}<br>Richtig: ${esc(q.o[q.a])}`}</span><small>${esc(q.e)}</small></li>`).join("")}</ol></details>`
    : `<b>Nicht bestanden: ${score} von ${qs.length} richtig</b><p>Zum Bestehen brauchst du ${D.pass} richtige Antworten. Lies die Etappen nochmals in Ruhe durch und starte den Quiz dann neu. Die Fragen kommen in neuer Reihenfolge.</p>`;
  box.prepend(res);
  $("#dp-quiz-h").scrollIntoView();
}

// Minimaler PDF-Generator (A4, Helvetica, WinAnsi)
const HW = (() => { const w = {}; const s = " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
  const v = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  [...s].forEach((c, i) => w[c] = v[i]); return w; })();
const pdfBase = c => c.normalize("NFD")[0];
const pdfW = (t, size, bold) => [...t].reduce((a, c) => a + (HW[c] || HW[pdfBase(c)] || 556), 0) * size / 1000 * (bold ? 1.06 : 1);
const pdfEnc = t => [...t].map(c => { const m = { "’": 146, "‘": 145, "“": 147, "”": 148, "…": 133, "•": 149, "€": 128, "–": 150 }; let k = m[c] || c.charCodeAt(0); if (k > 255) k = 63; const ch = String.fromCharCode(k); return ch === "(" || ch === ")" || ch === "\\" ? "\\" + ch : ch; }).join("");
function pdfWrap(t, size, bold, max) { const out = []; String(t).split("\n").forEach(par => { let line = ""; par.split(" ").forEach(w => { const tr = line ? line + " " + w : w; if (pdfW(tr, size, bold) > max && line) { out.push(line); line = w; } else line = tr; }); out.push(line); }); return out; }

function dpPdf(n, st) {
  const D = DEEP[n.id], P = st.passed, W = 595.28, H = 841.89, M = 56, CW = W - 2 * M;
  const pages = []; let ops = [], y = 0;
  const col = c => { const h = c.replace("#", ""); return [0, 2, 4].map(i => (parseInt(h.substr(i, 2), 16) / 255).toFixed(3)).join(" "); };
  const txt = (x, yy, t, size, bold, c = "#17283b") => ops.push(`BT ${col(c)} rg /${bold ? "F2" : "F1"} ${size} Tf ${x.toFixed(1)} ${(H - yy).toFixed(1)} Td (${pdfEnc(t)}) Tj ET`);
  const rect = (x, yy, w, h, c) => ops.push(`${col(c)} rg ${x.toFixed(1)} ${(H - yy - h).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
  const line = (x1, y1, x2, y2, c = "#c9d4e0", lw = 0.8) => ops.push(`${col(c)} RG ${lw} w ${x1.toFixed(1)} ${(H - y1).toFixed(1)} m ${x2.toFixed(1)} ${(H - y2).toFixed(1)} l S`);
  const newPage = () => { if (ops.length) pages.push(ops); ops = []; y = M; rect(0, 0, W, 6, "#1971c2"); };
  const need = h => { if (y + h > H - 60) newPage(); };
  const para = (t, size = 10, bold = false, c, indent = 0, lh = 1.4) => pdfWrap(t, size, bold, CW - indent).forEach(l => { need(size * lh); y += size * lh; txt(M + indent, y, l, size, bold, c); });
  newPage();
  txt(M, y + 10, "Pflegepedia", 12, true, "#1d3f66"); txt(W - M - pdfW("Lernnachweis Vertiefung", 10, false), y + 10, "Lernnachweis Vertiefung", 10, false, "#5b6878");
  y += 24; line(M, y, W - M, y);
  y += 8; para(D.title, 17, true, "#1d3f66", 0, 1.3);
  para(`Vertiefung für ${LEVEL_DESC[D.level]}`, 10, false, "#5b6878");
  y += 14;
  const rows = [["Name", st.name || ""], ["Datum und Uhrzeit", `${P.date}, ${P.time} Uhr`], ["Ergebnis", `${P.score} von ${P.total} richtig (${Math.round(P.score / P.total * 100)} %), bestanden`], ["Bestehensgrenze", `${D.pass} von ${P.total}`], ["Bearbeitungszeit", `${fmtTime(P.used)} Minuten (Zeitlimit ${D.time} Minuten)`]];
  rect(M, y, CW, rows.length * 24 + 8, "#eef3f8");
  rows.forEach(([k, v], i) => { const yy = y + 22 + i * 24; txt(M + 12, yy, k, 10, true, "#5b6878"); if (v) txt(M + 150, yy, v, 10.5, k === "Ergebnis", k === "Ergebnis" ? "#1e7f4a" : "#17283b"); else line(M + 150, yy + 2, W - M - 16, yy + 2, "#7a8796"); });
  y += rows.length * 24 + 26;
  para("Fragen und Antworten", 13, true, "#1d3f66"); y += 4;
  P.items.forEach((it, i) => {
    need(56); y += 8;
    pdfWrap(`${i + 1}. ${it.q}`, 10, true, CW).forEach(l => { need(14); y += 14; txt(M, y, l, 10, true); });
    para(`${it.ok ? "Richtig" : "Falsch"}: ${it.given || "keine Antwort"}`, 9.5, false, it.ok ? "#1e7f4a" : "#b23b2c", 14, 1.35);
    if (!it.ok) para(`Richtige Antwort: ${it.right}`, 9.5, false, "#17283b", 14, 1.35);
  });
  const notes = D.notes.map((q, i) => [q, st.notes[i] || ""]);
  need(80); y += 22; para("Reflexion", 13, true, "#1d3f66"); y += 2;
  notes.forEach(([q, a]) => { need(60); y += 8; para(q, 10, true); if (a.trim()) para(a, 10, false, "#17283b", 0, 1.4); else for (let k = 0; k < 3; k++) { y += 20; line(M, y, W - M, y, "#9aa8b6"); } });
  need(120); y += 50;
  const half = (CW - 30) / 2;
  line(M, y, M + half, y, "#17283b"); line(M + half + 30, y, W - M, y, "#17283b");
  txt(M, y + 14, "Datum, Unterschrift Lernende Person", 9, false, "#5b6878"); txt(M + half + 30, y + 14, "Datum, Unterschrift Berufsbildung", 9, false, "#5b6878");
  pages.push(ops);
  const N = pages.length;
  pages.forEach((p, i) => { const f = `pflegepedia.ch · Seite ${i + 1} von ${N}`; ops = p; txt(W / 2 - pdfW(f, 8.5) / 2, H - 30, f, 8.5, false, "#7a8796"); });
  const objs = ["<< /Type /Catalog /Pages 2 0 R >>", "", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"];
  const kids = [];
  pages.forEach(p => { const s = p.join("\n"); objs.push(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`); objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${objs.length} 0 R >>`); kids.push(`${objs.length} 0 R`); });
  objs[1] = `<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${N} >>`;
  let out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"; const off = [];
  objs.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xr = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${off.map(o => String(o).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info << /Title (${pdfEnc("Lernnachweis " + D.title)}) /Producer (Pflegepedia) >> >>\nstartxref\n${xr}\n%%EOF`;
  const bytes = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const a = document.createElement("a"); a.href = url; a.download = `Lernnachweis_Vertiefung_${n.id}_${(st.name || "").trim().replace(/[^A-Za-zÀ-ÿ0-9]+/g, "_") || "Pflegepedia"}.pdf`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 20000);
}

function bindDeep(n) {
  const D = DEEP[n.id]; if (!$("#s-vertiefung")) return;
  document.querySelectorAll(".dp-check input").forEach(c => c.addEventListener("change", () => {
    const st = deepGet(n.id), i = +c.dataset.step; st.steps[i] = c.checked; deepPut(n.id, st);
    const d = c.closest(".dp-step"); d.classList.toggle("done", c.checked); d.querySelector(".dp-n").textContent = c.checked ? "✓" : i + 1;
    const cnt = D.steps.filter((_, k) => st.steps[k]).length;
    $("#dp-bar").style.transform = "scaleX(" + (cnt / D.steps.length) + ")"; $("#dp-progtxt").textContent = `${cnt} von ${D.steps.length} Etappen bearbeitet`;
    dpGate(n);
    if (c.checked) { d.open = false; const nx = d.nextElementSibling; if (nx && nx.classList.contains("dp-step") && !nx.classList.contains("done")) { nx.open = true; setTimeout(() => nx.scrollIntoView({ behavior: "smooth", block: "start" }), 60); } }
  }));
  document.querySelectorAll(".dp-notes textarea").forEach(t => t.addEventListener("input", () => { const st = deepGet(n.id); st.notes[t.dataset.note] = t.value; deepPut(n.id, st); }));
  $("#dp-copy").addEventListener("click", () => {
    const st = deepGet(n.id), txt = D.title + "\n\n" + D.notes.map((q, i) => `${i + 1}. ${q}\n${st.notes[i] || ""}`).join("\n\n");
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => $("#dp-msg").textContent = "Notizen kopiert.", () => $("#dp-msg").textContent = "Kopieren nicht möglich.");
  });
  dpStartCard(n);
}

Object.assign(FIG, {
  blsablauf: () => {
    const steps = [["Reagiert nicht?", "ansprechen, berühren"], ["Hilfe rufen", "Notfallalarm / 144, AED holen"], ["Atmung prüfen", "max. 10 Sekunden"], ["Atmet nicht normal", "Schnappatmung zählt nicht"], ["30 : 2", "100 bis 120/min, 5 bis 6 cm"], ["AED anschliessen", "Anweisungen folgen"]];
    let s = "";
    steps.forEach(([a, b], i) => {
      const r = i < 3 ? 0 : 1, k = r ? 5 - i : i, x = 30 + k * 230, y = 30 + r * 130;
      const hot = i >= 4;
      s += `<rect x="${x}" y="${y}" width="200" height="84" rx="14" fill="${hot ? "#fcebe8" : SF}" stroke="${hot ? RD : NV}" stroke-width="2.5"/>`;
      s += NUM(x + 26, y + 30, i + 1, hot ? RD : NV) + T(x + 48, y + 35, a, { a: "start", s: 15, w: 800, f: FD, c: hot ? RD : NV }) + T(x + 48, y + 58, b, { a: "start", s: 12, c: "#5b6878" });
    });
    s += `<path d="M232 72h26M462 72h26" stroke="${NV}" stroke-width="2.5" marker-end="url(#ba)"/>`;
    s += `<path d="M590 114v46" stroke="${NV}" stroke-width="2.5" marker-end="url(#ba)"/>`;
    s += `<path d="M490 202h-30M260 202h-30" stroke="${RD}" stroke-width="2.5" marker-end="url(#bb)"/>`;
    s += `<path d="M130 246v18h460v-18" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="5 4"/>` + T(360, 286, "Weiter drücken, bis das Notfallteam übernimmt oder die Person normal atmet. Wechsel alle 2 Minuten.", { s: 12.5, w: 700, c: RD, f: FD });
    return `<svg viewBox="0 0 720 300" role="img" aria-label="Ablauf BLS-AED in sechs Schritten"><defs><marker id="ba" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${NV}"/></marker><marker id="bb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${RD}"/></marker></defs><rect width="720" height="300" fill="#fff"/>${s}</svg>`;
  }
});
const BOXF = (x, y, w, h, n, a, b, hot) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${hot ? "#fcebe8" : SF}" stroke="${hot ? RD : NV}" stroke-width="2.5"/>` + (n ? NUM(x + 26, y + 30, n, hot ? RD : NV) : "") + T(x + (n ? 48 : 18), y + 34, a, { a: "start", s: 15, w: 800, f: FD, c: hot ? RD : NV }) + (b || []).map((t, i) => T(x + (n ? 48 : 18), y + 56 + i * 17, t, { a: "start", s: 12.5, c: "#5b6878" })).join("");
const ARR = (d, c = NV) => `<path d="${d}" stroke="${c}" stroke-width="2.5" fill="none" marker-end="url(#${c === RD ? "nb" : "na"})"/>`;
const DEFS = `<defs><marker id="na" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${NV}"/></marker><marker id="nb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${RD}"/></marker></defs>`;
const SKIN = "#f3d2bd", SKL = "#d9a98c", BODY = "#9db0c4";
Object.assign(FIG, {
  notfallablauf: () => {
    let s = BOXF(20, 30, 210, 120, 1, "Schauen", ["Was ist passiert?", "Gefahr für mich?", "Reagiert die Person?"]) + BOXF(255, 30, 210, 120, 2, "Denken", ["Ist das ein Notfall?", "Wen brauche ich jetzt?"]) + BOXF(490, 30, 210, 120, 3, "Handeln", ["Hilfe rufen", "bei der Person bleiben", "Erste Hilfe leisten"], true);
    s += ARR("M231 90h22") + ARR("M466 90h22");
    s += `<rect x="20" y="176" width="680" height="62" rx="12" fill="#fff8e1" stroke="#f1dea0"/>` + T(40, 202, "Notfallmeldung", { a: "start", s: 14, w: 800, f: FD, c: "#845f00" }) + T(40, 224, "Wer ruft an?   Wo genau?   Was ist passiert?   Wie geht es der Person jetzt?", { a: "start", s: 13.5, c: "#17283b" });
    s += T(690, 202, "Betrieb: interne Nummer   ·   sonst: 144", { a: "end", s: 12.5, w: 700, c: RD, f: FD });
    return `<svg viewBox="0 0 720 256" role="img" aria-label="Schauen, denken, handeln">${DEFS}<rect width="720" height="256" fill="#fff"/>${s}</svg>`;
  },
  atemlagerung: () => {
    const head = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="${NV}" stroke-width="3"/>`;
    const L = (d, w = 13) => `<path d="${d}" stroke="${BODY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    let s = "";
    // 1 Kutschersitz
    s += `<path d="M60 170h70M66 170v56M124 170v56" stroke="${NV}" stroke-width="5" stroke-linecap="round"/>`;
    s += L("M86 166L130 104") + L("M86 166h56l4 58") + L("M128 112L140 160", 10) + head(148, 88);
    // 2 Bett Oberkörper hoch
    s += `<path d="M270 186h150M276 186v40M414 186v40" stroke="${NV}" stroke-width="5" stroke-linecap="round"/><path d="M286 182L262 112" stroke="${NV}" stroke-width="6" stroke-linecap="round"/><rect x="292" y="168" width="120" height="14" rx="5" fill="${SF}" stroke="${NV}" stroke-width="2"/>`;
    s += L("M296 162L278 108") + L("M296 162h104") + L("M286 122l18 30", 10) + head(276, 90) + `<path d="M380 140v-26" stroke="${NV}" stroke-width="0"/>`;
    s += `<path d="M262 150h-12" stroke="${NV}" stroke-width="0"/>`;
    // 3 am Tisch abgestützt
    s += `<path d="M560 136h110M650 136v90" stroke="${NV}" stroke-width="5" stroke-linecap="round"/><path d="M520 176h46M526 176v50M560 176v50" stroke="${NV}" stroke-width="5" stroke-linecap="round"/>`;
    s += L("M540 172L574 100") + L("M540 172h30v52") + L("M574 108l30 26", 10) + head(588, 86);
    s += T(110, 254, "Kutschersitz", { s: 14, w: 800, c: NV, f: FD }) + T(110, 272, "vorgebeugt, Arme auf den Knien", { s: 12, c: "#5b6878" });
    s += T(340, 254, "Oberkörper hoch", { s: 14, w: 800, c: NV, f: FD }) + T(340, 272, "im Bett, Arme mit Kissen gestützt", { s: 12, c: "#5b6878" });
    s += T(600, 254, "Arme abgestützt", { s: 14, w: 800, c: NV, f: FD }) + T(600, 272, "am Tisch, leicht vorgebeugt", { s: 12, c: "#5b6878" });
    s += `<path d="M90 30l10 0" stroke="${NV}" stroke-width="0"/>` + T(360, 30, "Nie flach hinlegen", { s: 14, w: 800, c: RD, f: FD });
    return `<svg viewBox="0 0 720 290" role="img" aria-label="Atemerleichternde Lagerungen"><rect width="720" height="290" fill="#fff"/>${s}</svg>`;
  },
  blutstopp: () => {
    const arm = (x, y, ang) => `<g transform="rotate(${ang} ${x} ${y})"><rect x="${x}" y="${y - 18}" width="170" height="36" rx="18" fill="${SKIN}" stroke="${SKL}" stroke-width="3"/><circle cx="${x + 178}" cy="${y}" r="22" fill="${SKIN}" stroke="${SKL}" stroke-width="3"/></g>`;
    let s = "";
    // 1 Druck
    s += arm(30, 150, 0) + `` + `<rect x="92" y="122" width="44" height="20" rx="4" fill="#fff" stroke="${NV}" stroke-width="2.5"/><ellipse cx="114" cy="112" rx="30" ry="14" fill="${SKIN}" stroke="${SKL}" stroke-width="3"/>` + `<path d="M114 60v34" stroke="${NV}" stroke-width="3"/><path d="M106 86l8 10 8-10" fill="none" stroke="${NV}" stroke-width="3"/>`;
    // 2 hochhalten
    s += arm(296, 222, -50) + `<path d="M450 190v-60" stroke="${NV}" stroke-width="3"/><path d="M442 140l8-10 8 10" fill="none" stroke="${NV}" stroke-width="3"/>`;
    // 3 Druckverband
    s += arm(500, 150, 0) + `<rect x="576" y="128" width="46" height="44" rx="6" fill="#fff" stroke="${NV}" stroke-width="2.5"/>` + [0, 1, 2, 3].map(i => `<path d="M${580 + i * 11} 128l8 44" stroke="${LN}" stroke-width="2"/>`).join("") + `<rect x="586" y="116" width="26" height="14" rx="4" fill="${SF}" stroke="${NV}" stroke-width="2"/>`;
    s += NUM(40, 40, 1, RD) + T(62, 45, "Fest drücken", { a: "start", s: 15, w: 800, c: RD, f: FD }) + T(62, 64, "Kompresse direkt auf die Wunde", { a: "start", s: 12, c: "#5b6878" });
    s += NUM(280, 40, 2, RD) + T(302, 45, "Hochhalten", { a: "start", s: 15, w: 800, c: RD, f: FD }) + T(302, 64, "über Herzhöhe", { a: "start", s: 12, c: "#5b6878" });
    s += NUM(510, 40, 3, RD) + T(532, 45, "Druckverband", { a: "start", s: 15, w: 800, c: RD, f: FD }) + T(532, 64, "Kompresse, Polster, Binde", { a: "start", s: 12, c: "#5b6878" });
    s += T(360, 262, "Handschuhe tragen. Blutet es durch: zweiten Verband darüber, nicht abnehmen.", { s: 13, w: 700, c: NV, f: FD });
    return `<svg viewBox="0 0 720 280" role="img" aria-label="Starke Blutung stoppen in drei Schritten"><rect width="720" height="280" fill="#fff"/>${s}</svg>`;
  },
  erstickung: () => {
    let s = BOXF(250, 16, 220, 64, 0, "Kann die Person husten?", ["sprechen, atmen?"]);
    s += BOXF(20, 120, 210, 84, 0, "Ja: leicht", ["kräftig husten lassen,", "bei ihr bleiben, melden"]);
    s += BOXF(270, 120, 180, 84, 1, "5 Rückenschläge", ["vorbeugen, zwischen", "die Schulterblätter"], true);
    s += BOXF(490, 120, 210, 84, 2, "5 Kompressionen", ["Oberbauch (Heimlich),", "dann wieder Schritt 1"], true);
    s += BOXF(270, 236, 430, 62, 0, "Bewusstlos: hinlegen, alarmieren, Herzdruckmassage", [], true);
    s += ARR("M300 80L170 118") + ARR("M380 80v38", RD) + ARR("M452 150h36", RD) + ARR("M560 204v30", RD);
    s += T(214, 96, "ja", { s: 12.5, w: 700, c: NV, f: FD }) + T(394, 104, "nein", { a: "start", s: 12.5, w: 700, c: RD, f: FD }) + T(470, 142, "", {});
    s += `<path d="M595 120c0-26-40-30-145-30" stroke="${RD}" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#nb)"/>` + T(600, 100, "abwechseln", { a: "start", s: 12, w: 700, c: RD, f: FD });
    s += T(40, 258, "Hilfe rufen!", { a: "start", s: 15, w: 800, c: RD, f: FD });
    return `<svg viewBox="0 0 720 312" role="img" aria-label="Vorgehen bei Verschlucken">${DEFS}<rect width="720" height="312" fill="#fff"/>${s}</svg>`;
  },
  bewusstseinweg: () => {
    let s = BOXF(20, 30, 200, 84, 1, "Reagiert?", ["ansprechen,", "an den Schultern berühren"]);
    s += BOXF(260, 30, 200, 84, 2, "Hilfe rufen", ["laut rufen,", "Glocke, Notfallalarm"]);
    s += BOXF(500, 30, 200, 84, 3, "Atmet normal?", ["max. 10 Sekunden", "schauen, hören, fühlen"]);
    s += BOXF(260, 170, 200, 84, 0, "Ja: Seitenlage", ["alarmieren,", "Atmung weiter beobachten"]);
    s += BOXF(500, 170, 200, 84, 0, "Nein: Reanimation", ["Herzdruckmassage, AED,", "siehe BLS-AED"], true);
    s += ARR("M221 72h37") + ARR("M461 72h37") + ARR("M560 115L400 168") + ARR("M620 115v53", RD);
    s += T(20, 200, "Reagiert die Person:", { a: "start", s: 13, w: 800, c: NV, f: FD }) + T(20, 220, "bei ihr bleiben,", { a: "start", s: 12.5, c: "#5b6878" }) + T(20, 238, "fragen, beobachten, melden", { a: "start", s: 12.5, c: "#5b6878" });
    return `<svg viewBox="0 0 720 270" role="img" aria-label="Vorgehen bei einer Person, die nicht reagiert">${DEFS}<rect width="720" height="270" fill="#fff"/>${s}</svg>`;
  }
});
Object.assign(FIG, {
  abcdeschema: () => {
    const L = [["A", "Atemweg", "frei?"], ["B", "Atmung", "Frequenz, SpO2"], ["C", "Kreislauf", "Puls, BD, Blutung"], ["D", "Neurologie", "AVPU, BZ, Pupillen"], ["E", "Ganzkörper", "Haut, Wunden, Temp."]];
    const col = ["#1d3f66", "#1d3f66", "#1d3f66", "#1d3f66", "#1d3f66"];
    let s = "";
    L.forEach(([l, a, b], i) => {
      const x = 20 + i * 140;
      s += `<rect x="${x}" y="40" width="124" height="150" rx="16" fill="#fff" stroke="${col[i]}" stroke-width="3"/><circle cx="${x + 62}" cy="84" r="28" fill="${col[i]}"/>`;
      s += T(x + 62, 95, l, { s: 30, w: 800, c: "#fff", f: FD }) + T(x + 62, 140, a, { s: 15, w: 800, c: NV, f: FD }) + T(x + 62, 162, b, { s: 11.5, c: "#5b6878" });
      if (i < 4) s += `<path d="M${x + 126} 115h12" stroke="${NV}" stroke-width="2.5"/>`;
    });
    s += `<path d="M690 196v24H82v-24" fill="none" stroke="${NV}" stroke-width="2" stroke-dasharray="5 4"/><path d="M76 202l6-8 6 8" fill="none" stroke="${NV}" stroke-width="2"/>`;
    s += T(386, 240, "Problem gefunden: sofort behandeln. Danach und bei jeder Veränderung wieder bei A beginnen.", { s: 13, w: 700, c: NV, f: FD });
    s += T(360, 24, "Gefahr nimmt von links nach rechts ab", { s: 12.5, c: "#5b6878" });
    return `<svg viewBox="0 0 720 256" role="img" aria-label="ABCDE-Schema"><rect width="720" height="256" fill="#fff"/>${s}</svg>`;
  }
});
Object.assign(FIG, {
  medkuehlschrank: () => {
    let s = `<rect x="40" y="20" width="240" height="290" rx="14" fill="#fff" stroke="${NV}" stroke-width="3"/><rect x="56" y="36" width="208" height="40" rx="6" fill="#e6f0fa" stroke="${LN}" stroke-width="2"/>`;
    [116, 176, 236].forEach(y => s += `<path d="M56 ${y}h208" stroke="${LN}" stroke-width="3"/>`);
    s += `<rect x="56" y="246" width="208" height="50" rx="6" fill="#fcebe8" stroke="${RD}" stroke-width="2" stroke-dasharray="5 4"/>`;
    s += `<rect x="56" y="80" width="18" height="160" fill="#fcebe8"/><path d="M65 80v160" stroke="${RD}" stroke-width="2" stroke-dasharray="5 4"/>`;
    [[110, 98], [150, 92], [190, 100], [120, 158], [170, 152], [220, 160], [130, 216], [200, 212]].forEach(([x, y]) => s += `<rect x="${x - 14}" y="${y - (116 - y > 0 ? 0 : 0)}" width="28" height="${(Math.ceil(y / 60) * 60 - 4) - y}" rx="4" fill="${GR}" opacity=".85"/>`);
    s += `<rect x="226" y="86" width="22" height="26" rx="4" fill="#fff" stroke="${NV}" stroke-width="2"/>` + T(237, 104, "°C", { s: 10, w: 800, c: NV, f: FD });
    s += `<rect x="290" y="30" width="34" height="270" rx="10" fill="#f4f6f9" stroke="${NV}" stroke-width="3"/>` + [70, 140, 210].map(y => `<rect x="296" y="${y}" width="22" height="34" rx="4" fill="#fcebe8" stroke="${RD}" stroke-width="1.5"/>`).join("");
    const lab = (x, y, a, b, c) => T(x, y, a, { a: "start", s: 13.5, w: 800, c, f: FD }) + (b ? T(x, y + 18, b, { a: "start", s: 12, c: "#5b6878" }) : "");
    s += lab(370, 56, "Gefrierfach", "nicht: Medikamente frieren ein", RD) + `<path d="M366 52H266" stroke="${RD}" stroke-width="1.5"/>`;
    s += lab(370, 110, "Min-Max-Thermometer", "Mitte, täglich ablesen", NV) + `<path d="M366 106H250" stroke="${NV}" stroke-width="1.5"/>`;
    s += lab(370, 160, "Mitte der Fächer: hier", "Abstand zu Wand und Gefrierfach", GR) + `<path d="M366 156H236" stroke="${GR}" stroke-width="1.5"/>`;
    s += lab(370, 214, "Türfach und Rückwand: nicht", "Temperatur schwankt oder friert", RD) + `<path d="M366 210H326" stroke="${RD}" stroke-width="1.5"/>`;
    s += lab(370, 268, "Gemüsefach: nicht", "", RD) + `<path d="M366 264H266" stroke="${RD}" stroke-width="1.5"/>`;
    s += `<rect x="560" y="236" width="140" height="60" rx="12" fill="${SF}" stroke="${NV}" stroke-width="2"/>` + T(630, 262, "2 bis 8 °C", { s: 18, w: 800, c: NV, f: FD }) + T(630, 284, "keine Lebensmittel", { s: 12, c: "#5b6878" });
    return `<svg viewBox="0 0 720 320" role="img" aria-label="Richtige Lagerung im Medikamentenkühlschrank"><rect width="720" height="320" fill="#fff"/>${s}</svg>`;
  },
  anbruchetikett: () => {
    let s = `<rect x="40" y="40" width="130" height="200" rx="18" fill="#e6f0fa" stroke="${NV}" stroke-width="3"/><rect x="76" y="16" width="58" height="30" rx="6" fill="${NV}"/><rect x="58" y="120" width="94" height="96" rx="8" fill="#fff" stroke="${NV}" stroke-width="2"/>`;
    s += T(105, 90, "Augentropfen", { s: 12, w: 800, c: NV, f: FD }) + T(105, 140, "Anbruch", { s: 10.5, c: "#5b6878" }) + T(105, 158, "03.03.", { s: 13, w: 800, c: NV, f: FD }) + T(105, 180, "Aufbrauchen bis", { s: 10.5, c: "#5b6878" }) + T(105, 198, "31.03.", { s: 13, w: 800, c: RD, f: FD });
    s += `<path d="M160 168H250" stroke="${NV}" stroke-width="1.5"/>`;
    s += `<rect x="256" y="40" width="430" height="200" rx="16" fill="#fff" stroke="${NV}" stroke-width="3"/>`;
    const rows = [["Angebrochen am", "03.03.2026", NV], ["Aufbrauchfrist", "4 Wochen", "#5b6878"], ["Aufbrauchen bis", "31.03.2026", RD], ["Visum", "AB", NV]];
    rows.forEach(([a, b, c], i) => { const y = 82 + i * 42; s += T(282, y, a, { a: "start", s: 14, w: 700, c: "#5b6878" }) + T(470, y, b, { a: "start", s: 15, w: 800, c, f: FD }) + (i < 3 ? `<path d="M282 ${y + 16}H662" stroke="${LN}" stroke-width="1.5"/>` : ""); });
    s += T(360, 272, "Verfalldatum auf der Packung: 12.2026. Das frühere Datum gilt.", { s: 13, w: 700, c: NV, f: FD });
    return `<svg viewBox="0 0 720 290" role="img" aria-label="Beispiel für die Beschriftung eines angebrochenen Medikaments"><rect width="720" height="290" fill="#fff"/>${s}</svg>`;
  }
});
/* Neue Gemini-Bilder in bestehenden Figuren: alle Texte, Nummern und Linien liegen als Vektor darüber */
let _vgc = 0;
const VG = (n, x, y, s, r = 14, vx = 0, vy = 0, vw = 1, ar = 1) => { const id = "vgc" + (++_vgc), W = s / vw;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${r}"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fbf8f3"/><image href="/assets/illustrations/nuggets/${n}.webp" x="${(x - vx * W).toFixed(1)}" y="${(y - vy * W * ar).toFixed(1)}" width="${W.toFixed(1)}" height="${(W * ar).toFixed(1)}"/></g>`; };
const ARW = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), h = (d) => `${(x2 - 11 * Math.cos(a + d)).toFixed(1)} ${(y2 - 11 * Math.sin(a + d)).toFixed(1)}`;
  return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}M${h(.5)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${h(-.5)}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`; };
const BG = "#fbf8f3";
let _fe = 0;
const FEA = (b, svg, r = 22, sd = 9) => { const id = "fe" + (++_fe); return `<defs><filter id="${id}f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${sd}"/></filter><mask id="${id}m" maskUnits="userSpaceOnUse" x="${b.x - 4}" y="${b.y - 4}" width="${b.w + 8}" height="${b.h + 8}"><rect x="${b.x + r}" y="${b.y + r}" width="${b.w - 2 * r}" height="${b.h - 2 * r}" fill="#fff" filter="url(#${id}f)"/></mask></defs><g mask="url(#${id}m)">${svg}</g>`; };
Object.assign(FIG, {
  psa: () => {
    const b = gimg("psa-komplett", 262, 8, 196, 324), P = (fx, fy) => gpt(b, fx, fy);
    const mk = (n, col, side, ty, fx, fy) => { const [px, py] = P(fx, fy), bx = side < 0 ? 252 : 468; return GLN(px, py, bx, ty, col) + NUM(bx, ty, n, col); };
    let o = b.svg;
    o += mk(4, GR, -1, 22, .46, .125) + mk(3, GR, -1, 58, .47, .18) + mk(2, GR, -1, 126, .43, .42) + mk(1, GR, -1, 186, .405, .54) + mk(5, GR, -1, 224, .40, .60);
    o += mk(3, RD, 1, 22, .54, .125) + mk(4, RD, 1, 58, .53, .18) + mk(2, RD, 1, 126, .57, .42) + mk(1, RD, 1, 186, .595, .55);
    const list = (x, title, col, items) => T(x - 8, 30, title, { a: "start", s: 15, w: 800, c: col, f: FD }) + items.map((t, i) => NUM(x + 5, 70 + i * 44, i + 1, col) + T(x + 26, 75 + i * 44, t, { a: "start", s: 13.5 })).join("");
    o += list(20, "Anziehen", GR, ["Hände desinfizieren", "Schürze", "Maske", "Brille", "Handschuhe"]) + list(500, "Ausziehen", RD, ["Handschuhe", "Schürze", "Brille", "Maske"]);
    o += T(494, 262, "Nach den Handschuhen und", { a: "start", s: 12.5, w: 700, c: NV, f: FD }) + T(494, 280, "am Schluss: Hände desinfizieren", { a: "start", s: 12.5, w: 700, c: NV, f: FD });
    return `<svg viewBox="0 0 720 340" role="img" aria-label="Reihenfolge beim An- und Ausziehen der PSA"><rect width="720" height="340" fill="${BG}"/>${o}</svg>`;
  },
  zimmer: () => {
    const b = gimg("sturz-zimmer", 6, 10, 466, 320), P = (fx, fy) => gpt(b, fx, fy);
    let o = b.svg;
    [[1, .485, .735, 22, 20], [2, .475, .575, -6, -36], [3, .27, .60, -34, -12], [4, .38, .79, -36, 6], [5, .66, .62, 30, 22], [6, .62, .465, 14, -32]].forEach(([n, fx, fy, dx, dy]) => { const [x, y] = P(fx, fy); o += GLN(x, y, x + dx, y + dy, GR) + NUM(x + dx, y + dy, n, GR); });
    o += [["Bett tief, Bremsen fest", 1], ["Klingel in Reichweite", 2], ["Hilfsmittel neben dem Bett", 3], ["Rutschfeste Schuhe bereit", 4], ["Freier Weg zum WC, keine Kabel", 5], ["Nachtlicht eingeschaltet", 6]].map(([t, n], i) => `${NUM(494, 52 + i * 44, n, GR)}${T(514, 57 + i * 44, t, { a: "start", s: 13 })}`).join("");
    return `<svg viewBox="0 0 720 340" role="img" aria-label="Sturzsicheres Patientenzimmer"><rect width="720" height="340" fill="${BG}"/>${o}</svg>`;
  },
  transfer: () => {
    const b = gimg("transfer-oben", 6, 30, 430, 300), P = (fx, fy) => gpt(b, fx, fy);
    let o = T(220, 20, "Ansicht von oben", { s: 13, w: 800, c: NV, f: FD }) + b.svg;
    const [ax, ay] = P(.47, .44), [bx, by] = P(.58, .38);
    o += ARW(ax, ay, bx, by, GR);
    [[1, .65, .30, NV], [2, .78, .40, RD], [3, .79, .58, NV], [4, .47, .55, NV], [5, .30, .84, NV], [6, .545, .70, RD]].forEach(([n, fx, fy, c]) => { const [x, y] = P(fx, fy); o += NUM(x, y, n, c); });
    o += ["Rollstuhl schräg, 30 bis 45 Grad|" + NV, "Bremsen fest (rot)|" + RD, "Fussstützen weg (gestrichelt)|" + NV, "Über die stärkere Seite transferieren|" + NV, "Bett auf Höhe des Rollstuhlsitzes|" + NV, "Nie an Armen oder unter den Achseln ziehen|" + RD].map((s, i) => { const [t, c] = s.split("|"); return `${NUM(452, 60 + i * 44, i + 1, c)}${T(472, 65 + i * 44, t, { a: "start", s: 12.5 })}`; }).join("");
    return `<svg viewBox="0 0 720 340" role="img" aria-label="Transfer vom Bett in den Rollstuhl, Ansicht von oben"><rect width="720" height="340" fill="${BG}"/>${o}</svg>`;
  },
  roehrchen: () => {
    const b = gimg("blut-roehrchen", 100, 2, 520, 330), P = (fx, fy) => gpt(b, fx, fy);
    const tubes = [["Blutkultur", "Bakterien", null, .278], ["Citrat", "Gerinnung", "#7cc3ea", .376], ["Serum", "Klinische|Chemie", "#d64040", .46], ["Heparin", "Klinische|Chemie", "#2f9e5b", .546], ["EDTA", "Blutbild", "#9b6fc6", .63], ["Fluorid", "Glukose,|Laktat", "#9aa3ad", .716]];
    let s = FEA(b, b.svg);
    tubes.forEach(([n, u, c2, fx], i) => { const x = P(fx, 0)[0], by = b.y + b.h;
      s += NUM(x, P(0, .2)[1], i + 1);
      if (c2) s += `<rect x="${(x - 15).toFixed(1)}" y="${(by + 8).toFixed(1)}" width="30" height="14" rx="4" fill="${c2}" stroke="${NV}" stroke-width="1.5"/>`; else s += T(x, by + 20, "Flaschen", { s: 12, c: "#5b6878" });
      s += T(x, by + 48, n, { s: 14, w: 800, c: NV, f: FD }) + u.split("|").map((t, k) => T(x, by + 66 + k * 14, t, { s: 11.5, c: "#5b6878" })).join(""); });
    s += `<path d="M40 ${(b.y + b.h + 100).toFixed(0)}H690" stroke="${NV}" stroke-width="2.5" marker-end="url(#ra)"/>` + T(365, b.y + b.h + 122, "Reihenfolge der Entnahme", { s: 12.5, w: 700, c: NV, f: FD });
    return `<svg viewBox="0 0 720 460" role="img" aria-label="Reihenfolge der Blutentnahmeröhrchen"><defs><marker id="ra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${NV}"/></marker></defs><rect width="720" height="460" fill="${BG}"/>${s}</svg>`;
  },
  medkuehlschrank: () => {
    const b = gimg("kuehlschrank", 16, 10, 320, 300), P = (fx, fy) => gpt(b, fx, fy);
    let s = b.svg;
    const lab = (x, y, a, bb, c, fx, fy) => { const [px, py] = P(fx, fy); return GLN(px, py, 366, y - 4, c) + T(x, y, a, { a: "start", s: 13.5, w: 800, c, f: FD }) + (bb ? T(x, y + 18, bb, { a: "start", s: 12, c: "#5b6878" }) : ""); };
    s += lab(374, 60, "Gefrierfach", "nicht: Medikamente frieren ein", RD, .30, .27);
    s += lab(374, 116, "Türfach und Rückwand: nicht", "Temperatur schwankt oder friert", RD, .56, .45);
    s += lab(374, 172, "Min-Max-Thermometer", "Mitte, täglich ablesen", NV, .367, .54);
    s += lab(374, 228, "Mitte der Fächer: hier", "Abstand zu Wand und Gefrierfach", GR, .25, .60);
    s += lab(374, 284, "Gemüsefach: nicht", "", RD, .27, .75);
    s += `<rect x="560" y="236" width="140" height="60" rx="12" fill="#fff" stroke="${NV}" stroke-width="2"/>` + T(630, 262, "2 bis 8 °C", { s: 18, w: 800, c: NV, f: FD }) + T(630, 284, "keine Lebensmittel", { s: 12, c: "#5b6878" });
    return `<svg viewBox="0 0 720 320" role="img" aria-label="Richtige Lagerung im Medikamentenkühlschrank"><rect width="720" height="320" fill="${BG}"/>${s}</svg>`;
  },
  anbruchetikett: () => {
    const b = gimg("augentropfen", 10, 14, 330, 250), P = (fx, fy) => gpt(b, fx, fy);
    let s = FEA(b, b.svg, 18, 8);
    const [lx, ly] = P(.40, .62);
    s += `<path d="M${lx.toFixed(1)} ${ly.toFixed(1)}H352" stroke="${NV}" stroke-width="1.5"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.5" fill="${NV}"/>`;
    s += `<rect x="352" y="30" width="350" height="200" rx="16" fill="#fff" stroke="${NV}" stroke-width="3"/>`;
    [["Angebrochen am", "03.03.2026", NV], ["Aufbrauchfrist", "4 Wochen", "#5b6878"], ["Aufbrauchen bis", "31.03.2026", RD], ["Visum", "AB", NV]].forEach(([a, bb, c], i) => { const y = 74 + i * 42; s += T(374, y, a, { a: "start", s: 14, w: 700, c: "#5b6878" }) + T(548, y, bb, { a: "start", s: 15, w: 800, c, f: FD }) + (i < 3 ? `<path d="M374 ${y + 16}H680" stroke="${LN}" stroke-width="1.5"/>` : ""); });
    s += T(360, 276, "Verfalldatum auf der Packung: 12.2026. Das frühere Datum gilt.", { s: 13, w: 700, c: NV, f: FD });
    return `<svg viewBox="0 0 720 290" role="img" aria-label="Beispiel für die Beschriftung eines angebrochenen Medikaments"><rect width="720" height="290" fill="${BG}"/>${s}</svg>`;
  },
  befast: () => {
    const items = [["B", "Balance", "Schwindel, unsicherer Gang", "befast-b-balance", .12, .04, .80], ["E", "Eyes", "Plötzliche Sehstörung", "befast-e-eyes", .10, .03, .82], ["F", "Face", "Hängender Mundwinkel", "befast-f-face", .20, .14, .62], ["A", "Arm", "Ein Arm sinkt ab", "befast-a-arm", .15, .10, .78], ["S", "Speech", "Verwaschene Sprache", "befast-s-speech", .10, .15, .78], ["T", "Time", "Sofort 144 oder Notfallteam", "befast-t-time", .08, .04, .84]];
    return `<svg viewBox="0 0 720 232" role="img" aria-label="BE FAST"><rect width="720" height="232" fill="${BG}"/>${items.map(([k, w, d, img, vx, vy, vw], i) => { const x = 14 + i * 117, last = k === "T";
      const words = d.split(" "), l1 = [], l2 = []; words.forEach(wd => ((l1.join(" ") + " " + wd).length < 15 && !l2.length ? l1 : l2).push(wd));
      return `<rect x="${x}" y="10" width="107" height="212" rx="14" fill="${last ? "#fdf1ef" : SF}" stroke="${last ? RD : LN}" stroke-width="2"/>${T(x + 53.5, 46, k, { s: 30, w: 800, c: last ? RD : NV, f: FD })}${VG(img, x + 11.5, 56, 84, 12, vx, vy, vw)}${T(x + 53.5, 164, w, { s: 14, w: 800, f: FD, c: last ? RD : "#17283b" })}${T(x + 53.5, 184, l1.join(" "), { s: 11.5, c: "#5b6878" })}${T(x + 53.5, 199, l2.join(" "), { s: 11.5, c: "#5b6878" })}`; }).join("")}</svg>`;
  },
  blsablauf: () => {
    const steps = [["Reagiert nicht?", "ansprechen, berühren", "bls-1-ansprechen", 0.08, 0.10, .84, 1], ["Hilfe rufen", "Notfallalarm / 144, AED holen", "bls-2-hilfe", 0.08, 0.10, .84, 1], ["Atmung prüfen", "max. 10 Sekunden", "bls-3-atmung", 0.08, 0.10, .84, 1], ["Atmet nicht normal", "Schnappatmung zählt nicht", "bls-4-nicht-normal", 0.08, 0.10, .84, 1], ["30 : 2", "100 bis 120/min, 5 bis 6 cm", "bls-5-beatmen", 0.12, 0, .72, .75], ["AED anschliessen", "Anweisungen folgen", "bls-6-aed", 0.08, 0.10, .84, 1]];
    let s = "";
    steps.forEach(([a, b, img, vx, vy, vw, ar], i) => {
      const r = i < 3 ? 0 : 1, k = r ? 5 - i : i, x = 30 + k * 230, y = 20 + r * 186, hot = i >= 4;
      s += `<rect x="${x}" y="${y}" width="200" height="150" rx="14" fill="${hot ? "#fcebe8" : SF}" stroke="${hot ? RD : NV}" stroke-width="2.5"/>` + VG(img, x + 52, y + 8, 96, 12, vx, vy, vw, ar);
      s += NUM(x + 24, y + 120, i + 1, hot ? RD : NV) + T(x + 44, y + 125, a, { a: "start", s: 15, w: 800, f: FD, c: hot ? RD : NV }) + T(x + 100, y + 143, b, { s: 11.5, c: "#5b6878" });
    });
    s += `<path d="M232 95h26" stroke="${NV}" stroke-width="2.5" marker-end="url(#ba)"/><path d="M462 95h26" stroke="${NV}" stroke-width="2.5" marker-end="url(#ba)"/>`;
    s += `<path d="M590 172v32" stroke="${NV}" stroke-width="2.5" marker-end="url(#ba)"/>`;
    s += `<path d="M490 281h-30" stroke="${RD}" stroke-width="2.5" marker-end="url(#bb)"/><path d="M260 281h-30" stroke="${RD}" stroke-width="2.5" marker-end="url(#bb)"/>`;
    s += `<path d="M130 356v16h460v-16" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="5 4"/>` + T(360, 394, "Weiter drücken, bis das Notfallteam übernimmt oder die Person normal atmet. Wechsel alle 2 Minuten.", { s: 12.5, w: 700, c: RD, f: FD });
    return `<svg viewBox="0 0 720 408" role="img" aria-label="Ablauf BLS-AED in sechs Schritten"><defs><marker id="ba" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${NV}"/></marker><marker id="bb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${RD}"/></marker></defs><rect width="720" height="408" fill="${BG}"/>${s}</svg>`;
  }
});
const GLYPH = {
  lernbegleitung: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 21c0-5 3-8 6-8s6 3 6 8M13 21c.5-3 2-5 4-5s3.5 2 4 5"/><path d="M11 10l3 1"/>',
  rollen: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="17" r="2.5"/><circle cx="19" cy="17" r="2.5"/><path d="M12 8v4M12 12l-5 3M12 12l5 3"/>',
  delegation: '<path d="M3 12h12M11 7l5 5-5 5"/><rect x="17" y="8" width="5" height="8" rx="1.5"/>',
  konflikte: '<path d="M4 5h9v6H8l-3 3v-3H4z"/><path d="M20 10h-7v6h4l3 3v-3h0z"/><path d="M16 4l2 2M19 3l-1 3"/>',
  interprofessionell: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="3.5" r="2"/><circle cx="20" cy="9" r="2"/><circle cx="17" cy="19" r="2"/><circle cx="7" cy="19" r="2"/><circle cx="4" cy="9" r="2"/><path d="M12 5.5V9M18.2 9.7l-3.4 1.2M15.8 17.4l-2-3M8.2 17.4l2-3M5.8 9.7l3.4 1.2"/>',
  fehlerkultur: '<path d="M3 7l4-3 4 2 4-2 6 3v12l-6-3-4 2-4-2-4 3z"/><circle cx="9" cy="11" r="1.5"/><circle cx="15" cy="13" r="1.8"/><circle cx="12" cy="17" r="1.2"/>',
  delir: '<path d="M14 3a7 7 0 1 0 7 9 5.5 5.5 0 0 1-7-9z"/><path d="M3 21l2-2 2 2 2-2"/>',
  demenz: '<path d="M9 3h3a2 2 0 1 1 4 0h3v5a2 2 0 1 1 0 4v5h-5a2 2 0 1 0-4 0H5v-5a2 2 0 1 0 0-4V3z"/>',
  thrombose: '<path d="M9 2h6v9l2 6a3 3 0 0 1-3 4H8a2 2 0 0 1-2-2v-1l3-2z"/><path d="M9 6h6"/>',
  aspiration: '<path d="M5 8h12v5a6 6 0 0 1-12 0z"/><path d="M17 9h2a2 2 0 0 1 0 4h-2"/><path d="M8 3c0 1 1 1 1 2M12 3c0 1 1 1 1 2"/>',
  kontrakturen: '<circle cx="7" cy="16" r="2.5"/><path d="M8.8 14.2L17 6M9.5 16H20"/><path d="M13 10.5a6 6 0 0 1 2.5 5.5"/>',
  schmerz: '<circle cx="12" cy="10" r="7"/><path d="M9 13.5c2-1.5 4-1.5 6 0M9.5 8h.01M14.5 8h.01"/><path d="M4 21h16M8 21v-1.5M12 21v-1.5M16 21v-1.5"/>',
  ausscheidung: '<path d="M7 3h10M9 3v6l-4 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-4-9V3"/><path d="M6.5 15h11"/>',
  mobilisation: '<circle cx="10" cy="4" r="1.6"/><path d="M10 7v6h6l2 5"/><path d="M10 10h5"/><path d="M7 11a6 6 0 1 0 8 7"/>',
  "sc-injektion": '<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M14 6l-8 8-1 4 4-1 8-8M3 21l3-3M9 11l2 2"/>',
  lagerung: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 9h14M8 6h2M12 13v4"/><circle cx="12" cy="17" r="1.5"/>',
  abcde: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v3h6V3M8 11h8M8 15h5"/>',
  "notfall-erkennen": '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
  atemnot: '<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  blutung: '<path d="M12 3c3 4 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5 5-9z"/>',
  verschlucken: '<circle cx="12" cy="7" r="4"/><path d="M10 11v3h4v-3M8 21c0-4 2-6 4-6s4 2 4 6"/>',
  bewusstlos: '<circle cx="5" cy="15" r="2.5"/><path d="M8 16h13M9 13h9a3 3 0 0 1 3 3"/><path d="M15 4l2 2M19 3l-1 3M12 6l2 1"/>',
  "bls-aed": '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M13 8l-3 4h4l-3 4"/>',
  "blut-kapillaer": '<path d="M12 3c3 4 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5 5-9z"/><path d="M10 13a2 2 0 0 0 2 2"/>',
  "blut-venoes": '<rect x="9" y="2" width="6" height="4" rx="1"/><path d="M10 6v13a2 2 0 0 0 4 0V6"/><path d="M10 13h4"/>',
  peg: '<rect x="6" y="2" width="8" height="10" rx="2"/><path d="M10 12v4c0 3 3 5 6 5h4"/><path d="M8.5 6h3"/>',
  isolation: '<rect x="5" y="3" width="12" height="18" rx="1"/><path d="M14 12h.01M20 9v6M17 12h6"/>',
  psa: '<path d="M4 9c3-2 13-2 16 0v4c0 3-4 6-8 6s-8-3-8-6z"/><path d="M4 10H2M20 10h2M8 12h8M9 15h6"/>',
  aphasie: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01"/>',
  angehoerige: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c1-4 3.5-6 6-6s5 2 6 6M14.5 20c.5-3 1.5-4.5 2.5-4.5s3 1.5 4 4.5"/>',
  deeskalation: '<path d="M2 12c1.5-7 3.5-7 5 0s2.5 5 3.5 0 2-3 3 0 1.5 2 2.5 0 1-1 2 0 1 .5 2 0"/>',
  transkulturell: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  lernen: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>',
  dokumentation: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2h6v4H9zM8 11h8M8 15h5"/>',
  datenschutz: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>',
  resilienz: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>'
};
/* Icons: Health Icons (healthicons.org), CC0 / MIT */
/* Szenen aus unDraw (frei nutzbar), in der Pflegepedia-Palette umgefärbt */
/* Szenen für die Nugget-Karten und -Köpfe: Gemini-Illustrationen (flach, Pflegepedia-Palette), photo: true = ganze Fläche in Seitenfarbe */
/* Gemini-Illustrationen in Schemafiguren (Text und Nummern liegen als Vektor darüber) */
const GI = {"thrombose-virchow":[1100,954,0.12,0.06,0.88,0.94],"bls-kompressionen":[1100,721,0.08,0.12,0.95,0.88],"aspiration-gefaehrlich":[1100,642,0.05,0.18,0.95,0.88],"aspiration-sicher":[1100,1001,0.15,0.06,0.9,0.97],"atemnot-arme":[1100,948,0.1,0.05,0.9,0.97],"atemnot-kutschersitz":[1100,987,0.12,0.06,0.88,0.97],"atemnot-oberkoerper":[1100,627,0.04,0.2,0.96,0.9],"blut-ellenbeuge":[1100,544,0,0.1,1,0.76],"blut-fingerbeere":[772,1100,0.26,0.05,0.76,1.0],"blut-fingerkuppe":[815,1100,0.25,0.1,0.75,1.0],"blutung-druck":[1100,825,0.08,0.08,0.92,0.92],"blutung-druckverband":[1100,759,0,0.05,1,0.97],"blutung-hochhalten":[1100,1073,0.15,0.06,0.85,0.97],"sc-schnitt":[1100,607,0.04,0.16,0.95,0.83],"sc-stellen":[667,1100,0.12,0.03,0.88,0.97],"thrombose-muskelpumpe":[877,1100,0.25,0.04,0.8,0.96],"verschlucken-heimlich":[988,1100,0.22,0.06,0.82,0.95],"verschlucken-rueckenschlaege":[1100,907,0.14,0.06,0.95,0.95],"psa-komplett":[415,1100,0.374,0.056,0.625,0.944],"sturz-zimmer":[1100,1018,0.138,0.054,0.862,0.947],"transfer-oben":[1100,1010,0.167,0.092,0.833,0.907],"blut-roehrchen":[1100,681,0.2,0.14,0.8,0.8],"kuehlschrank":[986,1100,0.117,0.095,0.682,0.936],"augentropfen":[1100,825,0,0,1,1]};
const gimg = (n, x, y, w, h) => {
  const [iw, ih] = GI[n], s = Math.min(w / iw, h / ih), dw = iw * s, dh = ih * s, dx = x + (w - dw) / 2, dy = y + (h - dh) / 2;
  return { x: dx, y: dy, w: dw, h: dh, c: GI[n].slice(2), svg: `<image href="/assets/illustrations/nuggets/${n}.webp" x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}"/>` };
};
const gpt = (b, fx, fy) => [b.x + (fx - b.c[0]) / (b.c[2] - b.c[0]) * b.w, b.y + (fy - b.c[1]) / (b.c[3] - b.c[1]) * b.h];
const GLN = (x1, y1, x2, y2, c = "#5b6878") => `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3" fill="${c}"/>`;
Object.assign(FIG, {
  herzdruck: () => {
    const b = gimg("bls-kompressionen", 10, 12, 470, 320);
    let o = b.svg;
    const [hx, hy] = gpt(b, .345, .673), [fx, fy] = gpt(b, .70, .862);
    o += NUM(hx, hy, 1, RD) + NUM(fx, fy, 2, RD);
    const row = (y, n, t1, t2) => `${n ? NUM(512, y, n, RD) : `<rect x="499" y="${y - 13}" width="26" height="26" rx="8" fill="${NV}"/>`}${T(534, y - 2, t1, { a: "start", s: 14, w: 800, c: "#17283b", f: FD })}${T(534, y + 16, t2, { a: "start", s: 12.5, c: "#5b6878" })}`;
    o += row(62, 1, "Druckpunkt", "Mitte des Brustkorbs,").replace(/534/g, "540") + T(540, 96, "untere Hälfte des Brustbeins", { a: "start", s: 12.5, c: "#5b6878" });
    o += row(140, 2, "Unterlage", "fest, nicht weich").replace(/534/g, "540");
    o += `<rect x="499" y="190" width="205" height="52" rx="12" fill="#fff" stroke="${NV}" stroke-width="2"/>` + T(601, 212, "Tiefe", { s: 12, c: "#5b6878" }) + T(601, 232, "5 bis 6 cm", { s: 16, w: 800, c: NV, f: FD });
    o += `<rect x="499" y="254" width="205" height="52" rx="12" fill="#fff" stroke="${NV}" stroke-width="2"/>` + T(601, 276, "Frequenz", { s: 12, c: "#5b6878" }) + T(601, 296, "100 bis 120 pro Minute", { s: 16, w: 800, c: NV, f: FD });
    return `<svg viewBox="0 0 720 346" role="img" aria-label="Herzdruckmassage: Druckpunkt, Unterlage, Tiefe und Frequenz"><rect width="720" height="346" fill="#fbf8f3"/>${o}</svg>`;
  },
  atemlagerung: () => {
    const items = [["atemnot-kutschersitz", "Kutschersitz", "vorgebeugt, Arme auf den Knien"], ["atemnot-oberkoerper", "Oberkörper hoch", "im Bett, Arme mit Kissen gestützt"], ["atemnot-arme", "Arme abgestützt", "am Tisch, leicht vorgebeugt"]];
    let o = T(360, 28, "Nie flach hinlegen", { s: 16, w: 800, c: RD, f: FD });
    items.forEach(([n, t, s2], i) => {
      const x = 12 + i * 238, b = gimg(n, x, 44, 226, 206);
      o += b.svg + T(x + 113, 276, t, { s: 14, w: 700, c: NV, f: FD }) + T(x + 113, 294, s2, { s: 12.5, c: "#5b6878" });
    });
    return `<svg viewBox="0 0 720 312" role="img" aria-label="Lagerungen bei Atemnot: Kutschersitz, Oberkörper hoch, Arme abgestützt"><rect width="720" height="312" fill="#fbf8f3"/>${o}</svg>`;
  },
  essen: () => {
    const cards = [["aspiration-sicher", "Sicher", GR, "#eef7f1", ["Aufrecht, etwa 90 Grad, Kopf leicht nach vorne", "Danach 30 Minuten aufrecht bleiben"], 10, true], ["aspiration-gefaehrlich", "Gefährlich", RD, "#fbefee", ["Halb liegend im Bett, Kopf nach hinten", "Flüssigkeit gelangt leichter in die Luftröhre"], 370, false]];
    let o = "";
    cards.forEach(([n, t, c, bg, cap, x, ok]) => {
      o += `<rect x="${x}" y="10" width="340" height="350" rx="16" fill="#fbf8f3" stroke="${c}" stroke-width="2.5"/><circle cx="${x + 30}" cy="40" r="14" fill="${c}"/>`;
      o += ok ? `<path d="M${x + 23} 40l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M${x + 24} 34l12 12M${x + 36} 34l-12 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
      o += T(x + 54, 46, t, { a: "start", s: 18, w: 800, c, f: FD }) + gimg(n, x + 12, 64, 316, 226).svg;
      o += cap.map((l, i) => T(x + 170, 312 + i * 18, l, { s: 12.5, c: i ? "#5b6878" : "#17283b" })).join("");
    });
    return `<svg viewBox="0 0 720 370" role="img" aria-label="Sichere und gefährliche Haltung beim Essen und Trinken"><rect width="720" height="370" fill="#fff"/>${o}</svg>`;
  },
  blutstopp: () => {
    const st = [["blutung-druck", "Fest drücken", "Kompresse direkt auf die Wunde"], ["blutung-hochhalten", "Hochhalten", "über Herzhöhe"], ["blutung-druckverband", "Druckverband", "Kompresse, Polster, Binde"]];
    let o = "";
    st.forEach(([n, t, s2], i) => {
      const x = 12 + i * 238;
      o += NUM(x + 14, 28, i + 1, RD) + T(x + 36, 26, t, { a: "start", s: 15, w: 700, c: "#17283b", f: FD }) + T(x + 36, 44, s2, { a: "start", s: 12.5, c: "#5b6878" }) + gimg(n, x, 60, 226, 196).svg;
    });
    o += T(360, 290, "Handschuhe tragen. Blutet es durch: zweiten Verband darüber, nicht abnehmen.", { s: 13.5, w: 700, c: NV });
    return `<svg viewBox="0 0 720 312" role="img" aria-label="Starke Blutung stoppen: drücken, hochhalten, Druckverband"><rect width="720" height="312" fill="#fbf8f3"/>${o}</svg>`;
  },
  injektionsstellen: () => {
    const body = gimg("sc-stellen", 16, 12, 200, 290), sk = gimg("sc-schnitt", 404, 36, 306, 230);
    let o = body.svg + sk.svg;
    [["Oberarm", .642, .316], ["Bauch", .534, .41], ["Oberschenkel", .589, .62]].forEach(([t, fx, fy]) => {
      const [px, py] = gpt(body, fx, fy);
      o += GLN(px, py, 222, py) + T(228, py + 4.5, t, { a: "start", s: 13, w: 700, c: "#17283b", f: FD });
    });
    o += T(116, 322, "Geeignete Stellen (gelb)", { s: 12.5, c: "#5b6878" });
    [["Haut", .57], ["Subkutis", .68], ["Muskel", .775]].forEach(([t, fy]) => { o += T(396, gpt(sk, 0, fy)[1] + 4, t, { a: "end", s: 12, c: "#5b6878" }); });
    o += T(gpt(sk, .272, 0)[0] + 0, sk.y + sk.h + 22, "90° Standard", { s: 14, w: 800, c: NV, f: FD }) + T(gpt(sk, .725, 0)[0], sk.y + sk.h + 22, "45° bei dünner Person", { s: 14, w: 800, c: NV, f: FD });
    o += T(540, sk.y + sk.h + 48, "Ziel: das Unterhautfettgewebe, nicht den Muskel", { s: 12.5, c: "#5b6878" });
    return `<svg viewBox="0 0 720 330" role="img" aria-label="Geeignete Injektionsstellen und Einstichwinkel bei der subkutanen Injektion"><rect width="720" height="330" fill="#fbf8f3"/>${o}</svg>`;
  },
  fingerbeere: () => {
    const h = gimg("blut-fingerbeere", 130, 44, 190, 240), f = gimg("blut-fingerkuppe", 350, 44, 190, 240);
    let o = h.svg + f.svg;
    const [mx, my] = gpt(h, .5, .15);
    o += T(mx, 26, "Mittel- und Ringfinger", { s: 13, w: 800, c: GR, f: FD }) + GLN(mx, my - 8, mx, 32, GR);
    const [ix, iy] = gpt(h, .4, .42);
    o += T(12, iy - 6, "Daumen und", { a: "start", s: 12.5, c: "#5b6878" }) + T(12, iy + 10, "Zeigefinger meiden", { a: "start", s: 12.5, c: "#5b6878" }) + GLN(ix, iy, 124, iy + 4);
    o += T(h.x + h.w / 2, 306, "Handinnenfläche", { s: 13, w: 700, c: "#17283b", f: FD }) + T(f.x + f.w / 2, 306, "Fingerkuppe von vorne", { s: 13, w: 700, c: "#17283b", f: FD });
    const [sx, sy] = gpt(f, .633, .545), [cx2, cy2] = gpt(f, .5, .5), [dx, dy] = gpt(f, .636, .53);
    o += GLN(sx, sy - 24, 556, 104, GR) + T(562, 108, "seitlich stechen", { a: "start", s: 13, w: 800, c: GR, f: FD });
    o += GLN(cx2, cy2, 556, 150, RD) + T(562, 154, "nicht in die Mitte", { a: "start", s: 13, w: 800, c: RD, f: FD });
    o += GLN(dx, dy + 6, 556, 200) + T(562, 198, "kleiner Tropfen,", { a: "start", s: 12.5, c: "#5b6878" }) + T(562, 214, "ohne Quetschen", { a: "start", s: 12.5, c: "#5b6878" });
    return `<svg viewBox="0 0 720 324" role="img" aria-label="Kapilläre Blutentnahme: die richtige Stelle an der Fingerbeere"><rect width="720" height="324" fill="#fbf8f3"/>${o}</svg>`;
  },
  ellenbeuge: () => {
    const a = gimg("blut-ellenbeuge", 10, 56, 700, 340);
    let o = a.svg;
    const [tx, ty] = gpt(a, .156, .39), [jx, jy] = gpt(a, .378, .5), [cx, cy] = gpt(a, .535, .51), [bx, by] = gpt(a, .62, .58);
    o += T(tx, 22, "Stauschlauch", { s: 13, w: 800, c: NV, f: FD }) + T(tx, 38, "max. etwa 1 Minute", { s: 11.5, c: "#5b6878" }) + GLN(tx, ty - 28, tx, 44, NV);
    o += `<circle cx="${jx.toFixed(1)}" cy="${jy.toFixed(1)}" r="16" fill="none" stroke="${RD}" stroke-width="3"/>` + GLN(jx, jy - 16, jx + 60, 40, RD) + T(jx + 68, 28, "V. mediana cubiti", { a: "start", s: 13.5, w: 800, c: RD, f: FD }) + T(jx + 68, 44, "erste Wahl", { a: "start", s: 12, c: "#5b6878" });
    o += GLN(cx, cy, cx + 50, cy - 70, "#3f6aa8") + T(cx + 56, cy - 70, "V. cephalica", { a: "start", s: 13, w: 800, c: "#3f6aa8", f: FD });
    o += GLN(bx, by, bx + 50, by + 56, "#3f6aa8") + T(bx + 56, by + 60, "V. basilica", { a: "start", s: 13, w: 800, c: "#3f6aa8", f: FD });
    const ly = a.y + a.h + 14;
    o += `<path d="M${tx.toFixed(1)} ${ly}v10H${jx.toFixed(1)}v-10" fill="none" stroke="${NV}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` + T((tx + jx) / 2, ly + 42, "etwa eine Handbreit (7 bis 10 cm)", { s: 13.5, w: 700, c: NV, f: FD });
    o += T(40, ly + 14, "Oberarm", { a: "start", s: 12, c: "#5b6878" }) + T(690, ly + 14, "Unterarm, Hand", { a: "end", s: 12, c: "#5b6878" });
    const H = Math.round(ly + 62);
    return `<svg viewBox="0 0 720 ${H}" role="img" aria-label="Venenpunktion: die richtige Vene in der Ellenbeuge"><rect width="720" height="${H}" fill="#fbf8f3"/>${o}</svg>`;
  },
  erstickung: () => {
    const c1 = gimg("verschlucken-rueckenschlaege", 252, 104, 210, 160), c2 = gimg("verschlucken-heimlich", 492, 104, 210, 160);
    let s = BOXF(250, 16, 220, 64, 0, "Kann die Person husten?", ["sprechen, atmen?"]);
    s += BOXF(20, 120, 210, 84, 0, "Ja: leicht", ["kräftig husten lassen,", "bei ihr bleiben, melden"]);
    s += `<rect x="248" y="100" width="218" height="232" rx="14" fill="#fdf1ef" stroke="${RD}" stroke-width="2"/><rect x="488" y="100" width="218" height="232" rx="14" fill="#fdf1ef" stroke="${RD}" stroke-width="2"/>` + c1.svg + c2.svg;
    s += NUM(272, 124, 1, RD) + NUM(512, 124, 2, RD);
    s += T(357, 286, "5 Rückenschläge", { s: 14, w: 800, c: RD, f: FD }) + T(357, 302, "vorbeugen, zwischen", { s: 12, c: "#5b6878" }) + T(357, 318, "die Schulterblätter", { s: 12, c: "#5b6878" });
    s += T(597, 286, "5 Kompressionen", { s: 14, w: 800, c: RD, f: FD }) + T(597, 302, "Oberbauch (Heimlich),", { s: 12, c: "#5b6878" }) + T(597, 318, "dann wieder Schritt 1", { s: 12, c: "#5b6878" });
    s += BOXF(270, 354, 430, 56, 0, "Bewusstlos: hinlegen, alarmieren, Herzdruckmassage", [], true);
    s += ARR("M300 80L170 118") + ARR("M360 80v18", RD) + ARR("M468 200h18", RD) + ARR("M597 332v20", RD);
    s += T(214, 96, "ja", { s: 12.5, w: 700, c: NV, f: FD }) + T(372, 96, "nein", { a: "start", s: 12.5, w: 700, c: RD, f: FD });
    s += `<path d="M600 100c0-26-40-30-140-30" stroke="${RD}" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#nb)"/>` + T(606, 86, "abwechseln", { a: "start", s: 12, w: 700, c: RD, f: FD });
    s += T(40, 258, "Hilfe rufen!", { a: "start", s: 15, w: 800, c: RD, f: FD });
    return `<svg viewBox="0 0 720 426" role="img" aria-label="Vorgehen bei Verschlucken">${DEFS}<rect width="720" height="426" fill="#fff"/>${s}</svg>`;
  }
});

const HERO_SCENE = {
  "6r": { src: "/assets/illustrations/pflege/6r.webp", w: 1152, h: 864, photo: true, alt: "Hände richten Medikamente an einem Medikamentenwagen, daneben Wasserglas und Patientenarmband" },
  "abcde": { src: "/assets/illustrations/pflege/abcde.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson beurteilt eine Patientin im Bett, daneben ein Monitor" },
  "angehoerige": { src: "/assets/illustrations/pflege/angehoerige.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson im Gespräch mit einer Angehörigen am Bett einer Patientin" },
  "aphasie": { src: "/assets/illustrations/pflege/aphasie.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson zeigt einem Patienten Bildkarten zur Verständigung" },
  "aspiration": { src: "/assets/illustrations/pflege/aspiration.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson reicht einem aufrecht sitzenden Patienten einen Löffel" },
  "atemnot": { src: "/assets/illustrations/pflege/atemnot.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson unterstützt einen Patienten in Atemnot beim aufrechten Sitzen, Sauerstoffgerät daneben" },
  "ausscheidung": { src: "/assets/illustrations/pflege/ausscheidung.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson mit Handschuhen prüft eine Urinflasche, daneben Tablet und Beobachtungsblatt" },
  "bewusstlos": { src: "/assets/illustrations/pflege/bewusstlos.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson bei einer Person in stabiler Seitenlage am Boden" },
  "bls-aed": { src: "/assets/illustrations/pflege/bls-aed.webp", w: 1152, h: 864, photo: true, alt: "Zwei Pflegefachpersonen bei Herzdruckmassage mit AED an einer Person am Boden" },
  "blut-kapillaer": { src: "/assets/illustrations/pflege/blut-kapillaer.webp", w: 1152, h: 864, photo: true, bleed: true, alt: "Hand mit Handschuh nimmt Blut an der Fingerbeere ab, daneben Blutzuckermessgerät" },
  "blut-venoes": { src: "/assets/illustrations/pflege/blut-venoes.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson nimmt einer sitzenden Person am Oberarm venös Blut ab, Röhrchen auf dem Tisch" },
  "blutung": { src: "/assets/illustrations/pflege/blutung.webp", w: 1152, h: 864, photo: true, bleed: true, alt: "Hände mit Handschuhen legen einen Druckverband an einen blutenden Unterarm" },
  "datenschutz": { src: "/assets/illustrations/pflege/datenschutz.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson schliesst einen Aktenschrank ab, im Hintergrund ein gesperrter Bildschirm" },
  "deeskalation": { src: "/assets/illustrations/pflege/deeskalation.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson in ruhiger, offener Haltung gegenüber einer aufgebrachten Person" },
  "dekubitus": { src: "/assets/illustrations/pflege/dekubitus.webp", w: 1152, h: 864, photo: true, alt: "Zwei Pflegefachpersonen lagern einen Patienten im Bett zur Seite" },
  "delegation": { src: "/assets/illustrations/pflege/delegation.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson übergibt einer Kollegin ein Klemmbrett mit Aufgabenliste" },
  "delir": { src: "/assets/illustrations/pflege/delir.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson sitzt ruhig bei einer verwirrten Patientin, Uhr und Kalender im Zimmer" },
  "demenz": { src: "/assets/illustrations/pflege/demenz.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson blättert mit einer älteren Person in einem Fotoalbum" },
  "diabetes": { src: "/assets/illustrations/pflege/diabetes.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson misst bei einem Patienten den Blutzucker, Insulin-Pen auf dem Tisch" },
  "dokumentation": { src: "/assets/illustrations/pflege/dokumentation.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson tippt am Computer in der Patientenakte, eine Kollegin schaut zu" },
  "epilepsie": { src: "/assets/illustrations/pflege/epilepsie.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson schützt eine Person in Seitenlage nach einem Anfall und kontrolliert die Zeit" },
  "ernaehrung": { src: "/assets/illustrations/pflege/ernaehrung.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson reicht einem Patienten am Tisch einen Becher, Tablett mit Essen" },
  "feedback": { src: "/assets/illustrations/pflege/feedback.webp", w: 1152, h: 864, photo: true, alt: "Zwei Pflegefachpersonen im Feedbackgespräch am Tisch" },
  "fehlerkultur": { src: "/assets/illustrations/pflege/fehlerkultur.webp", w: 1152, h: 864, photo: true, alt: "Team bespricht gemeinsam ein Ereignis, im Hintergrund eine Pinnwand mit Kreislauf-Symbol" },
  "haendehygiene": { src: "/assets/illustrations/pflege/haendehygiene.webp", w: 1152, h: 864, photo: true, bleed: true, alt: "Hände werden unter einem Wandspender desinfiziert, im Hintergrund ein Patientenbett" },
  "herzinsuffizienz": { src: "/assets/illustrations/pflege/herzinsuffizienz.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson prüft die Beine einer Patientin auf Ödeme, daneben Trinkmengen-Glas" },
  "isolation": { src: "/assets/illustrations/pflege/isolation.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson in Schutzkittel und Maske vor einem Isolationszimmer" },
  "koerperpflege": { src: "/assets/illustrations/pflege/koerperpflege.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson unterstützt eine Patientin im Bad beim Waschen am Waschbecken" },
  "konflikte": { src: "/assets/illustrations/pflege/konflikte.webp", w: 1152, h: 864, photo: true, alt: "Zwei Teammitglieder im Gespräch über einen Konflikt, Tablet auf dem Tisch" },
  "kontrakturen": { src: "/assets/illustrations/pflege/kontrakturen.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson bewegt das Handgelenk eines Patienten sanft durch" },
  "lagerung": { src: "/assets/illustrations/pflege/lagerung.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson stellt Medikamente in einen Kühlschrank mit Thermometer" },
  "lernen": { src: "/assets/illustrations/pflege/lernen.webp", w: 1152, h: 864, photo: true, alt: "Lernende und Pflegefachperson lernen gemeinsam mit Tablet und Karteikarten" },
  "mobilisation": { src: "/assets/illustrations/pflege/mobilisation.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson hilft einem Patienten beim Aufstehen an der Bettkante, Rollstuhl bereit" },
  "notfall-erkennen": { src: "/assets/illustrations/pflege/notfall-erkennen.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson drückt den Notfallknopf bei einer Person mit Brustschmerzen" },
  "palliative-care": { src: "/assets/illustrations/pflege/palliative-care.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson hält die Hand einer Patientin, eine Angehörige sitzt daneben" },
  "peg": { src: "/assets/illustrations/pflege/peg.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson spült bei einem Patienten die PEG-Sonde, Sondennahrung am Ständer" },
  "pflegeprozess": { src: "/assets/illustrations/pflege/pflegeprozess.webp", w: 1152, h: 864, photo: true, alt: "Zwei Pflegefachpersonen vor einem Kreislauf mit sechs Schritten" },
  "positionierung": { src: "/assets/illustrations/pflege/positionierung.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson lagert einen Patienten im Bett mit Kissen in Seitenlage" },
  "psa": { src: "/assets/illustrations/pflege/psa.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson in Schutzkittel und Maske zieht Handschuhe an, daneben Materialwagen" },
  "resilienz": { src: "/assets/illustrations/pflege/resilienz.webp", w: 1152, h: 864, photo: true, alt: "Zwei Pflegefachpersonen machen Pause mit Tee in einem ruhigen Raum mit Pflanzen" },
  "rollen": { src: "/assets/illustrations/pflege/rollen.webp", w: 1152, h: 864, photo: true, alt: "Pflegeteam bespricht vor einer Tafel die Rollen im Team" },
  "sc-injektion": { src: "/assets/illustrations/pflege/sc-injektion.webp", w: 1152, h: 864, photo: true, bleed: true, alt: "Hände mit Handschuhen setzen eine subkutane Injektion, Abwurfbehälter daneben" },
  "schlaganfall": { src: "/assets/illustrations/pflege/schlaganfall.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson prüft bei einem Patienten Gesicht und Arm auf Anzeichen eines Schlaganfalls" },
  "schmerz": { src: "/assets/illustrations/pflege/schmerz.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson zeigt einer Patientin eine Schmerzskala mit Gesichtern auf dem Tablet" },
  "sht": { src: "/assets/illustrations/pflege/sht.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson kontrolliert einen Patienten mit Kopfverband, Infusionsständer daneben" },
  "sturz": { src: "/assets/illustrations/pflege/sturz.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson begleitet einen Patienten mit Rollator durch den Gang, Schild für nassen Boden" },
  "thrombose": { src: "/assets/illustrations/pflege/thrombose.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson kontrolliert die Beine eines Patienten mit Kompressionsstrümpfen im Bett" },
  "transkulturell": { src: "/assets/illustrations/pflege/transkulturell.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson im Gespräch mit zwei Frauen unterschiedlicher Herkunft am Tisch" },
  "verschlucken": { src: "/assets/illustrations/pflege/verschlucken.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson hilft einer Person mit Rückenschlägen bei Verschlucken" },
  "vitalzeichen": { src: "/assets/illustrations/pflege/vitalzeichen.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson misst bei einem jungen Patienten im Bett den Blutdruck, Pulsoximeter am Finger" },
  "wundversorgung": { src: "/assets/illustrations/pflege/wundversorgung.webp", w: 1152, h: 864, photo: true, bleed: true, alt: "Pflegefachperson mit Handschuhen versorgt eine Wunde am Unterarm, Material auf dem Tablett" },
  "interprofessionell": { src: "/assets/illustrations/pflege/interprofessionell.webp", w: 1152, h: 864, photo: true, alt: "Interprofessionelles Team im Gespräch am Tisch" },
  "sbar": { src: "/assets/illustrations/pflege/sbar.webp", w: 1152, h: 864, photo: true, alt: "Pflegefachperson übergibt mit einem Klemmbrett strukturiert an eine Kollegin" },
  "ipa": { src: "/assets/illustrations/pflege/ipa.webp", w: 1152, h: 864, photo: true, alt: "Lernende und Berufsbildnerin gehen eine Checkliste für die IPA durch" },
  "lernbegleitung": { src: "/assets/illustrations/pflege/lernbegleitung.webp", w: 1152, h: 864, photo: true, alt: "Lernende schreibt in ihr Lerntagebuch, die Berufsbildnerin hört zu und gibt ein Daumen hoch" }
};
const ILLU_ICONS = {"clean-hands-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M36.826 13.643L34.5 6.111l-2.326 7.532l-4.5 2.143l4.52 2.152l2.306 6.59l2.306-6.59l4.52-2.152zm-3 1.428l.674-2.182l.674 2.183l1.5.714l-1.48.705l-.694 1.982l-.694-1.982l-1.48-.705z\" clip-rule=\"evenodd\"/><path d=\"m19 16l1-4l1 4l3 1l-3 1l-1 4l-1-4l-3-1z\"/><path fill-rule=\"evenodd\" d=\"M13 39.75v.246a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V29.001a2 2 0 0 1 2-2h3a2 2 0 0 1 1.947 1.539c1.324-.477 2.871-1.045 3.344-1.261c.402-.183.866-.245 1.252-.268a9 9 0 0 1 1.195.021a15 15 0 0 1 1.328.168l.023.004l.007.001h.003l.018.004l6.69 1.5l.041.014l.011.004l.046.014l.189.054c.165.046.402.107.685.169c.575.125 1.3.242 1.975.242c.624 0 1.27.233 1.614.865c.296.542.227 1.138.117 1.55c-.139.514-.425 1.054-.788 1.513c.49-.185 1.027-.404 1.603-.64l.123-.05c1.623-.667 3.547-1.457 5.245-1.737c1.94-.321 3.351.383 3.991 1.632c.57 1.112.438 2.571-.42 3.45c-.215.221-.543.453-.872.666c-.352.229-.785.486-1.266.76a86 86 0 0 1-3.355 1.782c-2.372 1.203-4.858 2.373-5.648 2.662c-.916.335-1.9.367-2.845.318a38 38 0 0 1-1.709-.145a55 55 0 0 0-1.25-.115c-1.928-.146-3.408-.617-4.77-1.05l-.166-.053c-1.408-.446-2.718-.843-4.453-.913c-.396-.016-1.188.014-1.905.048m4.12-10.651c.065-.03.235-.073.538-.091c.284-.017.608-.006.925.018a13 13 0 0 1 1.132.143h.003l6.567 1.473l.045.014q.083.026.23.066c.194.054.468.125.793.196c.585.128 1.37.262 2.168.285a2.4 2.4 0 0 1-.284.543c-.16.232-.335.411-.479.514c-.416.298-.752.422-.956.475a1.3 1.3 0 0 1-.212.04h-.022l-5.362-.064l-.19 1.984l.178-.984l-.178.984l.053.01l.153.027l.556.098c.467.082 1.108.192 1.806.306c1.374.224 3.03.472 3.97.529c.65.04 1.406-.16 2.109-.395c.733-.245 1.562-.584 2.396-.926c1.717-.704 3.466-1.421 4.935-1.664c1.27-.21 1.723.254 1.885.571c.233.455.107.96-.072 1.142c-.043.045-.2.172-.528.385c-.306.197-.701.434-1.165.697a84 84 0 0 1-3.272 1.738c-2.392 1.213-4.772 2.326-5.432 2.568c-.534.196-1.195.243-2.054.199a29 29 0 0 1-1.515-.129a52 52 0 0 0-1.396-.128c-1.692-.128-2.978-.537-4.357-.975l-.125-.04c-1.428-.453-2.956-.924-4.977-1.005c-.455-.018-1.265.01-1.986.044v-7.101c1.406-.503 3.487-1.258 4.12-1.547m2.796-.91l.183-.983zM11 29H8v10.995h3z\" clip-rule=\"evenodd\"/></g>","ppe-sanitizer-outline":"<g fill=\"currentColor\"><path d=\"M25 29h5v2h-5v5h-2v-5h-5v-2h5v-5h2z\"/><path fill-rule=\"evenodd\" d=\"M13.927 9.048a8.8 8.8 0 0 0-1.559 1.948l-1.736-.992a10.7 10.7 0 0 1 1.94-2.427C13.43 6.787 14.625 6 16 6h17v2h-8v6h4a2 2 0 0 1 2 2v2h1a6 6 0 0 1 6 6v15a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V24a6 6 0 0 1 6-6h1v-2a2 2 0 0 1 2-2h4V8h-7c-.624 0-1.346.38-2.073 1.048M12 24a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v15a1 1 0 0 1-1 1H13a1 1 0 0 1-1-1zm17-8v2H19v-2z\" clip-rule=\"evenodd\"/></g>","heartbeat-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M23.581 11.867a2.5 2.5 0 0 1 4.756-.254l3.75 9.887h2.582a5 5 0 1 1 0 5h-4.307a2.5 2.5 0 0 1-2.337-1.613l-1.587-4.183l-4.036 15.429a2.5 2.5 0 0 1-4.765.23l-4.713-12.824l-.597 1.52A2.5 2.5 0 0 1 10 26.647H4v-2h6a.5.5 0 0 0 .466-.317l2.519-6.421l6.529 17.765a.5.5 0 0 0 .953-.046l5.62-21.486l3.808 10.036a.5.5 0 0 0 .467.323h5.68a3 3 0 1 0 0-1h-5.335l-4.24-11.177a.5.5 0 0 0-.95.05l-5.614 21.459l-6.434-17.504a.5.5 0 0 0-.934-.01l-2.876 7.328H4v-2h4.295l2.378-6.06a2.5 2.5 0 0 1 4.674.052l4.234 11.521z\" clip-rule=\"evenodd\"/>","thermometer-digital-outline":"<g fill=\"currentColor\"><path d=\"m35.972 39.531l-1.867 1.193l1.789 2.8a1.108 1.108 0 0 0 1.867-1.192zM24.057 20.107l-4.91-7.685l-2.561 1.636l4.909 7.685z\"/><path fill-rule=\"evenodd\" d=\"m33.032 39.036l.1.157L35 38l-.1-.157c-7.104-11.145-7.1-13.677-7.1-15.093c0-.343.001-.62-.1-.94a20 20 0 0 1-.363-1.317c-.207-.833-.364-1.466-.978-2.427l-8.482-13.28a2 2 0 0 0-2.762-.61L10.8 6.934a2 2 0 0 0-.609 2.762l8.484 13.281c.614.96 1.123 1.37 1.791 1.907c.306.246.645.519 1.043.883c.247.227.5.343.812.487c1.285.592 3.587 1.653 10.711 12.783M11.877 8.618l4.314-2.756l1.699 2.66l-4.32 2.748zm2.77 4.337l4.32-2.748l5.708 8.936c.434.68.53 1.057.722 1.832l.003.012c.094.38.211.852.394 1.427v.008l.002.014q.003.028.004.106c.002.055.001.116.001.206c-.001.89.032 2.066.9 4.32c-1.68-1.735-2.734-2.259-3.543-2.632l-.188-.087l-.094-.049l-.006-.004l-.013-.007a22 22 0 0 0-1.128-.957l-.01-.008c-.622-.5-.924-.745-1.358-1.425z\" clip-rule=\"evenodd\"/></g>","pulse-oximeter-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M6 14v1.574l.23.3a4 4 0 0 1 .82 2.427V19.7a4 4 0 0 1-.82 2.427l-.23.3V24h11.65c3.048 0 5.35-2.33 5.35-5s-2.302-5-5.35-5zm-.425-2C4.705 12 4 12.672 4 13.5v2.074a2 2 0 0 0 .41 1.214l.23.3a2 2 0 0 1 .41 1.213V19.7a2 2 0 0 1-.41 1.213l-.23.3A2 2 0 0 0 4 22.426V24.5c0 .828.705 1.5 1.575 1.5H17.65c4.06 0 7.35-3.134 7.35-7s-3.29-7-7.35-7z\" clip-rule=\"evenodd\"/><path d=\"M22 19a2 2 0 1 1-4 0a2 2 0 0 1 4 0\"/><path fill-rule=\"evenodd\" d=\"M15 17h-5v4h5zm-7-2v8h9v-8zm15 6.038v2h4.06a3.824 3.824 0 0 0 1.308 5.056a3.827 3.827 0 0 0 2.96 6.252h.676A3.827 3.827 0 0 0 35.368 40h8.617v-2h-8.617a1.827 1.827 0 1 1 0-3.654h4.045v-2h-8.084a1.827 1.827 0 0 1 0-3.654h5.352v-2h-6.258a1.827 1.827 0 1 1 0-3.654h6.259v-2zm.5-3.654h15.812c2.184 0 2.787-3.003.772-3.846l-4.756-1.989a1.628 1.628 0 0 1 1.206-3.024L44 11.25V9.226l-6.754-2.57a3.63 3.63 0 0 0-3.8.77c-1.887 1.809-1.301 4.96 1.11 5.968l4.756 1.99H23.5z\" clip-rule=\"evenodd\"/></g>","hospitalized-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M32 9a1 1 0 0 1-1-1V6h-2v2c0 1.306.835 2.418 2 2.83V12h-1a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-1v-1h5v12.066H20.11a.3.3 0 0 1-.218-.09l-.366-.37l.369-.367a3.77 3.77 0 0 0 .001-5.333l-1.8-1.8a3.77 3.77 0 0 0-5.333-.003l-.704.704a3.95 3.95 0 0 0-3.892 1.021a4.034 4.034 0 0 0 0 5.676l.833.839V34H6v2h3.05a3.5 3.5 0 1 0 4.899 0h20.102a3.5 3.5 0 1 0 4.899 0H42v-2h-4v-3h.066C40.24 31 42 29.224 42 27.033a3.97 3.97 0 0 0-2-3.455V11a2 2 0 0 0-2-2zm-18.174 7.868l4.29 4.32l.365-.364a1.77 1.77 0 0 0 0-2.504l-1.8-1.8a1.77 1.77 0 0 0-2.504-.002zm2.45 13.8c.21.212.497.332.796.332H36v3H11v-8.644zm2.198-6.283c.431.434 1.02.681 1.636.681h17.956c1.052 0 1.934.865 1.934 1.967S39.119 29 38.066 29H17.438l-7.852-7.905a2.034 2.034 0 0 1 0-2.857a1.953 1.953 0 0 1 2.782 0zM13 38.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0M36.5 40a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3M31 18v-4h2v4z\" clip-rule=\"evenodd\"/>","warning-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M21 11.818C21 10.174 22.435 9 24 9s3 1.174 3 2.818v16.364C27 29.826 25.565 31 24 31s-3-1.174-3-2.818zM24 11c-.644 0-1 .454-1 .818v16.364c0 .364.356.818 1 .818s1-.454 1-.818V11.818c0-.364-.356-.818-1-.818m0 24a1 1 0 1 0 0 2a1 1 0 0 0 0-2m-3 1a3 3 0 1 1 6 0a3 3 0 0 1-6 0\" clip-rule=\"evenodd\"/>","book-outline":"<g fill=\"currentColor\"><path d=\"M30 19h-5v-5h-2v5h-5v2h5v5h2v-5h5z\"/><path fill-rule=\"evenodd\" d=\"M9 10a5 5 0 0 1 5-5h24a1 1 0 0 1 1 1v30a1 1 0 0 1-1 1H14a3 3 0 0 0-3 3v1h27v2H10a1 1 0 0 1-1-1zm5 25a4.98 4.98 0 0 0-3 1V10a3 3 0 0 1 3-3h23v28z\" clip-rule=\"evenodd\"/></g>","stethoscope-outline":"<g fill=\"currentColor\"><path d=\"M12 10a2 2 0 1 0-1.732-3H10a3 3 0 0 0-3 3v9h2v-9a1 1 0 0 1 1-1h.268A2 2 0 0 0 12 10\"/><path fill-rule=\"evenodd\" d=\"M10.16 19H7c-.552 0-1.005.449-.955.999A11 11 0 0 0 14 29.583V32c0 1.306.835 2.418 2 2.83a7.25 7.25 0 0 0 14.5-.08v-4a3.75 3.75 0 1 1 7.5 0v2.42a3.001 3.001 0 1 0 2 0v-2.42a5.75 5.75 0 0 0-11.5 0v4a5.25 5.25 0 0 1-10.5.08A3 3 0 0 0 20 32v-2.417a11 11 0 0 0 7.955-9.584c.05-.55-.403-.999-.955-.999v-9a3 3 0 0 0-3-3h-.268A2 2 0 0 0 20 8a2 2 0 0 0 3.732 1H24a1 1 0 0 1 1 1v9h-1.16c-.552 0-.991.45-1.085.995a5.84 5.84 0 0 1-11.51 0c-.094-.544-.533-.995-1.085-.995m14.42 2h1.195a9 9 0 0 1-17.55 0H9.42a7.84 7.84 0 0 0 15.16 0M39 35a1 1 0 1 1 0 2a1 1 0 0 1 0-2m-21-5v2a1 1 0 1 1-2 0v-2z\" clip-rule=\"evenodd\"/></g>","physical-therapy-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M39 8H9a1 1 0 0 0-1 1v30a1 1 0 0 0 1 1h30a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1M9 6a3 3 0 0 0-3 3v30a3 3 0 0 0 3 3h30a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3z\"/><path d=\"M31.477 13.746a3.746 3.746 0 1 1-7.493 0a3.746 3.746 0 0 1 7.493 0M14 30h5.828l4.394 4.336l2.066 4.764a2 2 0 0 0 3.67-1.592l-2.22-5.12a2 2 0 0 0-.43-.627L25.522 30H34a2 2 0 0 1 2 2v8h2v-8a4 4 0 0 0-4-4h-3.128a2 2 0 0 0-.42-3.945c-1.754-.04-2.28-.332-2.657-.671c-.253-.229-.536-.576-.928-1.178c-.282-.432-.572-.919-.928-1.516l-.493-.823l-.043-.07a9 9 0 0 0-.446-.692c-.195-.263-.556-.69-1.162-.942c-.609-.254-1.174-.21-1.523-.155a9 9 0 0 0-.98.238c-.868.249-1.591.908-2.065 1.423a10 10 0 0 0-1.5 2.169c-.805 1.558-1.505 3.913-.513 6.11l.024.052H14a4 4 0 0 0-4 4v8h2v-8a2 2 0 0 1 2-2m15.33-2h-5.834l-.956-.943l1.513-1.891c.318.426.666.83 1.066 1.19c1.175 1.058 2.53 1.498 4.211 1.644m-12.458 2.087l3.276 3.142l-.829 2.797q-.076.257-.218.486l-1.766 2.846a2 2 0 0 1-3.399-2.109l1.625-2.617l1.103-3.723z\"/></g>","medicines-outline":"<g fill=\"currentColor\"><path d=\"M37.084 15.735a1 1 0 1 0 .448-1.949l-6.616-1.52a1 1 0 1 0-.448 1.948z\"/><path fill-rule=\"evenodd\" d=\"M34 22a8 8 0 1 0 0-16a8 8 0 0 0 0 16m0-2a6 6 0 1 0 0-12a6 6 0 0 0 0 12M16.778 9.245c-.647-1.532-2.813-1.686-3.682-.263L6.292 20.115c-.785 1.284.092 2.924 1.623 3.033l11.866.846c1.53.11 2.644-1.388 2.06-2.77zm-1.967.768l-.009.012L8.01 21.14l.002.002l.01.004a.1.1 0 0 0 .036.007l11.867.846h.038a.1.1 0 0 0 .029-.015l-5.056-11.96l-.004-.01a.1.1 0 0 0-.054-.014a.13.13 0 0 0-.062.009l-.003.001v.001zM35.385 36.36a6 6 0 0 0-5.071-10.876l-10.876 5.07a6 6 0 1 0 5.071 10.877zm-15.102-3.992a4 4 0 1 0 3.381 7.25l4.466-2.083l-3.38-7.25zm9.66 4.322l-3.381-7.25l4.597-2.144a4 4 0 1 1 3.38 7.25z\" clip-rule=\"evenodd\"/></g>","thermometer-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M23.995 44.077a7.96 7.96 0 0 0 3.963-1.053l.05.05l.198-.197a8 8 0 0 0 3.782-6.806a7.99 7.99 0 0 0-3.056-6.283a5 5 0 0 0 .05-.715l-.016-20a5 5 0 0 0-10 .008l.016 20q0 .365.051.715a8 8 0 0 0 4.961 14.282m-3.716-12.716l-.006.004q-.323.256-.609.552l8.49 8.477q.3-.289.557-.615zm-2.071 3.1q.125-.446.312-.86l7.952 7.94q-.413.188-.858.313zm-.122 2.704a6.01 6.01 0 0 0 4.824 4.816zm2.9-7.924l8.709 8.694q.15-.46.224-.947l-8.938-8.923l.001 1.015q0 .081.005.161m-.007-4.004l8.551 8.537a6 6 0 0 0-1.835-2.415a2 2 0 0 1-.749-1.336l-5.953-5.943h-.015zm2.842-1.16l3.16 3.155l-.001-1.172l-1.987-1.983zm-2.844-1.997l6-.005l-.002-2l-2 .002a1 1 0 1 1-.002-2l2-.002l-.002-2l-2 .002a1 1 0 0 1-.001-2l2-.002l-.002-2l-2 .002a1 1 0 0 1-.001-2l2-.002l-.001-1a3 3 0 0 0-6 .005z\" clip-rule=\"evenodd\"/>","medicine-bottle-outline":"<g fill=\"currentColor\"><path d=\"M23 23v5h-5v2h5v5h2v-5h5v-2h-5v-5z\"/><path fill-rule=\"evenodd\" d=\"M9 7a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3v23a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V18a3 3 0 0 1-3-3zm5 11h20v23a1 1 0 0 1-1 1H15a1 1 0 0 1-1-1zm22-2h-4V6h4a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1M30 6h-5v10h5zM12 6h4v10h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1m6 10V6h5v10z\" clip-rule=\"evenodd\"/></g>","neurology-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M29.584 22.873c1.16 0 2.292-.315 3.25-.904a6.25 6.25 0 0 0 3.29.884l3.72-1.22c1.047-.779 1.767-1.858 2.037-3.058s.076-2.446-.552-3.532c-.627-1.085-1.65-1.944-2.895-2.431c-.285-1.162-1.001-2.2-2.031-2.944l-3.63-1.145h-.41c-.807-1.062-2.019-1.82-3.406-2.129L21.174 6c-1.294.097-2.514.583-3.463 1.38a6.8 6.8 0 0 0-1.37-.147a6.25 6.25 0 0 0-3.144.845c-.935.549-1.675 1.33-2.128 2.25L8.11 12.216c-.736.899-1.132 1.987-1.13 3.103a4.3 4.3 0 0 0 .204 1.382c-.775.907-1.193 2.022-1.185 3.168c-.002 1.329.561 2.607 1.574 3.573c.081.951.45 1.864 1.066 2.64a5.73 5.73 0 0 0 2.428 1.762a8.5 8.5 0 0 1 2.777 2.492a7.5 7.5 0 0 1 1.31 3.329h7.637v-5.526a4.87 4.87 0 0 1 .876-2.776a5.66 5.66 0 0 1 2.373-1.94c.55-.188.684-.443.85-.756c.11-.208.234-.442.503-.698c.233.143.414.27.571.381c.487.343.743.523 1.62.523m4.448-2.528a4.25 4.25 0 0 0 1.79.496l3.056-1.002c.558-.485.912-1.087 1.052-1.71a2.88 2.88 0 0 0-.332-2.09c-.385-.666-1.04-1.236-1.893-1.57l-.967-.379l-.247-1.008a3.1 3.1 0 0 0-1.032-1.62l-2.994-.945h-1.093l-.6-.79c-.476-.625-1.21-1.119-2.1-1.35l-7.462-.378a4.1 4.1 0 0 0-2.213.908l-.748.627l-.954-.203a5 5 0 0 0-.957-.103c-.77.002-1.51.206-2.129.569s-1.076.862-1.347 1.41l-.247.5l-3.125 1.996c-.342.5-.51 1.057-.509 1.607v.035q-.006.375.11.744l.338 1.06l-.723.846c-.478.558-.71 1.212-.706 1.855v.016c0 .75.315 1.513.954 2.123l.548.523l.064.753c.047.545.26 1.088.64 1.568c.384.483.926.885 1.585 1.14l.135.053l.126.071q.22.124.432.258l-.006.004c2.719 1.659 3.872 4.073 4.264 5.307h.612v-7.293l-2.203-1.959l-1.496 1.496a1 1 0 0 1-1.414-1.414l1.792-1.792l-.538-2.957l-2.436-1.218a1 1 0 1 1 .895-1.789l2.377 1.188l2.911-1.852l-.905-2.415a1 1 0 0 1 1.872-.702l.973 2.595h1.077l.514-1.029l-.815-1.902a1 1 0 1 1 1.838-.788l.702 1.638l2.788.507l.011-.01l1.803-1.44a1 1 0 0 1 1.25 1.562l-1.205.963l1.335 1.717l.513-1.025a1 1 0 0 1 .895-.553h2.162a1 1 0 1 1 0 2h-1.544l-.269.536l1.67.371q.12.027.23.082l1.441.72a1 1 0 1 1-.894 1.79l-1.332-.666l-3.123-.694a1 1 0 0 1-.572-.363l-2.289-2.942l-2.773-.504q-.06.05-.13.09l-.587 1.177v.565h1.162a1 1 0 0 1 .447.106l2.883 1.441a1 1 0 1 1-.894 1.79l-2.672-1.337h-.926v1.523a1 1 0 0 1-2 0v-3.324h-1.232l-3.151 2.005l.539 2.963l2.985 2.654a1 1 0 0 1 .336.748v7.742h1.438V28.1c0-2.702 1.509-4.36 2.333-5.145c.66-.628 1.65-1.157 2.063-1.344c.082-.183.361-.66.824-1.097l1.125-1.067c1.238.708 2.199 1.418 2.199 1.418s1.281-.07 1.863-.304c.466-.188 1.278-.709 1.625-.946z\" clip-rule=\"evenodd\"/><path d=\"M15 38h8v-2h-8zm8 4h-8v-2h8z\"/></g>","eye-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M26.393 18.466a6 6 0 1 0 3.627 4.752a3 3 0 0 0-3.626-4.752M24.07 28a4 4 0 1 1 1.055-7.86A3 3 0 1 0 28.07 24a4 4 0 0 1-4 4M29 21a1 1 0 1 1-2 0a1 1 0 0 1 2 0\"/><path d=\"M5.196 20.864c3.408-3.858 9.885-8.771 18.626-8.863L24 12h.07c8.866 0 15.433 4.97 18.873 8.864a4.71 4.71 0 0 1 0 6.272C39.503 31.03 32.936 36 24.07 36H24l-.178-.001c-8.74-.092-15.218-5.005-18.626-8.863a4.71 4.71 0 0 1 0-6.272m1.499 1.324a2.71 2.71 0 0 0 0 3.624c1.879 2.127 4.73 4.563 8.391 6.222A11.96 11.96 0 0 1 12 24c0-3.09 1.168-5.907 3.086-8.034c-3.66 1.659-6.512 4.095-8.391 6.222M24.028 14l-.181.001C18.394 14.083 14 18.528 14 24s4.395 9.917 9.847 9.999l.181.001C29.538 33.985 34 29.513 34 24s-4.462-9.985-9.972-10M36 24c0 3.14-1.207 6-3.182 8.139c3.774-1.66 6.707-4.155 8.626-6.327a2.71 2.71 0 0 0 0-3.624c-1.919-2.172-4.852-4.667-8.626-6.327A11.96 11.96 0 0 1 36 24\"/></g>","heart-organ-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M30.05 9.524V7a1 1 0 0 0-.296-.707A1 1 0 0 0 29.04 6h-4.343c-.558 0-1.01.448-1.01 1v2.433l-1.486.69l-1.934-2.404a1.015 1.015 0 0 0-1.333-.219L15.53 9.658a.993.993 0 0 0-.245 1.466l1.895 2.355a9 9 0 0 0-.295.373a6.6 6.6 0 0 0-.613.98c-.747-.671-1.632-1.227-2.468-1.67a21 21 0 0 0-2.479-1.103a37 37 0 0 0-1.098-.38a1.1 1.1 0 0 0-.84.103a1 1 0 0 0-.466.668l-.903 4.727a1 1 0 0 0 .165.76c.157.222.398.37.667.413c1.104.175 1.939.72 2.51 1.242a5.4 5.4 0 0 1 .694.768c-1.009 1.525-1.399 3.32-1.336 5.167c.085 2.501.995 5.147 2.36 7.541c1.37 2.4 3.23 4.608 5.292 6.227C20.417 40.903 22.756 42 25.066 42c2.304 0 4.703-1.092 6.826-2.707c2.14-1.629 4.1-3.862 5.536-6.32c2.823-4.83 3.853-11.04-.71-15.039a7 7 0 0 0-.532-.427c.73-.01 1.57.005 2.548.039l1.015.035l.251-6.75l-1.004-.034c-2.564-.087-4.92.024-7.057.511a8.8 8.8 0 0 0-1.89-1.784m2.171 8.619q.263-.12.552-.216c.5.282.898.475 1.217.63l.294.143c.38.19.678.364 1.097.732c3.441 3.016 2.974 7.964.3 12.539c-1.311 2.244-3.099 4.275-5.018 5.735C28.728 39.18 26.756 40 25.066 40c-1.684 0-3.59-.817-5.442-2.273c-1.84-1.444-3.535-3.447-4.788-5.643c-1.255-2.2-2.03-4.532-2.1-6.625c-.071-2.073.543-3.862 2.015-5.152c.752-.659 2.068-.927 3.759-.831c1.11.063 2.279.277 3.353.55l-.003.006l1.145.331c1.207.35 2.608.906 3.529 1.292l-1.458 3.125l-3.737 1.675l-4.042-.944l-.463 1.947l3.24.756l-1.063 2.662l1.877.736l1.342-3.362l2.189-.98a6.94 6.94 0 0 0 .551 3.418l.348.796l.27 3.932l2.014-.137l-.217-3.151l3.34-.384l-.233-1.987l-3.55.408l-.12-.271a4.96 4.96 0 0 1-.23-3.327l.193-.683l2.18-4.672a2 2 0 0 0 .279-.352c.921-1.451 1.895-2.22 2.977-2.717m-7.471.675c.663-1.147 1.375-2.06 2.183-2.81q.247-.224.507-.44a11.3 11.3 0 0 1 2.428-1.478c2.193-1.005 4.825-1.357 8.039-1.32l-.102 2.75c-2.846-.066-4.795.066-6.422.812c-1.456.668-2.726 1.709-3.848 3.476a.12.12 0 0 1-.061.049c-.02.007-.03.003-.034.002a45 45 0 0 0-2.69-1.041m-10.034-.812q-.25.105-.486.235l-.594.286q-.18.096-.331.182l-.576-.587a7 7 0 0 0-2.55-1.504l.509-2.66c.6.227 1.38.552 2.165.968c.824.437 1.616.952 2.216 1.53q.527.507.783 1.002zm3.282-.549a14 14 0 0 1 1.186.064c1.277.11 2.588.369 3.626.613c.724-1.642 2.067-3.06 3.42-4.17a22 22 0 0 1 3.351-2.25a7 7 0 0 0-.438-.368c-.184-.142-.59-.401-.59-.401s-.522-.51-.522-.876V8h-2.325v2.07a1 1 0 0 1-.581.905l-2.788 1.294c-.423.197-.926.08-1.217-.282l-1.864-2.316l-1.695 1.074l1.733 2.153a.993.993 0 0 1-.094 1.349l-.204.21s-.31.346-.487.582c-.387.52-.63 1.022-.641 1.369a3.5 3.5 0 0 0 .065.821q.036.113.065.228\" clip-rule=\"evenodd\"/>","leg-outline":"<path fill=\"currentColor\" d=\"M22.748 4H21.5a1 1 0 0 0-.975.78l-3.353 14.847A7 7 0 0 0 17 21.17v2.322a7 7 0 0 0 .385 2.29l3.854 11.133L15.814 39H13a1 1 0 0 0-1 1v1a3 3 0 0 0 3 3h3.32a3 3 0 0 0 .536-.048l4.011-.73a3 3 0 0 1 1.878.269l.061.03a3.934 3.934 0 0 0 4.747-6.08l-1.536-1.791l.369-8.115a9 9 0 0 0-1.359-5.178l-.779-1.247a54 54 0 0 0 3.699-4.727c2.143-3.09 4.511-7.254 5.044-11.25A1 1 0 0 0 34 4h-.667l-.529 2c-.717 3.181-2.62 6.531-4.5 9.242a52 52 0 0 1-3.704 4.712l-.31.34l-.014.017l-.004.003c-.311.331-.36.83-.12 1.216l1.18 1.886a7 7 0 0 1 1.056 4.028L26 35.954a1 1 0 0 0 .24.697l1.793 2.092a1.934 1.934 0 0 1-2.333 2.99l-.061-.031a5 5 0 0 0-3.13-.447l-4.012.729q-.088.015-.178.016H15a1 1 0 0 1-1-1h2a1 1 0 0 0 .359-.067l6.5-2.5a1 1 0 0 0 .586-1.26l-4.17-12.047A5 5 0 0 1 19 23.491v-2.322a5 5 0 0 1 .123-1.101z\"/>","i-schedule-school-date-time-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M10 23a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zm4 0v2h-2v-2zm6-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm2 2h-2v2h2zm4 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zm2 0h2v2h-2zm-16 6a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm0 2v2h2v-2zm6 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zm2 0h2v2h-2z\" clip-rule=\"evenodd\"/><path d=\"M35 31.5a1 1 0 0 1 1 1v2.086l.707.707a1 1 0 0 1-1.414 1.414L34 35.414V32.5a1 1 0 0 1 1-1\"/><path fill-rule=\"evenodd\" d=\"M12 7a1 1 0 1 1 2 0v5a1 1 0 1 1-2 0v-1H9a1 1 0 0 0-1 1v4h26v-4a1 1 0 0 0-1-1h-3V9h3a3 3 0 0 1 3 3v16.07A7.001 7.001 0 0 1 35 42a6.99 6.99 0 0 1-5.745-3H9a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3h3zm16 28a7 7 0 0 1 6-6.93V18H8v18a1 1 0 0 0 1 1h19.29a7 7 0 0 1-.29-2m7 5a5 5 0 1 0 0-10a5 5 0 0 0 0 10\" clip-rule=\"evenodd\"/><path d=\"M27 13a1 1 0 0 1-1-1v-1H16V9h10V7a1 1 0 1 1 2 0v5a1 1 0 0 1-1 1\"/></g>","diabetes-measure-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"m14.956 8.211l18-.015l.014 18l-18 .015zm13.008 9.847c.002 2.133-1.757 3.81-3.997 3.812s-4.001-1.673-4.003-3.806s3.994-6.86 3.994-6.86s4.004 4.873 4.006 6.854\" clip-rule=\"evenodd\"/><path d=\"M16.984 27.986a1 1 0 0 0 .001 2l4-.003a1 1 0 1 0-.001-2zm9.001.993a1 1 0 0 1 .999-1.001l4-.003a1 1 0 1 1 .001 2l-4 .003a1 1 0 0 1-1-1m-2.003 11.226a2 2 0 1 0-.003-4a2 2 0 0 0 .003 4\"/><path fill-rule=\"evenodd\" d=\"m12.978 35.213l5-.005l.007 9l12-.01l-.007-9l5-.003a3 3 0 0 0 2.997-3.003l-.02-25a3 3 0 0 0-3.002-2.997l-22 .018a3 3 0 0 0-2.998 3.002l.02 25a3 3 0 0 0 3.003 2.998M34.954 6.195l-22 .018a1 1 0 0 0-.999 1l.02 25a1 1 0 0 0 1.001 1l5-.005l-.001-2l12-.01l.001 2l5-.003a1 1 0 0 0 1-1.001l-.02-25a1 1 0 0 0-1.002-1M27.976 33.2l-8 .007l.008 9l8-.007z\" clip-rule=\"evenodd\"/></g>","sugar-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M34.458 10.048a1 1 0 0 1 .974.207l8.235 7.379a1 1 0 0 1 .31.958l-2.353 10.783a1 1 0 0 1-.718.753l-10.588 2.838a1 1 0 0 1-.962-.254l-4.559-4.5a1 1 0 1 1 1.405-1.424l4.151 4.098l9.447-2.532l2.099-9.62l-7.374-6.606l-9.557 3.073l-1.018 3.11a1 1 0 0 1-1.9-.622l1.176-3.595a1 1 0 0 1 .644-.64z\"/><path d=\"M32.721 20.025a1 1 0 0 1 .754 1.197l-2.5 11a1 1 0 0 1-1.95-.444l2.5-11a1 1 0 0 1 1.196-.753\"/><path d=\"M23.737 13.853a1 1 0 0 1 1.41-.116l7.264 6.16l6.826-1.862a1 1 0 1 1 .526 1.93l-7.334 2a1 1 0 0 1-.91-.202l-7.666-6.5a1 1 0 0 1-.116-1.41m-12.995 1.424a1 1 0 0 1 .965-.239l8.27 2.361a1 1 0 0 1 .694.714l2.297 8.972a1 1 0 0 1-.307.999l-6.433 5.666a1 1 0 0 1-.935.212L7.023 31.6a1 1 0 0 1-.691-.7l-2.298-8.5a1 1 0 0 1 .275-.984zm.966 1.842L6.12 22.452l1.995 7.38l7.201 2.056l5.563-4.9l-2.003-7.823z\"/><path d=\"M17.707 20.293a1 1 0 0 1 0 1.414l-4 4a1 1 0 0 1-.975.256l-8-2.222a1 1 0 1 1 .535-1.927l7.438 2.066l3.588-3.587a1 1 0 0 1 1.414 0\"/><path d=\"M12.757 24.03a1 1 0 0 1 1.213.727l2 8a1 1 0 1 1-1.94.486l-2-8a1 1 0 0 1 .727-1.213\"/></g>","calendar-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M17 25h-2v2h2zm-2-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm10 2h-2v2h2zm-2-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm10 2h-2v2h2zm-2-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zM17 33h-2v2h2zm-2-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm10 2h-2v2h2zm-2-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm10 2h-2v2h2zm-2-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2z\" clip-rule=\"evenodd\"/><path fill-rule=\"evenodd\" d=\"M10 11a1 1 0 0 0-1 1v27a1 1 0 0 0 1 1h28c.55 0 1-.449 1-1.002V12.002c0-.554-.45-1.002-1-1.002h-3V9h3c1.658 0 3 1.347 3 3.002v26.996A3 3 0 0 1 38 42H10a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3h5v2zm21 0H19V9h12z\" clip-rule=\"evenodd\"/><path fill-rule=\"evenodd\" d=\"M39 20H9v-2h30z\" clip-rule=\"evenodd\"/><path d=\"M15 7a1 1 0 1 1 2 0v7a1 1 0 1 1-2 0zm16 0a1 1 0 1 1 2 0v7a1 1 0 1 1-2 0z\"/></g>","ui-folder-family-outline":"<g fill=\"currentColor\"><path d=\"M18.5 24a3 3 0 1 1-6 0a3 3 0 0 1 6 0m14 3a3 3 0 1 0 0-6a3 3 0 0 0 0 6M31 29a3 3 0 0 0-3 3v2h9v-2a3 3 0 0 0-3-3zm-17 0a3 3 0 0 0-3 3v2h9v-2a3 3 0 0 0-3-3zm12-2.5a2 2 0 1 1-4 0a2 2 0 0 1 4 0M24 30a3 3 0 0 0-3 3v1h6v-1a3 3 0 0 0-3-3\"/><path fill-rule=\"evenodd\" d=\"M24.712 10.555L27.154 15H39a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3h13.083a3 3 0 0 1 2.629 1.555M9 37a1 1 0 0 1-1-1V17h31a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1zm15.872-22l-1.913-3.482a1 1 0 0 0-.876-.518H9a1 1 0 0 0-1 1v3z\" clip-rule=\"evenodd\"/></g>","syringe-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M6.818 13.364A1.157 1.157 0 0 0 8.455 15l.818-.818l4.09 4.09l-3.272 3.273a1.157 1.157 0 1 0 1.636 1.636l1.636-1.636l13.91 13.91a5.79 5.79 0 0 0 6.204 1.296l1.16 1.159a2.31 2.31 0 0 0 2.235.599l2.673 2.673a1.157 1.157 0 1 0 1.637-1.636l-2.674-2.674a2.31 2.31 0 0 0-.6-2.235l-1.158-1.159a5.79 5.79 0 0 0-1.295-6.205l-13.91-13.91l1.637-1.636a1.157 1.157 0 1 0-1.637-1.637l-3.272 3.273l-4.09-4.09l.817-.818a1.157 1.157 0 1 0-1.636-1.637zm10.04 1.413l-4.09-4.09l-2.08 2.08l4.09 4.09zm3.273 0l-5.354 5.354l4.406 4.406l5.354-5.353zm.689 11.397l2.454 2.454l1.859-1.859a1.157 1.157 0 1 1 1.636 1.637l-1.858 1.859l1.636 1.636l1.858-1.86a1.157 1.157 0 1 1 1.637 1.637l-1.859 1.859l.504.504a3.79 3.79 0 0 0 4.062.847l2.139-2.139a3.79 3.79 0 0 0-.848-4.062l-7.867-7.867zm15.702 9.909l-.027-.032l-.824-.824a6 6 0 0 1-.445.444l.824.825q.015.015.032.027a1.16 1.16 0 0 1 .44-.44\" clip-rule=\"evenodd\"/>","nutrition-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M5.027 12.004c.15 2.691.916 4.357 2.038 5.384a1.9 1.9 0 0 0-.749 1.832c.572 3.635 2.003 11.323 4.937 19.989a1.827 1.827 0 0 0 3.494 0c2.933-8.666 4.365-16.354 4.937-19.989a1.9 1.9 0 0 0-.749-1.832c1.122-1.027 1.888-2.693 2.038-5.384a.954.954 0 0 0-.974-.998c-1.629.024-2.922.123-3.93.462c-.417-1.099-1.258-2.136-2.523-3.082a.91.91 0 0 0-1.092 0c-1.255.939-2.093 1.966-2.513 3.055c-.98-.289-2.262-.404-3.937-.433a.954.954 0 0 0-.977.996m9.854 1.973l-.683-1.8c-.189-.499-.558-1.06-1.198-1.65c-.634.584-1.002 1.14-1.193 1.634l-.663 1.72l-1.768-.522c-.522-.154-1.234-.256-2.235-.311c.297 1.928 1.012 2.743 1.663 3.164c.932.603 2.29.786 4.166.788h.06c1.877-.002 3.234-.185 4.165-.788c.652-.421 1.368-1.237 1.665-3.17c-.97.051-1.651.152-2.154.321zM8.306 19h9.388c-.287 1.807-.784 4.6-1.57 8H12v2h3.645c-.69 2.782-1.56 5.882-2.645 9.13a115 115 0 0 1-.995-3.13H13v-2h-1.582a126 126 0 0 1-2.197-9H12v-2H8.827a107 107 0 0 1-.521-3\" clip-rule=\"evenodd\"/><path d=\"M38.242 28.03a1 1 0 0 1 .728 1.212a6.43 6.43 0 0 1-4.728 4.728a1 1 0 0 1-.485-1.94a4.43 4.43 0 0 0 3.273-3.273a1 1 0 0 1 1.212-.727\"/><path fill-rule=\"evenodd\" d=\"M32.65 21.027c-1.108-2.593-.916-5.347 1.057-7.32l-1.414-1.414c-2.33 2.33-2.734 5.377-1.953 8.178C25.764 18.4 21 22.208 21 28c0 5.523 4.925 10 11 10s11-4.477 11-10c0-6.22-5.495-10.151-10.35-6.973M32 24.061l-1.25-1c-1.858-1.486-3.688-1.403-5.074-.547C24.21 23.419 23 25.357 23 28c0 4.243 3.846 8 9 8s9-3.757 9-8c0-2.642-1.21-4.58-2.676-5.486c-1.386-.856-3.217-.939-5.075.548z\" clip-rule=\"evenodd\"/><path d=\"M34 18c3 0 5-2 5-5c-3 0-5 2-5 5\"/></g>","orthopaedics-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M39 8H9a1 1 0 0 0-1 1v30a1 1 0 0 0 1 1h30a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1M9 6a3 3 0 0 0-3 3v30a3 3 0 0 0 3 3h30a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3z\"/><path d=\"M18.417 10.98a.982.982 0 0 0-1.167.958a.97.97 0 0 1-.968.967H16a1 1 0 0 0-1 1v.874a1 1 0 0 0 1 1h.25a1 1 0 0 1 1 1v.378a.99.99 0 0 0 .756.965c4.67 1.121 7.533 1.122 11.998.006a.99.99 0 0 0 .746-.962v-.387a1 1 0 0 1 1-1H32a1 1 0 0 0 1-1v-.874a1 1 0 0 0-1-1h-.284a.966.966 0 0 1-.966-.966a.98.98 0 0 0-1.168-.956c-4.192.79-6.974.781-11.165-.003m2.083 2.758a1 1 0 1 0-2 0v2.24a1 1 0 1 0 2 0zm-2.083 6.242a.982.982 0 0 0-1.167.958a.97.97 0 0 1-.968.967H16a1 1 0 0 0-1 1v.874a1 1 0 0 0 1 1h.25a1 1 0 0 1 1 1v.378a.99.99 0 0 0 .756.965c4.67 1.121 7.533 1.122 11.998.006a.99.99 0 0 0 .746-.962v-.387a1 1 0 0 1 1-1H32a1 1 0 0 0 1-1v-.874a1 1 0 0 0-1-1h-.284a.966.966 0 0 1-.966-.966a.98.98 0 0 0-1.168-.956c-4.192.79-6.974.781-11.165-.003m2.083 2.758a1 1 0 1 0-2 0v2.24a1 1 0 1 0 2 0zm-2.083 6.242a.982.982 0 0 0-1.167.958a.97.97 0 0 1-.968.967H16a1 1 0 0 0-1 1v.874a1 1 0 0 0 1 1h.25a1 1 0 0 1 1 1v.378a.99.99 0 0 0 .756.965c4.67 1.121 7.533 1.122 11.998.005a.99.99 0 0 0 .746-.96v-.388a1 1 0 0 1 1-1H32a1 1 0 0 0 1-1v-.874a1 1 0 0 0-1-1h-.284a.966.966 0 0 1-.966-.966a.98.98 0 0 0-1.168-.956c-4.192.79-6.974.781-11.165-.003m2.083 2.758a1 1 0 1 0-2 0v2.24a1 1 0 1 0 2 0z\"/></g>","kidneys-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M12.548 30.754c-10.864-4.583-6.577-20.05.965-22.605c3.129-1.06 6.58 2.457 6.559 4.64c-.01.945-.497 1.865-1.005 2.825c-.666 1.259-1.368 2.584-1.07 4.117c.525 2.7 1.113 7.256-.402 9.419c-1.515 2.162-3.038 2.45-5.047 1.604m.777-1.843c.783.33 1.167.308 1.378.247c.217-.062.64-.278 1.254-1.156c.373-.532.627-1.655.604-3.333c-.02-1.577-.275-3.259-.527-4.556c-.404-2.08.426-3.818 1.019-4.965l.28-.535c.199-.374.358-.675.498-.997c.188-.43.24-.684.24-.847c.001-.052-.034-.316-.293-.751a4.8 4.8 0 0 0-1.068-1.215c-.963-.785-1.895-.984-2.555-.76c-2.81.952-5.452 4.619-6.045 8.922c-.57 4.127.84 8.1 5.215 9.946M34.347 8.149c7.542 2.555 11.83 18.022.965 22.605c-2.009.847-3.532.558-5.047-1.604s-.927-6.719-.402-9.419c.298-1.533-.404-2.858-1.07-4.118c-.508-.959-.995-1.88-1.004-2.823c-.022-2.184 3.43-5.701 6.558-4.641m-1.19 21.01c.211.06.596.082 1.378-.248c4.375-1.845 5.785-5.819 5.216-9.946c-.594-4.303-3.235-7.97-6.045-8.922c-.66-.224-1.593-.025-2.556.76c-.454.37-.824.806-1.067 1.214c-.26.436-.295.7-.294.752c.001.163.053.418.24.847c.14.322.3.623.498.997q.128.241.28.535c.593 1.147 1.424 2.884 1.02 4.965c-.253 1.297-.507 2.98-.528 4.556c-.022 1.678.232 2.801.604 3.333c.615.878 1.038 1.094 1.254 1.156\" clip-rule=\"evenodd\"/><path d=\"m28.618 22.78l.07.997h.016l-.025.003a1.55 1.55 0 0 0-.616.258c-.29.206-.716.664-.716 1.82v14.467h-2V25.857c0-1.766.71-2.847 1.555-3.45a3.55 3.55 0 0 1 1.46-.603a3 3 0 0 1 .16-.02l.016-.002h.01s.002 0 .07.997m-9.376.001c-.068.997-.07.997-.07.997h-.015l.024.003a1.55 1.55 0 0 1 .617.258c.29.206.716.664.716 1.82v14.467h2V25.857c0-1.766-.71-2.847-1.556-3.45a3.55 3.55 0 0 0-1.46-.603a3 3 0 0 0-.16-.02l-.015-.002h-.011z\"/></g>","walking-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M18.574 31.453a1 1 0 0 1 .948.245l3.249 3.116a1 1 0 0 1 .266 1.005l-.709 2.394a3 3 0 0 1-1.026 1.51l-4.643 3.636a3 3 0 1 1-3.7-4.723l3.889-3.046l1.023-3.455a1 1 0 0 1 .703-.682m.749 2.824l-.649 2.187a1 1 0 0 1-.342.503l-4.14 3.244a1 1 0 0 0 1.233 1.574l4.643-3.637a1 1 0 0 0 .343-.503l.536-1.81zM28 12a3 3 0 1 0 0-6a3 3 0 0 0 0 6m0 2a5 5 0 1 0 0-10a5 5 0 0 0 0 10\"/><path d=\"M21.737 14.364c1.428-.53 2.962-.5 4.339.213c1.31.677 2.197 1.823 2.755 3.021q.313.672.583 1.259c.44.954.8 1.737 1.145 2.42c.486.967.842 1.534 1.156 1.9c.27.313.501.472.799.588c.35.138.923.263 1.942.294a2.794 2.794 0 0 1-.167 5.586c-1.357-.041-2.634-.215-3.809-.674c-1.228-.48-2.197-1.213-3.005-2.155a9 9 0 0 1-.28-.342l-.403 2.104l4.367 4.309c.279.274.496.604.639.968l2.484 6.33a2.794 2.794 0 1 1-5.202 2.041l-2.268-5.777l-7.859-7.755a2.8 2.8 0 0 1-.814-2.303l.325-2.87c-.892 1.153-1.642 2.54-2.166 4.18a2.794 2.794 0 1 1-5.324-1.699c1.768-5.538 5.767-9.709 10.73-11.625l.006-.003zm.7 1.874l-.016.006c-4.382 1.693-7.954 5.391-9.541 10.366a.794.794 0 1 0 1.513.483c.994-3.113 2.725-5.468 4.76-7.13a1 1 0 0 1 1.626.886l-.652 5.767a.8.8 0 0 0 .231.654l8.01 7.904q.151.149.229.346l2.345 5.976a.794.794 0 1 0 1.478-.58l-2.484-6.33a.8.8 0 0 0-.181-.276l-4.748-4.684a1 1 0 0 1-.28-.9l.981-5.125a1 1 0 0 1 1.868-.277c.45.857.9 1.59 1.416 2.19c.616.717 1.321 1.244 2.216 1.594c.88.344 1.905.5 3.14.537a.794.794 0 1 0 .048-1.587c-1.14-.034-1.964-.177-2.61-.43c-.63-.246-1.126-.61-1.588-1.149c-.476-.553-.918-1.294-1.425-2.302a83 83 0 0 1-1.17-2.47l-.005-.012q-.269-.587-.58-1.253c-.43-.922-1.05-1.67-1.86-2.089c-.828-.428-1.77-.468-2.722-.115\"/></g>","liquid-medicine-outline":"<g fill=\"currentColor\"><path d=\"M19 29.5h3.5v3H19V36h-3v-3.5h-3.5v-3H16V26h3z\"/><path fill-rule=\"evenodd\" d=\"M23.5 6a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-1.85v2H24a5 5 0 0 1 5 5v20a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V19a5 5 0 0 1 5-5h2.35v-2H11.5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM8 39a1 1 0 0 0 1 1h17a1 1 0 0 0 1-1V22H8zm7.35-24a1 1 0 0 1-1 1H11a3 3 0 0 0-3 3v1h19v-1a3 3 0 0 0-3-3h-3.35a1 1 0 0 1-1-1v-3h-4.3zm-2.85-5h10V8h-10zM37 13c2.761 0 5 3.134 5 7c0 3.387-1.718 6.21-4 6.86V42h-2V26.86c-2.282-.65-4-3.473-4-6.86c0-3.866 2.239-7 5-7m0 2c-.567 0-1.27.319-1.908 1.213C34.456 17.103 34 18.436 34 20s.456 2.897 1.092 3.787C35.73 24.681 36.432 25 37 25s1.27-.319 1.908-1.213C39.544 22.897 40 21.564 40 20s-.456-2.897-1.092-3.787C38.27 15.319 37.568 15 37 15\" clip-rule=\"evenodd\"/></g>","blood-drop-outline":"<g fill=\"currentColor\"><path d=\"M15.465 31.398a1 1 0 1 0-1.902.62a11.53 11.53 0 0 0 4.178 5.767a11.48 11.48 0 0 0 6.759 2.203c.552 0 1-.449 1-1.003s-.448-1.003-1-1.003a9.5 9.5 0 0 1-5.584-1.82a9.53 9.53 0 0 1-3.451-4.764\"/><path fill-rule=\"evenodd\" d=\"m24 4l-.69.66l-.004.004l-.009.008l-.032.032l-.122.119q-.16.157-.456.455a72 72 0 0 0-6.492 7.621C12.681 17.68 9 24.082 9 30.08C9 37.845 15.796 44 24 44s15-6.155 15-13.92c0-6-3.681-12.401-7.195-17.18a72 72 0 0 0-6.492-7.622a42 42 0 0 0-.578-.574l-.032-.032l-.01-.008zm-1.451 4.334A64 64 0 0 1 24 6.8a70 70 0 0 1 6.195 7.29C33.681 18.832 37 24.777 37 30.08c0 6.503-5.74 11.914-13 11.914S11 36.583 11 30.08c0-5.303 3.319-11.248 6.805-15.99a70 70 0 0 1 4.744-5.756\" clip-rule=\"evenodd\"/></g>","test-tubes-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M8 11a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2v7h3v-7a1 1 0 1 1 0-2h8a1 1 0 1 1 0 2v7h3v-7a1 1 0 1 1 0-2h8a1 1 0 1 1 0 2v7h2v-3h2v3h1v2h-1v13h1v2h-1v2h-2v-2H7v2H5v-2H4v-2h1V21H4v-2h1v-3h2v3h2v-7a1 1 0 0 1-1-1M7 34h34V21h-2v8a4 4 0 0 1-8 0v-8h-3v8a4 4 0 0 1-8 0v-8h-3v8a4 4 0 0 1-8 0v-8H7zm8-22v7h-4v-7zm11 7h-4v-7h4zm11 0h-4v-7h4zM11 29v-8h4v8a2 2 0 1 1-4 0m11 0v-8h4v8a2 2 0 1 1-4 0m11 0v-8h4v8a2 2 0 1 1-4 0\" clip-rule=\"evenodd\"/>","defibrillator-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M29.053 7.68a9.5 9.5 0 0 1 10.618 2.491c2.494 2.779 2.897 6.644 1.627 9.91c-1.541 3.964-4.488 7.593-7.589 10.952c-1.096 1.188-2.205 2.336-3.287 3.457c-2.035 2.107-3.98 4.121-5.586 6.134a1 1 0 0 1-1.484.088q-.562-.554-1.162-1.142c-2.485-2.438-5.394-5.292-8.065-8.326c-3.092-3.514-5.935-7.347-7.448-11.155A9.58 9.58 0 0 1 9.16 9.446c3.879-3.504 9.856-2.905 13.445.695l1.448 1.453l1.79-1.795a9.5 9.5 0 0 1 3.21-2.12m3.73 1.323a7.5 7.5 0 0 0-5.523 2.208l-2.498 2.505a1 1 0 0 1-1.416 0l-2.156-2.163c-2.941-2.95-7.706-3.317-10.69-.623v.002a7.55 7.55 0 0 0-2.497 5.418a7.6 7.6 0 0 0 .532 3c1.385 3.484 4.045 7.11 7.092 10.572c2.618 2.975 5.469 5.773 7.957 8.214l.391.384c1.523-1.81 3.307-3.658 5.103-5.52a203 203 0 0 0 3.162-3.323c3.077-3.335 5.798-6.73 7.194-10.32c1.036-2.665.67-5.709-1.252-7.85v-.001a7.53 7.53 0 0 0-5.398-2.503\"/><path d=\"m26.909 14.536l-7.94 10.266a.5.5 0 0 0 .395.806h4.527l-1.527 7.75l7.94-10.266a.5.5 0 0 0-.396-.806h-4.526z\"/></g>","phone-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M8.889 8A.894.894 0 0 0 8 8.889C8 26.073 21.927 40 39.111 40a.894.894 0 0 0 .889-.889V32.52a.894.894 0 0 0-.889-.889c-2.449 0-4.84-.395-7.057-1.127l-.01-.004a.88.88 0 0 0-.896.215l-4.67 4.67l-.648-.332c-5.531-2.834-10.067-7.348-12.883-12.884l-.33-.647l4.67-4.67a.9.9 0 0 0 .226-.913a22.5 22.5 0 0 1-1.124-7.05A.894.894 0 0 0 15.5 8zM6 8.889A2.894 2.894 0 0 1 8.889 6H15.5a2.894 2.894 0 0 1 2.889 2.889c0 2.254.36 4.415 1.026 6.43l.002.006l.002.007a2.9 2.9 0 0 1-.719 2.934l-3.634 3.635A27.6 27.6 0 0 0 26.1 32.933l3.633-3.633a2.88 2.88 0 0 1 2.953-.694a20.6 20.6 0 0 0 6.424 1.024A2.894 2.894 0 0 1 42 32.519v6.592A2.894 2.894 0 0 1 39.111 42C20.822 42 6 27.178 6 8.889\" clip-rule=\"evenodd\"/>","alert-triangle-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M24 6a1 1 0 0 1 .894.553l17 34A1 1 0 0 1 41 42H7a1 1 0 0 1-.894-1.447l17-34A1 1 0 0 1 24 6M8.618 40h30.764L24 9.236z\" clip-rule=\"evenodd\"/><path d=\"M22 20a2 2 0 1 1 4 0v10a2 2 0 1 1-4 0zm0 15.966C22 34.88 22.88 34 23.967 34h.067a1.966 1.966 0 1 1 0 3.933h-.067A1.966 1.966 0 0 1 22 35.966\"/></g>","lungs-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M23 6h2v14.5c0 1.398.564 1.942 1.004 2.199q.073.042.148.078l-.004-.375V22.4c-.038-3.528-.111-10.4 5.327-10.4c7.45 0 12.773 26.006 9.58 28.66s-9.58 1.061-12.773-2.123c-2.578-2.571-2.355-8.579-2.195-12.891v-.002q.016-.393.028-.767a4.3 4.3 0 0 1-1.119-.45a3.8 3.8 0 0 1-.996-.835c-.297.352-.64.626-.996.834c-.4.234-.794.37-1.12.451l.029.768c.16 4.313.383 10.321-2.195 12.892c-3.193 3.185-9.58 4.777-12.773 2.123S9.075 12 16.525 12c5.439 0 5.365 6.872 5.327 10.4l-.004.377q.076-.036.148-.078c.44-.257 1.004-.801 1.004-2.199zm8.475 8c-.954 0-1.49.3-1.866.687c-.434.446-.796 1.164-1.05 2.178c-.445 1.775-.426 3.817-.41 5.464q.004.428.004.816c0 .76-.033 1.67-.069 2.617l-.04 1.128c-.044 1.376-.07 2.816-.003 4.208c.066 1.4.223 2.685.516 3.762c.297 1.088.694 1.818 1.137 2.26c1.279 1.275 3.297 2.305 5.355 2.704c2.035.395 3.673.103 4.633-.627l.016-.04a3.7 3.7 0 0 0 .19-.789c.117-.775.147-1.856.068-3.188c-.157-2.65-.727-6.011-1.63-9.32c-.904-3.32-2.109-6.46-3.474-8.722c-.683-1.132-1.357-1.96-1.982-2.485c-.618-.52-1.076-.653-1.395-.653m-14.95 0c.954 0 1.49.3 1.866.687c.434.446.796 1.164 1.05 2.178c.445 1.775.426 3.817.41 5.465l-.004.816c0 .76.033 1.67.069 2.616l.04 1.129c.044 1.375.07 2.815.004 4.208c-.067 1.4-.224 2.685-.517 3.76c-.297 1.09-.694 1.82-1.137 2.262c-1.279 1.275-3.297 2.304-5.355 2.704c-2.035.394-3.673.102-4.633-.628l-.016-.04a3.7 3.7 0 0 1-.19-.788c-.117-.775-.147-1.856-.068-3.188c.157-2.65.727-6.012 1.63-9.32c.905-3.321 2.109-6.46 3.474-8.722c.683-1.133 1.357-1.96 1.982-2.485c.618-.52 1.076-.654 1.395-.654\" clip-rule=\"evenodd\"/>","oxygen-tank-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M17 6h2V4h-6v2h2v2h-2.17a3.001 3.001 0 1 0 0 2H15v2.083A6 6 0 0 0 10 18v25a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V18a6 6 0 0 0-5-5.917V10h5V8h-5zm-1 8a4 4 0 0 0-4 4v2h8v-2a4 4 0 0 0-4-4m-4 28V22h8v20zM9 9a1 1 0 1 1 2 0a1 1 0 0 1-2 0m17 12a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0zm4-2a2 2 0 0 0-2 2v6a2 2 0 1 0 4 0v-6a2 2 0 0 0-2-2m8 7h-3v-2h3a3 3 0 1 1 0 6a1 1 0 0 0-1 1v1h4v2h-5a1 1 0 0 1-1-1v-2a3 3 0 0 1 3-3a1 1 0 1 0 0-2\" clip-rule=\"evenodd\"/>","bandage-adhesive-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M26.828 8.444a9 9 0 0 1 12.728 12.728L21.172 39.557A9 9 0 0 1 8.444 26.829zm11.314 1.414a7 7 0 0 0-9.9 0L9.859 28.243a7 7 0 1 0 9.9 9.9l18.384-18.385a7 7 0 0 0 0-9.9\" clip-rule=\"evenodd\"/><path fill-rule=\"evenodd\" d=\"M24 16.929a2 2 0 0 1 2.828 0l4.243 4.242a2 2 0 0 1 0 2.829L24 31.07a2 2 0 0 1-2.828 0l-4.243-4.242a2 2 0 0 1 0-2.828zm5.657 5.657l-4.243-4.243l-7.071 7.071l4.243 4.243z\" clip-rule=\"evenodd\"/><path d=\"M33.121 16.121a1 1 0 1 1-1.414-1.413a1 1 0 0 1 1.414 1.413m1-4a1 1 0 1 1-1.414-1.413a1 1 0 0 1 1.414 1.413m-4 1a1 1 0 1 1-1.414-1.413a1 1 0 0 1 1.414 1.413m6 6a1 1 0 1 1-1.414-1.413a1 1 0 0 1 1.414 1.413m1-4a1 1 0 1 1-1.414-1.413a1 1 0 0 1 1.414 1.413M14.707 31.707a1 1 0 1 1 1.414 1.415a1 1 0 0 1-1.414-1.415m-1 4a1 1 0 1 1 1.414 1.415a1 1 0 0 1-1.414-1.415m4-1a1 1 0 1 1 1.414 1.415a1 1 0 0 1-1.414-1.415m-6-6a1 1 0 1 1 1.414 1.415a1 1 0 0 1-1.414-1.415m-1 4a1 1 0 1 1 1.414 1.415a1 1 0 0 1-1.414-1.415\"/></g>","ppe-gloves-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M28 8.17A3 3 0 0 1 32 11v10.15l1.056-1.32a3.304 3.304 0 0 1 5.328 3.896l-3.458 5.188a11.4 11.4 0 0 1-4.759 4.054l.83 9.949A1 1 0 0 1 30 44H18a1 1 0 0 1-.997-1.083l.808-9.684A7 7 0 0 1 14 27V13a3 3 0 0 1 4-2.83V9a3 3 0 0 1 4.105-2.79A3.001 3.001 0 0 1 28 7zM25 6a1 1 0 0 0-1 1v13h-2V9a1 1 0 1 0-2 0v11h-2v-7a1 1 0 1 0-2 0v14a5 5 0 0 0 3.222 4.675a1 1 0 0 1 .64 1.017L19.087 42h9.826l-.8-9.591a1 1 0 0 1 .643-1.019a9.42 9.42 0 0 0 4.506-3.586l3.458-5.187a1.304 1.304 0 0 0-2.103-1.538l-2.836 3.546A1 1 0 0 1 30 24V11a1 1 0 1 0-2 0v9h-2V7a1 1 0 0 0-1-1\" clip-rule=\"evenodd\"/><path d=\"M10 14h2v2h-2zm0 2v13a7 7 0 0 0 3.81 6.233L13.247 42h2.008l.608-7.307a1 1 0 0 0-.64-1.018A5 5 0 0 1 12 29V16z\"/></g>","face-coughing-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"m40.272 31.501l.088.016l.013-.029zM24 40c1.882 0 3.688-.325 5.365-.922l2.094 1.309A17.9 17.9 0 0 1 24 42c-9.941 0-18-8.059-18-18S14.059 6 24 6s18 8.059 18 18q0 .624-.042 1.237l-2.027.259Q40 24.756 40 24c0-8.837-7.163-16-16-16S8 15.163 8 24s7.163 16 16 16\"/><path d=\"M17.241 18.349a1 1 0 0 1 1.314-.181l3 2a1 1 0 0 1 0 1.664l-3 2a1 1 0 0 1-1.267-1.534c.325-.33.757-.659 1.087-.91q.17-.13.292-.226q.1-.08.173-.144a6 6 0 0 0-.201-.167l-.236-.184c-.342-.265-.8-.618-1.141-.992a1 1 0 0 1-.02-1.326m17.517 0a1 1 0 0 0-1.314-.181l-3 2a1 1 0 0 0 0 1.664l3 2a1 1 0 0 0 1.267-1.534c-.325-.33-.757-.659-1.088-.91l-.291-.226a5 5 0 0 1-.173-.144q.083-.072.201-.167l.236-.184c.342-.265.8-.618 1.141-.992a1 1 0 0 0 .02-1.326M26 35a4 4 0 1 0 0-8a4 4 0 0 0 0 8m0 2a6 6 0 1 0 0-12a6 6 0 0 0 0 12m15.99-6.475a.94.94 0 0 1-1.01.935l-1.55-.115a1.066 1.066 0 0 1-.969-1.08a.94.94 0 0 1 1.01-.935l1.55.114c.546.04.98.524.968 1.08m-4.745-.349a.94.94 0 0 1-1.01.935l-1.147-.085a1.066 1.066 0 0 1-.969-1.08a.94.94 0 0 1 1.01-.935l1.148.084c.546.04.98.524.968 1.08m-1.674 7.908c.388-.372 1.015-.337 1.4.079l1.859 2.009c.385.416.382 1.054-.006 1.426c-.388.373-1.014.337-1.399-.078l-1.86-2.01c-.385-.415-.382-1.054.006-1.426m-3.127-3.378c.388-.372 1.014-.337 1.4.079l.892.965c.385.416.383 1.054-.005 1.427c-.388.372-1.015.337-1.4-.08l-.893-.964c-.385-.416-.382-1.055.006-1.427m7.37.666c.197-.508.77-.736 1.28-.508l.173.077c.51.228.763.826.565 1.335c-.197.51-.77.737-1.28.51l-.173-.078c-.51-.228-.763-.826-.566-1.335m-6.134-2.745c.197-.51.77-.738 1.28-.51l3.272 1.464c.51.228.762.826.565 1.335a.94.94 0 0 1-1.28.51l-3.272-1.464c-.51-.228-.763-.826-.565-1.335\"/></g>","virus-outline":"<g fill=\"currentColor\"><path d=\"M20 25a2 2 0 1 1 0 4a2 2 0 0 1 0-4m5-6a2 2 0 1 0-4 0a2 2 0 0 0 4 0m4 5a2 2 0 1 1 0 4a2 2 0 0 1 0-4\"/><path fill-rule=\"evenodd\" d=\"M21 5a1 1 0 0 1 1-1h4a1 1 0 1 1 0 2h-1v3.033a14.94 14.94 0 0 1 8.876 3.677l2.145-2.145l-.707-.707a1 1 0 1 1 1.414-1.414l2.828 2.828a1 1 0 0 1-1.414 1.414l-.707-.707l-2.145 2.145A14.94 14.94 0 0 1 38.967 23H42v-1a1 1 0 0 1 2 0v4a1 1 0 1 1-2 0v-1h-3.033a14.94 14.94 0 0 1-3.677 8.876l2.145 2.145l.707-.707a1 1 0 1 1 1.414 1.414l-2.828 2.828a1 1 0 0 1-1.414-1.414l.707-.707l-2.145-2.145A14.94 14.94 0 0 1 25 38.967V42h1a1 1 0 1 1 0 2h-4a1 1 0 1 1 0-2h1v-3.033a14.94 14.94 0 0 1-8.876-3.677l-2.145 2.145l.707.707a1 1 0 1 1-1.414 1.414l-2.828-2.828a1 1 0 1 1 1.414-1.414l.707.707l2.145-2.145A14.94 14.94 0 0 1 9.033 25H6v1a1 1 0 1 1-2 0v-4a1 1 0 0 1 2 0v1h3.033a14.94 14.94 0 0 1 3.677-8.876l-2.145-2.145l-.707.707a1 1 0 0 1-1.414-1.414l2.828-2.828a1 1 0 1 1 1.414 1.414l-.707.707l2.145 2.145A14.94 14.94 0 0 1 23 9.033V6h-1a1 1 0 0 1-1-1m12.872 10.542A12.94 12.94 0 0 1 36.962 23H36a1 1 0 0 0 0 2h.962a12.94 12.94 0 0 1-3.09 7.458l-.68-.68a1 1 0 0 0-1.414 1.415l.68.68A12.94 12.94 0 0 1 25 36.963V36a1 1 0 1 0-2 0v.962a12.94 12.94 0 0 1-7.458-3.09l.68-.68a1 1 0 0 0-1.414-1.414l-.68.68A12.94 12.94 0 0 1 11.038 25H12a1 1 0 1 0 0-2h-.962a12.94 12.94 0 0 1 3.09-7.458l.68.68a1 1 0 0 0 1.414-1.414l-.68-.68A12.94 12.94 0 0 1 23 11.038V12a1 1 0 1 0 2 0v-.962a12.94 12.94 0 0 1 7.458 3.09l-.68.68a1 1 0 0 0 1.414 1.414z\" clip-rule=\"evenodd\"/></g>","ppe-gown-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M12.66 8.526A5 5 0 0 1 17.637 4H21a3 3 0 1 0 6 0h3.363a5 5 0 0 1 4.977 4.526l1.447 15.19A3 3 0 0 1 35 26.75V30a1 1 0 0 1-1 1h-2v12a1 1 0 0 1-1 1H17a1 1 0 0 1-1-1V31h-2a1 1 0 0 1-1-1v-3.249a3 3 0 0 1-1.787-3.035zM30 30v-3H18v15h12zm2-3v2h1v-2zm0-2V11h-2v14H18V11h-2v14h-1.8a1 1 0 0 1-.996-1.095l1.447-15.19A3 3 0 0 1 17.637 6h1.779a5.001 5.001 0 0 0 9.168 0h1.779a3 3 0 0 1 2.986 2.716l1.447 15.19A1 1 0 0 1 33.801 25zm-16 2v2h-1v-2z\" clip-rule=\"evenodd\"/>","ppe-mask-outline":"<g fill=\"currentColor\"><path d=\"M30.242 20.03L24 18.47l-6.243 1.56a1 1 0 1 0 .485 1.94L24 20.53l5.757 1.44a1 1 0 0 0 .485-1.94\"/><path fill-rule=\"evenodd\" d=\"M9 16.868c0-4.226 11.16-4.226 11.16-4.226l.9-1.616A2 2 0 0 1 22.809 10h2.559a2 2 0 0 1 1.747 1.026l.9 1.616S39 12.642 39 16.868v.167l1.73.42a4 4 0 0 1 3.042 4.235l-.554 6.35a4 4 0 0 1-2.687 3.435l-7.092 2.431C29.344 38 24.484 38 24.484 38h-.968s-4.866 0-8.963-4.1L7.36 31.101a4 4 0 0 1-2.532-3.348l-.573-6.021a4 4 0 0 1 3.114-4.284L9 17.087zm.058 2.255l-1.254.278a2 2 0 0 0-1.557 2.142l.573 6.021a2 2 0 0 0 1.266 1.674l4.096 1.593c-1.627-2.73-2.85-6.501-3.124-11.708m26.648 11.892l4.176-1.431a2 2 0 0 0 1.344-1.719l.554-6.35a2 2 0 0 0-1.521-2.117l-1.315-.319c-.276 5.348-1.55 9.184-3.238 11.936M22.803 12.011q-.186.332-.35.638c-.633 1.176-1.076 1.998-2.275 1.998c-5.942 0-8.988 1.573-8.988 2.145c0 16.445 8.973 19.027 12.592 19.198a2 2 0 0 0 .308.01h.09q.112 0 .218-.01c3.619-.17 12.592-2.753 12.592-19.198c0-.572-3.046-2.145-8.988-2.145c-1.2 0-1.642-.822-2.275-1.998q-.164-.306-.35-.638z\" clip-rule=\"evenodd\"/></g>","ppe-face-shield-outline":"<g fill=\"currentColor\"><path d=\"m30.829 28.757l-7.072 7.071l-1.414-1.414l7.071-7.07zm-3.536 9.193l5.657-5.657l-1.414-1.414l-5.657 5.657z\"/><path fill-rule=\"evenodd\" d=\"M11 16.616c-1.05-.5-1.95-1.08-2.63-1.74C7.558 14.086 7 13.115 7 12c0-1.217.661-2.257 1.594-3.084c.934-.828 2.228-1.527 3.741-2.095C15.37 5.683 19.494 5 24 5s8.63.683 11.665 1.821c1.513.568 2.807 1.267 3.741 2.095C40.339 9.743 41 10.783 41 12c0 1.117-.559 2.087-1.37 2.875c-.68.661-1.58 1.241-2.63 1.74v20.92l-3.57 2.38a17 17 0 0 1-18.86 0L11 37.535zM9 12c0-.44.234-.978.92-1.587c.686-.608 1.735-1.201 3.117-1.72C15.794 7.66 19.67 7 24 7s8.206.66 10.963 1.694c1.382.518 2.43 1.111 3.116 1.719c.687.609.921 1.147.921 1.587c0 .405-.197.89-.764 1.441c-.316.308-.73.616-1.236.915V14a3 3 0 0 0-3-3H14a3 3 0 0 0-3 3v.356a6.5 6.5 0 0 1-1.236-.915C9.197 12.891 9 12.405 9 12m5 1a1 1 0 0 0-1 1v1h22v-1a1 1 0 0 0-1-1zm1.68 25.251L13 36.465V17h22v19.465l-2.68 1.786a15 15 0 0 1-16.64 0\" clip-rule=\"evenodd\"/></g>","speech-language-therapy-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M10.524 8.018c-.781.01-2.021.019-4.024.019v-2c1.997 0 3.229-.01 4-.018A149 149 0 0 0 11.765 6c6.831 0 12.47 5.243 12.47 11.83v1.096l2.282 3.234c1.312 1.857-.174 4.165-2.283 4.167v.666c0 1.065-.898 1.833-1.882 1.833h-.681l1.036.7c.835.158 1.527.863 1.527 1.799v1.499c0 1.597-.9 2.967-2.192 3.712c-.877.505-1.793.555-2.53.463c-.716-.089-1.373-.325-1.861-.522l-2.24-.906v4.596c0 1.066-.897 1.833-1.882 1.833h-2.03v-2h1.912v-5.913a1 1 0 0 1 1.375-.927l3.615 1.463c.436.176.902.335 1.359.392c.459.057.898.01 1.283-.212c.733-.423 1.191-1.164 1.191-1.979v-1.34a1 1 0 0 1-.442-.163l-2.715-1.833a1 1 0 0 1-.44-.83c0-.385.091-.792.364-1.137c.27-.342.624-.506.92-.588c.286-.079.581-.1.822-.106c.166-.005.354-.003.524-.002h.967v-1.498a1 1 0 0 1 1-1h.998c.336 0 .57-.17.686-.373a.57.57 0 0 0-.034-.64l-2.467-3.494a1 1 0 0 1-.183-.577V17.83c0-5.375-4.632-9.829-10.47-9.829l-.302.004c-.192.004-.48.009-.938.014\" clip-rule=\"evenodd\"/><path d=\"M21 19.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0\"/><path fill-rule=\"evenodd\" d=\"M28.495 32.084a2.41 2.41 0 0 0 1.19-2.085c0-.892-.48-1.669-1.19-2.083l1.01-1.727a4.41 4.41 0 0 1 2.18 3.81a4.41 4.41 0 0 1-2.18 3.811zm3.287 2.579c1.213-.877 2.113-2.596 2.113-4.663s-.9-3.786-2.113-4.663l1.173-1.62c1.807 1.307 2.94 3.672 2.94 6.283c0 2.61-1.133 4.976-2.94 6.284z\" clip-rule=\"evenodd\"/><path fill-rule=\"evenodd\" d=\"M38.105 30c0-3.181-1.264-5.848-2.99-7.216l1.243-1.567c2.302 1.825 3.747 5.127 3.747 8.783s-1.445 6.958-3.747 8.783l-1.243-1.567c1.726-1.368 2.99-4.035 2.99-7.216\" clip-rule=\"evenodd\"/></g>","people-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M17 24c3.867 0 7-3.133 7-7s-3.133-7-7-7s-7 3.133-7 7s3.133 7 7 7m5-7c0 2.763-2.237 5-5 5s-5-2.237-5-5s2.237-5 5-5s5 2.237 5 5M4 38v-5.6c0-4.256 8.661-6.4 13-6.4c2.886 0 7.685.949 10.575 2.837C29.635 28.28 31.894 28 33.5 28c1.858 0 4.351.374 6.41 1.13c1.026.378 2.009.874 2.752 1.516c.749.647 1.338 1.522 1.338 2.62V38zm2-5.6c0-.317.146-.751.766-1.315c.633-.576 1.607-1.134 2.84-1.62C12.077 28.49 15.077 28 17 28s4.924.49 7.393 1.465c1.234.486 2.208 1.044 2.84 1.62c.621.564.767.998.767 1.315V36H6zm23.353-1.93c1.513-.313 3.03-.47 4.147-.47c1.647 0 3.903.34 5.72 1.008c.909.334 1.644.728 2.135 1.152c.485.419.645.787.645 1.107V36H30v-3.6c0-.7-.235-1.345-.647-1.93M39 20.5c0 3.039-2.461 5.5-5.5 5.5a5.5 5.5 0 0 1-5.5-5.5c0-3.039 2.461-5.5 5.5-5.5s5.5 2.461 5.5 5.5M33.5 24c1.934 0 3.5-1.566 3.5-3.5S35.434 17 33.5 17a3.5 3.5 0 0 0-3.5 3.5c0 1.934 1.566 3.5 3.5 3.5\" clip-rule=\"evenodd\"/>","world-care-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M23.952 26h.08c5.523 0 10-4.477 10-10s-4.477-10-10-10h-.08c-5.486.043-9.92 4.504-9.92 10s4.434 9.957 9.92 10m8.018-9h-2c-.054.913-.182 1.79-.374 2.615h1.574a8 8 0 0 0 .8-2.615m-2.24 4.615h-.765q-.222.544-.484 1.035c.451-.303.87-.65 1.249-1.035m-2.197-2c.218-.797.37-1.676.433-2.615h-2.934v2.615zm-2.501 2h1.734q-.115.222-.238.427c-.5.831-1.017 1.345-1.496 1.636zm-2-2V17h-2.998c.063.939.215 1.818.433 2.615zm-1.798 2h1.798v2.1c-.496-.283-1.038-.804-1.56-1.673a8 8 0 0 1-.238-.427m-2.83-2A15.7 15.7 0 0 1 18.03 17h-1.936c.116.93.392 1.812.8 2.615zm-.07 2h.7q.207.507.449.966a8 8 0 0 1-1.15-.966M29.97 15a15.7 15.7 0 0 0-.374-2.615h1.574a7.9 7.9 0 0 1 .8 2.615zm-.24-4.615h-.765q-.222-.544-.484-1.035c.451.303.87.65 1.249 1.035m-4.698 0h1.734a8 8 0 0 0-.238-.427c-.5-.832-1.017-1.345-1.496-1.636zm2.501 2h-2.501V15h2.934a13.4 13.4 0 0 0-.433-2.615m-4.501-4.1v2.1h-1.798q.116-.222.238-.427c.521-.869 1.064-1.39 1.56-1.674m0 4.1h-2.565c-.218.797-.37 1.676-.433 2.615h2.998zm-3.55-2.966q-.24.459-.447.966h-.701a8 8 0 0 1 1.149-.966m-1.078 2.966h-1.51a8 8 0 0 0-.8 2.615h1.936c.054-.914.182-1.79.374-2.615M8.73 17c-1.038-.024-2.08.613-2.417 1.605c-.084.248-.13.572-.163.867c-.035.322-.062.709-.083 1.13A67 67 0 0 0 6 23.496c-.008 2.018.043 4.118.116 4.769c.128 1.14.784 2.202 1.354 3.126l.064.103c.173.28.344.559.512.846c.754 1.291 1.574 2.161 2.317 2.95l.017.017c.418.443.805.855 1.17 1.314A2 2 0 0 0 11 38v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2a2 2 0 0 0-1.86-1.995c-.135-1.136-.31-2.67-.326-3.107c-.014-.376-.14-.743-.258-1.022a7 7 0 0 0-.426-.836a12 12 0 0 0-.528-.817l-.039-.054l-.01-.015l-.004-.005l-.002-.003l-.01-.014l-3.244-4.09l-.03-.03v-.002l-.004-.004l-.024-.026l-.095-.107a10 10 0 0 1-.334-.403a7.3 7.3 0 0 1-.797-1.23c-.228-.468-.66-.917-1.323-.95c-.565-.03-1.008.27-1.266.501a3 3 0 0 0-.387.422l-.045-.602l-.005-.066c-.098-1.318-.217-2.913-.604-4.19c-.454-1.494-1.463-2.326-2.65-2.354m10.012 13.74l.805-.594zm.383 5.26c-.13-1.1-.292-2.537-.31-3.029l-.019-.087a2 2 0 0 0-.083-.233a5 5 0 0 0-.309-.6a9 9 0 0 0-.433-.67l-.026-.037l-3.168-3.994l-.018-.02l-.124-.14a12 12 0 0 1-.403-.487a10 10 0 0 1-.741-1.072l-.007.011c-.09.167-.14.32-.155.42c-.055.354-.027.598.001.73a1 1 0 0 0 .035.124v.003l1.832 3.638l-1.701 1.039l-.025-.034l-.069-.095a123 123 0 0 1-1.06-1.485c-.607-.864-1.333-1.924-1.691-2.56c-.268-.475-.392-1.104-.471-1.673a33 33 0 0 1-.185-1.968l-.002-.022c-.104-1.398-.212-2.78-.528-3.823c-.138-.455-.316-.684-.444-.795a.52.52 0 0 0-.338-.14c-.273-.007-.454.182-.477.25c-.002.006-.011.04-.024.114a5 5 0 0 0-.044.323c-.029.268-.054.612-.074 1.014A65 65 0 0 0 8 23.505c-.009 2.039.046 4.022.104 4.538c.072.645.474 1.334 1.132 2.403l.003.004c.17.276.353.573.534.883c.633 1.084 1.315 1.811 2.062 2.603l.017.018c.556.59 1.16 1.23 1.73 2.047zM13.8 25.246l-.011.007zM21 40v-2h-8v2zm20.687-21.395c-.338-.992-1.379-1.629-2.417-1.604c-1.186.028-2.195.86-2.649 2.354c-.387 1.277-.506 2.872-.604 4.19l-.005.066l-.045.602q-.18-.237-.387-.422c-.258-.23-.7-.53-1.266-.502c-.663.034-1.095.483-1.323.95a7.3 7.3 0 0 1-.797 1.23a10 10 0 0 1-.43.511l-.023.026l-.004.005l-.03.031l-3.243 4.09l-.011.014l-.002.003l-.003.005l-.011.015q-.015.019-.039.054a11 11 0 0 0-.528.817a7 7 0 0 0-.427.836c-.117.279-.243.646-.257 1.022c-.016.437-.19 1.971-.326 3.107A2 2 0 0 0 25 38v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2a2 2 0 0 0-.551-1.38c.365-.458.752-.87 1.17-1.313l.017-.018c.743-.788 1.563-1.658 2.317-2.949c.168-.287.34-.565.512-.846l.064-.103c.57-.924 1.226-1.986 1.354-3.126c.073-.651.124-2.751.116-4.769a67 67 0 0 0-.066-2.894a20 20 0 0 0-.083-1.13c-.032-.295-.078-.62-.163-.867M29.258 30.74l-.805-.593zm5.16 5.26c.57-.817 1.173-1.457 1.73-2.047l.016-.018c.747-.792 1.43-1.52 2.062-2.603c.18-.31.363-.606.534-.883l.003-.005c.659-1.068 1.06-1.757 1.132-2.402c.058-.516.112-2.499.104-4.538c-.004-1.006-.023-2-.063-2.802c-.02-.402-.045-.746-.074-1.014a5 5 0 0 0-.044-.323a1 1 0 0 0-.024-.114c-.023-.068-.204-.257-.476-.25a.52.52 0 0 0-.339.14c-.128.11-.306.34-.444.795c-.316 1.042-.424 2.425-.528 3.823l-.002.022c-.05.684-.102 1.374-.185 1.968c-.078.569-.203 1.198-.47 1.674c-.359.635-1.085 1.695-1.692 2.56a124 124 0 0 1-1.06 1.484l-.07.095l-.024.034l-1.701-1.04l1.831-3.637l.001-.003a1 1 0 0 0 .035-.124c.028-.132.056-.376.001-.73a1.4 1.4 0 0 0-.155-.42l-.007-.011c-.246.415-.517.787-.74 1.072a12 12 0 0 1-.528.627l-.019.02l-3.167 3.994l-.026.037l-.107.153c-.09.133-.208.315-.326.517a5 5 0 0 0-.309.6q-.058.14-.083.232a1 1 0 0 0-.019.088c-.018.492-.18 1.93-.31 3.029zM34.2 25.246l.011.007zM27 40v-2h8v2z\" clip-rule=\"evenodd\"/>","communication-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M26 33h3.5C36.404 33 42 27.404 42 20.5S36.404 8 29.5 8h-11C11.596 8 6 13.596 6 20.5c0 7.915 5.217 12.754 10.924 15.726c2.835 1.477 5.69 2.43 7.849 3.015q.665.18 1.227.313zm2 9s-.756-.11-2-.392C20.236 40.3 4 35.305 4 20.5C4 12.492 10.492 6 18.5 6h11C37.508 6 44 12.492 44 20.5S37.508 35 29.5 35H28z\"/><path d=\"M24 22a1 1 0 1 0 0-2a1 1 0 0 0 0 2m0 2a3 3 0 1 0 0-6a3 3 0 0 0 0 6m8-2a1 1 0 1 0 0-2a1 1 0 0 0 0 2m0 2a3 3 0 1 0 0-6a3 3 0 0 0 0 6m-16-2a1 1 0 1 0 0-2a1 1 0 0 0 0 2m0 2a3 3 0 1 0 0-6a3 3 0 0 0 0 6\"/></g>","medical-records-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M21 10a2 2 0 0 0-2 2h-3a2 2 0 0 0-2 2v22a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V14a2 2 0 0 0-2-2h-3a2 2 0 0 0-2-2zm0 2h6v2h-6zm3.557 16l-2.493 6.649a1 1 0 1 0 1.872.702l1.259-3.355h2.61l1.259 3.355a1 1 0 1 0 1.872-.702L28.444 28h2.858a1 1 0 1 0 0-2h-10.3a1 1 0 0 0 0 2zM31 19.24H17v-2h14zM17 23.4h5v-2h-5zm11.5-.4a2 2 0 1 1-4 0a2 2 0 0 1 4 0\"/><path d=\"M39 8H9a1 1 0 0 0-1 1v30a1 1 0 0 0 1 1h30a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1M9 6a3 3 0 0 0-3 3v30a3 3 0 0 0 3 3h30a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3z\"/></g>","exercise-yoga-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M24 6a4 4 0 1 0 0 8a4 4 0 0 0 0-8m-6 4a6 6 0 1 1 12 0a6 6 0 0 1-12 0m-2.692 9.462A4 4 0 0 1 19 17h10a4 4 0 0 1 3.692 2.462l2.5 6c1.033 2.477-.618 5.193-3.192 5.508v.922a1 1 0 0 0 .47.848l5.548 3.467A4.217 4.217 0 0 1 35.783 44h-23.57a4.213 4.213 0 0 1-2.223-7.792l5.588-3.47a1 1 0 0 0 .472-.85v-.913c-2.603-.285-4.281-3.02-3.242-5.514zM18.05 31v.888a3 3 0 0 1-1.417 2.548l-5.587 3.47A2.213 2.213 0 0 0 12.213 42H30a1 1 0 0 0 1-1v-.13a1 1 0 0 0-.933-.997l-13.084-.875a1 1 0 0 1 .134-1.996l13.083.875a3 3 0 0 1 2.8 2.994V41c0 .35-.06.687-.17 1h2.953a2.217 2.217 0 0 0 1.175-4.097l-5.548-3.468A3 3 0 0 1 30 31.891V31h-2.757a4 4 0 0 1-2.829-1.172L24 29.414l-.414.414A4 4 0 0 1 20.757 31zM25 27.586l.828.828a2 2 0 0 0 1.415.586H31.5a2 2 0 0 0 1.846-2.77l-2.5-6A2 2 0 0 0 29 19H19a2 2 0 0 0-1.846 1.23l-2.5 6A2 2 0 0 0 16.5 29h4.257a2 2 0 0 0 1.415-.586l.828-.828v-2.32c-.226.13-.43.308-.6.534l-.6.8a1 1 0 0 1-.8.4h-3a1 1 0 0 1-.894-1.447l1-2a1 1 0 1 1 1.788.894l-.276.553h.882l.3-.4c1.6-2.133 4.8-2.133 6.4 0l.3.4h.882l-.276-.553a1 1 0 1 1 1.788-.894l1 2A1 1 0 0 1 30 27h-3a1 1 0 0 1-.8-.4l-.6-.8a2 2 0 0 0-.6-.534z\" clip-rule=\"evenodd\"/>","heart-outline":"<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M10.345 11.988C8.885 13.846 8 16.384 8 19.035c0 5.94 3.965 10.927 8.15 14.516a43.8 43.8 0 0 0 7.837 5.32l.252-.14a47 47 0 0 0 7.603-5.371C36.044 29.691 40 24.705 40 19.034c0-2.65-.885-5.189-2.344-7.047C36.2 10.137 34.213 9 31.969 9c-3.103 0-5.51 2.02-7.071 5.202L24 16.03l-.898-1.828C21.541 11.02 19.134 9 16.032 9c-2.245 0-4.232 1.136-5.687 2.988M24 40l-.434.9l-.005-.002l-.011-.005l-.041-.02l-.152-.076c-.13-.066-.32-.164-.56-.292a46 46 0 0 1-7.949-5.436C10.535 31.371 6 25.875 6 19.035c0-3.076 1.021-6.055 2.772-8.283C10.528 8.518 13.056 7 16.032 7c3.503 0 6.167 1.963 7.968 4.734C25.8 8.964 28.465 7 31.969 7c2.975 0 5.504 1.518 7.26 3.753C40.978 12.98 42 15.96 42 19.035c0 6.582-4.544 12.079-8.842 15.831a49 49 0 0 1-8.494 5.914l-.151.08l-.04.022l-.012.005l-.003.002h-.001S24.456 40.89 24 40m0 0l.457.89l-.443.227l-.448-.216z\" clip-rule=\"evenodd\"/>","running-water-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M8 12V6H6v36h2V22h3v2h14v-3.333h3a2 2 0 0 1 2 2V23h-2v8h14v-8h-2v-1c0-5.523-4.477-10-10-10h-5v-2h-6V8h7a1 1 0 1 0 0-2H10a1 1 0 1 0 0 2h7v2h-6v2zm30 10a8 8 0 0 0-8-8h-5v4.667h3a4 4 0 0 1 4 4V23h6zm2 3H30v4h10zM23 12H13v10h10zm-12 8H8v-6h3z\"/><path d=\"M35.5 42c1.933 0 3.5-1.628 3.5-3.636C39 35.182 35.5 32 35.5 32S32 35.182 32 38.364C32 40.372 33.567 42 35.5 42m0-2c.757 0 1.5-.66 1.5-1.636c0-.932-.552-2.087-1.363-3.193l-.137-.183q-.07.09-.137.183c-.81 1.105-1.363 2.26-1.363 3.193c0 .976.743 1.636 1.5 1.636\"/></g>","dental-hygiene-outline":"<g fill=\"currentColor\"><path d=\"M17.092 14.312a1 1 0 0 1 1 1v3.533h3.615a1 1 0 1 1 0 2h-3.615v3.533a1 1 0 1 1-2 0v-3.533h-3.616a1 1 0 1 1 0-2h3.616v-3.533a1 1 0 0 1 1-1\"/><path fill-rule=\"evenodd\" d=\"M10 36.54L6.038 9.761a3.23 3.23 0 0 1 .765-2.628a3.3 3.3 0 0 1 1.13-.838A3.3 3.3 0 0 1 9.308 6h15.386a3.34 3.34 0 0 1 2.504 1.133a3.23 3.23 0 0 1 .765 2.628L24 36.541V38.5c0 .915-.349 1.801-.982 2.46A3.35 3.35 0 0 1 20.6 42h-7.2c-.915 0-1.784-.38-2.418-1.04A3.55 3.55 0 0 1 10 38.5zM8.756 8.118c.172-.077.36-.118.552-.118h15.385a1.32 1.32 0 0 1 .998.449a1.23 1.23 0 0 1 .294 1.008L22.206 35H11.794L8.016 9.465l-.001-.008a1.23 1.23 0 0 1 .295-1.009c.121-.139.273-.252.446-.33m12.82 31.457c.267-.278.424-.664.424-1.075v-1.033H12V38.5c0 .41.157.797.424 1.075c.266.277.618.425.976.425h7.2c.358 0 .71-.148.976-.425\" clip-rule=\"evenodd\"/><path d=\"M42 7a1 1 0 1 0-2 0h-6v2h6v2h-6v2h6v2h-6v2h6v1.992l-3.757 4.355A1 1 0 0 0 36 24v17a1 1 0 1 0 2 0V24.372l3.757-4.355a1 1 0 0 0 .243-.653z\"/></g>","fruits-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M18.88 7.566a1 1 0 0 1 1 1v6.6a1 1 0 1 1-2 0v-6.6a1 1 0 0 1 1-1\"/><path d=\"M11.78 13.905c1.13-.27 2.283-.065 3.48.553c.975.505 1.667.736 2.206.847c.538.112.966.114 1.483.114v2h-.02c-.516 0-1.12 0-1.868-.155c-.757-.157-1.622-.462-2.72-1.03c-.878-.453-1.54-.517-2.096-.384c-.584.14-1.201.53-1.912 1.264c-1.632 1.688-2.139 3.426-2.316 4.762c-.1 1.644.197 4.89 1.668 8.063c.5 1.08 1.21 2.57 2.076 3.737c.432.582.866 1.03 1.283 1.306c.405.267.741.34 1.046.288c3.123-.538 3.71-.551 4.319-.551h1.037v2H18.38c-.422 0-.92 0-3.95.522c-.94.162-1.787-.127-2.488-.59c-.689-.455-1.284-1.106-1.787-1.783c-1.005-1.353-1.791-3.024-2.284-4.088c-1.638-3.532-1.972-7.137-1.848-9.064l.003-.032l.004-.032c.212-1.644.844-3.839 2.866-5.928c.845-.874 1.783-1.556 2.885-1.82\"/><path d=\"M14.64 11.41c1.496 1.431 2.307 3.166 2.307 4.51a1 1 0 1 0 2 0c0-2.05-1.168-4.275-2.925-5.956C14.244 8.265 11.743 7 8.896 7a1 1 0 0 0 0 2c2.244 0 4.268.999 5.743 2.41\"/><path d=\"M8.574 7.009a1 1 0 0 1 1.116.868c.492 3.93 3.945 6 6.734 7.115a1 1 0 0 1-.743 1.857c-2.869-1.147-7.335-3.604-7.975-8.724a1 1 0 0 1 .868-1.116m17.188 6.894c-1.152-.264-2.334-.066-3.57.548c-1.02.506-1.747.74-2.317.853s-1.022.115-1.56.115a1 1 0 0 0 0 2h.019c.537 0 1.16 0 1.93-.153c.781-.155 1.676-.458 2.816-1.024c.924-.458 1.632-.528 2.236-.39c.626.144 1.277.542 2.017 1.277c1.716 1.703 2.235 3.452 2.414 4.784a1 1 0 0 0 1.982-.266c-.222-1.653-.884-3.85-2.987-5.938c-.881-.874-1.85-1.548-2.98-1.806m.945 20.377a1 1 0 0 0-1.414.027c-.757.786-1.393 1.05-1.931.962c-3.252-.538-3.86-.55-4.485-.55a1 1 0 0 0 0 2h.028c.447 0 .967 0 4.13.523c1.522.252 2.785-.6 3.699-1.548a1 1 0 0 0-.027-1.415\"/><path d=\"M32.65 16.103c-1.003 1.81-1.263 3.709-.864 4.992a1 1 0 1 1-1.91.594c-.609-1.959-.153-4.43 1.025-6.556c1.193-2.152 3.206-4.101 5.925-4.947a1 1 0 1 1 .594 1.91c-2.143.666-3.78 2.222-4.77 4.007\"/><path d=\"M34.719 17.379c-1.168 1.71-2.748 2.793-4.073 3.013a1 1 0 1 0 .326 1.973c2.023-.335 4.027-1.851 5.398-3.858c1.388-2.032 2.227-4.706 1.762-7.515a1 1 0 1 0-1.974.326c.367 2.214-.288 4.375-1.44 6.06\"/><path d=\"M31.78 23a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5m-4.5 2.5a4.5 4.5 0 1 1 9 0a4.5 4.5 0 0 1-9 0\"/><path d=\"M37.845 18.09a4.5 4.5 0 0 1 2.716 5.755a1 1 0 1 1-1.883-.675a2.5 2.5 0 1 0-4.706-1.69a1 1 0 1 1-1.882-.675a4.5 4.5 0 0 1 5.755-2.715\"/><path d=\"M36.253 23.176a4.501 4.501 0 0 1 3.822 8.014a1 1 0 0 1-1.144-1.64a2.5 2.5 0 1 0-3.008-3.99a1 1 0 1 1-1.262-1.552a4.5 4.5 0 0 1 1.592-.832M27.78 29a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5m-4.5 2.5a4.5 4.5 0 1 1 9 0a4.5 4.5 0 0 1-9 0\"/><path d=\"M35.78 29a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5m-4.5 2.5a4.5 4.5 0 1 1 9 0a4.5 4.5 0 0 1-9 0\"/><path d=\"M31.78 35a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5m-4.5 2.5a4.5 4.5 0 1 1 9 0a4.5 4.5 0 0 1-9 0\"/><path d=\"M37.834 33.966a1 1 0 0 1 1.278-.606a4.5 4.5 0 1 1-4.675 7.44a1 1 0 1 1 1.405-1.423a2.5 2.5 0 1 0 2.598-4.133a1 1 0 0 1-.606-1.279\"/></g>","weight-outline":"<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M35.851 16.25c.742.819.515 2.076-.39 2.71l-4.872 3.418c-.904.634-2.14.378-3.033-.27a6.04 6.04 0 0 0-3.455-1.156a6.05 6.05 0 0 0-3.492 1.04c-.915.619-2.158.834-3.04.17l-4.757-3.578c-.882-.664-1.068-1.929-.299-2.722a16 16 0 0 1 23.338.389m-1.655 1.156a14 14 0 0 0-20.067-.334l4.638 3.488a.4.4 0 0 0 .13.006c.157-.014.377-.086.59-.23a8.05 8.05 0 0 1 4.8-1.38q.057-.12.149-.226l2.746-3.158a1 1 0 0 1 1.51 1.312l-2.155 2.478a8 8 0 0 1 2.195 1.127c.208.151.425.23.582.25c.076.01.116.003.13-.001zm-4.743 3.329l-.008.003q.006-.005.008-.003m-10.694-.178l.008.003z\"/><path d=\"M36.216 42a4 4 0 0 0 3.994-3.778l1.556-28A4 4 0 0 0 37.772 6H10.228a4 4 0 0 0-3.993 4.222l1.555 28A4 4 0 0 0 11.784 42zm-24.432-2h24.432a2 2 0 0 0 1.997-1.89l1.556-28A2 2 0 0 0 37.772 8H10.228a2 2 0 0 0-1.997 2.11l1.556 28A2 2 0 0 0 11.784 40\"/></g>","palliative-care-outline":"<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M23.427 20.815c.996-1.346 2.473-2.315 4.256-2.315c1.837 0 3.249.958 4.25 2.303c1.002-1.345 2.414-2.303 4.25-2.303c1.056 0 1.99.288 2.782.8a5.6 5.6 0 0 1 1.535 1.503a1 1 0 1 1-1.638 1.148c-.724-1.033-1.644-1.451-2.679-1.451c-1.379 0-2.54.947-3.342 2.684l-.908 1.965l-.907-1.965c-.803-1.737-1.963-2.684-3.343-2.684c-1 0-1.931.536-2.648 1.504c-.72.973-1.168 2.324-1.168 3.749c0 .77.116 1.51.322 2.219q.153.52.367 1.02c1.011 2.367 3.233 4.332 5.058 5.752a1 1 0 0 1-1.228 1.578c-.323-.25-.67-.527-1.028-.827c-1.68-1.407-3.626-3.342-4.641-5.717a11 11 0 0 1-.448-1.246a9.9 9.9 0 0 1-.402-2.78c0-1.82.567-3.594 1.56-4.937\" clip-rule=\"evenodd\"/><path d=\"m22.194 13.8l1.673 3.2l1.939-3.2c1.48-3.108 3.613-4.8 6.163-4.8c1.853 0 3.567.962 4.882 2.688C38.174 13.425 39 15.838 39 18.379q0 .464-.035.921a5.6 5.6 0 0 1 1.535 1.503c.111.158.17.338.18.518c.235-.975.32-1.793.32-2.942C41 12.476 37.189 7 31.969 7c-2.86 0-5.138 1.532-6.787 3.893A14.4 14.4 0 0 0 24 12.94a14.4 14.4 0 0 0-1.182-2.048C21.169 8.532 18.892 7 16.03 7C10.811 7 7 12.475 7 18.38c0 1.586.246 3.104.68 4.547q.32 1.06.763 2.063C12.55 34.315 24 40 24 40s2.456-1.298 5.501-3.601a1 1 0 0 1-1.115-.077c-.323-.25-.67-.527-1.028-.827c-.646.464-1.252.875-1.794 1.229a44 44 0 0 1-1.59.99q-.349-.196-.803-.466a44 44 0 0 1-4.193-2.844c-3.267-2.503-6.85-6.007-8.705-10.22a16 16 0 0 1-.678-1.832A13.8 13.8 0 0 1 9 18.379c0-2.542.826-4.955 2.15-6.691C12.463 9.962 14.177 9 16.03 9c2.55 0 4.683 1.692 6.163 4.8m17.263 11.301a1.133 1.133 0 0 1 1.117 1.15c-.05 3.71-1.845 6.235-3.589 7.8a13 13 0 0 1-2.374 1.685a11 11 0 0 1-1.026.499q-.044.016-.069.028l-.021.008l-.008.003l-.003.001a1.134 1.134 0 0 1-.802-2.12l.005-.002l.036-.015l.164-.07a10.6 10.6 0 0 0 2.584-1.702c1.413-1.27 2.797-3.235 2.837-6.147a1.133 1.133 0 0 1 1.149-1.118\"/></g>","magnifying-glass-outline":"<g fill=\"currentColor\"><path d=\"M18.748 12.816c-1.74.067-3.313.688-4.154 1.53a1 1 0 1 1-1.414-1.415c1.297-1.297 3.409-2.033 5.49-2.114c2.095-.081 4.382.492 5.984 2.094a1 1 0 0 1-1.415 1.414c-1.09-1.091-2.764-1.577-4.491-1.51\"/><path fill-rule=\"evenodd\" d=\"M27.384 28.936A12.95 12.95 0 0 1 19 32c-7.18 0-13-5.82-13-13S11.82 6 19 6s13 5.82 13 13c0 3.195-1.152 6.12-3.064 8.384L31.144 27l10.284 10.284c.763.763.763 2 0 2.762l-1.382 1.382c-.763.763-2 .763-2.762 0L27 31.144zM30 19c0 6.075-4.925 11-11 11S8 25.075 8 19S12.925 8 19 8s11 4.925 11 11m7.249 16.933l-6.785-6.785l-1.12.195l-.196 1.121l6.805 6.805zm.118 2.75l1.298 1.298l1.316-1.316l-1.318-1.318z\" clip-rule=\"evenodd\"/></g>"};
/* Illustrationen im Stil der Startseite: flache Figuren, Palette Elfenbein, Nachtblau, Messing */
const IL = (() => {
  const NV = "#14304f", GD = "#b48a4c", GL = "#c9a676", IK = "#16202c";
  const SK = { a: "#f1cdb0", b: "#e6bfa3", c: "#d9a07a", d: "#c68e6a", e: "#b27b58", f: "#8d5a3b", g: "#6b4430" };
  const HR = { blk: "#2a211d", brn: "#5a3b28", aub: "#8a4b2c", bln: "#c99a5b", gry: "#e4e3e0", slv: "#c9ccd1" };
  const shade = c => { const n = parseInt(c.slice(1), 16), f = .82; return "#" + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v * f).toString(16).padStart(2, "0")).join(""); };
  /* Haare relativ zum Kopf: [hinten, vorne] */
  function hair(st, x, y, r, c) {
    const cap = `<path d="M${x - r - 1} ${y + 2}A${r + 1} ${r + 1} 0 0 1 ${x + r + 1} ${y + 2}Q${x + r * .4} ${y - r * .5} ${x - r * .1} ${y - r * .38}Q${x - r * .6} ${y - r * .25} ${x - r - 1} ${y + 2}z" fill="${c}"/>`;
    switch (st) {
      case "bun": return ["", cap + `<circle cx="${x + r * .85}" cy="${y - r * .85}" r="${r * .42}" fill="${c}"/>`];
      case "pony": return [`<path d="M${x + r * .7} ${y - r * .5}c${r * .9} ${r * .2} ${r * 1.1} ${r * 1.4} ${r * .5} ${r * 2.2}" stroke="${c}" stroke-width="${r * .5}" stroke-linecap="round" fill="none"/>`, cap];
      case "long": return [`<path d="M${x - r * 1.08} ${y - r * .2}v${r * 1.7}a${r * .26} ${r * .26} 0 0 0 ${r * .52} 0V${y - r * .2}zM${x + r * .56} ${y - r * .2}v${r * 1.7}a${r * .26} ${r * .26} 0 0 0 ${r * .52} 0V${y - r * .2}z" fill="${c}"/>`, cap];
      case "curly": return ["", [[-.8, -.3], [-.5, -.75], [0, -.95], [.5, -.75], [.82, -.3], [-.95, .2], [.95, .15]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .42}" fill="${c}"/>`).join("")];
      case "afro": return [`<circle cx="${x}" cy="${y - r * .25}" r="${r * 1.3}" fill="${c}"/>`, ""];
      case "grey": return ["", `<circle cx="${x - r * .9}" cy="${y - r * .25}" r="${r * .4}" fill="${c}"/><circle cx="${x + r * .88}" cy="${y - r * .3}" r="${r * .36}" fill="${c}"/><path d="M${x - r * .8} ${y - r * .6}Q${x} ${y - r * 1.25} ${x + r * .8} ${y - r * .65}Q${x} ${y - r * .9} ${x - r * .8} ${y - r * .6}z" fill="${c}"/>`];
      case "bald": return ["", `<path d="M${x - r * .98} ${y + r * .1}q0-${r * .45} ${r * .25}-${r * .7}M${x + r * .98} ${y + r * .1}q0-${r * .45}-${r * .25}-${r * .7}" stroke="${c}" stroke-width="${r * .3}" stroke-linecap="round" fill="none"/>`];
      case "scarf": return [`<path d="M${x - r * 1.2} ${y + r * .2}C${x - r * 1.3} ${y - r * 1.4} ${x + r * 1.3} ${y - r * 1.4} ${x + r * 1.2} ${y + r * .2}L${x + r * 1.1} ${y + r * 1.6}H${x - r * 1.1}z" fill="${c}"/>`, `<path d="M${x - r * 1.08} ${y - r * .1}A${r * 1.08} ${r * 1.08} 0 0 1 ${x + r * 1.08} ${y - r * .1}Q${x} ${y - r * .55} ${x - r * 1.08} ${y - r * .1}z" fill="${c}"/>`];
      default: return ["", cap];
    }
  }
  const head = (x, y, r, o) => { const [b, f] = hair(o.hs, x, y, r, o.hair); return b + `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.skin}"/>` + f; };
  /* Stehende Person, Mitte x=376, Boden y=404. arm: reach | down | up. role: nurse | person | doctor | lernende */
  function stand(o) {
    const top = o.top || NV, pants = o.pants || "#22476e", shoe = o.shoe || "#1a2b3f", skin = o.skin;
    const nurse = o.role !== "person";
    let s = `<path d="M372 404c0-30-2-54-6-74l-32 4c-6 26-8 48-8 70z" fill="${pants}"/><path d="M346 404h-38c0-16 10-22 24-22z" fill="${shoe}"/><path d="M378 330c22 0 36 12 40 40l6 34h-44" fill="${pants}"/><path d="M424 404h-48c0-14 10-20 24-20 14 0 24 6 24 20z" fill="${shoe}"/>`;
    s += `<path d="M330 212c6-22 24-34 46-34s40 12 46 34l8 128H322z" fill="${top}"/>`;
    if (o.role === "doctor") s += `<path d="M360 182l16 50 16-50" fill="${o.inner || "#8fa9c4"}"/><path d="M376 232v100" stroke="${shade(top)}" stroke-width="3"/>`;
    else if (nurse) s += `<path d="M358 182l18 30 18-30" fill="none" stroke="${o.trim || "#5f84ad"}" stroke-width="4" stroke-linejoin="round"/>`;
    else s += `<path d="M356 184c6 12 34 12 40 0" fill="none" stroke="${shade(top)}" stroke-width="4" stroke-linecap="round"/>`;
    if (o.steth) s += `<path d="M352 186c-8 30-2 56 12 62M402 186c6 28 2 50-10 60" fill="none" stroke="${GL}" stroke-width="3.5" stroke-linecap="round"/><circle cx="392" cy="250" r="7" fill="none" stroke="${GL}" stroke-width="3.5"/>`;
    if (o.badge) s += `<rect x="398" y="214" width="18" height="10" rx="3" fill="${o.badge}"/>`;
    s += `<rect x="366" y="152" width="20" height="26" rx="8" fill="${skin}"/>` + head(376, 128, 29, o);
    if (o.mask) s += `<path d="M352 132h48v8c0 10-10 16-24 16s-24-6-24-16z" fill="#cfe1ee"/>`;
    const arm = (d, hx, hy) => `<path d="${d}" stroke="${top}" stroke-width="21" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="10.5" fill="${o.glove || skin}"/>`;
    const L = { reach: ["M336 236c-14 30-30 52-54 62", 280, 300], down: ["M334 234c-8 28-10 52-6 76", 328, 314], up: ["M336 236c-14 18-22 36-24 54", 312, 294], wave: ["M334 232c-16 -10-26 -30-28 -52", 306, 176] }[o.arm || "reach"];
    s += arm(...L);
    if (o.tablet !== false && o.r !== "down" && o.r !== "up") s += arm("M420 236c10 24 12 44 4 60", 424, 298) + `<g transform="rotate(-8 421 306)"><rect x="398" y="276" width="46" height="60" rx="8" fill="#f8f4ec" stroke="${GL}" stroke-width="3"/><path d="M410 296h22M410 308h16M410 320h20" stroke="#c9b48f" stroke-width="3" stroke-linecap="round"/></g><circle cx="424" cy="298" r="9" fill="${o.glove || skin}"/>`;
    else if (o.r === "up") s += arm("M420 236c12 -14 20 -30 22 -50", 442, 184);
    else s += arm("M420 236c8 26 8 50 4 74", 424, 314);
    if (o.x) s = `<g transform="translate(${o.x - 376} 0)">${s}</g>`;
    if (o.flip) s = `<g transform="translate(${2 * o.x} 0) scale(-1 1)">${s}</g>`;
    return s;
  }
  /* Sessel mit sitzender Person, Sessel links x=92 */
  function seated(o) {
    const ch = o.chair || "#9fb3a4", top = o.top || "#d9a493";
    let s = `<rect x="96" y="196" width="54" height="196" rx="26" fill="${ch}"/><rect x="104" y="300" width="186" height="58" rx="22" fill="${shade(ch).replace(/^/, "")}" opacity=".0"/><rect x="104" y="300" width="186" height="58" rx="22" fill="${o.seat || "#b7c8bb"}"/><rect x="92" y="286" width="44" height="76" rx="20" fill="${shade(ch)}"/><rect x="256" y="286" width="40" height="76" rx="20" fill="${shade(ch)}"/><path d="M120 362v42M270 362v42" stroke="${shade(shade(ch))}" stroke-width="10" stroke-linecap="round"/>`;
    s += `<path d="M176 312h60c12 0 18 8 18 18v62" stroke="${shade(o.pants || "#3d4b5e")}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="262" cy="402" rx="18" ry="8" fill="#1f2731"/>`;
    s += `<path d="M186 318h66c12 0 18 8 18 18v60" stroke="${o.pants || "#3d4b5e"}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="284" cy="404" rx="20" ry="9" fill="#2a3442"/>`;
    s += `<path d="M150 232c4-20 22-32 44-32s38 12 42 32l10 92H146z" fill="${top}"/><rect x="184" y="186" width="20" height="22" rx="8" fill="${o.skin}"/>` + head(194, 166, 27, o);
    s += o.arm === "lap" ? `<path d="M226 244c8 24 10 44 26 56" stroke="${top}" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="254" cy="302" r="10" fill="${o.skin}"/>` : o.arm === "chest" ? `<path d="M226 244c6 22 0 36-14 38" stroke="${top}" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="208" cy="282" r="10" fill="${o.skin}"/>` : `<path d="M226 244c10 22 22 40 40 50" stroke="${top}" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="270" cy="296" r="10" fill="${o.skin}"/>`;
    return s;
  }
  /* Bett mit liegender Person: Kopf auf dem Kissen, Gesicht nach oben, Haare zum Kopfteil */
  function bed(o) {
    const fr = o.frame || "#8ea595", bl = o.blanket || "#8fa9c4", top = o.top || "#e3d9c6";
    const hy = o.raise ? 262 : 274, hx = 118;
    let s = `<rect x="58" y="222" width="18" height="182" rx="9" fill="${fr}"/><rect x="316" y="262" width="16" height="142" rx="8" fill="${fr}"/><rect x="68" y="324" width="258" height="14" rx="7" fill="${shade(fr)}"/><rect x="72" y="296" width="250" height="32" rx="12" fill="#fbf8f3"/>`;
    s += o.raise ? `<path d="M80 300l12-46c2-8 10-12 18-10l46 12-8 44z" fill="#fff"/>` : `<rect x="78" y="280" width="78" height="22" rx="11" fill="#fff"/>`;
    const st = o.hs, long = st === "long" || st === "pony";
    if (long) s += `<path d="M${hx - 8} ${hy - 22}c-22-2-34 10-36 26-1 10 6 18 16 20 8 2 14-2 20-6z" fill="${o.hair}"/>`;
    const hs = long ? "short" : st === "grey" ? "short" : st === "bald" ? "short" : st;
    s += `<rect x="${hx + 16}" y="${hy + 6}" width="18" height="16" rx="6" fill="${o.skin}"/>`;
    s += `<g transform="rotate(-90 ${hx} ${hy})">` + head(hx, hy, 23, Object.assign({}, o, { hs })) + `</g>`;
    s += `<path d="M136 ${hy + 4}c6-10 20-14 34-12l10 2v${300 - hy}H136z" fill="${top}"/>`;
    s += `<path d="M158 ${hy + 2}c34-14 96-16 134-8 16 3 26 10 28 18v14H156z" fill="${bl}"/><path d="M286 ${hy - 6}c14 0 26 8 30 22" stroke="${shade(bl)}" stroke-width="3" fill="none" opacity=".55"/><path d="M162 ${hy + 12}c40-6 100-6 150 2" stroke="${shade(bl)}" stroke-width="3" fill="none" opacity=".5"/>`;
    if (o.armOut !== false) s += `<path d="M168 ${hy + 10}c24 6 48 8 72 8" stroke="${top}" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="244" cy="${hy + 18}" r="8.5" fill="${o.skin}"/>`;
    return s;
  }
  function walker(x) { return `<path d="M${x} 404l8-120h56l8 120M${x + 6} 330h68" stroke="#7f8ea0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="${x}" cy="404" r="7" fill="#55606e"/><circle cx="${x + 72}" cy="404" r="7" fill="#55606e"/>`; }
  function plant(x) { return `<path d="M${x} 404h44l-6-48h-32z" fill="${GL}"/><path d="M${x + 22} 358c-2-34-22-56-40-64 6 26 20 48 40 64zM${x + 22} 358c6-36 26-58 46-62-6 28-22 50-46 62zM${x + 22} 358c-1-40 6-72 4-92-12 22-14 60-4 92z" fill="#7f9c86"/>`; }
  const ICO = (k, x, y, s, c = NV) => ILLU_ICONS[k] ? `<g transform="translate(${x} ${y}) scale(${s / 48})" color="${c}" fill="${c}">${ILLU_ICONS[k]}</g>` : "";
  const chip = (k, x, y, s = 74) => `<rect x="${x}" y="${y + 6}" width="${s}" height="${s}" rx="${s * .28}" fill="#3a2a14" opacity=".07"/><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .28}" fill="#fff"/>` + ICO(k, x + s * .2, y + s * .2, s * .6);
  const card = (x, y, w, h, inner) => `<rect x="${x}" y="${y + 7}" width="${w}" height="${h}" rx="20" fill="#3a2a14" opacity=".07"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#fff"/>${inner || ""}`;
  const lines = (x, y, n, w = 90) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * 18}" width="${i === n - 1 ? w * .6 : w}" height="8" rx="4" fill="#e7dfd2"/>`).join("");
  const checks = (x, y, n) => Array.from({ length: n }, (_, i) => `<circle cx="${x}" cy="${y + i * 28}" r="9" fill="#e5f2e9"/><path d="m${x - 4} ${y + i * 28}l3 3 6-6" stroke="#1e7547" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="${x + 18}" y="${y + i * 28 - 4}" width="64" height="8" rx="4" fill="#e7dfd2"/>`).join("");
  const letters = (x, y, t, c = NV) => [...t].map((ch, i) => `<circle cx="${x + i * 40}" cy="${y}" r="16" fill="${c}"/><text x="${x + i * 40}" y="${y + 6}" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="17" fill="#fff">${ch}</text>`).join("");
  const bubble = (x, y, w, h, inner, tail = "l") => `<path d="M${x + 16} ${y}h${w - 32}a16 16 0 0 1 16 16v${h - 32}a16 16 0 0 1-16 16H${tail === "l" ? x + 40 : x + w - 24}l${tail === "l" ? -18 : 8} 16 2-16H${x + 16}a16 16 0 0 1-16-16V${y + 16}a16 16 0 0 1 16-16z" fill="#fff"/>${inner || ""}`;
  const pulse = (x, y, c = GD) => `<path d="M${x} ${y}h24l8-20 12 36 10-26 6 10h34" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  function stage(t) { return `<rect x="-1000" y="-1000" width="3000" height="3000" fill="${t.bg}"/><path d="M58 430C16 360 26 230 88 160 150 92 250 70 340 78c96 8 168 70 182 160 16 96-20 168-76 192z" fill="${t.d}"/><circle cx="470" cy="118" r="54" fill="#fff" opacity=".45"/><ellipse cx="290" cy="408" rx="230" ry="12" fill="${NV}" opacity=".07"/>`; }
  function svg(n, body, label) {
    const t = TOPIC[n.topic] || { bg: "#f3ebdf", d: "#e6d6c0" };
    return `<svg viewBox="28 86 528 330" preserveAspectRatio="xMidYMid meet" style="background:${t.bg}" aria-hidden="true" focusable="false">${stage(t)}${body}</svg>`;
  }
  return { NV, GD, GL, IK, SK, HR, stand, seated, bed, walker, plant, chip, card, lines, checks, letters, bubble, pulse, ICO, svg };
})();

/* Szenen pro Nugget. P = Patientin oder Patient, N = Pflegefachperson */
const ILLU = (() => {
  const { NV, GD, SK, HR, stand, seated, bed, walker, plant, chip, card, lines, checks, letters, bubble, pulse, ICO } = IL;
  const sc = { navy: "#14304f", petrol: "#1f5a63", sage: "#5f7f6c", wine: "#6e2f44", sky: "#3f6f9a", plum: "#4b3a6b" };
  const N = (o) => stand(Object.assign({ steth: true, top: sc.navy, trim: "#5f84ad", pants: "#22476e" }, o));
  const care = (p, n, extra = "") => seated(p) + extra + N(n);
  const inbed = (p, n, extra = "") => bed(p) + extra + N(n);
  return {
    haendehygiene: () => {
      const disp = `<rect x="448" y="92" width="68" height="104" rx="14" fill="#c9d8cd"/><rect x="456" y="100" width="52" height="76" rx="10" fill="#fff"/><rect x="456" y="116" width="52" height="15" fill="#9fd8c3"/><path d="M468 142h28M468 154h18" stroke="#d9cfbf" stroke-width="4" stroke-linecap="round"/><path d="M466 176h14v8h-14z" fill="#8ea0b2"/><path d="M473 186c-3 5-5 7-5 10a5 5 0 0 0 10 0c0-3-2-5-5-10z" fill="#7cc4e8"/>`;
      const spark = (x, y, r) => `<path d="M${x} ${y - r}l${r * .3} ${r * .7} ${r * .7} ${r * .3}-${r * .7} ${r * .3}-${r * .3} ${r * .7}-${r * .3}-${r * .7}-${r * .7}-${r * .3} ${r * .7}-${r * .3}z" fill="${GD}"/>`;
      const timer = card(84, 104, 136, 76, `<circle cx="122" cy="142" r="22" fill="none" stroke="#e7eee8" stroke-width="7"/><circle cx="122" cy="142" r="22" fill="none" stroke="#3f9b7c" stroke-width="7" stroke-linecap="round" stroke-dasharray="104 139" transform="rotate(-90 122 142)"/><text x="178" y="151" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="25" fill="${NV}">30 s</text>`);
      return inbed({ skin: SK.b, hair: HR.aub, hs: "short", blanket: "#9fc2ad", top: "#e9a07e" }, { x: 400, skin: SK.f, hair: HR.blk, hs: "pony", tablet: false, r: "up", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77" }, disp) + timer + spark(498, 200, 9) + spark(442, 214, 6) + spark(486, 230, 5);
    },
    vitalzeichen: () => care({ skin: SK.f, hair: HR.blk, hs: "short", top: "#d9a441", pants: "#3d4b5e" }, { skin: SK.a, hair: HR.bln, hs: "bun" }, `<g transform="rotate(58 236 262)"><rect x="220" y="248" width="34" height="28" rx="7" fill="${NV}"/></g><path d="M246 268c2-22 4-36 12-43" fill="none" stroke="#2f5684" stroke-width="3"/><circle cx="258" cy="210" r="17" fill="#fff"/><circle cx="258" cy="210" r="12" fill="none" stroke="${GD}" stroke-width="3"/><path d="M258 210l6-6" stroke="${NV}" stroke-width="3" stroke-linecap="round"/>`) + chip("heartbeat-outline", 470, 100, 64) + chip("thermometer-digital-outline", 478, 186, 64) + chip("pulse-oximeter-outline", 470, 272, 64),
    dekubitus: () => inbed({ skin: SK.d, hair: HR.gry, hs: "grey", blanket: "#c9a7b8", top: "#efe4d6" }, { skin: SK.e, hair: HR.blk, hs: "curly", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58" }) + card(90, 110, 150, 96, checks(116, 136, 3)) + chip("hospitalized-outline", 470, 120, 64),
    sturz: () => stand({ x: 222, role: "person", skin: SK.b, hair: HR.slv, hs: "bald", top: "#7f9c86", pants: "#55606e", arm: "down", tablet: false, r: "down" }) + walker(160) + N({ x: 400, skin: SK.f, hair: HR.blk, hs: "short", arm: "reach", tablet: false, r: "down", top: sc.wine, trim: "#c98a9c", pants: "#6e2f44" }) + chip("warning-outline", 70, 110, 70) + plant(486),
    pflegeprozess: () => N({ x: 420, skin: SK.d, hair: HR.brn, hs: "long", arm: "up" }) + card(70, 104, 236, 236, (() => { let s = `<circle cx="188" cy="222" r="72" fill="none" stroke="#efe6d8" stroke-width="12"/>`; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 - Math.PI / 2, x = 188 + 72 * Math.cos(a), y = 222 + 72 * Math.sin(a); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="19" fill="${i === 0 ? GD : NV}"/><text x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="16" fill="#fff">${i + 1}</text>`; } return s; })()),
    lernbegleitung: () => N({ x: 200, flip: true, skin: SK.c, hair: HR.aub, hs: "pony", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58", steth: false, tablet: false, r: "down", badge: "#1971c2" }) + N({ x: 400, skin: SK.e, hair: HR.blk, hs: "short", arm: "reach" }) + bubble(110, 90, 120, 70, lines(132, 112, 2, 76)) + chip("book-outline", 470, 104, 64),
    rollen: () => N({ x: 150, flip: true, skin: SK.b, hair: HR.bln, hs: "bun", top: "#c2410c", trim: "#f3b48d", pants: "#8f3410", steth: false, arm: "down", tablet: false, r: "down" }) + N({ x: 290, skin: SK.f, hair: HR.blk, hs: "afro", top: "#1971c2", trim: "#a5c8ec", pants: "#145a9c", steth: false, arm: "down", tablet: false, r: "down" }) + N({ x: 430, skin: SK.c, hair: HR.brn, hs: "short", top: "#8a2fa8", trim: "#d7a6e6", pants: "#6c2384", arm: "down", tablet: false, r: "down" }),
    delegation: () => N({ x: 190, flip: true, skin: SK.a, hair: HR.brn, hs: "short", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77", steth: false, tablet: false, r: "down" }) + N({ x: 380, skin: SK.e, hair: HR.blk, hs: "bun" }) + card(214, 100, 86, 62, `<path d="M232 131h44M264 119l12 12-12 12" stroke="${GD}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    konflikte: () => N({ x: 180, flip: true, skin: SK.f, hair: HR.blk, hs: "curly", top: sc.plum, trim: "#a99bc7", pants: "#3b2d55", steth: false, arm: "down", tablet: false, r: "down" }) + N({ x: 400, skin: SK.b, hair: HR.aub, hs: "long", arm: "down", tablet: false, r: "down" }) + bubble(70, 96, 112, 64, `<path d="M94 128l14-14 12 20 12-22 12 20 12-10" stroke="#c0604f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`) + bubble(404, 84, 112, 64, `<path d="M428 116c12-10 24 10 36 0s24 10 36 0" stroke="${NV}" stroke-width="4" fill="none" stroke-linecap="round"/>`, "r"),
    interprofessionell: () => stand({ x: 150, flip: true, role: "doctor", top: "#f4f1ea", inner: "#8fa9c4", skin: SK.c, hair: HR.blk, hs: "short", pants: "#55606e", arm: "down", tablet: false, r: "down" }) + N({ x: 290, skin: SK.e, hair: HR.blk, hs: "bun", arm: "down", tablet: false, r: "down" }) + stand({ x: 430, role: "person", top: "#7f9c86", skin: SK.a, hair: HR.bln, hs: "pony", pants: "#3d4b5e", arm: "down", tablet: false, r: "down" }) + chip("stethoscope-outline", 70, 100, 56) + chip("physical-therapy-outline", 480, 100, 56),
    fehlerkultur: () => N({ x: 420, skin: SK.b, hair: HR.brn, hs: "bun", arm: "up", top: sc.sky, trim: "#a9c6df", pants: "#2f5684" }) + card(70, 110, 240, 210, `<g>${[0, 1, 2].map(i => `<rect x="${92 + i * 68}" y="140" width="58" height="150" rx="12" fill="#f2dc93" stroke="#d9b65a" stroke-width="3"/><circle cx="${116 + i * 68}" cy="${180 + i * 24}" r="9" fill="#fff"/><circle cx="${130 + i * 68}" cy="${240 - i * 14}" r="7" fill="#fff"/>`).join("")}</g>`),
    sbar: () => N({ x: 190, flip: true, skin: SK.f, hair: HR.blk, hs: "short", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58", tablet: false, r: "down" }) + N({ x: 400, skin: SK.a, hair: HR.aub, hs: "pony" }) + card(186, 86, 186, 56, letters(218, 114, "SBAR")),
    "6r": () => N({ x: 420, skin: SK.e, hair: HR.brn, hs: "pony", arm: "up", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77" }) + card(70, 104, 230, 180, letters(108, 150, "RRR", GD) + letters(108, 214, "RRR", NV)) + chip("medicines-outline", 120, 300, 64),
    lagerung: () => N({ x: 420, skin: SK.c, hair: HR.blk, hs: "bun", arm: "up" }) + card(70, 96, 170, 250, `<rect x="94" y="120" width="122" height="96" rx="10" fill="#e8eef4"/><rect x="94" y="226" width="122" height="96" rx="10" fill="#e8eef4"/><path d="M200 140v22M200 246v22" stroke="${NV}" stroke-width="5" stroke-linecap="round"/>`) + chip("thermometer-outline", 256, 150, 64) + chip("medicine-bottle-outline", 256, 236, 64),
    feedback: () => N({ x: 190, flip: true, skin: SK.d, hair: HR.blk, hs: "long", top: sc.wine, trim: "#c98a9c", pants: "#6e2f44", steth: false, arm: "down", tablet: false, r: "down" }) + N({ x: 400, skin: SK.a, hair: HR.brn, hs: "short", arm: "down", tablet: false, r: "down" }) + bubble(196, 84, 168, 66, [0, 1, 2].map(i => `<path d="M${236 + i * 40} 102l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="${i < 2 ? GD : "#efe6d8"}"/>`).join("")),
    schlaganfall: () => care({ skin: SK.c, hair: HR.brn, hs: "short", top: "#8fa9c4", pants: "#3d4b5e", arm: "lap" }, { skin: SK.e, hair: HR.blk, hs: "bun", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77" }) + chip("neurology-outline", 470, 104, 70) + card(60, 96, 110, 52, `<text x="115" y="130" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="20" fill="${NV}">BE FAST</text>`),
    sht: () => inbed({ skin: SK.b, hair: HR.aub, hs: "short", blanket: "#8fa9c4", top: "#e3d9c6", raise: true }, { skin: SK.f, hair: HR.blk, hs: "curly" }) + chip("neurology-outline", 90, 120, 64) + chip("eye-outline", 176, 120, 64),
    herzinsuffizienz: () => care({ skin: SK.e, hair: HR.gry, hs: "grey", top: "#c9a7b8", pants: "#55606e" }, { skin: SK.a, hair: HR.bln, hs: "pony", top: sc.sky, trim: "#a9c6df", pants: "#2f5684" }) + chip("heart-organ-outline", 470, 104, 70) + chip("leg-outline", 478, 196, 58),
    epilepsie: () => inbed({ skin: SK.c, hair: HR.blk, hs: "long", blanket: "#a9c18a", top: "#efe4d6" }, { skin: SK.b, hair: HR.brn, hs: "bun", top: sc.plum, trim: "#a99bc7", pants: "#3b2d55" }) + chip("neurology-outline", 90, 116, 64) + chip("i-schedule-school-date-time-outline", 176, 116, 64),
    diabetes: () => care({ skin: SK.d, hair: HR.blk, hs: "curly", top: "#e0765a", pants: "#3d4b5e" }, { skin: SK.a, hair: HR.brn, hs: "short", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58" }) + chip("diabetes-measure-outline", 470, 104, 70) + chip("sugar-outline", 478, 196, 58),
    delir: () => inbed({ skin: SK.a, hair: HR.gry, hs: "grey", blanket: "#b9a7cf", top: "#efe4d6" }, { skin: SK.f, hair: HR.blk, hs: "short" }) + card(90, 104, 90, 90, `<circle cx="135" cy="149" r="30" fill="none" stroke="${NV}" stroke-width="5"/><path d="M135 149v-18M135 149l12 8" stroke="${GD}" stroke-width="5" stroke-linecap="round"/>`) + chip("calendar-outline", 196, 114, 64),
    demenz: () => care({ skin: SK.b, hair: HR.gry, hs: "grey", top: "#a9c18a", pants: "#55606e", arm: "reach" }, { skin: SK.e, hair: HR.brn, hs: "long", top: sc.wine, trim: "#c98a9c", pants: "#6e2f44" }) + chip("ui-folder-family-outline", 470, 104, 70) + plant(486),
    thrombose: () => inbed({ skin: SK.f, hair: HR.blk, hs: "short", blanket: "#8fa9c4", top: "#e3d9c6" }, { skin: SK.a, hair: HR.bln, hs: "bun", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77" }) + chip("leg-outline", 90, 116, 64) + chip("syringe-outline", 176, 116, 64),
    aspiration: () => care({ skin: SK.a, hair: HR.slv, hs: "bald", top: "#8fa9c4", pants: "#3d4b5e", arm: "chest" }, { skin: SK.f, hair: HR.blk, hs: "pony" }, `<path d="M300 250h30l-4 44h-22z" fill="#fff" stroke="${NV}" stroke-width="4"/><path d="M304 264h22l-3 30h-16z" fill="#cfe1ee"/>`) + chip("nutrition-outline", 470, 104, 70),
    kontrakturen: () => inbed({ skin: SK.c, hair: HR.brn, hs: "short", blanket: "#d9a441", top: "#efe4d6" }, { skin: SK.b, hair: HR.blk, hs: "curly", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58" }) + chip("physical-therapy-outline", 90, 116, 64) + chip("orthopaedics-outline", 176, 116, 64),
    schmerz: () => care({ skin: SK.d, hair: HR.aub, hs: "long", top: "#d9a493", pants: "#3d4b5e" }, { skin: SK.f, hair: HR.blk, hs: "short", top: sc.navy }, (() => { const c = ["#7fae8f", "#a9c18a", "#d8c77a", "#e5a96f", "#d98468", "#c0604f"]; return `<g transform="translate(-4 -50)">${card(228, 150, 120, 64, [0, 1, 2].map(i => { const x = 252 + i * 36, y = 172, m = ["M-6 3c3 4 9 4 12 0", "M-6 4h12", "M-6 6c3-4 9-4 12 0"][i]; return `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${NV}" stroke-width="2.6"/><circle cx="${x - 4}" cy="${y - 3}" r="1.6" fill="${NV}"/><circle cx="${x + 4}" cy="${y - 3}" r="1.6" fill="${NV}"/><path d="${m.replace("M", "M" + x + " " + (y + 1) + " m")}" fill="none" stroke="${NV}" stroke-width="2.2" stroke-linecap="round"/>`; }).join("") + c.map((cc, i) => `<rect x="${240 + i * 16.5}" y="193" width="14" height="9" rx="3" fill="${cc}"/>`).join(""))}</g>`; })()),
    ausscheidung: () => card(40, 96, 150, 112, `<text x="60" y="128" font-family="Plus Jakarta Sans,sans-serif" font-size="15" font-weight="800" fill="${NV}">Bilanz</text>` + [["Ein", "1800", "#1e7547"], ["Aus", "1300", NV]].map(([a, b, c], i) => `<text x="60" y="${156 + i * 22}" font-family="Atkinson Hyperlegible,sans-serif" font-size="14" fill="#565f6b">${a}</text><text x="172" y="${156 + i * 22}" text-anchor="end" font-family="Atkinson Hyperlegible,sans-serif" font-size="14" font-weight="700" fill="${c}">${b} ml</text>`).join("") + `<path d="M60 186h112" stroke="#e7dfd2" stroke-width="2"/><text x="172" y="202" text-anchor="end" font-family="Atkinson Hyperlegible,sans-serif" font-size="14" font-weight="700" fill="${GD}">+500 ml</text>`) + `<rect x="150" y="296" width="150" height="12" rx="6" fill="#c9a676"/><path d="M166 308v96M284 308v96" stroke="#b08f63" stroke-width="9" stroke-linecap="round"/><path d="M176 222h56l-6 74h-44z" fill="#fff" stroke="${NV}" stroke-width="5" stroke-linejoin="round"/><path d="M180 252h48l-3.5 44h-41z" fill="#f2dc93"/><path d="M232 232c16 0 18 30 0 34" fill="none" stroke="${NV}" stroke-width="5"/><path d="M252 246h34l-4 50h-26z" fill="#fff" stroke="${NV}" stroke-width="5" stroke-linejoin="round"/><path d="M256 264h26l-2.6 32h-21z" fill="#cfe1ee"/>` + N({ skin: SK.d, hair: HR.brn, hs: "bun", top: sc.plum, trim: "#a99bc7", pants: "#3b2d55" }) + chip("kidneys-outline", 470, 104, 64),
    mobilisation: () => stand({ x: 230, role: "person", skin: SK.d, hair: HR.blk, hs: "short", top: "#e0765a", pants: "#3d4b5e", arm: "down", tablet: false, r: "down" }) + walker(168) + N({ x: 400, skin: SK.a, hair: HR.bln, hs: "pony", tablet: false, r: "down", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77" }) + chip("walking-outline", 70, 110, 70),
    "sc-injektion": () => care({ skin: SK.b, hair: HR.brn, hs: "pony", top: "#a9c18a", pants: "#3d4b5e" }, { skin: SK.f, hair: HR.blk, hs: "bun", glove: "#cfe1ee" }) + chip("syringe-outline", 470, 104, 70) + chip("diabetes-measure-outline", 478, 196, 58),
    peg: () => inbed({ skin: SK.e, hair: HR.slv, hs: "bald", blanket: "#c9a7b8", top: "#e3d9c6", raise: true }, { skin: SK.a, hair: HR.aub, hs: "long", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58" }) + `<path d="M380 104v-0" />` + chip("nutrition-outline", 90, 116, 64) + chip("liquid-medicine-outline", 176, 116, 64),
    "blut-kapillaer": () => care({ skin: SK.f, hair: HR.blk, hs: "afro", top: "#d9a441", pants: "#3d4b5e" }, { skin: SK.b, hair: HR.brn, hs: "short", glove: "#cfe1ee", top: sc.sky, trim: "#a9c6df", pants: "#2f5684" }) + chip("diabetes-measure-outline", 470, 104, 70) + chip("blood-drop-outline", 478, 196, 58),
    "blut-venoes": () => care({ skin: SK.a, hair: HR.bln, hs: "long", top: "#8fa9c4", pants: "#3d4b5e" }, { skin: SK.e, hair: HR.blk, hs: "curly", glove: "#cfe1ee" }) + chip("test-tubes-outline", 470, 104, 70) + chip("syringe-outline", 478, 196, 58),
    "bls-aed": () => N({ x: 420, skin: SK.c, hair: HR.blk, hs: "short", arm: "up", tablet: false, r: "up" }) + card(70, 110, 210, 200, `<path d="M175 268s-62-38-62-84a34 34 0 0 1 62-20 34 34 0 0 1 62 20c0 46-62 84-62 84z" fill="#fbebe7" stroke="#b23b2c" stroke-width="5"/><path d="M182 168l-20 34h28l-20 34" stroke="${GD}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`) + chip("defibrillator-outline", 296, 120, 70) + chip("phone-outline", 296, 214, 70),
    abcde: () => N({ x: 440, skin: SK.e, hair: HR.blk, hs: "bun", arm: "up", top: sc.wine, trim: "#c98a9c", pants: "#6e2f44" }) + card(56, 150, 300, 80, letters(92, 190, "ABCDE")),
    "notfall-erkennen": () => inbed({ skin: SK.c, hair: HR.gry, hs: "grey", blanket: "#8fa9c4", top: "#efe4d6" }, { skin: SK.f, hair: HR.blk, hs: "pony", arm: "reach" }) + chip("alert-triangle-outline", 90, 112, 70, "#b23b2c") + chip("phone-outline", 180, 112, 64),
    atemnot: () => care({ skin: SK.e, hair: HR.blk, hs: "short", top: "#c9a7b8", pants: "#3d4b5e", arm: "chest" }, { skin: SK.a, hair: HR.bln, hs: "bun", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77" }) + chip("lungs-outline", 470, 104, 70) + chip("oxygen-tank-outline", 478, 196, 58),
    blutung: () => care({ skin: SK.b, hair: HR.brn, hs: "short", top: "#7f9c86", pants: "#3d4b5e" }, { skin: SK.d, hair: HR.blk, hs: "long", glove: "#cfe1ee" }) + chip("bandage-adhesive-outline", 470, 104, 70) + chip("ppe-gloves-outline", 478, 196, 58),
    verschlucken: () => care({ skin: SK.c, hair: HR.blk, hs: "curly", top: "#e0765a", pants: "#3d4b5e", arm: "chest" }, { skin: SK.b, hair: HR.aub, hs: "pony", top: sc.sky, trim: "#a9c6df", pants: "#2f5684" }) + chip("face-coughing-outline", 470, 104, 70),
    bewusstlos: () => inbed({ skin: SK.b, hair: HR.brn, hs: "long", blanket: "#a9c18a", top: "#efe4d6", armOut: false }, { skin: SK.e, hair: HR.blk, hs: "short", top: sc.plum, trim: "#a99bc7", pants: "#3b2d55" }) + chip("heartbeat-outline", 90, 116, 64) + chip("lungs-outline", 176, 116, 64),
    isolation: () => `<rect x="90" y="110" width="150" height="294" rx="8" fill="#fff"/><rect x="90" y="110" width="150" height="294" rx="8" fill="none" stroke="${NV}" stroke-width="5"/><circle cx="220" cy="270" r="7" fill="${NV}"/><rect x="112" y="140" width="106" height="64" rx="10" fill="#f2b33d"/>` + IL.ICO("virus-outline", 146, 148, 46, NV) + N({ x: 400, skin: SK.c, hair: HR.blk, hs: "bun", mask: true, glove: "#cfe1ee", tablet: false, r: "down", top: "#e9d9a6", trim: "#c9a676", pants: "#22476e" }),
    psa: () => N({ x: 300, skin: SK.f, hair: HR.blk, hs: "short", mask: true, glove: "#cfe1ee", tablet: false, r: "down", arm: "down", top: "#e9d9a6", trim: "#c9a676" }) + chip("ppe-gown-outline", 70, 110, 70) + chip("ppe-mask-outline", 70, 200, 70) + chip("ppe-gloves-outline", 440, 110, 70) + chip("ppe-face-shield-outline", 440, 200, 70),
    aphasie: () => care({ skin: SK.b, hair: HR.slv, hs: "bald", top: "#a9c18a", pants: "#3d4b5e" }, { skin: SK.e, hair: HR.blk, hs: "pony" }) + bubble(230, 96, 120, 64, [0, 1, 2].map(i => `<circle cx="${262 + i * 28}" cy="128" r="7" fill="${i === 1 ? GD : NV}"/>`).join("")) + chip("speech-language-therapy-outline", 470, 112, 64),
    angehoerige: () => stand({ x: 84, flip: true, role: "person", skin: SK.c, hair: HR.blk, hs: "long", top: "#d9a441", pants: "#3d4b5e", arm: "down", tablet: false, r: "down" }) + seated({ skin: SK.c, hair: HR.gry, hs: "grey", top: "#c9a7b8", pants: "#55606e", arm: "lap" }) + N({ x: 410, skin: SK.a, hair: HR.brn, hs: "bun", arm: "reach" }) + chip("people-outline", 470, 104, 60),
    deeskalation: () => N({ x: 190, flip: true, role: "person", skin: SK.b, hair: HR.brn, hs: "short", top: "#e0765a", pants: "#3d4b5e", steth: false, arm: "down", tablet: false, r: "down" }) + N({ x: 400, skin: SK.f, hair: HR.blk, hs: "bun", arm: "down", tablet: false, r: "down" }) + bubble(230, 90, 120, 60, `<path d="M254 120c12-10 24 10 36 0s24 10 36 0" stroke="#7f9c86" stroke-width="5" fill="none" stroke-linecap="round"/>`),
    transkulturell: () => care({ skin: SK.d, hair: "#6f8f7c", hs: "scarf", top: "#c9a7b8", pants: "#3d4b5e" }, { skin: SK.a, hair: HR.aub, hs: "short", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77" }) + chip("world-care-outline", 470, 104, 70) + chip("communication-outline", 478, 196, 58),
    lernen: () => N({ x: 420, skin: SK.c, hair: HR.blk, hs: "curly", arm: "up", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58", steth: false, badge: "#c2410c" }) + card(70, 110, 230, 180, `<path d="M185 150c-24-14-60-16-90-8v110c30-8 66-6 90 8zM185 150c24-14 60-16 90-8v110c-30-8-66-6-90 8z" fill="#fbf8f3" stroke="${NV}" stroke-width="4" stroke-linejoin="round"/>` + lines(110, 176, 3, 58) + lines(200, 176, 3, 58)) + chip("book-outline", 470, 104, 60),
    dokumentation: () => N({ x: 420, skin: SK.a, hair: HR.bln, hs: "bun", arm: "up" }) + card(80, 96, 190, 240, checks(112, 140, 6)) + chip("medical-records-outline", 286, 120, 64),
    datenschutz: () => N({ x: 420, skin: SK.f, hair: HR.blk, hs: "long", arm: "up", top: sc.plum, trim: "#a99bc7", pants: "#3b2d55" }) + card(80, 110, 200, 200, `<path d="M180 136l62 22v46c0 40-28 64-62 78-34-14-62-38-62-78v-46z" fill="#e8eef4" stroke="${NV}" stroke-width="5" stroke-linejoin="round"/><rect x="160" y="202" width="40" height="34" rx="6" fill="${NV}"/><path d="M168 202v-10a12 12 0 0 1 24 0v10" stroke="${NV}" stroke-width="5" fill="none"/><circle cx="180" cy="218" r="5" fill="${GD}"/>`),
    resilienz: () => N({ x: 330, skin: SK.d, hair: HR.blk, hs: "pony", arm: "down", tablet: false, r: "down", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58", steth: false }) + plant(470) + plant(70) + chip("exercise-yoga-outline", 140, 120, 70) + chip("heart-outline", 470, 120, 60),
    koerperpflege: () => care({ skin: SK.c, hair: HR.gry, hs: "grey", top: "#8fa9c4", pants: "#55606e", arm: "lap" }, { skin: SK.f, hair: HR.blk, hs: "bun", glove: "#cfe1ee", top: sc.sky, trim: "#a9c6df", pants: "#2f5684" }) + chip("running-water-outline", 470, 104, 70) + chip("dental-hygiene-outline", 478, 196, 58),
    ernaehrung: () => care({ skin: SK.e, hair: HR.blk, hs: "short", top: "#d9a441", pants: "#3d4b5e", arm: "chest" }, { skin: SK.b, hair: HR.aub, hs: "long", top: sc.sage, trim: "#a8c3b1", pants: "#4a6b58" }, `<path d="M300 250h30l-4 44h-22z" fill="#fff" stroke="${NV}" stroke-width="4"/><path d="M304 264h22l-3 30h-16z" fill="#cfe1ee"/>`) + chip("fruits-outline", 470, 104, 70) + chip("weight-outline", 478, 196, 58),
    positionierung: () => inbed({ skin: SK.b, hair: HR.brn, hs: "short", blanket: "#a9c18a", top: "#efe4d6" }, { skin: SK.d, hair: HR.blk, hs: "pony", arm: "reach", top: sc.plum, trim: "#a99bc7", pants: "#3b2d55" }) + card(84, 108, 100, 64, `<text x="134" y="150" text-anchor="middle" font-family="Newsreader,serif" font-size="30" font-weight="600" fill="${NV}">30°</text>`) + chip("hospitalized-outline", 200, 106, 66),
    wundversorgung: () => care({ skin: SK.a, hair: HR.bln, hs: "short", top: "#7f9c86", pants: "#3d4b5e" }, { skin: SK.e, hair: HR.blk, hs: "curly", glove: "#cfe1ee", top: sc.petrol, trim: "#7fb0b5", pants: "#2b6d77" }) + chip("bandage-adhesive-outline", 470, 104, 70) + chip("magnifying-glass-outline", 478, 196, 58),
    "palliative-care": () => inbed({ skin: SK.d, hair: HR.slv, hs: "bald", blanket: "#c9a7b8", top: "#efe4d6", raise: true }, { skin: SK.a, hair: HR.brn, hs: "bun", arm: "reach", top: sc.wine, trim: "#c98a9c", pants: "#6e2f44" }) + chip("palliative-care-outline", 90, 116, 64) + chip("heart-outline", 176, 116, 64),
    ipa: () => N({ x: 420, skin: SK.e, hair: HR.blk, hs: "short", arm: "up", top: sc.navy, badge: "#8a2fa8" }) + card(70, 110, 230, 200, checks(104, 150, 4) + `<path d="M246 128l26 12-26 12-26-12z" fill="${GD}"/><path d="M232 146v12c8 6 20 6 28 0v-12" fill="none" stroke="${GD}" stroke-width="4"/>`)
  };
})();

function art(n) {
  if (HERO_SCENE[n.id]) {
    const sc = HERO_SCENE[n.id];
    if (sc.photo) return `<svg data-photo viewBox="28 86 528 330" preserveAspectRatio="xMidYMid meet" style="background:#fbf8f3" aria-hidden="true" focusable="false">${sc.bleed ? `<image href="${sc.src}" x="28" y="86" width="528" height="330" preserveAspectRatio="xMidYMid slice"/>` : `<image href="${sc.src}" x="72" y="86" width="440" height="330"/>`}</svg>`;
    const h = 301, w = Math.round(h * sc.w / sc.h); return IL.svg(n, `<image href="${sc.src}" x="${292 - w / 2}" y="100" width="${w}" height="${h}"/>`);
  }
  if (ILLU[n.id]) return IL.svg(n, ILLU[n.id]());
  /* Rückfall für neue Nuggets ohne eigene Szene: Pflegefachperson mit Lernkarte */
  return IL.svg(n, IL.stand({ x: 400, skin: IL.SK.d, hair: IL.HR.blk, hs: "bun", steth: true, arm: "up" }) + IL.card(80, 120, 220, 170, `<rect x="104" y="146" width="120" height="12" rx="6" fill="#14304f"/>` + IL.lines(104, 180, 4, 160)));
}

const LEVEL_LABEL = { AGS: "AGS", FaGe: "FaGe", HF: "Pflege HF" };
const LEVEL_DESC = { AGS: "Assistentin / Assistent Gesundheit und Soziales EBA", FaGe: "Fachfrau / Fachmann Gesundheit EFZ", HF: "Pflegefachfrau / Pflegefachmann HF in Ausbildung" };
const state = { level: "Alle", topic: "Alle", q: "", qlevel: null };
let done = {};
try { done = JSON.parse(localStorage.getItem("pp-done") || "{}"); } catch (e) { done = {}; }
try { const l = localStorage.getItem("pp-level"); if (l) state.level = l; } catch (e) {}
try { localStorage.removeItem("pp-fdt"); } catch (e) {} // alte Daten der entfernten «Frage des Tages»
const save = () => { try { localStorage.setItem("pp-done", JSON.stringify(done)); localStorage.setItem("pp-level", state.level); } catch (e) {} };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TOPICS = Object.keys(TOPIC).filter(t => NUGGETS.some(n => n.topic === t));
const lvs = ls => ls.map(l => `<span class="lv ${l}">${LEVEL_LABEL[l]}</span>`).join("");
const pool = () => NUGGETS.filter(n => state.level === "Alle" || n.levels.includes(state.level));
const setLevel = l => { state.level = l; save(); syncLevels(); };
const syncLevels = () => document.querySelectorAll(".levels button").forEach(x => x.setAttribute("aria-pressed", x.dataset.level === state.level));

function theoryHtml(n) {
  return n.theory.map((sec, i) => {
    let h = `<h3 id="t-${i}">${esc(sec.h)}</h3>`;
    if (sec.warn) h = `<div class="warnsec"><h3 id="t-${i}">${esc(sec.h)}</h3>`;
    (sec.p || []).forEach(x => h += `<p>${esc(x)}</p>`);
    if (sec.list) h += `<ul>${sec.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    if (sec.table) { const sc = sec.table.head[1] === "0 Punkte"; h += `<div class="tbl${sc ? " score" : ""}"><table><thead><tr>${sec.table.head.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${sec.table.rows.map(r => `<tr>${r.map((x, k) => `<td data-label="${esc(sec.table.head[k])}">${esc(x) || "<span class=\"nil\">·</span>"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
    if (sec.fig && FIG[sec.fig]) h += `<figure class="fig"><div class="fig-scroll">${FIG[sec.fig]()}</div>${sec.figcap ? `<figcaption>${esc(sec.figcap)}</figcaption>` : ""}</figure>`;
    if (sec.after) h += `<p>${esc(sec.after)}</p>`;
    if (sec.warn) h += `</div>`;
    return h;
  }).join("");
}
const isDone = (n, l) => l === "Alle" ? n.levels.some(x => done[n.id + ":" + x]) || done[n.id] === true : !!done[n.id + ":" + l];
function quizLevels(n) { return n.levels.filter(l => n.quiz[l] && n.quiz[l].length); }
function compHtml(n) {
  const ls = n.levels.filter(l => n.comp[l] && (state.level === "Alle" || state.level === l));
  if (!ls.length) return `<p class="note">Dieses Nugget richtet sich an ${n.levels.map(l => LEVEL_LABEL[l]).join(" und ")}. Für deine Stufe gehört das Thema nicht zu den Kompetenzen. Kläre bei Fragen mit deiner Fachperson, was du übernehmen darfst.</p>`;
  return `<div class="comp${ls.length > 1 ? " multi" : ""}">${ls.map(l => `<div class="role ${l}"><b>${LEVEL_LABEL[l]}</b>
    <p class="ch">Deine Aufgaben</p><ul class="do">${n.comp[l].do.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <p class="ch">Grenze: nicht deine Aufgabe</p><ul class="no">${n.comp[l].no.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>`;
}
function renderQuiz(n, ql) {
  const ls = quizLevels(n), box = $("#quizbox");
  const qs = n.quiz[ql].map(q => { const ord = q.o.map((_, i) => i).sort(() => Math.random() - .5); return { q: q.q, e: q.e, o: ord.map(i => q.o[i]), a: ord.indexOf(q.a) }; });
  box.innerHTML = `
    ${ls.length > 1 ? `<div class="qtabs" role="group" aria-label="Quiz für Stufe">${ls.map(l => `<button class="qt ${l}" data-l="${l}" aria-pressed="${l === ql}">Quiz ${LEVEL_LABEL[l]}${isDone(n, l) ? " ✓" : ""}</button>`).join("")}</div>` : ""}
    <p class="qintro">Diese ${qs.length} Fragen prüfen die Kompetenzen der Stufe <b class="lvtext ${ql}">${LEVEL_LABEL[ql]}</b>.</p>
    ${qs.map((q, qi) => `<div class="q"><p><small>Frage ${qi + 1} von ${qs.length}</small>${esc(q.q)}</p>
      <div class="opts">${q.o.map((o, j) => `<button data-q="${qi}" data-o="${j}"><span class="k">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`).join("")}</div>
      <p class="fb" id="fb${qi}" tabindex="-1" aria-live="polite"></p></div>`).join("")}
    <div class="result" id="result" role="status"></div>`;
  box.querySelectorAll(".qt").forEach(b => b.addEventListener("click", () => { state.qlevel = b.dataset.l; renderQuiz(n, b.dataset.l); }));
  let answered = 0, right = 0;
  box.querySelectorAll(".opts button").forEach(b => b.addEventListener("click", () => {
    const qi = +b.dataset.q, oi = +b.dataset.o, q = qs[qi];
    const group = b.parentElement.querySelectorAll("button");
    group.forEach(x => x.disabled = true);
    group[q.a].classList.add("right");
    if (oi !== q.a) b.classList.add("wrong"); else right++;
    const fb = $("#fb" + qi); fb.textContent = (oi === q.a ? "Richtig. " : "Nicht ganz. ") + q.e; fb.focus({ preventScroll: true });
    if (++answered === qs.length) {
      const all = right === qs.length, r = $("#result");
      r.className = "result show " + (all ? "good" : "try");
      r.textContent = all ? `Super, ${right} von ${qs.length} richtig. Nugget für ${LEVEL_LABEL[ql]} erledigt!` : `${right} von ${qs.length} richtig. Lies die Theorie nochmals und versuche es später erneut.`;
      if (all) { done[n.id + ":" + ql] = true; save(); $("#status").innerHTML = statusHtml(n); }
    }
  }));
}
const statusHtml = n => quizLevels(n).filter(l => state.level === "Alle" || l === state.level || !n.levels.includes(state.level)).map(l => `<span class="lv ${l}">${LEVEL_LABEL[l]} ${isDone(n, l) ? "✓" : "offen"}</span>`).join(" ");
/* Lernpfade: geführte Reihenfolgen pro Stufe. Nuggets ausserhalb der Stufe werden automatisch weggelassen. */
let LP_FOCUS = null;
const PATHS = {
  AGS: [
    { id: "start", t: "Gut starten", d: "Lernen in der Praxis, Rollen im Team, Hygiene und Datenschutz.", s: ["lernen", "lernbegleitung", "rollen", "haendehygiene", "psa", "isolation", "dokumentation", "datenschutz"] },
    { id: "beobachten", t: "Beobachten", d: "Vitalzeichen, Schmerz und Ausscheidung richtig erfassen.", s: ["vitalzeichen", "schmerz", "ausscheidung"] },
    { id: "grundpflege", t: "Grundpflege", d: "Körperpflege, Essen und Trinken, Positionieren und Mobilisation.", s: ["koerperpflege", "ernaehrung", "positionierung", "mobilisation"] },
    { id: "prophylaxen", t: "Prophylaxen", d: "Dekubitus, Stürze, Thrombosen, Aspiration und Kontrakturen verhindern.", s: ["dekubitus", "sturz", "thrombose", "aspiration", "kontrakturen"] },
    { id: "notfall", t: "Notfälle", d: "Notfälle erkennen, Hilfe holen und die ersten Minuten richtig handeln.", s: ["notfall-erkennen", "bls-aed", "atemnot", "verschlucken", "blutung", "bewusstlos"] },
    { id: "team", t: "Zusammenarbeit im Team", d: "Delegation, Feedback, Konflikte und Fehlerkultur.", s: ["delegation", "feedback", "konflikte", "interprofessionell", "fehlerkultur"] },
    { id: "gespraeche", t: "Gespräche führen und begleiten", d: "Mit Angehörigen, bei Aphasie, in angespannten und kulturell vielfältigen Situationen und am Lebensende.", s: ["angehoerige", "aphasie", "deeskalation", "transkulturell", "palliative-care"] },
    { id: "krankheiten", t: "Krankheitsbilder", d: "Häufige Krankheitsbilder in der Reha verstehen und begleiten.", s: ["schlaganfall", "demenz", "delir", "diabetes", "herzinsuffizienz", "epilepsie", "sht"] },
    { id: "abschluss", t: "Gesund bleiben und Abschluss", d: "Selbstpflege und Vorbereitung auf die IPA.", s: ["resilienz", "ipa"] }
  ],
  FaGe: [
    { id: "start", t: "Gut starten", d: "Lernen in der Praxis, Rollen im Team, Hygiene und Datenschutz.", s: ["lernen", "lernbegleitung", "rollen", "haendehygiene", "psa", "isolation", "dokumentation", "datenschutz"] },
    { id: "beobachten", t: "Beobachten und Pflegeprozess", d: "Erfassen, einschätzen und planen.", s: ["vitalzeichen", "schmerz", "ausscheidung", "pflegeprozess"] },
    { id: "grundpflege", t: "Grundpflege", d: "Körperpflege, Essen und Trinken, Positionieren und Mobilisation.", s: ["koerperpflege", "ernaehrung", "positionierung", "mobilisation"] },
    { id: "prophylaxen", t: "Prophylaxen", d: "Dekubitus, Stürze, Thrombosen, Aspiration und Kontrakturen verhindern.", s: ["dekubitus", "sturz", "thrombose", "aspiration", "kontrakturen"] },
    { id: "medi", t: "Medikamente", d: "Richten, verabreichen, lagern und subkutan injizieren.", s: ["6r", "lagerung", "sc-injektion"] },
    { id: "technik", t: "Pflegetechniken", d: "Wundversorgung, Blutentnahme und PEG-Sonde sicher durchführen.", s: ["wundversorgung", "blut-kapillaer", "blut-venoes", "peg"] },
    { id: "notfall", t: "Notfälle", d: "Notfälle erkennen, systematisch einschätzen und die ersten Minuten richtig handeln.", s: ["notfall-erkennen", "abcde", "bls-aed", "atemnot", "verschlucken", "blutung", "bewusstlos"] },
    { id: "team", t: "Zusammenarbeit im Team", d: "Übergeben, delegieren, Feedback und Fehlerkultur.", s: ["sbar", "delegation", "feedback", "konflikte", "interprofessionell", "fehlerkultur"] },
    { id: "gespraeche", t: "Gespräche führen und begleiten", d: "Mit Angehörigen, bei Aphasie, in angespannten und kulturell vielfältigen Situationen und am Lebensende.", s: ["angehoerige", "aphasie", "deeskalation", "transkulturell", "palliative-care"] },
    { id: "krankheiten", t: "Krankheitsbilder", d: "Häufige Krankheitsbilder in der Reha verstehen und pflegen.", s: ["schlaganfall", "diabetes", "herzinsuffizienz", "demenz", "delir", "epilepsie", "sht"] },
    { id: "abschluss", t: "Gesund bleiben und Abschluss", d: "Selbstpflege und Vorbereitung auf die IPA.", s: ["resilienz", "ipa"] }
  ],
  HF: [
    { id: "start", t: "Gut starten", d: "Lernen in der Praxis, Rollen im Team, Hygiene und Datenschutz.", s: ["lernen", "lernbegleitung", "rollen", "haendehygiene", "psa", "isolation", "dokumentation", "datenschutz"] },
    { id: "prozess", t: "Pflegeprozess und Einschätzung", d: "Pflege planen und Situationen systematisch einschätzen.", s: ["pflegeprozess", "schmerz", "ausscheidung"] },
    { id: "grundpflege", t: "Grundpflege planen", d: "Körperpflege, Ernährung, Positionieren und Mobilisation einschätzen und planen.", s: ["koerperpflege", "ernaehrung", "positionierung", "mobilisation"] },
    { id: "prophylaxen", t: "Prophylaxen steuern", d: "Risiken einschätzen und Massnahmen gezielt planen.", s: ["dekubitus", "sturz", "thrombose", "aspiration", "kontrakturen"] },
    { id: "medi", t: "Medikamente", d: "Richten, kontrollieren, lagern und subkutan injizieren.", s: ["6r", "lagerung", "sc-injektion"] },
    { id: "technik", t: "Pflegetechniken", d: "Wundversorgung, Blutentnahme und PEG-Sonde.", s: ["wundversorgung", "blut-kapillaer", "blut-venoes", "peg"] },
    { id: "notfall", t: "Notfälle", d: "Notfälle erkennen, systematisch einschätzen und die ersten Minuten richtig handeln.", s: ["notfall-erkennen", "abcde", "bls-aed", "atemnot", "verschlucken", "blutung", "bewusstlos"] },
    { id: "team", t: "Verantwortung im Team", d: "Übergeben, delegieren, interprofessionell zusammenarbeiten und aus Fehlern lernen.", s: ["sbar", "delegation", "interprofessionell", "fehlerkultur", "feedback", "konflikte"] },
    { id: "gespraeche", t: "Gespräche führen und begleiten", d: "Mit Angehörigen, bei Aphasie, in angespannten und kulturell vielfältigen Situationen und am Lebensende.", s: ["angehoerige", "aphasie", "deeskalation", "transkulturell", "palliative-care"] },
    { id: "krankheiten", t: "Komplexe Krankheitsbilder", d: "Häufige Krankheitsbilder in der Reha einschätzen und pflegen.", s: ["schlaganfall", "sht", "herzinsuffizienz", "delir", "demenz", "epilepsie", "diabetes"] },
    { id: "abschluss", t: "Gesund bleiben", d: "Selbstpflege und Resilienz im Pflegealltag.", s: ["resilienz"] }
  ]
};
let LP_LEVEL = null;
const pathSteps = (p, l) => p.s.map(id => NUGGETS.find(n => n.id === id)).filter(n => n && n.levels.includes(l));
const pathProgress = (p, l) => { const st = pathSteps(p, l); const d = st.filter(n => isDone(n, l)).length; return { st, d, pct: st.length ? Math.round(d / st.length * 100) : 0, next: st.find(n => !isDone(n, l)) }; };
const firstOpen = l => PATHS[l].findIndex(p => pathProgress(p, l).next);
function pathCard(p, l, i) {
  const { st, d, pct } = pathProgress(p, l), k = PATHS[l].indexOf(p) + 1;
  return `<a class="pathcard rv" style="--d:${(i % 4) * 0.06}s" href="#lernpfade" data-path="${l}-${p.id}">
    <span class="pc-top"><span class="lv ${l}">${LEVEL_LABEL[l]}</span><small>Etappe ${k} von ${PATHS[l].length}</small></span>
    <b>${esc(p.t)}</b><span class="pc-d">${esc(p.d)}</span>
    <span class="pc-bar"><i style="width:${pct}%;background:${LEVEL_COLOR[l]}"></i></span>
    <span class="pc-foot">${d === st.length ? "Abgeschlossen" : d ? `${d} von ${st.length} erledigt` : `${st.length} Nuggets`}<span aria-hidden="true">→</span></span></a>`;
}
function renderPaths() {
  const box = $("#paths"); if (!box) return;
  if (state.q) { box.innerHTML = ""; return; }
  let cards;
  if (state.level === "Alle") cards = ["AGS", "FaGe", "HF"].map(l => [PATHS[l][Math.max(0, firstOpen(l))], l]);
  else { const l = state.level, f = Math.max(0, Math.min(firstOpen(l), PATHS[l].length - 3)); cards = PATHS[l].slice(f, f + 3).map(p => [p, l]); }
  box.innerHTML = `<section class="paths"><div class="toolbar-head"><div><span class="eyebrow">Lernpfade</span><h2>${state.level === "Alle" ? "Schritt für Schritt lernen" : "Deine nächsten Etappen als " + LEVEL_LABEL[state.level]}</h2></div><a class="more" href="#lernpfade">Alle Lernpfade →</a></div>
    <div class="pathgrid">${cards.map(([p, l], i) => pathCard(p, l, i)).join("")}</div></section>`;
  box.querySelectorAll(".pathcard").forEach(a => a.addEventListener("click", () => { LP_FOCUS = a.dataset.path; }));
}
function lernpfadePage() {
  if (LP_FOCUS) LP_LEVEL = LP_FOCUS.split("-")[0];
  const l = LP_LEVEL || (state.level !== "Alle" ? state.level : "AGS"); LP_LEVEL = l;
  const all = [...new Set(PATHS[l].flatMap(p => pathSteps(p, l)))], doneAll = all.filter(n => isDone(n, l)).length;
  const fo = firstOpen(l), focus = LP_FOCUS && LP_FOCUS.startsWith(l + "-") ? LP_FOCUS.slice(l.length + 1) : null;
  return `<span class="eyebrow">Lernpfade</span><h1>Schritt für Schritt lernen</h1>
    <p class="lead">Für jede Stufe gibt es einen eigenen Lernpfad. Er ist in Etappen eingeteilt, die nach Themen geordnet sind und aufeinander aufbauen. Jedes Nugget deiner Stufe kommt genau einmal vor.</p>
    <div class="lp-why"><div><b>Warum Lernpfade?</b><p>${NUGGETS.length} Nuggets sind viel. Damit du nicht suchen musst, beginnst du mit den Grundlagen und gehst dann Etappe für Etappe weiter. So siehst du jederzeit, was du schon geschafft hast.</p></div>
      <div><b>Dein Fortschritt</b><p>Ein Nugget gilt als erledigt, wenn du das Quiz deiner Stufe bestanden hast. Der Fortschritt bleibt nur auf deinem Gerät. Du kannst ihn jederzeit <a href="#datenschutzerklaerung">unter Datenschutz löschen</a>.</p></div></div>
    <div class="lp-tabs" role="group" aria-label="Stufe wählen">${["AGS", "FaGe", "HF"].map(x => `<button type="button" data-l="${x}" aria-pressed="${x === l}" class="${x}"><b>${LEVEL_LABEL[x]}</b><small>${LEVEL_DESC[x]}</small></button>`).join("")}</div>
    <div class="lp-sum"><span class="lv ${l}">${LEVEL_LABEL[l]}</span><span>${PATHS[l].length} Etappen · ${all.length} Nuggets · <b>${doneAll}</b> erledigt</span><span class="pc-bar"><i style="width:${all.length ? Math.round(doneAll / all.length * 100) : 0}%;background:${LEVEL_COLOR[l]}"></i></span></div>
    ${PATHS[l].map((p, k) => {
      const { st, d, pct, next } = pathProgress(p, l), open = focus ? focus === p.id : k === fo;
      return `<details class="lp" id="${l}-${p.id}"${open ? " open" : ""}><summary><span class="lp-k${d === st.length ? " ok" : ""}">${d === st.length ? "✓" : k + 1}</span><span class="lp-h"><b>${esc(p.t)}</b><small>${esc(p.d)}</small></span><span class="lp-stat"><b>${d}/${st.length}</b><span class="pc-bar"><i style="width:${pct}%;background:${LEVEL_COLOR[l]}"></i></span></span><span class="lp-chev" aria-hidden="true">⌄</span></summary>
        <ol class="lp-steps">${st.map((n, i) => `<li class="${isDone(n, l) ? "done" : n === next ? "next" : ""}"><a href="#${n.id}"><span class="lp-n">${isDone(n, l) ? "✓" : i + 1}</span><span class="lp-art">${art(n)}</span><span class="lp-t"><b>${esc(n.title)}</b><small>${n.topic} · ${n.min} Min.${n === next ? " · Als Nächstes" : ""}</small></span></a></li>`).join("")}</ol></details>`;
    }).join("")}`;
}

/* Glossar: Fachbegriffe mit kurzer Erklärung, beim ersten Vorkommen pro Seite markiert */
const GLOSSAR = {
  "Dysphagie": "Schluckstörung: Probleme beim Kauen oder Schlucken von Nahrung, Flüssigkeit oder Speichel.",
  "Aspiration": "Nahrung, Flüssigkeit oder Speichel gelangt in die Atemwege unterhalb der Stimmbänder.",
  "Kontraktur": "Bleibende Bewegungseinschränkung eines Gelenks, weil sich Muskeln, Sehnen oder Gelenkkapsel verkürzt haben.",
  "Braden": "Braden-Skala: Instrument, mit dem das Dekubitusrisiko anhand von sechs Bereichen eingeschätzt wird.",
  "Hypoglykämie": "Unterzuckerung: zu tiefer Blutzucker. Typische Zeichen sind Zittern, Schwitzen, Unruhe und Verwirrtheit.",
  "Tachykardie": "Zu schneller Puls, beim Erwachsenen über 100 pro Minute.",
  "Bradykardie": "Zu langsamer Puls, beim Erwachsenen unter 60 pro Minute.",
  "Tachypnoe": "Zu schnelle Atmung, beim Erwachsenen über 20 Atemzüge pro Minute.",
  "Dyspnoe": "Atemnot: Die Atmung ist erschwert und wird als anstrengend erlebt.",
  "Ödem": "Wassereinlagerung im Gewebe, sichtbar als Schwellung.",
  "Aphasie": "Störung der Sprache nach einer Hirnschädigung, zum Beispiel nach einem Schlaganfall. Betroffen sein können Sprechen, Verstehen, Lesen und Schreiben.",
  "Delir": "Akute Störung von Aufmerksamkeit und Bewusstsein, die sich innert Stunden bis Tagen entwickelt und meist vorübergeht.",
  "Hemiparese": "Halbseitige Lähmung, zum Beispiel nach einem Schlaganfall.",
  "MRSA": "Methicillin-resistenter Staphylococcus aureus: Bakterium, gegen das viele Antibiotika nicht wirken.",
  "SBAR": "Struktur für Übergaben: Situation, Background (Hintergrund), Assessment (Einschätzung), Recommendation (Empfehlung).",
  "CIRS": "Critical Incident Reporting System: Meldesystem für kritische Ereignisse und Beinahe-Fehler, um daraus zu lernen.",
  "Obstipation": "Verstopfung: seltener, harter oder erschwerter Stuhlgang.",
  "Inkontinenz": "Urin oder Stuhl kann nicht willentlich zurückgehalten werden.",
  "Hypertonie": "Bluthochdruck, ab 140/90 mmHg.",
  "Hypotonie": "Tiefer Blutdruck, unter 100/60 mmHg.",
  "NRS": "Numerische Rating-Skala: Die Person schätzt ihre Schmerzen von 0 (kein Schmerz) bis 10 (stärkster vorstellbarer Schmerz) ein.",
  "Glasgow Coma Scale": "Skala zur Einschätzung des Bewusstseins anhand von Augenöffnen, verbaler und motorischer Reaktion (3 bis 15 Punkte).",
  "AVPU": "Schnelle Einschätzung des Bewusstseins: Alert (wach), Voice (reagiert auf Ansprache), Pain (reagiert auf Schmerzreiz), Unresponsive (reagiert nicht).",
  "Status epilepticus": "Epileptischer Anfall, der länger als 5 Minuten dauert, oder mehrere Anfälle ohne Erholung dazwischen. Ein Notfall.",
  "Virchow": "Virchow-Trias: drei Faktoren, die eine Thrombose begünstigen: verlangsamter Blutfluss, Schaden an der Gefässwand und erhöhte Gerinnbarkeit des Blutes.",
  "Kinästhetik": "Konzept für die Bewegungsunterstützung, das die eigenen Bewegungsmöglichkeiten der Person nutzt und fördert.",
  "Spitzfuss": "Kontraktur im Sprunggelenk: Der Fuss ist in Streckstellung fixiert und kann nicht mehr angezogen werden.",
  "Heparin": "Medikament, das die Blutgerinnung hemmt, zum Beispiel zur Thromboseprophylaxe.",
  "subkutan": "In das Unterhautfettgewebe.",
  "Exsikkose": "Austrocknung des Körpers durch Flüssigkeitsmangel.",
  "Synkope": "Kurze Bewusstlosigkeit durch verminderte Durchblutung des Gehirns (Ohnmacht).",
  "Pneumonie": "Lungenentzündung.",
  "Sondenkost": "Flüssige Nahrung, die über eine Sonde verabreicht wird, zum Beispiel über eine PEG.",
  "NRS 2002": "Nutritional Risk Screening 2002: Screening auf Mangelernährung im Spital. Es fragt nach Gewichtsverlust, Essmenge, Schwere der Krankheit und Alter.",
  "MNA": "Mini Nutritional Assessment: Screening auf Mangelernährung bei älteren Menschen.",
  "Inkontinenz-assoziierte Dermatitis": "Entzündung der Haut im Intimbereich durch längeren Kontakt mit Urin oder Stuhl. Abgekürzt IAD.",
  "Intertrigo": "Entzündete, gerötete Haut in Hautfalten, zum Beispiel unter der Brust oder in der Leiste, durch Feuchtigkeit und Reibung.",
  "Mikropositionierung": "Kleine Veränderungen der Körperposition, zum Beispiel ein leicht verschobenes Kissen, die Druck entlasten.",
  "Exsudat": "Wundflüssigkeit, die aus einer Wunde austritt.",
  "Mazeration": "Aufgeweichte, weissliche Haut durch zu viel Feuchtigkeit, zum Beispiel am Wundrand.",
  "Nekrose": "Abgestorbenes Gewebe, in einer Wunde meist schwarz oder braun.",
  "Patientenverfügung": "Schriftliche Erklärung, welche medizinischen Massnahmen eine Person wünscht oder ablehnt, falls sie nicht mehr urteilsfähig ist.",
  "Rasselatmung": "Geräuschvolle Atmung in der Sterbephase durch Sekret im Rachen, das nicht mehr abgehustet oder geschluckt wird.",
  "Fremdeinschätzung": "Einschätzung durch eine andere Person, wenn sich jemand nicht selbst äussern kann."
};
function applyGlossar(root) {
  if (!root) return;
  const seen = new Set(), keys = Object.keys(GLOSSAR).sort((a, b) => b.length - a.length);
  const re = new RegExp("(^|[^\\p{L}])(" + keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(\\p{L}*)", "u");
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: t => t.parentElement.closest("h1,h2,h3,h4,button,a,.gl,figure,svg,.tbl th,.opts,.q") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(t => {
    const m = re.exec(t.nodeValue); if (!m || seen.has(m[2])) return;
    seen.add(m[2]);
    const start = m.index + m[1].length, word = m[2] + m[3];
    const after = t.splitText(start); after.nodeValue = after.nodeValue.slice(word.length);
    const s = document.createElement("span"); s.className = "gl"; s.tabIndex = 0; s.setAttribute("role", "button"); s.dataset.k = m[2]; s.textContent = word;
    s.setAttribute("aria-label", word + ": Begriff erklären");
    t.parentNode.insertBefore(s, after);
  });
}
function bindGlossar() {
  let tip = document.getElementById("gltip");
  if (!tip) { tip = document.createElement("div"); tip.id = "gltip"; tip.setAttribute("role", "tooltip"); document.body.appendChild(tip); }
  const show = el => { tip.innerHTML = `<b>${esc(el.dataset.k)}</b>${esc(GLOSSAR[el.dataset.k])}`; tip.classList.add("on"); const r = el.getBoundingClientRect(), w = Math.min(320, innerWidth - 24); tip.style.width = w + "px"; let x = r.left + r.width / 2 - w / 2; x = Math.max(12, Math.min(x, innerWidth - w - 12)); tip.style.left = x + "px"; const below = r.bottom + 10 + tip.offsetHeight < innerHeight; tip.style.top = (below ? r.bottom + 10 : r.top - tip.offsetHeight - 10) + "px"; el.setAttribute("aria-describedby", "gltip"); };
  const hide = () => tip.classList.remove("on");
  document.querySelectorAll(".gl").forEach(el => {
    el.addEventListener("mouseenter", () => show(el)); el.addEventListener("mouseleave", hide);
    el.addEventListener("focus", () => show(el)); el.addEventListener("blur", hide);
    el.addEventListener("click", e => { e.stopPropagation(); tip.classList.contains("on") ? hide() : show(el); });
    el.addEventListener("keydown", e => { if (e.key === "Escape") { hide(); el.blur(); } });
  });
  if (!bindGlossar.once) { bindGlossar.once = 1; document.addEventListener("click", hide); addEventListener("scroll", hide, { passive: true }); }
}

/* Vorgefertigte Audiodateien (audio/<id>.mp3, Stimme Thorsten von Piper). Liste in audio/manifest.json. */
let AUDIO_MANIFEST = null;
async function audioManifest() { if (AUDIO_MANIFEST) return AUDIO_MANIFEST; try { const r = await fetch("/audio/manifest.json", { cache: "no-cache" }); AUDIO_MANIFEST = r.ok ? await r.json() : {}; } catch (e) { AUDIO_MANIFEST = {}; } return AUDIO_MANIFEST; }
/* ============================================================
   Vorlesen
   Ebene 1: Sprachausgabe des Geräts (immer verfügbar, Rückfall).
   Ebene 2: vorgefertigte Audiodatei pro Nugget (audio/<id>.mp3), falls vorhanden.
   Gelesen wird nur der Inhalt: Titel, Einleitung, Theorie, Auf einen Blick, Merke.
   ============================================================ */
const TTS = { on: false, paused: false, items: [], i: 0, rate: 1, voice: null, audio: null, timer: null };
const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
try { const r = parseFloat(localStorage.getItem("pp-tts-rate")); if (r) TTS.rate = r; } catch (e) {}

/* Abkürzungen und Zeichen so umschreiben, wie man sie spricht */
const TTS_SAY = [
  [/\/min\b/g, " pro Minute"],
  [/\bz\.\s?B\./g, "zum Beispiel"], [/\bbzw\./g, "beziehungsweise"], [/\bca\./g, "circa"], [/\bd\.\s?h\./g, "das heisst"],
  [/\bu\.\s?a\./g, "unter anderem"], [/\bevtl\./g, "eventuell"], [/\binkl\./g, "inklusive"], [/\bggf\./g, "gegebenenfalls"],
  [/\bmind\./g, "mindestens"], [/\bmax\./g, "maximal"], [/\bmin\b\.?/g, "Minuten"], [/\bNr\./g, "Nummer"], [/\busw\./g, "und so weiter"],
  [/(\d+)\s?\/\s?(\d+)\s?mmHg/g, "$1 zu $2 Millimeter Quecksilbersäule"], [/(\d+)\/(\d+)/g, "$1 zu $2"], [/mmHg/g, "Millimeter Quecksilbersäule"],
  [/(\d),(\d)/g, "$1 Komma $2"], [/\s?°C/g, " Grad"], [/\bSpO2\b/g, "Sauerstoffsättigung"], [/\bBZ\b/g, "Blutzucker"], [/\bBD\b/g, "Blutdruck"],
  [/\bAGS\b/g, "A G S"], [/\bPflege HF\b/g, "Pflege H F"], [/\bHF\b/g, "H F"], [/\bEBA\b/g, "E B A"], [/\bEFZ\b/g, "E F Z"], [/\bBLS-AED\b/g, "B L S, A E D"], [/\bAED\b/g, "A E D"],
  [/\bPEG\b/g, "P E G"], [/\bSBAR\b/g, "S Bar"], [/\bCIRS\b/g, "Zirs"], [/\bPSA\b/g, "P S A"], [/\bIPA\b/g, "I P A"], [/\bNRS\b/g, "N R S"], [/\bSHT\b/g, "Schädel-Hirn-Trauma"],
  [/\s[–-]\s/g, ", "], [/«|»|"/g, ""], [/\s+/g, " "]
];
const ttsClean = t => TTS_SAY.reduce((s, [a, b]) => s.replace(a, b), " " + t + " ").trim();
/* In Sätze zerlegen, damit nichts abbricht und Pausen natürlich wirken */
function ttsSentences(t) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) return [...new Intl.Segmenter("de", { granularity: "sentence" }).segment(t)].map(s => s.segment.trim()).filter(Boolean);
  return t.match(/[^.!?]+[.!?]*/g) || [t];
}
/* Was gelesen wird, direkt aus der Seite, damit der passende Abschnitt markiert werden kann */
function ttsCollect() {
  const sel = ".nhero h1, .nhero .lead, #s-theorie h3, #s-theorie > p, #s-theorie .warnsec p, #s-theorie li, #s-blick .points li, #s-blick .merke div";
  const out = [];
  document.querySelectorAll(sel).forEach(el => {
    if (el.closest("figure, .tbl")) return;
    const head = /^H[1-4]$/.test(el.tagName), raw = el.matches(".merke div") ? "Merke. " + el.textContent.replace(/^Merke/, "") : el.textContent;
    if (el.matches("#s-blick .points li") && !out.some(o => o.mark === "blick")) out.push({ el: el.closest(".panel").querySelector("h2"), text: "Auf einen Blick.", pause: 500, mark: "blick" });
    const sents = ttsSentences(ttsClean(raw));
    sents.forEach((s, k) => out.push({ el, text: s, pause: k === sents.length - 1 ? (head ? 550 : 380) : 120 }));
  });
  return out;
}
/* Beste deutsche Stimme wählen: Schweiz zuerst, natürliche Stimmen bevorzugen */
function ttsVoices() { return canSpeak() ? speechSynthesis.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang)) : []; }
function ttsScore(v) {
  let s = 0; const n = v.name;
  if (/de[-_]CH/i.test(v.lang)) s += 30; else if (/de[-_]DE/i.test(v.lang)) s += 20; else if (/de[-_]AT/i.test(v.lang)) s += 15;
  if (/natural|neural|online/i.test(n)) s += 50; if (/premium|enhanced|verbessert/i.test(n)) s += 40; if (/google/i.test(n)) s += 25;
  if (/compact|espeak|mbrola/i.test(n)) s -= 40; if (v.localService === false) s += 5;
  return s;
}
function ttsPickVoice() {
  const vs = ttsVoices(); if (!vs.length) return null;
  let saved = null; try { saved = localStorage.getItem("pp-tts-voice"); } catch (e) {}
  return vs.find(v => v.name === saved) || vs.slice().sort((a, b) => ttsScore(b) - ttsScore(a))[0];
}
function ttsFillVoices() {
  const s = $("#tts-voice"); if (!s) return;
  const vs = ttsVoices().sort((a, b) => ttsScore(b) - ttsScore(a)); TTS.voice = ttsPickVoice();
  s.innerHTML = vs.map(v => `<option value="${esc(v.name)}"${TTS.voice && v.name === TTS.voice.name ? " selected" : ""}>${esc(v.name.replace(/^(Microsoft|Google|Apple)\s*/, "").replace(/\s*-\s*(German|Deutsch).*$/i, "").replace(/\s*\(.*?\)/g, "").replace(/\s*Online/i, "").trim() || v.name)} · ${({ "de-CH": "Schweiz", "de-DE": "Deutschland", "de-AT": "Österreich" })[v.lang.replace("_", "-")] || v.lang}</option>`).join("");
  s.closest("label").hidden = vs.length < 2 || !!TTS.audio;
}
if (canSpeak()) { speechSynthesis.addEventListener ? speechSynthesis.addEventListener("voiceschanged", ttsFillVoices) : (speechSynthesis.onvoiceschanged = ttsFillVoices); }

/* Anzeige */
function ttsUi() {
  const b = $("#tts"); if (!b) return;
  b.querySelector("span").textContent = !TTS.on ? "Vorlesen" : TTS.paused ? "Weiter" : "Pause";
  b.setAttribute("aria-pressed", TTS.on && !TTS.paused ? "true" : "false");
  b.setAttribute("aria-label", !TTS.on ? "Nugget vorlesen" : TTS.paused ? "Vorlesen fortsetzen" : "Vorlesen pausieren");
  const bar = $("#tts-bar"); if (bar) bar.hidden = !TTS.on;
  const r = $("#tts-rate"); if (r) r.textContent = String(TTS.rate).replace(".", ",") + "×";
}
function ttsMark(el) {
  document.querySelectorAll(".tts-now").forEach(x => x.classList.remove("tts-now"));
  if (!el) return; el.classList.add("tts-now");
  const r = el.getBoundingClientRect(); if (r.top < 140 || r.bottom > innerHeight - 60) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
}

/* Ebene 1: Satz für Satz mit der Gerätestimme */
function ttsSpeak() {
  clearTimeout(TTS.timer);
  if (!TTS.on || TTS.paused) return;
  if (TTS.i >= TTS.items.length) { ttsStop(); return; }
  const it = TTS.items[TTS.i]; ttsMark(it.el);
  const u = new SpeechSynthesisUtterance(it.text);
  if (TTS.voice) { u.voice = TTS.voice; u.lang = TTS.voice.lang; } else u.lang = "de-CH";
  u.rate = 0.97 * TTS.rate; u.pitch = 1;
  u.onend = () => { if (!TTS.on || TTS.paused) return; TTS.i++; TTS.timer = setTimeout(ttsSpeak, it.pause / TTS.rate); };
  u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled") ttsStop(); };
  speechSynthesis.speak(u);
}
/* Ebene 2: vorgefertigte Audiodatei, falls es sie gibt */
async function ttsAudioFor(n) { const m = await audioManifest(); return m[n.id] ? `/audio/${n.id}.mp3?v=${m[n.id]}` : null; }

async function ttsStart(n) {
  ttsStop(true);
  TTS.on = true; TTS.paused = false; ttsUi();
  const src = await ttsAudioFor(n);
  if (!TTS.on) return;
  if (src) {
    TTS.audio = new Audio(src); TTS.audio.playbackRate = TTS.rate;
    TTS.audio.addEventListener("ended", () => ttsStop());
    TTS.audio.addEventListener("error", () => { TTS.audio = null; ttsStartSpeech(); });
    TTS.audio.play().catch(() => { TTS.audio = null; ttsStartSpeech(); });
    const vl = $("#tts-voice"); if (vl) vl.closest("label").hidden = true;
    ttsUi(); return;
  }
  ttsStartSpeech();
}
function ttsStartSpeech() {
  if (!canSpeak()) { ttsStop(); return; }
  speechSynthesis.cancel(); TTS.voice = ttsPickVoice(); TTS.items = ttsCollect(); TTS.i = 0; ttsUi(); ttsSpeak();
}
function ttsToggle(n) {
  if (!TTS.on) return ttsStart(n);
  TTS.paused = !TTS.paused;
  if (TTS.audio) TTS.paused ? TTS.audio.pause() : TTS.audio.play();
  /* Pause als Abbruch mit Merken der Stelle: funktioniert zuverlässiger als speechSynthesis.pause, besonders auf Android */
  else if (TTS.paused) { clearTimeout(TTS.timer); speechSynthesis.cancel(); } else ttsSpeak();
  ttsUi();
}
function ttsStop(silent) {
  clearTimeout(TTS.timer); TTS.on = false; TTS.paused = false;
  if (TTS.audio) { TTS.audio.pause(); TTS.audio = null; }
  if (canSpeak()) speechSynthesis.cancel();
  ttsMark(null); if (!silent) ttsUi();
}
function ttsSetRate() {
  const steps = [0.9, 1, 1.15, 1.3]; TTS.rate = steps[(steps.indexOf(TTS.rate) + 1) % steps.length] || 1;
  try { localStorage.setItem("pp-tts-rate", TTS.rate); } catch (e) {}
  if (TTS.audio) TTS.audio.playbackRate = TTS.rate;
  else if (TTS.on && !TTS.paused) { speechSynthesis.cancel(); ttsSpeak(); }
  ttsUi();
}
function ttsToolsHtml() {
  if (!canSpeak()) return "";
  return `<button type="button" class="tool" id="tts" aria-pressed="false" aria-label="Nugget vorlesen" title="Lässt dir Theorie und Merke vorlesen, ideal wenn du lieber zuhörst oder Deutsch nicht deine Erstsprache ist">${ui("play")}<span>Vorlesen</span></button>
    <div class="tts-bar" id="tts-bar" hidden><button type="button" class="tool ghost" id="tts-stop" aria-label="Vorlesen beenden">Stopp</button><button type="button" class="tool ghost" id="tts-rate" aria-label="Lesetempo ändern" title="Lesetempo">1×</button><label class="tts-voice">Stimme <select id="tts-voice" aria-label="Stimme wählen"></select></label></div>`;
}
function ttsBind(n) {
  const t = $("#tts"); if (!t) return;
  t.addEventListener("click", () => ttsToggle(n));
  $("#tts-stop").addEventListener("click", () => ttsStop());
  $("#tts-rate").addEventListener("click", ttsSetRate);
  $("#tts-voice").addEventListener("change", e => { const v = ttsVoices().find(x => x.name === e.target.value); if (!v) return; TTS.voice = v; try { localStorage.setItem("pp-tts-voice", v.name); } catch (er) {} if (TTS.on && !TTS.paused && !TTS.audio) { speechSynthesis.cancel(); ttsSpeak(); } });
  ttsFillVoices(); ttsUi();
}

/* Animationen: kurze Abläufe, die sich selbst erklären */
const ANIM = {
  haendehygiene: n => {
    const pts = n.points.map(p => p.replace(/^Moment \d+:\s*/, "").replace(/\s*\(.*\)$/, ""));
    const wrap = t => { const w = t.split(" "), out = [""]; w.forEach(x => { if ((out[out.length - 1] + " " + x).trim().length > 22) out.push(x); else out[out.length - 1] = (out[out.length - 1] + " " + x).trim(); }); return out; };
    const pos = [[110, 56], [330, 56], [550, 56], [560, 268], [100, 268]];
    const img = n => `/assets/illustrations/nuggets/${n}.webp`;
    return { cap: "Die 5 Momente nacheinander. Grün: Hände desinfizieren.", svg: `<svg viewBox="0 0 660 410" class="anim a-5m" role="img" aria-label="Animation der 5 Momente der Händehygiene">
      <ellipse cx="330" cy="262" rx="158" ry="96" fill="#e7eee8" stroke="#9fc2ad" stroke-width="2.5" stroke-dasharray="8 8"/>
      <clipPath id="hhc"><circle cx="330" cy="236" r="58"/></clipPath><image href="${img("hh-zentrum")}" x="270" y="176" width="120" height="120" clip-path="url(#hhc)" aria-hidden="true"/><circle cx="330" cy="236" r="58" fill="none" stroke="#fff" stroke-width="3"/>
      <rect x="252" y="318" width="156" height="28" rx="14" fill="#fff"/><text x="330" y="337" text-anchor="middle" class="a-lbl">Patientenumgebung</text>
      ${pos.map(([x, y], i) => `<g class="a-step" style="--i:${i}"><clipPath id="hhs${i}"><rect x="${x - 38}" y="${y - 38}" width="76" height="76" rx="18"/></clipPath><rect x="${x - 38}" y="${y - 32}" width="76" height="76" rx="18" fill="#14304f" opacity=".07"/><rect x="${x - 38}" y="${y - 38}" width="76" height="76" rx="18" fill="#fbf8f3"/><image href="${img("hh-moment-" + (i + 1))}" x="${x - 38}" y="${y - 38}" width="76" height="76" clip-path="url(#hhs${i})"/><rect x="${x - 38}" y="${y - 38}" width="76" height="76" rx="18" fill="none" stroke="#e7dfd2" stroke-width="1.5"/><circle cx="${x + 36}" cy="${y - 36}" r="14" class="a-dot"/><text x="${x + 36}" y="${y - 31}" text-anchor="middle" class="a-num" style="font-size:14px">${i + 1}</text><text x="${x}" y="${y + 62}" text-anchor="middle" class="a-txt">${wrap(pts[i] || "").map((l, k) => `<tspan x="${x}" dy="${k ? 18 : 0}">${esc(l)}</tspan>`).join("")}</text></g>`).join("")}
    </svg>` };
  },
  abcde: () => {
    const L = [["A", "Atemweg", "frei?"], ["B", "Atmung", "Frequenz, SpO2"], ["C", "Kreislauf", "Puls, BD, Blutung"], ["D", "Neurologie", "AVPU, BZ, Pupillen"], ["E", "Ganzkörper", "Haut, Wunden, Temp."]];
    return { cap: "Die Reihenfolge folgt der Gefahr: Ein verlegter Atemweg tötet schneller als ein Kreislaufproblem, dieses schneller als ein Bewusstseinsproblem.", svg: `<svg viewBox="0 0 660 220" class="anim a-abc" role="img" aria-label="Animation des ABCDE-Schemas">
      <path d="M70 90H590" stroke="#e7dfd2" stroke-width="6" stroke-linecap="round"/><path d="M70 90H590" class="a-line" stroke-width="6" stroke-linecap="round"/>
      ${L.map(([a, b, c], i) => `<g class="a-step" style="--i:${i}"><circle cx="${70 + i * 130}" cy="90" r="34" class="a-dot"/><text x="${70 + i * 130}" y="101" text-anchor="middle" class="a-big">${a}</text><text x="${70 + i * 130}" y="156" text-anchor="middle" class="a-txt b">${b}</text><text x="${70 + i * 130}" y="180" text-anchor="middle" class="a-txt">${c}</text></g>`).join("")}
    </svg>` };
  },
  "bls-aed": () => ({ cap: "Drücken: 5 bis 6 cm tief, 100 bis 120 pro Minute (hier 110), Verhältnis 30:2.", svg: `<div class="a-cprv" role="img" aria-label="Herzdruckmassage von der Seite: Die Hände drücken die Mitte des Brustkorbs"><div class="a-spr"></div><div class="a-cnt" aria-hidden="true"><b>1</b><span>Kompressionen</span></div></div>`, after: el => { const spr = el.querySelector(".a-spr"), c = el.querySelector(".a-cnt b"), l = el.querySelector(".a-cnt span"), T = 60 / 110, N = 19;
    const show = i => { spr.style.backgroundPosition = `${(i % 5) * 25}% ${Math.floor(i / 5) * 33.3333}%`; };
    show(0); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { c.textContent = "30"; return; }
    let raf = 0, t0 = 0, vis = false; const total = 30 * T + 2.5;
    const tick = now => { if (!document.body.contains(el)) return; if (!vis) { raf = 0; return; } if (!t0) t0 = now; const t = ((now - t0) / 1000) % total;
      if (t >= 30 * T) { show(0); c.textContent = "2"; l.textContent = "Beatmungen"; el.classList.add("breath"); } else { show((Math.floor(((t % T) / T) * N) + 11) % N); c.textContent = Math.min(30, Math.floor(t / T) + 1); l.textContent = "Kompressionen"; el.classList.remove("breath"); }
      raf = requestAnimationFrame(tick); };
    const run = on => { vis = on; if (on && !raf) { t0 = 0; raf = requestAnimationFrame(tick); } };
    if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => run(e.isIntersecting)), { threshold: .2 }).observe(el); else run(true); } })
};
function animHtml(n) {
  if (!ANIM[n.id]) return "";
  const a = ANIM[n.id](n);
  return `<figure class="fig animfig"><div class="anim-wrap">${a.svg}</div><figcaption><span>${esc(a.cap)}</span><button type="button" class="replay">${ui("go")}Nochmals abspielen</button></figcaption></figure>`;
}
function bindAnim(n) {
  const f = document.querySelector(".animfig"); if (!f || !ANIM[n.id]) return;
  const a = ANIM[n.id](n), wrap = f.querySelector(".anim-wrap");
  const start = () => { wrap.innerHTML = a.svg; const el = wrap.firstElementChild; if (a.after) a.after(el); };
  start();
  f.querySelector(".replay").addEventListener("click", start);
}

/* Werkzeuge im Nugget-Kopf */
function toolsHtml(n) {
  return `<div class="ntools">${ttsToolsHtml()}<button type="button" class="tool" id="merkblatt">${ui("down")}<span>Merkblatt herunterladen</span></button></div>`;
}
function enhanceNugget(n) {
  applyGlossar($(".ncontent")); bindGlossar(); bindAnim(n);
  const p = $("#merkblatt"); if (p) p.addEventListener("click", async () => { const l = p.querySelector("span"); l.textContent = "PDF wird erstellt …"; p.disabled = true; try { await merkblattPdf(n); } finally { l.textContent = "Merkblatt herunterladen"; p.disabled = false; } });
  const q = $("#qrdl"); if (q) q.addEventListener("click", () => qrPng(n));
  ttsBind(n);
}

/* QR-Codes: Bibliothek qrcode-generator von Kazuhiko Arase, MIT-Lizenz */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(o*r,n*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
const qrUrl = n => "https://www.pflegepedia.ch/" + n.id + "/";
function qrMatrix(text) { const q = qrcode(0, "M"); q.addData(text); q.make(); const k = q.getModuleCount(); return Array.from({ length: k }, (_, r) => Array.from({ length: k }, (_, c) => q.isDark(r, c))); }
function qrSvg(text, label) {
  const m = qrMatrix(text), k = m.length, q = 4; let d = "";
  m.forEach((row, r) => row.forEach((on, c) => { if (on) d += `M${c + q} ${r + q}h1v1h-1z`; }));
  return `<svg viewBox="0 0 ${k + 2 * q} ${k + 2 * q}" role="img" aria-label="${esc(label)}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#14304f"/></svg>`;
}
function qrPng(n) {
  const m = qrMatrix(qrUrl(n)), k = m.length, s = 16, q = 4, W = (k + 2 * q) * s, pad = 70;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = W + pad; const g = cv.getContext("2d");
  g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = "#14304f";
  m.forEach((row, r) => row.forEach((on, c) => { if (on) g.fillRect((c + q) * s, (r + q) * s, s, s); }));
  g.textAlign = "center"; g.font = "bold 30px Helvetica, Arial, sans-serif"; g.fillText(n.title.length > 34 ? n.title.slice(0, 33) + "…" : n.title, W / 2, W + 14);
  g.font = "24px Helvetica, Arial, sans-serif"; g.fillStyle = "#565f6b"; g.fillText("pflegepedia.ch/" + n.id, W / 2, W + 50);
  cv.toBlob(b => { const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = `QR_Pflegepedia_${n.id}.png`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); }, "image/png");
}
function qrPanel(n) {
  return `<div class="panel qrpanel"><h2>QR-Code für die Station</h2><div class="qrbox">${qrSvg(qrUrl(n), "QR-Code zu diesem Nugget")}</div>
    <p>Ausdrucken und im Stationsbüro oder in der Lernecke aufhängen. Wer den Code scannt, kommt direkt zu diesem Nugget.</p>
    <button type="button" class="tool" id="qrdl">${ui("down")}<span>QR-Code herunterladen</span></button></div>`;
}

/* Merkblatt als PDF: wird direkt im Browser erzeugt, mit Illustration und QR-Code */
function svgToJpeg(svg, w, h) {
  return new Promise(res => {
    const s = svg.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `);
    const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h); res(c.toDataURL("image/jpeg", 0.9)); };
    img.onerror = () => res(null);
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
  });
}
async function merkblattPdf(n) {
  const W = 595.28, H = 841.89, M = 48, CW = W - 2 * M;
  let ops = [], y = M;
  const col = c => { const h = c.replace("#", ""); return [0, 2, 4].map(i => (parseInt(h.substr(i, 2), 16) / 255).toFixed(3)).join(" "); };
  const txt = (x, yy, t, size, bold, c = "#16202c") => ops.push(`BT ${col(c)} rg /${bold ? "F2" : "F1"} ${size} Tf ${x.toFixed(1)} ${(H - yy).toFixed(1)} Td (${pdfEnc(t)}) Tj ET`);
  const rect = (x, yy, w, h, c) => ops.push(`${col(c)} rg ${x.toFixed(1)} ${(H - yy - h).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
  const line = (x1, y1, x2, y2, c = "#e7dfd2", lw = 0.8) => ops.push(`${col(c)} RG ${lw} w ${x1.toFixed(1)} ${(H - y1).toFixed(1)} m ${x2.toFixed(1)} ${(H - y2).toFixed(1)} l S`);
  const para = (t, size, bold, c, x, w, lh = 1.42) => pdfWrap(t, size, bold, w).forEach(l => { y += size * lh; txt(x, y, l, size, bold, c); });
  /* Kopf */
  txt(M, y + 12, "Pflegepedia", 14, true, "#14304f");
  const kopf = "MERKBLATT  ·  " + n.topic.toUpperCase(); txt(W - M - pdfW(kopf, 8.5, true), y + 12, kopf, 8.5, true, "#85601f");
  y += 22; line(M, y, W - M, y, "#b48a4c", 1.2);
  /* Titel und Illustration */
  const IW = 196, IH = 122, top = y + 14, LW = CW - IW - 18;
  const jpg = await svgToJpeg(art(n), 784, 490);
  y = top; para(n.title, 19, true, "#14304f", M, LW, 1.2);
  y += 10; let bx = M; n.levels.forEach(l => { const t = LEVEL_LABEL[l], w = pdfW(t, 8.5, true) + 14; rect(bx, y, w, 15, { AGS: "#c2410c", FaGe: "#1971c2", HF: "#8a2fa8" }[l]); txt(bx + 7, y + 10.8, t, 8.5, true, "#ffffff"); bx += w + 5; });
  y += 18; para(n.lead, 9.5, false, "#36404c", M, LW, 1.45);
  y = Math.max(y, top + IH) + 18;
  /* Auf einen Blick */
  txt(M, y, "Auf einen Blick", 13, true, "#14304f"); y += 6;
  n.points.forEach((p, i) => { const t = p.replace(/^\d+\.\s*/, ""); const ls = pdfWrap(t, 10, false, CW - 18); y += 15; txt(M, y, (i + 1) + ".", 10, true, "#b48a4c"); ls.forEach((l, k) => { if (k) y += 14; txt(M + 16, y, l, 10, false); }); });
  /* Merke */
  y += 16; const ml = pdfWrap(n.merke, 10, false, CW - 28), mh = 30 + ml.length * 14;
  rect(M, y, CW, mh, "#f5ecdc"); rect(M, y, 3, mh, "#b48a4c");
  txt(M + 14, y + 17, "MERKE", 8.5, true, "#85601f"); ml.forEach((l, k) => txt(M + 14, y + 32 + k * 14, l, 10, false)); y += mh + 22;
  /* Gut zu wissen */
  txt(M, y, "Gut zu wissen", 13, true, "#14304f"); y += 4;
  n.facts.forEach(f => { const ls = pdfWrap(f, 9.5, false, CW - 14); y += 14; txt(M + 2, y, "•", 10, true, "#b48a4c"); ls.forEach((l, k) => { if (k) y += 13.5; txt(M + 14, y, l, 9.5, false); }); y += 2; });
  /* Praxistransfer, wenn Platz bleibt */
  const tl = pdfWrap(n.transfer || "", 10, false, CW - 28), th = 30 + tl.length * 14;
  if (n.transfer && y + 22 + th < H - M - 74 - 24) { y += 20; rect(M, y, CW, th, "#eef1f4"); rect(M, y, 3, th, "#14304f"); txt(M + 14, y + 17, "PRAXISTRANSFER", 8.5, true, "#14304f"); tl.forEach((l, k) => txt(M + 14, y + 32 + k * 14, l, 10, false)); y += th; }
  /* Fuss mit QR-Code */
  const QS = 74, fy = H - M - QS;
  line(M, fy - 12, W - M, fy - 12);
  const m = qrMatrix(qrUrl(n)), k = m.length, cell = QS / k;
  m.forEach((row, r) => row.forEach((on, c) => { if (on) rect(W - M - QS + c * cell, fy + r * cell, cell + 0.05, cell + 0.05, "#14304f"); }));
  y = fy - 2; txt(M, y + 12, "Ganzes Nugget mit Theorie, Quiz und Praxistransfer:", 9, true, "#14304f");
  txt(M, y + 26, "www.pflegepedia.ch/" + n.id + "/", 9, false, "#85601f");
  y += 30; para("Quellen: " + (n.src || ""), 7.5, false, "#565f6b", M, CW - QS - 20, 1.35);
  y += 3; para("Ersetzt keine betrieblichen Richtlinien, keine ärztlichen Verordnungen und keine Anleitung durch Fachpersonen.", 7.5, false, "#565f6b", M, CW - QS - 20, 1.35);
  /* Bild */
  let img = null;
  if (jpg) { const bin = atob(jpg.split(",")[1]); img = { bin, w: 784, h: 490 }; ops.push(`q ${IW} 0 0 ${IH} ${(W - M - IW).toFixed(1)} ${(H - top - IH).toFixed(1)} cm /Im1 Do Q`); }
  const s = ops.join("\n");
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [5 0 R] /Count 1 >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${img ? " /XObject << /Im1 7 0 R >>" : ""} >> /Contents 6 0 R >>`,
    `<< /Length ${s.length} >>\nstream\n${s}\nendstream`
  ];
  if (img) objs.push(`<< /Type /XObject /Subtype /Image /Width ${img.w} /Height ${img.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.bin.length} >>\nstream\n${img.bin}\nendstream`);
  let out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"; const off = [];
  objs.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xr = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${off.map(o => String(o).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info << /Title (${pdfEnc("Merkblatt " + n.title)}) /Producer (Pflegepedia) >> >>\nstartxref\n${xr}\n%%EOF`;
  const bytes = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const a = document.createElement("a"); a.href = url; a.download = `Merkblatt_${n.id}_Pflegepedia.pdf`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
}

/* Seite für Berufsbildnerinnen und Berufsbildner */
function berufsbildnerPage() {
  const ls = state.level === "Alle" ? null : state.level;
  const list = NUGGETS.filter(n => !ls || n.levels.includes(ls));
  const tips = [
    ["Lernpfade als roter Faden", "Gib Lernenden in den ersten Wochen einen Lernpfad ihrer Stufe. So wissen sie, womit sie beginnen, und du siehst im Gespräch, was schon bearbeitet ist."],
    ["Quiz vor dem Lerngespräch", "Lass das Quiz der eigenen Stufe lösen und besprecht gemeinsam die falschen Antworten. Der Lernstand bleibt nur auf dem Gerät der Lernenden, schaut ihn also gemeinsam an."],
    ["Praxistransfer als Arbeitsauftrag", "Jedes Nugget endet mit einem Auftrag für die Station. Unten findest du alle Aufträge gesammelt, nach Thema geordnet."],
    ["Kompetenzen klären", "Der Abschnitt «Kompetenzen nach Stufe» zeigt, was AGS, FaGe und Pflege HF übernehmen. Gut für Gespräche über Delegation. Im Betrieb gilt zusätzlich die betriebliche Kompetenzregelung."],
    ["Merkblatt und QR-Code", "Lade das Merkblatt als PDF herunter oder drucke den QR-Code für das Stationsbüro und die Lernecke aus."],
    ["Vertiefung mit Lernnachweis", "Bei Nuggets mit Vertiefung entsteht nach dem Abschlussquiz ein Lernnachweis als PDF, den ihr gemeinsam unterschreiben könnt."]
  ];
  return `<span class="eyebrow">Für die Berufsbildung</span><h1>Für Berufsbildnerinnen und Berufsbildner</h1>
    <p class="lead">Pflegepedia lässt sich gut in die Lernbegleitung einbauen: zur Vorbereitung, im Lerngespräch und für Arbeitsaufträge auf der Station. Alles ist kostenlos, ohne Anmeldung und ohne Tracking.</p>
    <div class="bbgrid">${tips.map(([t, d], i) => `<div class="bbtip"><span class="bbn">${i + 1}</span><b>${t}</b><p>${d}</p></div>`).join("")}</div>
    <h2>Arbeitsaufträge pro Nugget${ls ? ` für ${LEVEL_LABEL[ls]}` : ""}</h2>
    <p class="note">${ls ? "Angezeigt werden nur Nuggets deiner gewählten Stufe. Wähle oben «Alle», um alle zu sehen." : "Wähle oben eine Stufe, um nur deren Nuggets zu sehen."}</p>
    ${TOPICS.map(t => { const ns = list.filter(n => n.topic === t); return ns.length ? `<details class="bbtopic"><summary>${t}<small>${ns.length} Aufträge</small></summary><ol>${ns.map(n => `<li><a href="#${n.id}">${esc(n.title)}</a> ${lvsCard(n.levels)}<p>${esc(n.transfer)}</p></li>`).join("")}</ol></details>` : ""; }).join("")}
    <p class="note">Die Nuggets ersetzen weder die Bildungspläne noch die betriebliche Kompetenzregelung. Fehler oder Wünsche gerne an info@pflegepedia.ch.</p>`;
}

/* So lernst du mit Pflegepedia: Erklärung der Funktionen auf der Startseite */
function howHtml() {
  const it = [
    ["route", "Lernpfade", "Damit du nicht suchen musst: Lernpfade zeigen dir eine sinnvolle Reihenfolge, passend zu deiner Stufe. Du siehst jederzeit, was du schon geschafft hast.", "#lernpfade", "Zu den Lernpfaden"],
    ["play", "Vorlesen", "Für alle, die lieber zuhören, beim Lesen Mühe haben oder Deutsch nicht als Erstsprache sprechen. Dein Gerät liest Theorie und Merke vor, auch unterwegs."],
    ["book", "Glossar", "Fachbegriffe sind golden unterstrichen. Tippe darauf, und du bekommst eine kurze Erklärung, ohne die Seite zu verlassen."],
    ["down", "Merkblatt und QR-Code", "Lade die wichtigsten Punkte eines Nuggets als PDF herunter oder hänge den QR-Code auf der Station auf."],
    ["quiz", "Quiz pro Stufe", "Jede Stufe hat eigene Fragen. So prüfst du genau das, was zu deinen Kompetenzen gehört."],
    ["lock", "Dein Lernstand gehört dir", "Dein Fortschritt wird nur auf deinem Gerät gespeichert. Du kannst ihn jederzeit unter Datenschutz löschen.", "#datenschutzerklaerung", "Lernstand löschen"]
  ];
  return `<section class="how rv"><div class="toolbar-head"><div><span class="eyebrow">So funktioniert es</span><h2>So lernst du mit Pflegepedia</h2></div></div>
    <div class="howgrid">${it.map(([ic, t, d, h, l]) => `<div class="howtile"><i>${ui(ic)}</i><b>${t}</b><p>${d}</p>${h ? `<a href="${h}">${l} →</a>` : ""}</div>`).join("")}</div></section>`;
}

function orientHtml(n) {
  const hs = n.theory.map((s, i) => [s.h, i]).filter(([h]) => h && !/^Wichtig:/.test(h)).slice(0, 6);
  return `<div class="orient"><p class="or-meta">${ui("clock").replace("<svg", '<svg width="16" height="16"')}<b>${n.min} Min.</b><span>Theorie, Quiz und Praxistransfer</span></p>
    <p class="or-h">Darum geht es</p><ol class="or-list">${hs.map(([h, i]) => `<li><button type="button" data-t="t-${i}">${esc(h)}</button></li>`).join("")}</ol></div>`;
}

function renderNugget(n, sub) {
  const t = TOPIC[n.topic];
  const deep = deepShown(n, sub === "vertiefung");
  const more = n.intern ? [] : NUGGETS.filter(x => x !== n && (state.level === "Alle" || x.levels.includes(state.level)) && (x.topic === n.topic || x.levels.some(l => n.levels.includes(l)))).sort((a, b) => (b.topic === n.topic) - (a.topic === n.topic)).slice(0, 3);
  const ls = quizLevels(n);
  const ql = ls.includes(state.level) ? state.level : (ls.includes(state.qlevel) ? state.qlevel : ls[0]);
  const fits = state.level === "Alle" || n.levels.includes(state.level);
  $("#app").innerHTML = `
  <section class="nhero"><div class="wrap">
    <div>
      ${n.intern ? '<a class="back" href="#intern">← Interne Lernnuggets</a>' : '<a class="back" href="#">← Alle Nuggets</a>'}
      <div class="kick"><span class="tpk">${ico(n.topic)}${n.topic}</span>${lvsCard(n.levels)}</div>
      <h1>${esc(n.title)}</h1>
      <p class="lead">${esc(n.lead)}</p>
      ${orientHtml(n)}
      ${toolsHtml(n)}
      ${fits ? "" : `<p class="warnbox">Hinweis: Dieses Nugget ist für ${n.levels.map(l => LEVEL_LABEL[l]).join(" und ")}. Die beschriebenen Tätigkeiten gehören nicht zu den Kompetenzen von ${LEVEL_LABEL[state.level]}.</p>`}
    </div>
    ${HERO_SCENE[n.id] ? `<div class="art scene${HERO_SCENE[n.id].photo ? " photo" : ""}${HERO_SCENE[n.id].bleed ? " bleed" : ""}" style="--sc:${t.bg}"><img src="${HERO_SCENE[n.id].src}" alt="${HERO_SCENE[n.id].alt}" width="${HERO_SCENE[n.id].w}" height="${HERO_SCENE[n.id].h}" decoding="async"></div>` : `<div class="art">${art(n)}</div>`}
  </div></section>
  <nav class="subnav" aria-label="Abschnitte"><div class="wrap">${[["s-theorie","Theorie"],["s-blick","Auf einen Blick"],["s-wissen","Gut zu wissen"],["s-komp","Kompetenzen"],["s-quiz","Quiz"],["s-transfer","Praxistransfer"]].concat(deep ? [["s-vertiefung","Vertiefung " + LEVEL_LABEL[DEEP[n.id].level]]] : []).concat([["s-quellen","Quellen"]]).map(([id, t]) => `<button data-s="${id}">${t}</button>`).join("")}</div></nav>
  <div class="wrap ncontent" style="--tc:${t.c};--tc-bg:${t.bg}">
    <div>
      <div class="panel theory" id="s-theorie"><h2><i>${ui("book")}</i>Theorie</h2>${animHtml(n)}${theoryHtml(n)}</div>
      <div class="panel" id="s-blick"><h2><i>${ui("list")}</i>Auf einen Blick</h2>
        <ol class="points">${n.points.map(p => `<li>${esc(p.replace(/^\d+\.\s*/, ""))}</li>`).join("")}</ol>
        <div class="merke">${ui("bulb")}<div><b>Merke</b>${esc(n.merke)}</div></div>
      </div>
      <div class="panel" id="s-wissen"><h2><i>${ui("star")}</i>Gut zu wissen</h2><ul class="facts-list">${n.facts.map(f => `<li><i>!</i><span>${esc(f)}</span></li>`).join("")}</ul></div>
      <div class="panel" id="s-komp"><h2><i>${ui("user")}</i>Kompetenzen nach Stufe</h2>${compHtml(n)}<p class="note">Grundlage sind die Bildungsverordnungen. Im Betrieb gilt zusätzlich die betriebliche Kompetenzregelung.</p></div>
      <div class="panel" id="s-quiz"><h2><i>${ui("quiz")}</i>Quiz</h2><div id="quizbox"></div></div>
      <div class="panel" id="s-transfer"><h2><i>${ui("go")}</i>Praxistransfer</h2><p class="transfer">${esc(n.transfer)}</p></div>
      ${deep ? deepHtml(n) : ""}
      ${srcPanel(n)}
    </div>
    <aside class="aside">
      <div class="panel"><dl class="facts">
        <div><dt>Thema</dt><dd>${n.topic}</dd></div>
        <div><dt>Dauer</dt><dd>${n.min} Minuten</dd></div>${deep ? `
        <div><dt>Vertiefung</dt><dd>${DEEP[n.id].min} Minuten</dd></div>` : ""}
        <div><dt>Quiz</dt><dd>5 Fragen pro Stufe</dd></div>
        <div class="st"><dt>Status</dt><dd id="status">${statusHtml(n)}</dd></div>
      </dl></div>
      ${n.intern ? "" : qrPanel(n)}
      ${deep ? `<div class="panel dp-aside"><h2 style="font-size:17px;margin-bottom:8px">Vertiefung ${LEVEL_LABEL[DEEP[n.id].level]}</h2><p>Vertiefung mit Grafiken, Fallarbeit, Rechenaufgaben und Selbstcheck. Ca. ${DEEP[n.id].min} Minuten.</p><a class="btn" href="#${n.intern ? "intern/" + n.slug : n.id}/vertiefung">Zur Vertiefung</a></div>` : ""}
      ${more.length ? `<div class="panel"><h2 style="font-size:17px;margin-bottom:10px">Weitere Nuggets</h2>
        ${more.map(m => `<a class="mini" href="#${m.id}"><span class="art">${art(m)}</span><span>${esc(m.title)}<small>${m.topic} · ${m.min} Min.</small></span></a>`).join("")}
      </div>` : ""}
      <div class="panel report"><h2>Fehler entdeckt?</h2><p>Hast du einen Fehler gefunden oder ist etwas unklar? Schreib uns!</p>
        <a class="btn" href="mailto:info@pflegepedia.ch?subject=${encodeURIComponent("Fehler melden: " + n.title)}&body=${encodeURIComponent("Nugget: " + n.title + "\nAbschnitt (z. B. Theorie, Quiz FaGe): \nWas ist falsch oder unklar: \n\nBitte keine Patientendaten senden.")}">Fehler melden</a>
        <small>Oder direkt an info@pflegepedia.ch</small></div>
    </aside>
  </div>`;
  renderQuiz(n, ql);
  if (deep) bindDeep(n);
  enhanceNugget(n);
  document.querySelectorAll(".subnav button").forEach(b => b.addEventListener("click", () => document.getElementById(b.dataset.s).scrollIntoView({ behavior: "smooth" })));
  document.querySelectorAll(".or-list button").forEach(b => b.addEventListener("click", () => { const el = document.getElementById(b.dataset.t); if (el) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll(".subnav button").forEach(b => b.classList.toggle("on", b.dataset.s === e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll(".ncontent .panel[id]").forEach(el => io.observe(el));
  }
}

const TOPIC_DESC = {
  "Hygiene": "Infektionen verhindern: Händehygiene, Isolation und Schutzausrüstung.",
  "Beobachten": "Vitalzeichen, Schmerz, Ernährung und Ausscheidung richtig erfassen und einordnen.",
  "Prophylaxen": "Komplikationen vorbeugen, bevor sie entstehen.",
  "Pflegetechniken": "Sicher und rückenschonend handeln, von der Körperpflege bis zur Wundversorgung.",
  "Medikamente": "Richten, verabreichen und injizieren nach den Regeln der Sicherheit.",
  "Notfälle": "Ausserordentliche Situationen erkennen, Hilfe holen und richtig handeln.",
  "Kommunikation": "Gespräche gestalten und begleiten, mit Patientinnen, Patienten und Angehörigen, auch am Lebensende.",
  "Teamarbeit": "Gemeinsam lernen und arbeiten: Begleitung, Rollen, Delegation, Feedback und Fehlerkultur.",
  "Krankheitsbilder": "Häufige Krankheitsbilder in der Rehabilitation verstehen und pflegen.",
  "Berufsrolle": "Lernen, dokumentieren, schützen und gesund bleiben."
};
const LEVEL_COLOR = { AGS: "var(--ags)", FaGe: "var(--fage)", HF: "var(--hf)" };
const lvsCard = ls => ls.map(l => `<span class="lv ${l}${state.level !== "Alle" && state.level !== l ? " dim" : ""}">${LEVEL_LABEL[l]}</span>`).join("");
const matches = n => { const q = state.q.toLowerCase().trim(); return !q || (n.title + " " + n.teaser + " " + n.topic + " " + n.points.join(" ") + " " + JSON.stringify(n.theory)).toLowerCase().includes(q); };

function card(n) {
  return `<a class="card" href="#${n.id}">
    <div class="art" style="background:${(TOPIC[n.topic] || {}).bg || "var(--soft)"}">${art(n)}${isDone(n, state.level) ? '<span class="doneb">✓ Erledigt</span>' : ""}</div>
    <div class="body"><span class="tp">${n.topic}</span><h3>${esc(n.title)}</h3><p>${esc(n.teaser)}</p>
      <div class="foot">${lvsCard(n.levels)}${DEEP[n.id] && (state.level === "Alle" || state.level === DEEP[n.id].level) ? `<span class="deepb">+ Vertiefung ${DEEP[n.id].min} Min.</span>` : ""}<span class="min">${ui("clock").replace("<svg", '<svg width="15" height="15"')} ${n.min} Min.</span></div></div></a>`;
}

function renderHeroBox() {
  const box = $("#herobox"); if (!box) return;
  if (state.level === "Alle") {
    box.innerHTML = `<div class="choose"><h2>Welche Ausbildung machst du?</h2><p>Danach siehst du die passenden Nuggets, Kompetenzen und Quizfragen. Wechseln kannst du jederzeit oben.</p>
      <div class="opts3">${["AGS", "FaGe", "HF"].map(l => `<button data-level="${l}"><span class="lv ${l}">${LEVEL_LABEL[l]}</span><span>${LEVEL_DESC[l]}</span></button>`).join("")}</div></div>`;
    box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { setLevel(b.dataset.level); refreshHome(); }));
  } else {
    const p = pool(), d = p.filter(n => isDone(n, state.level)).length, pct = p.length ? Math.round(d / p.length * 100) : 0;
    box.innerHTML = `<div class="choose mine"><h2>Dein Fortschritt als <span class="lvtext ${state.level}">${LEVEL_LABEL[state.level]}</span></h2>
      <div class="bar"><i style="width:${pct}%;background:${LEVEL_COLOR[state.level]}"></i></div>
      <span class="big">${d}</span> <small>von ${p.length} Nuggets erledigt</small>
      ${(() => { const nx = p.find(n => !isDone(n, state.level)); return nx ? `<a class="next" href="#${nx.id}"><span class="art">${art(nx)}</span><span><small>Als Nächstes</small><b>${esc(nx.title)}</b></span><span class="go">→</span></a>` : `<p class="alldone">Alle Nuggets erledigt. Stark!</p>`; })()}</div>`;
  }
}

function renderReco() {
  const box = $("#reco"); if (!box) return;
  if (state.level === "Alle" || state.q) { box.innerHTML = ""; return; }
  const open = pool().filter(n => !isDone(n, state.level)).slice(0, 4);
  box.innerHTML = open.length ? `<section class="block"><div class="block-head"><div><h2>Weiterlernen als ${LEVEL_LABEL[state.level]}</h2><p>Diese Nuggets hast du noch nicht abgeschlossen.</p></div></div>
    <div class="grid">${open.map(card).join("")}</div></section>` : `<section class="block"><div class="block-head"><div><h2>Alles erledigt!</h2><p>Du hast alle Nuggets für ${LEVEL_LABEL[state.level]} abgeschlossen. Stark.</p></div></div></section>`;
}

function renderList() {
  const box = $("#list"); if (!box) return;
  const list = pool().filter(matches);
  if (state.q.trim()) {
    box.innerHTML = `<section class="topic"><div class="topic-head"><div><h2>${list.length} Treffer für «${esc(state.q.trim())}»</h2></div></div>
      ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<p class="empty">Kein Nugget gefunden. Versuche einen anderen Begriff.</p>`}</section>`;
    $("#jump").style.display = "none";
    fixLinks();
    return;
  }
  $("#jump").style.display = "";
  const groups = TOPICS.map(t => [t, list.filter(n => n.topic === t)]).filter(([, ns]) => ns.length);
  $("#jump").innerHTML = groups.map(([t, ns], i) => { const big = ""; return `<button class="rv${big}" style="--d:${(i % 4) * 0.05}s;--tint:${TOPIC[t].bg}" data-t="${t}"><i>${hico(t, 24) || ico(t)}</i><span class="no">${String(i + 1).padStart(2, "0")}</span><b>${t}</b><small>${ns.length} Nuggets</small>${big ? `<span class="d">${TOPIC_DESC[t] || ""}</span>` : ""}</button>`; }).join("");
  $("#jump").querySelectorAll("button").forEach(b => b.addEventListener("click", () => document.getElementById("t-" + b.dataset.t).scrollIntoView({ behavior: "smooth" })));
  box.innerHTML = groups.map(([t, ns], gi) => `<section class="topic${ns.length === 3 ? " lay-feat" : gi % 2 ? " lay-side band" : " lay-alt"}" style="--tint:${TOPIC[t].bg};--tint-d:${TOPIC[t].d}" id="t-${t}">
    <div class="topic-head rv"><i>${ico(t)}</i><div><h2>${t}</h2><p>${TOPIC_DESC[t] || ""}</p></div><span class="count">${ns.length} Nuggets</span></div>
    <div class="grid ${ns.length === 3 ? "g3" : gi % 2 === 0 ? "g4 alt" : "g4 g2"}">${ns.map((n, i) => (i < 4 ? card(n) : card(n).replace('<a class="card"', '<a class="card extra"')).replace('<a class="card', `<a style="--d:${(i % 4) * 0.07}s" class="rv card`)).join("")}</div>
    ${ns.length > 4 ? `<button class="showall" data-n="${ns.length}">Alle ${ns.length} Nuggets anzeigen</button>` : ""}</section>`).join("");
  box.querySelectorAll(".showall").forEach(b => b.addEventListener("click", () => { const sec = b.closest(".topic"); const open = sec.classList.toggle("open"); b.textContent = open ? "Weniger anzeigen" : `Alle ${b.dataset.n} Nuggets anzeigen`; if (!open) sec.scrollIntoView({ block: "start" }); }));
  fixLinks();
}

function refreshHome() { renderHeroBox(); renderList(); fixLinks(); reveal(); }

/* Health Icons (CC0), nur Startseite */
const HICO = {"Hygiene": "<g fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M36.826 13.643L34.5 6.111l-2.326 7.532l-4.5 2.143l4.52 2.152l2.306 6.59l2.306-6.59l4.52-2.152zm-3 1.428l.674-2.182l.674 2.183l1.5.714l-1.48.705l-.694 1.982l-.694-1.982l-1.48-.705z\" clip-rule=\"evenodd\"/><path d=\"m19 16l1-4l1 4l3 1l-3 1l-1 4l-1-4l-3-1z\"/><path fill-rule=\"evenodd\" d=\"M13 39.75v.246a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V29.001a2 2 0 0 1 2-2h3a2 2 0 0 1 1.947 1.539c1.324-.477 2.871-1.045 3.344-1.261c.402-.183.866-.245 1.252-.268a9 9 0 0 1 1.195.021a15 15 0 0 1 1.328.168l.023.004l.007.001h.003l.018.004l6.69 1.5l.041.014l.011.004l.046.014l.189.054c.165.046.402.107.685.169c.575.125 1.3.242 1.975.242c.624 0 1.27.233 1.614.865c.296.542.227 1.138.117 1.55c-.139.514-.425 1.054-.788 1.513c.49-.185 1.027-.404 1.603-.64l.123-.05c1.623-.667 3.547-1.457 5.245-1.737c1.94-.321 3.351.383 3.991 1.632c.57 1.112.438 2.571-.42 3.45c-.215.221-.543.453-.872.666c-.352.229-.785.486-1.266.76a86 86 0 0 1-3.355 1.782c-2.372 1.203-4.858 2.373-5.648 2.662c-.916.335-1.9.367-2.845.318a38 38 0 0 1-1.709-.145a55 55 0 0 0-1.25-.115c-1.928-.146-3.408-.617-4.77-1.05l-.166-.053c-1.408-.446-2.718-.843-4.453-.913c-.396-.016-1.188.014-1.905.048m4.12-10.651c.065-.03.235-.073.538-.091c.284-.017.608-.006.925.018a13 13 0 0 1 1.132.143h.003l6.567 1.473l.045.014q.083.026.23.066c.194.054.468.125.793.196c.585.128 1.37.262 2.168.285a2.4 2.4 0 0 1-.284.543c-.16.232-.335.411-.479.514c-.416.298-.752.422-.956.475a1.3 1.3 0 0 1-.212.04h-.022l-5.362-.064l-.19 1.984l.178-.984l-.178.984l.053.01l.153.027l.556.098c.467.082 1.108.192 1.806.306c1.374.224 3.03.472 3.97.529c.65.04 1.406-.16 2.109-.395c.733-.245 1.562-.584 2.396-.926c1.717-.704 3.466-1.421 4.935-1.664c1.27-.21 1.723.254 1.885.571c.233.455.107.96-.072 1.142c-.043.045-.2.172-.528.385c-.306.197-.701.434-1.165.697a84 84 0 0 1-3.272 1.738c-2.392 1.213-4.772 2.326-5.432 2.568c-.534.196-1.195.243-2.054.199a29 29 0 0 1-1.515-.129a52 52 0 0 0-1.396-.128c-1.692-.128-2.978-.537-4.357-.975l-.125-.04c-1.428-.453-2.956-.924-4.977-1.005c-.455-.018-1.265.01-1.986.044v-7.101c1.406-.503 3.487-1.258 4.12-1.547m2.796-.91l.183-.983zM11 29H8v10.995h3z\" clip-rule=\"evenodd\"/></g>", "Beobachten": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M10.345 11.988C8.885 13.846 8 16.384 8 19.035c0 1.537.264 3.009.73 4.41h8.685l3.388-6.024l2.117 7.41l2.59-3.331H32v2h-5.51l-4.41 5.67l-1.883-6.591l-1.612 2.865H4v-2h2.636A15.8 15.8 0 0 1 6 19.034c0-3.075 1.021-6.054 2.772-8.282C10.528 8.518 13.056 7 16.032 7c3.503 0 6.167 1.963 7.968 4.734C25.8 8.964 28.465 7 31.969 7c2.975 0 5.504 1.518 7.26 3.753C40.978 12.98 42 15.96 42 19.035c0 6.582-4.544 12.079-8.842 15.831a49 49 0 0 1-8.494 5.914l-.151.08l-.04.022l-.012.005l-.003.002h-.001S24.456 40.89 24 40l-.434.9l-.006-.002l-.014-.007l-.05-.025l-.188-.094a31 31 0 0 1-.688-.363a44 44 0 0 1-2.394-1.402c-1.951-1.224-4.51-3.027-6.918-5.333c-1.284-1.23-2.53-2.61-3.62-4.128a1 1 0 1 1 1.624-1.166c1.005 1.4 2.166 2.687 3.38 3.85c2.279 2.184 4.72 3.905 6.597 5.083a42 42 0 0 0 2.698 1.559l.252-.141a47 47 0 0 0 7.603-5.371C36.044 29.691 40 24.705 40 19.034c0-2.65-.885-5.189-2.344-7.047C36.2 10.137 34.213 9 31.969 9c-3.103 0-5.51 2.02-7.071 5.202L24 16.03l-.898-1.828C21.541 11.02 19.134 9 16.032 9c-2.245 0-4.232 1.136-5.687 2.988M24 40l-.434.9l.448.217l.443-.227z\" clip-rule=\"evenodd\"/>", "Prophylaxen": "<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M23.3 15a1 1 0 0 0-.3 1.954v.942a5.2 5.2 0 0 0-1.902.788l-.584-.584a1 1 0 0 0-1.421-1.407l-1.4 1.4a1 1 0 0 0 1.407 1.421l.584.584A5.2 5.2 0 0 0 18.896 22h-.942a1 1 0 0 0-1.954.3v1.4a1 1 0 0 0 1.954.3h.942a5.2 5.2 0 0 0 .788 1.902l-.584.584a1 1 0 0 0-1.407 1.421l1.4 1.4a1 1 0 0 0 1.421-1.407l.584-.584a5.2 5.2 0 0 0 1.902.788v.942A1 1 0 0 0 23.3 31h1.4a1 1 0 0 0 .3-1.954v-.942a5.2 5.2 0 0 0 2.303-1.087l.883.883a1 1 0 0 0 1.421 1.407l1.4-1.4a1 1 0 0 0-1.407-1.421l-1.02-1.02c.244-.453.423-.946.524-1.466h.942A1 1 0 0 0 32 23.7v-1.4a1 1 0 0 0-1.954-.3h-.942a5.2 5.2 0 0 0-.788-1.902l.584-.584a1 1 0 0 0 1.407-1.421l-1.4-1.4a1 1 0 0 0-1.421 1.407l-.584.584A5.2 5.2 0 0 0 25 17.896v-.942A1 1 0 0 0 24.7 15zm.7 11.2a3.2 3.2 0 1 1 0-6.4a3.2 3.2 0 0 1 0 6.4\"/><path d=\"M38.059 8.819A34.9 34.9 0 0 0 24 6A34.9 34.9 0 0 0 9.941 8.82l-.015.007a3.27 3.27 0 0 0-1.407 1.203A3.2 3.2 0 0 0 8 11.799v11.502c0 2.958.659 6.478 2.762 9.805c2.11 3.338 5.63 6.41 11.228 8.527a5.7 5.7 0 0 0 4.02 0c5.597-2.114 9.116-5.199 11.226-8.543C39.34 29.757 40 26.235 40 23.301V11.8a3.2 3.2 0 0 0-.52-1.77a3.27 3.27 0 0 0-1.406-1.203zM12.453 32.037C10.594 29.097 10 25.97 10 23.301V11.796H9l1-.007c-.002-.236.066-.47.197-.671c.13-.2.317-.363.541-.465a32.9 32.9 0 0 1 13.253-2.652h.018a32.9 32.9 0 0 1 13.253 2.652c.224.102.411.264.54.464c.132.202.2.435.198.672V23.3c0 2.643-.595 5.774-2.455 8.722c-1.854 2.937-5.006 5.762-10.242 7.74a3.7 3.7 0 0 1-2.606 0c-5.24-1.982-8.392-4.796-10.244-7.726\"/></g>", "Pflegetechniken": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M27.026 14.526a4.263 4.263 0 1 0 0-8.526a4.263 4.263 0 0 0 0 8.526m0-2a2.263 2.263 0 1 0 0-4.526a2.263 2.263 0 0 0 0 4.526m-3.499 1.069c-1.177-.17-2.207.355-2.953 1.008a6.3 6.3 0 0 0-1.659 2.37c-.176.448-.393 1.38-.605 2.451c-.076.386-.154.803-.231 1.24v-3.559l-3.242-2.431l-1.2 1.6l2.442 1.831v5.574A9.48 9.48 0 0 0 10 32.526A9.474 9.474 0 0 0 19.474 42c4.897 0 8.926-3.715 9.422-8.48l.056-.005l.16.277c.29.506.689 1.198 1.125 1.946c.866 1.485 1.896 3.221 2.497 4.13c.934 1.41 2.566 1.462 3.67.902a2.9 2.9 0 0 0 1.344-1.377c.29-.645.314-1.4-.01-2.146c-.424-.978-1.426-3.33-2.324-5.44l-1.18-2.776l-.226-.53c.433.036.776.06.978.069c.647.026 1.179-.297 1.531-.641c.362-.353.637-.819.781-1.311c.144-.49.18-1.086-.052-1.656c-.244-.602-.738-1.057-1.42-1.295c-.922-.321-2.545-.755-3.9-1.1a176 176 0 0 0-2.082-.517a84 84 0 0 0-2.123-3.735c-.633-1.039-1.33-2.111-1.981-2.948a9 9 0 0 0-.98-1.097c-.285-.26-.716-.601-1.234-.675m5.367 17.92l1.171-.085l.312.548l.126.22a333 333 0 0 0 1.462 2.532c.872 1.497 1.872 3.182 2.437 4.035c.233.351.653.447 1.097.221a.9.9 0 0 0 .425-.413c.057-.127.082-.294-.02-.53c-.429-.986-1.434-3.345-2.33-5.453c-.45-1.054-.871-2.048-1.181-2.777l-.515-1.213l-.002-.002l-.017-.019c-.015-.014-.102-.098-.377-.098c-.362 0-.917-.076-1.471-.166a58 58 0 0 1-2.274-.425a9.4 9.4 0 0 1 1.157 3.624m-4.402-7.025l-.362-1.52l1.925-.526h.003l.002.006l.008.024a14 14 0 0 0 .15.451c.102.3.245.7.413 1.11c.169.415.352.818.531 1.133q.136.236.232.354l.046.054c.035.012.118.04.27.077c.218.055.505.113.849.173c.686.12 1.548.24 2.43.348c1.735.212 3.477.369 4.04.396a.4.4 0 0 0 .092-.073c.105-.102.206-.265.258-.442c.052-.179.034-.293.014-.342v-.001c-.008-.02-.037-.09-.225-.156c-.827-.289-2.367-.702-3.736-1.051a175 175 0 0 0-2.293-.567l-.147-.035l-.496-.118l-.211-.406l-.012-.021l-.034-.066l-.134-.253a79 79 0 0 0-2.093-3.684c-.618-1.016-1.27-2.013-1.85-2.76a7 7 0 0 0-.754-.85a1.5 1.5 0 0 0-.223-.177c-.38-.034-.823.128-1.293.54a4.34 4.34 0 0 0-1.116 1.599c-.098.248-.285.995-.504 2.104a71 71 0 0 0-.555 3.245a9.4 9.4 0 0 1 4.775 1.434m-5.041.563h.023a7.475 7.475 0 0 1 7.423 6.604l-3.159.227l-.02.002h-.002l-.02.002l-.101.007a5.7 5.7 0 0 1-1.751-.182c-.998-.268-2.036-.87-2.538-2.267c-.027-.076-.07-.292-.087-.7a15 15 0 0 1 .024-1.415c.04-.687.113-1.465.208-2.278m-2.045.29c-.07.657-.126 1.292-.16 1.874a17 17 0 0 0-.026 1.613c.02.45.07.918.204 1.294c.79 2.195 2.486 3.14 3.9 3.52a7.7 7.7 0 0 0 2.599.232l2.938-.211A7.476 7.476 0 0 1 12 32.526a7.48 7.48 0 0 1 5.406-7.184\" clip-rule=\"evenodd\"/>", "Medikamente": "<g fill=\"currentColor\"><path d=\"M37.084 15.735a1 1 0 1 0 .448-1.949l-6.616-1.52a1 1 0 1 0-.448 1.948z\"/><path fill-rule=\"evenodd\" d=\"M34 22a8 8 0 1 0 0-16a8 8 0 0 0 0 16m0-2a6 6 0 1 0 0-12a6 6 0 0 0 0 12M16.778 9.245c-.647-1.532-2.813-1.686-3.682-.263L6.292 20.115c-.785 1.284.092 2.924 1.623 3.033l11.866.846c1.53.11 2.644-1.388 2.06-2.77zm-1.967.768l-.009.012L8.01 21.14l.002.002l.01.004a.1.1 0 0 0 .036.007l11.867.846h.038a.1.1 0 0 0 .029-.015l-5.056-11.96l-.004-.01a.1.1 0 0 0-.054-.014a.13.13 0 0 0-.062.009l-.003.001v.001zM35.385 36.36a6 6 0 0 0-5.071-10.876l-10.876 5.07a6 6 0 1 0 5.071 10.877zm-15.102-3.992a4 4 0 1 0 3.381 7.25l4.466-2.083l-3.38-7.25zm9.66 4.322l-3.381-7.25l4.597-2.144a4 4 0 1 1 3.38 7.25z\" clip-rule=\"evenodd\"/></g>", "Notfälle": "<g fill=\"currentColor\"><path d=\"M32 12.5a1 1 0 1 0 2 0V11a1 1 0 1 0-2 0zM16 24v3h2v-3h3v-2h-3v-3h-2v3h-3v2z\"/><path fill-rule=\"evenodd\" d=\"M4 17a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v2h1v-1h1v-1a1 1 0 1 1 2 0v1h1v1h.718a3 3 0 0 1 2.035.796l5.282 4.875A3 3 0 0 1 44 26.876V35h-5.126a4.002 4.002 0 0 1-7.748 0H15.874a4.002 4.002 0 0 1-7.748 0H4zm27.126 16a4.002 4.002 0 0 1 7.748 0H42v-5H30v5zM30 26h11.526l-5.13-4.735a1 1 0 0 0-.678-.265H30zm-3-10a1 1 0 0 1 1 1v16H15.874a4.002 4.002 0 0 0-7.748 0H6V17a1 1 0 0 1 1-1zM12 36a2 2 0 1 0 0-4a2 2 0 0 0 0 4m25-2a2 2 0 1 1-4 0a2 2 0 0 1 4 0\" clip-rule=\"evenodd\"/><path d=\"M36.5 17a1 1 0 0 1 1-1H39a1 1 0 1 1 0 2h-1.5a1 1 0 0 1-1-1m-.671-4.241a1 1 0 1 0 1.343 1.482l.914-.828a1 1 0 0 0-1.343-1.482z\"/></g>", "Kommunikation": "<g fill=\"currentColor\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"><path d=\"M26 33h3.5C36.404 33 42 27.404 42 20.5S36.404 8 29.5 8h-11C11.596 8 6 13.596 6 20.5c0 7.915 5.217 12.754 10.924 15.726c2.835 1.477 5.69 2.43 7.849 3.015q.665.18 1.227.313zm2 9s-.756-.11-2-.392C20.236 40.3 4 35.305 4 20.5C4 12.492 10.492 6 18.5 6h11C37.508 6 44 12.492 44 20.5S37.508 35 29.5 35H28z\"/><path d=\"M24 22a1 1 0 1 0 0-2a1 1 0 0 0 0 2m0 2a3 3 0 1 0 0-6a3 3 0 0 0 0 6m8-2a1 1 0 1 0 0-2a1 1 0 0 0 0 2m0 2a3 3 0 1 0 0-6a3 3 0 0 0 0 6m-16-2a1 1 0 1 0 0-2a1 1 0 0 0 0 2m0 2a3 3 0 1 0 0-6a3 3 0 0 0 0 6\"/></g>", "Teamarbeit": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M33 18.535c1.163.348 2 .465 2 .465v-3h2a5 5 0 0 0 0-10h-5.764A5.236 5.236 0 0 0 26 11.236c0 4.518 4.348 6.506 7 7.299M40 11a3 3 0 0 1-3 3h-4v2.435a13 13 0 0 1-1.603-.667C29.414 14.774 28 13.36 28 11.236A3.236 3.236 0 0 1 31.236 8H37a3 3 0 0 1 3 3m-25.183 6.993A4.998 4.998 0 0 1 14.998 8h3.169A4.833 4.833 0 0 1 23 12.833c0 4.042-3.63 5.89-6 6.667c-1.148.376-2 .5-2 .5v-2zM17 16.071l-2.11-.076A2.998 2.998 0 0 1 14.997 10h3.169A2.833 2.833 0 0 1 21 12.833c0 1.915-1.217 3.17-2.924 4.06c-.36.188-.725.348-1.076.484zM28 24c0 2.21-1.79 4-4 4s-4-1.79-4-4s1.79-4 4-4s4 1.79 4 4m-2 0a1.999 1.999 0 1 1-4 0a1.999 1.999 0 1 1 4 0m-7 2c0 2.21-1.79 4-4 4s-4-1.79-4-4s1.79-4 4-4s4 1.79 4 4m-2 0a1.999 1.999 0 1 1-4 0a1.999 1.999 0 1 1 4 0M6 36.546C6 33.522 11.996 32 15 32c.585 0 1.284.058 2.03.173C18.371 31.19 20.827 30 24 30s5.629 1.19 6.971 2.173A13.6 13.6 0 0 1 33 32c3.004 0 9 1.523 9 4.545V42H6zm15.652-.523c.348.324.348.493.348.522V40H8v-3.455c0-.03 0-.198.348-.522c.363-.339.962-.7 1.776-1.03C11.756 34.333 13.75 34 15 34s3.244.333 4.876.993c.814.33 1.413.691 1.776 1.03m6.49-3.167A10.4 10.4 0 0 0 24 32c-1.656 0-3.064.386-4.141.856C22.074 33.6 24 34.832 24 36.546c0-1.714 1.926-2.945 4.142-3.69M40 36.546c0-.03 0-.199-.348-.523c-.363-.339-.962-.7-1.776-1.03C36.244 34.333 34.25 34 33 34s-3.244.333-4.876.993c-.814.33-1.413.691-1.776 1.03c-.348.324-.348.493-.348.522V40h14zM33 30c2.21 0 4-1.79 4-4s-1.79-4-4-4s-4 1.79-4 4s1.79 4 4 4m0-2a1.999 1.999 0 1 0 0-4a1.999 1.999 0 1 0 0 4\" clip-rule=\"evenodd\"/>", "Krankheitsbilder": "<g fill=\"currentColor\"><path d=\"M12 10a2 2 0 1 0-1.732-3H10a3 3 0 0 0-3 3v9h2v-9a1 1 0 0 1 1-1h.268A2 2 0 0 0 12 10\"/><path fill-rule=\"evenodd\" d=\"M10.16 19H7c-.552 0-1.005.449-.955.999A11 11 0 0 0 14 29.583V32c0 1.306.835 2.418 2 2.83a7.25 7.25 0 0 0 14.5-.08v-4a3.75 3.75 0 1 1 7.5 0v2.42a3.001 3.001 0 1 0 2 0v-2.42a5.75 5.75 0 0 0-11.5 0v4a5.25 5.25 0 0 1-10.5.08A3 3 0 0 0 20 32v-2.417a11 11 0 0 0 7.955-9.584c.05-.55-.403-.999-.955-.999v-9a3 3 0 0 0-3-3h-.268A2 2 0 0 0 20 8a2 2 0 0 0 3.732 1H24a1 1 0 0 1 1 1v9h-1.16c-.552 0-.991.45-1.085.995a5.84 5.84 0 0 1-11.51 0c-.094-.544-.533-.995-1.085-.995m14.42 2h1.195a9 9 0 0 1-17.55 0H9.42a7.84 7.84 0 0 0 15.16 0M39 35a1 1 0 1 1 0 2a1 1 0 0 1 0-2m-21-5v2a1 1 0 1 1-2 0v-2z\" clip-rule=\"evenodd\"/></g>", "Berufsrolle": "<g fill=\"currentColor\"><path d=\"M27 13v-2h-2V9h-2v2h-2v2h2v2h2v-2z\"/><path fill-rule=\"evenodd\" d=\"m31.32 16.767l1.978-5.606c.536-1.52-.228-3.24-1.829-3.747C29.61 6.824 26.57 6 24 6s-5.61.824-7.47 1.414c-1.6.508-2.364 2.228-1.828 3.747l1.979 5.606a8 8 0 1 0 14.639 0M24 8c-2.24 0-5.029.738-6.865 1.32c-.46.146-.73.658-.547 1.176l2.024 5.734c3.587-1.14 7.189-1.14 10.776 0l2.024-5.734c.183-.518-.087-1.03-.547-1.175C29.029 8.738 26.239 8 24 8m5.806 10.481h-.001a1 1 0 0 1-.156-.045c-3.774-1.415-7.524-1.415-11.298 0a1 1 0 0 1-.157.045a6 6 0 1 0 11.613 0\" clip-rule=\"evenodd\"/><path d=\"M34 34h2v2h-2v2h-2v-2h-2v-2h2v-2h2z\"/><path fill-rule=\"evenodd\" d=\"M16.879 28S6 31.393 6 35.467V42h36v-6.533C42 31.393 31.121 28 31.121 28l-5.972 4.193a2 2 0 0 1-2.298 0zm14.562 2.22l-5.142 3.61a4 4 0 0 1-4.597 0l-5.143-3.61a38 38 0 0 0-4.227 1.776c-1.296.646-2.482 1.363-3.316 2.092C8.115 34.875 8 35.343 8 35.467V40h32v-4.533c0-.124-.115-.592-1.016-1.38c-.834-.728-2.02-1.445-3.317-2.092a38 38 0 0 0-3.547-1.528q-.376-.14-.679-.248\" clip-rule=\"evenodd\"/></g>", "_puls": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M23.581 11.867a2.5 2.5 0 0 1 4.756-.254l3.75 9.887h2.582a5 5 0 1 1 0 5h-4.307a2.5 2.5 0 0 1-2.337-1.613l-1.587-4.183l-4.036 15.429a2.5 2.5 0 0 1-4.765.23l-4.713-12.824l-.597 1.52A2.5 2.5 0 0 1 10 26.647H4v-2h6a.5.5 0 0 0 .466-.317l2.519-6.421l6.529 17.765a.5.5 0 0 0 .953-.046l5.62-21.486l3.808 10.036a.5.5 0 0 0 .467.323h5.68a3 3 0 1 0 0-1h-5.335l-4.24-11.177a.5.5 0 0 0-.95.05l-5.614 21.459l-6.434-17.504a.5.5 0 0 0-.934-.01l-2.876 7.328H4v-2h4.295l2.378-6.06a2.5 2.5 0 0 1 4.674.052l4.234 11.521z\" clip-rule=\"evenodd\"/>"};
function hico(k, s = 24) { return HICO[k] ? `<svg viewBox="0 0 48 48" width="${s}" height="${s}" fill="currentColor" aria-hidden="true">${HICO[k]}</svg>` : ""; }
function heroVisual() {
  const lvl = state.level !== "Alle" ? state.level : "FaGe";
  const qn = NUGGETS.find(n => n.id === "haendehygiene" && n.quiz && (n.quiz[lvl] || []).length) || NUGGETS.find(n => n.quiz && (n.quiz[lvl] || []).length);
  if (!qn) return `<div class="hero-art">${HERO_ART}</div>`;
  const qs = qn.quiz[lvl], qf = qs.findIndex(x => /Wie lange/.test(x.q)), qi = qf >= 0 ? qf : 0, q = qs[qi];
  const cn = NUGGETS.find(n => n.id === "vitalzeichen") || NUGGETS[0];
  return `<div class="hero-art mx-visual" aria-hidden="true">
    <div class="mx-phone"><div class="mx-screen mx-screen-vid">
      <video class="mx-vid" muted loop playsinline disablepictureinpicture disableremoteplayback preload="none" width="540" height="960" poster="/assets/video/vitalzeichen-loop-poster.webp" data-webm="/assets/video/vitalzeichen-loop.webm" data-mp4="/assets/video/vitalzeichen-loop.mp4" tabindex="-1"></video>
    </div></div>
    <div class="mx-float mx-nug"><span class="mx-nug-art">${art(cn)}</span><span><small>${cn.topic} · ${cn.min} Min.</small><b>${esc(cn.title.split(":")[0])}</b></span></div>
    <div class="mx-float mx-peeps"><span class="mx-stack" aria-hidden="true"><i class="lvd lvd-ags">A</i><i class="lvd lvd-fage">F</i><i class="lvd lvd-hf">H</i></span><span><b>AGS · FaGe · HF</b><small>Lernen ohne Anmeldung</small></span></div>
    <div class="mx-float mx-pulse">${hico("_puls", 26)}</div>
  </div>`;
}
/* Startseite: Video im Handy. Lädt erst nach dem Seitenaufbau, nicht bei reduzierter Bewegung oder Datensparmodus. */
function heroVideo() {
  const v = document.querySelector(".mx-vid");
  if (!v) return;
  const rm = matchMedia("(prefers-reduced-motion: reduce)"), con = navigator.connection || {};
  if (rm.matches || con.saveData || /(^|-)2g$/.test(con.effectiveType || "")) return;
  let vis = true;
  const play = () => { if (vis && !rm.matches && !document.hidden) { const pr = v.play(); if (pr) pr.catch(() => {}); } };
  const start = () => {
    if (!v.isConnected || v.dataset.on) return;
    v.dataset.on = "1";
    v.innerHTML = `<source src="${v.dataset.webm}" type="video/webm"><source src="${v.dataset.mp4}" type="video/mp4">`;
    v.muted = true; v.load(); play();
    if ("IntersectionObserver" in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; vis ? play() : v.pause(); }).observe(v);
    document.addEventListener("visibilitychange", () => document.hidden ? v.pause() : play());
    rm.addEventListener && rm.addEventListener("change", () => rm.matches ? v.pause() : play());
  };
  const later = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 300));
  document.readyState === "complete" ? later() : addEventListener("load", later, { once: true });
}
function renderHome(scrollTo) {
  $("#app").innerHTML = `<div class="home">
  <section class="hero compact mx-hero"><div class="wrap"><div class="mx-stage">
    <div class="mx-copy">
      <span class="mx-kicker"><i aria-hidden="true"></i>Für AGS, FaGe und Pflege HF</span>
      <h1>Pflegewissen in <em>kleinen Einheiten</em></h1>
      <p class="intro">Kurze Lernnuggets für die Pflegeausbildung in der Schweiz.</p>
      <div class="mx-cta"><button type="button" class="mx-btn" data-go="inhalt">Nuggets entdecken <span aria-hidden="true">→</span></button></div>
      <a class="mx-start" href="#vitalzeichen"><img src="/assets/illustrations/pflege/vitalzeichen.webp" width="64" height="48" alt="" loading="eager" decoding="async"><span><small>Neu hier? Starte mit</small><b>Vitalzeichen</b><em>9 Min. · Theorie, Quiz, Praxistransfer</em></span><i aria-hidden="true">→</i></a>
      <ul class="facts"><li><b>${NUGGETS.length}</b> Lernnuggets</li><li><b>${TOPICS.length}</b> Themen</li><li><b>0 CHF</b> ohne Anmeldung</li></ul>
    </div>
    ${heroVisual()}
  </div></div></section>
  <div class="wrap">
    <div id="herobox"></div>
    <section class="toolbar mx-index" id="inhalt" aria-labelledby="inhalt-h"><div class="mx-index-head"><h2 id="inhalt-h">Themen</h2><label for="search" style="position:absolute;left:-9999px">Suchen</label><input id="search" type="search" placeholder="Nugget suchen, z. B. Braden, SBAR, Insulin" value="${esc(state.q)}"></div><div class="jump" id="jump"></div></section>
    <div id="list"></div>
    <section class="about rv" id="ueber">
      <div><h2>Über Pflegepedia</h2>
        <p>Pflegepedia ist ein privates, nicht-kommerzielles Bildungsprojekt aus der Berufsbildung Pflege in der Schweiz. Die Nuggets begleiten Lernende AGS EBA, FaGe EFZ und Studierende Pflege HF im Alltag: kurz, verständlich und praxisnah.</p>
        <p>Die Inhalte stützen sich auf die Bildungsverordnungen, anerkannte Leitlinien und Fachliteratur. Sie ersetzen nicht die Richtlinien deines Betriebs.</p></div>
      <ul><li>Kostenlos und ohne Anmeldung</li><li>Kompetenzen klar nach Stufe getrennt</li><li>Keine Werbung, kein Tracking</li><li>Lernstand bleibt auf deinem Gerät</li></ul>
    </section>
  </div></div>`;
  $("#search").addEventListener("input", e => { state.q = e.target.value; renderList(); reveal(); });
  const goBtn = document.querySelector("[data-go]"); if (goBtn) goBtn.addEventListener("click", () => document.getElementById(goBtn.dataset.go).scrollIntoView({ behavior: "smooth" }));
  refreshHome();
  heroVideo();
  if (scrollTo) setTimeout(() => { const el = document.getElementById(scrollTo); if (el) el.scrollIntoView(); }, 30);
}


const SRC_STAND = "November 2026";
const SRC_LINK = [
  ["Bildungsplan FaGe", "https://www.odasante.ch/berufe/fachfrau-fachmann-gesundheit-efz/"], ["Bildungsplan Fachfrau", "https://www.odasante.ch/berufe/fachfrau-fachmann-gesundheit-efz/"],
  ["Bildungspläne AGS", "https://www.odasante.ch/"], ["Bildungsverordnung", "https://www.fedlex.admin.ch/"], ["Verordnung des SBFI", "https://www.fedlex.admin.ch/"],
  ["Rahmenlehrplan Pflege HF", "https://www.odasante.ch/"], ["OdASanté", "https://www.odasante.ch/"], ["Gesundheitsberufegesetz", "https://www.fedlex.admin.ch/"],
  ["Strafgesetzbuch", "https://www.fedlex.admin.ch/"], ["Zivilgesetzbuch", "https://www.fedlex.admin.ch/"], ["Datenschutz (DSG", "https://www.fedlex.admin.ch/"], ["Betäubungsmittelgesetz", "https://www.fedlex.admin.ch/"],
  ["Swissnoso", "https://www.swissnoso.ch/"], ["palliative ch", "https://www.palliative.ch/"], ["SAfW", "https://www.safw.ch/"], ["Schweizerische Gesellschaft für Ernährung", "https://www.sge-ssn.ch/"], ["BAG", "https://www.bag.admin.ch/"], ["Stiftung Patientensicherheit", "https://patientensicherheit.ch/"], ["CIRRNET", "https://patientensicherheit.ch/"],
  ["Swiss Resuscitation Council", "https://www.resuscitation.ch/"], ["European Resuscitation Council", "https://www.erc.edu/"], ["SIRMED", "https://www.sirmed.ch/"],
  ["Samariterbund", "https://www.samariter.ch/"], ["Interverband für Rettungswesen", "https://www.144.ch/"], ["Lungenliga", "https://www.lungenliga.ch/"],
  ["Herzstiftung", "https://swissheart.ch/"], ["Swiss Stroke Society", "https://www.neurovasc.ch/"], ["Epilepsie-Liga", "https://www.epi.ch/"], ["Alzheimer Schweiz", "https://www.alz.ch/"],
  ["diabetesschweiz", "https://www.diabetesschweiz.ch/"], ["FRAGILE Suisse", "https://www.fragile.ch/"], ["Aphasie Suisse", "https://www.aphasie.org/"], ["INTERPRET", "https://www.inter-pret.ch/"],
  ["Kinaesthetics Schweiz", "https://www.kinaesthetics.ch/"], ["SUVA", "https://www.suva.ch/"], ["BFU", "https://www.bfu.ch/"], ["SBK", "https://www.sbk-asi.ch/"], ["SECO", "https://www.seco.admin.ch/"],
  ["Swissmedic", "https://www.swissmedic.ch/"], ["Dargebotene Hand", "https://www.143.ch/"], ["ARTISET", "https://www.artiset.ch/"], ["SDBB", "https://www.berufsbildung.ch/"],
  ["DNQP", "https://www.dnqp.de/"], ["AWMF", "https://www.awmf.org/"], ["Deutsche Gesellschaft für Neurologie", "https://dgn.org/leitlinien/"], ["EPUAP", "https://www.epuap.org/"],
  ["ESPEN", "https://www.espen.org/"], ["ESC Guidelines", "https://www.escardio.org/Guidelines"], ["ESH", "https://www.eshonline.org/"], ["ILAE", "https://www.ilae.org/"],
  ["IDDSI", "https://iddsi.org/"], ["NICE", "https://www.nice.org.uk/"], ["WHO", "https://www.who.int/"], ["CDC", "https://www.cdc.gov/"], ["Thieme Verlag", "https://www.thieme.de/"], ["Institute for Healthcare Improvement", "https://www.ihi.org/"],
  ["ISMP", "https://www.ismp.org/"], ["ADA Standards", "https://diabetesjournals.org/care"], ["NANDA", "https://nanda.org/"], ["FIT Forum", "https://fit4diabetes.com/"], ["NCSBN", "https://www.ncsbn.org/"], ["CLSI", "https://clsi.org/"]
];
const SRC_KIND = [
  ["Gesetze und Bildungserlasse", /Verordnung|Bildungsplan|Bildungspläne|Rahmenlehrplan|gesetz|Gesetz|Strafgesetzbuch|Zivilgesetzbuch|QV|OdASanté|SDBB/],
  ["Leitlinien und Expertenstandards", /Leitlinie|Guideline|Expertenstandard|Standards of Care|Framework|Klassifikation|Empfehlung|Algorithmus|CLSI|ISMP|Toolkit|NICE|WHO|CDC|Swissnoso|Strategie/],
  ["Fachorganisationen und Fachstellen", /Stiftung|Liga|Schweiz|Suisse|Samariter|SUVA|BFU|SBK|SECO|Swissmedic|Interverband|ARTISET|INTERPRET|Hand|Society|Rat|Council|SIRMED|BAG|diabetesschweiz|Kinaesthetics|ProDeMa|Herstellerangaben/],
  ["Fachbücher und Fachliteratur", /./]
];
function srcItems(str) { return String(str || "").split(/;\s*/).map(x => x.trim()).filter(Boolean); }
function srcLink(item) { const m = SRC_LINK.find(([k]) => item.includes(k)); return m ? m[1] : null; }
function srcLi(item) { const u = srcLink(item); return `<li>${esc(item)}${u ? ` <a href="${u}" target="_blank" rel="noopener" class="ext">${esc(new URL(u).hostname.replace(/^www\./, ""))}</a>` : ""}</li>`; }
function srcPanel(n) {
  return `<div class="panel srcpanel" id="s-quellen"><h2><i>${ui("src")}</i>Quellen</h2>
    <ul class="srclist">${srcItems(n.src).map(srcLi).join("")}</ul>
    <p class="note">Stand: ${SRC_STAND}. Massgebend sind immer die aktuellen Vorgaben, Leitlinien und die Standards deines Betriebs. <a href="#quellen">Wie wir Quellen auswählen</a></p></div>`;
}
function quellenPage() {
  const all = new Map();
  NUGGETS.forEach(n => srcItems(n.src).forEach(it => { if (!all.has(it)) all.set(it, []); all.get(it).push(n); }));
  const groups = SRC_KIND.map(([t]) => [t, []]);
  [...all.keys()].sort((a, b) => a.localeCompare(b, "de")).forEach(it => { const i = SRC_KIND.findIndex(([, re]) => re.test(it)); groups[i][1].push(it); });
  return `<h1>Quellen und Qualität</h1>
    <p>Pflegewissen muss stimmen. Darum stützt sich jedes Nugget auf überprüfbare Quellen. Du findest sie bei jedem Nugget im Abschnitt «Quellen» und gesammelt auf dieser Seite.</p>
    <h2>Wie die Inhalte entstehen</h2>
    <p>Die Inhalte werden mit Unterstützung von künstlicher Intelligenz (KI) erstellt. Eine diplomierte Pflegefachperson HF mit Erfahrung in der Berufsbildung prüft sie fachlich, gleicht sie mit den Quellen ab und überarbeitet sie laufend. Die KI ist ein Werkzeug. Die fachliche Verantwortung für die Inhalte liegt bei Pflegepedia.</p>
    <h2>Welche Quellen wir nutzen</h2>
    <ol class="srcrank">
      <li><b>Gesetze und Bildungserlasse:</b> Bildungsverordnungen und Bildungspläne von SBFI und OdASanté, Rahmenlehrplan Pflege HF, Bundesrecht. Sie bestimmen vor allem, was zu welcher Stufe gehört.</li>
      <li><b>Leitlinien und Expertenstandards:</b> zum Beispiel Swissnoso, Swiss Resuscitation Council, DNQP-Expertenstandards, AWMF-Leitlinien, WHO.</li>
      <li><b>Schweizer Fachorganisationen:</b> zum Beispiel Stiftung Patientensicherheit Schweiz, Lungenliga, Herzstiftung, Samariterbund.</li>
      <li><b>Fachbücher und Fachliteratur:</b> anerkannte Lehrbücher der Pflege und grundlegende Fachartikel.</li>
    </ol>
    <p>Blogs, Foren und Werbung verwenden wir nicht als Quelle.</p>
    <h2>Grenzen</h2>
    <p>Die Nuggets sind Lernhilfen. Sie ersetzen weder den Unterricht noch die Anleitung im Betrieb, Kurse wie BLS-AED oder die ärztliche Verordnung. Wenn sich ein Nugget und der Standard deines Betriebs unterscheiden, gilt der Standard deines Betriebs. Kläre die Frage dann mit deiner Berufsbildnerin oder deinem Berufsbildner.</p>
    <p>Leitlinien ändern sich. Wir überarbeiten die Inhalte regelmässig. Stand der Inhalte: ${SRC_STAND}. Hast du eine neuere Quelle oder einen Fehler gefunden? <a href="mailto:info@pflegepedia.ch?subject=Quelle">Schreib uns!</a></p>
    <h2>Alle Quellen</h2>
    ${groups.filter(([, l]) => l.length).map(([t, l]) => `<h3>${t}</h3><ul class="srclist all">${l.map(it => srcLi(it).replace("</li>", ` <span class="usedin">${all.get(it).map(n => `<a href="#${n.id}">${esc(n.title)}</a>`).join(", ")}</span></li>`)).join("")}</ul>`).join("")}`;
}
const PAGES = {
  funktionen: () => howHtml().replace('<section class="how rv">', '<section class="how in">').replace(/<div class="toolbar-head">[\s\S]*?<\/div><\/div>/, '<span class="eyebrow">So funktioniert es</span><h1>So lernst du mit Pflegepedia</h1>'),
  lernpfade: lernpfadePage,
  berufsbildner: berufsbildnerPage,
  quellen: quellenPage,
  impressum: () => `<h1>Impressum</h1>
    <p>Pflegepedia ist ein privates, nicht-kommerzielles Bildungsprojekt. Es werden keine Produkte oder Dienstleistungen verkauft.</p>
    <h2>Kontakt</h2><p>E-Mail: info@pflegepedia.ch</p>
    <h2>Haftung</h2><p>Die Inhalte wurden mit Sorgfalt erstellt und stützen sich auf Bildungsverordnungen, Leitlinien und Fachliteratur. Für Richtigkeit, Vollständigkeit und Aktualität wird keine Gewähr übernommen. Die Nuggets dienen dem Lernen und ersetzen weder die Richtlinien und Kompetenzregelungen deines Betriebs noch ärztliche Verordnungen oder die Anleitung durch Fachpersonen.</p>
    <h2>Externe Links</h2><p>Für die Inhalte verlinkter Seiten sind ausschliesslich deren Betreiber verantwortlich.</p>
    <h2>Urheberrecht</h2><p>Texte, Illustrationen und Schemazeichnungen auf Pflegepedia sind eigene Werke. Eine Nutzung für den eigenen Unterricht ist mit Quellenangabe willkommen. Für jede andere Verwendung bitte vorher anfragen.</p>`,
  datenschutzerklaerung: () => `<h1>Datenschutzerklärung</h1>
    <p>Pflegepedia sammelt keine Personendaten. Es gibt keine Anmeldung, keine Formulare, keine Cookies, keine Werbung und kein Tracking.</p>
    <h2>Verantwortlich</h2><p>Pflegepedia, E-Mail: info@pflegepedia.ch</p>
    <h2>Speicherung auf deinem Gerät</h2><p>Damit du nicht jedes Mal neu wählen musst, speichert dein Browser lokal auf deinem Gerät zwei Dinge: deine gewählte Stufe und welche Nuggets du abgeschlossen hast. Diese Daten werden nicht an Pflegepedia oder Dritte übermittelt. Du kannst sie jederzeit löschen.</p>
    <p><button class="reset" id="reset">Meinen Lernstand auf diesem Gerät löschen</button> <span id="resetmsg" class="note"></span></p>
    <h2>Hosting</h2><p>Die Website wird über GitHub Pages bereitgestellt (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie die IP-Adresse, zum Beispiel zur Sicherheit und Stabilität des Dienstes. Pflegepedia hat darauf keinen Zugriff. Weitere Informationen findest du in der Datenschutzerklärung von GitHub.</p>
    <h2>Schriften</h2><p>Die Schriften sind direkt auf dieser Website gespeichert. Es wird keine Verbindung zu externen Schriftanbietern hergestellt.</p>
    <h2>Deine Rechte</h2><p>Du hast nach dem Schweizer Datenschutzgesetz das Recht auf Auskunft. Da Pflegepedia keine Personendaten speichert, sind in der Regel keine Daten über dich vorhanden. Bei Fragen schreib an info@pflegepedia.ch.</p>
    <p class="note">Stand: November 2026</p>`
};
function renderPage(k) {
  $("#app").innerHTML = `<article class="page${k === "lernpfade" || k === "berufsbildner" ? " wide" : ""}"><a class="back" href="#">← Startseite</a>${PAGES[k]()}</article>`;
  document.querySelectorAll(".lp-tabs button").forEach(b => b.addEventListener("click", () => { LP_LEVEL = b.dataset.l; renderPage("lernpfade"); fixLinks(); }));
  if (k === "lernpfade" && LP_FOCUS) { const f = LP_FOCUS; LP_FOCUS = null; setTimeout(() => { const el = document.getElementById(f); if (el) { el.scrollIntoView({ block: "start" }); el.classList.add("flash"); } }, 60); }
  const r = $("#reset");
  if (r) r.addEventListener("click", () => { done = {}; try { localStorage.removeItem("pp-done"); localStorage.removeItem("pp-level"); } catch (e) {} state.level = "Alle"; syncLevels(); $("#resetmsg").textContent = "Gelöscht."; });
}

/* Interne Lernnuggets: Der Inhalt liegt nicht in dieser Datei, sondern auf einem Server und kommt erst nach gültigem Institutionscode */
const INTERN_API = "https://pflegepedia-intern.rapid-water-3007.workers.dev";
const INTERN = { list: null, map: {} };
const internSession = () => { try { return JSON.parse(sessionStorage.getItem("pp_intern")); } catch (e) { return null; } };
const internCall = (path, opts) => { const s = internSession(); return fetch(INTERN_API + path, Object.assign({}, opts, { headers: Object.assign({ "Content-Type": "application/json" }, s ? { Authorization: "Bearer " + s.token } : {}) })); };
function internPrepare(raw) {
  const n = Object.assign({}, raw); n.slug = raw.id; n.id = "intern-" + raw.id; n.intern = true;
  if (n.quiz) Object.keys(n.quiz).forEach(l => { n.quiz[l] = n.quiz[l].map(q => Array.isArray(q) ? { q: q[0], o: q[1], a: q[2], e: q[3] } : q); });
  if (n.scene && HERO_SCENE[n.scene]) HERO_SCENE[n.id] = HERO_SCENE[n.scene];
  if (n.deep) DEEP[n.id] = n.deep;
  return n;
}
function internReset() { try { sessionStorage.removeItem("pp_intern"); } catch (e) {} INTERN.list = null; INTERN.map = {}; }
async function internLoad(slug) {
  try {
    if (!INTERN.list) { const r = await internCall("/api/nuggets"); if (!r.ok) throw new Error("auth"); INTERN.list = (await r.json()).map(internPrepare); }
    if (slug && !INTERN.map[slug]) {
      const r = await internCall("/api/nuggets?slug=" + encodeURIComponent(slug));
      if (r.status === 404) { go("intern"); return; }
      if (!r.ok) throw new Error("auth");
      INTERN.map[slug] = internPrepare(await r.json());
    }
  } catch (e) { internReset(); }
  route();
}
function internDecorate(n) {
  const s = internSession() || {}, p = s.profil || {}, aside = document.querySelector(".aside"); if (!aside) return;
  const rows = [["Version", n.version], ["Gültig ab", n.gueltigAb], ["Freigabe", n.freigabe], ["Nächste Prüfung", n.pruefung], ["Kontakt", n.kontakt]].filter(r => r[1]);
  if (rows.length) aside.insertAdjacentHTML("afterbegin", `<div class="panel dokinfo"><h2>Dokumentinformation</h2><p class="di-inst">${esc(s.institution || "")}</p><dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>`);
  const rep = aside.querySelector(".report");
  if (rep) rep.innerHTML = `<h2>Etwas unklar?</h2><p>Veraltet oder unklar? Melden Sie es der zuständigen Stelle Ihrer Institution.</p>` + (p.mail ? `<a class="btn" href="mailto:${esc(p.mail)}?subject=${encodeURIComponent("Rückmeldung: " + n.title)}">Rückmeldung senden</a><small>${esc(p.mail)}</small>` : "");
}
function internLegal(on) {
  const lg = document.querySelector(".legal"); if (!lg) return;
  if (!lg.dataset.orig) lg.dataset.orig = lg.textContent;
  const p = (internSession() || {}).profil || {};
  lg.textContent = on ? (p.hinweis || "Interne Inhalte Ihrer Institution. Es gelten die aktuellen Standards Ihres Betriebs.") : lg.dataset.orig;
}
function renderIntern(slug) {
  const s = internSession(), app = $("#app");
  if (!s) {
    app.innerHTML = `<article class="page"><a class="back" href="#">← Startseite</a><span class="eyebrow">Für Institutionen</span><h1>Interne Lernnuggets</h1>
      <p class="lead">Geben Sie den Code ein, den Sie von Ihrer Bildungsverantwortlichen erhalten haben. Danach sehen Sie die internen Lernnuggets Ihres Betriebs, im gleichen Aufbau wie alle Nuggets auf Pflegepedia.</p>
      <form class="icode" id="icode-f" autocomplete="off"><input id="icode" placeholder="XXXX-XXXX-XXXX" aria-label="Institutionscode" required autocapitalize="characters" spellcheck="false" maxlength="14"><button class="ibtn" id="icode-go">Freischalten</button></form>
      <p class="imsg" id="imsg" role="alert"></p>
      <p class="note">Die internen Inhalte werden nur nach gültigem Code ausgeliefert und sind nicht öffentlich gespeichert. Es werden keine Namen oder persönlichen Daten erfasst.</p></article>`;
    $("#icode").addEventListener("input", e => { const v = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12); e.target.value = v.replace(/(.{4})(?=.)/g, "$1-"); });
    $("#icode-f").addEventListener("submit", async e => {
      e.preventDefault(); const msg = $("#imsg"), go_ = $("#icode-go"); msg.textContent = ""; go_.disabled = true;
      try {
        const r = await internCall("/api/login", { method: "POST", body: JSON.stringify({ code: $("#icode").value }) });
        const d = await r.json();
        if (!r.ok) { msg.textContent = d.fehler || "Etwas ist schiefgelaufen."; return; }
        INTERN.list = null; INTERN.map = {};
        sessionStorage.setItem("pp_intern", JSON.stringify({ institution: d.institution, profil: d.profil || {}, token: d.token }));
        route();
      } catch (err) { msg.textContent = "Keine Verbindung. Bitte später erneut versuchen."; }
      finally { go_.disabled = false; }
    });
    return;
  }
  if (!INTERN.list || (slug && !INTERN.map[slug])) { app.innerHTML = `<article class="page"><p class="note">Wird geladen …</p></article>`; internLoad(slug); return; }
  const pr = s.profil || {}, col = /^#[0-9a-f]{6}$/i.test(pr.farbe || "") ? pr.farbe : "#14304f";
  const wds = String(s.institution || "").replace(/\(.*?\)/g, "").trim().split(/\s+/).filter(Boolean);
  const ini = (wds.length > 1 ? wds[0][0] + wds[1][0] : (wds[0] || "").slice(0, 2)).toUpperCase();
  const cnt = INTERN.list.length;
  app.innerHTML = `<article class="page wide"><a class="back" href="#">← Startseite</a><h1>Interne Lernnuggets</h1>
    <div class="ibanner" style="--ic:${col}"><span class="imono" aria-hidden="true">${esc(ini)}</span><div><b>${esc(s.institution || "")}</b><small>${esc(pr.untertitel || "Interne Lernnuggets")} · ${cnt} ${cnt === 1 ? "Nugget" : "Nuggets"}</small></div><button type="button" class="linkbtn" id="ilogout">Abmelden</button></div>
    <div class="grid${cnt === 4 ? " ig2" : ""}">${INTERN.list.map(n => card(n).replace('href="#' + n.id + '"', 'href="#intern/' + n.slug + '"')).join("")}</div></article>`;
  $("#ilogout").addEventListener("click", () => { internReset(); route(); });
  fixLinks();
}

const USE_PATH = /^https?:$/.test(location.protocol);
const isRoute = h => !!h && (NUGGETS.some(x => x.id === h.split("/")[0]) || !!PAGES[h] || h === "ueber" || h.split("/")[0] === "intern");
function curRoute() {
  if (USE_PATH) { const p = decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g, ""); if (p) return p; }
  return location.hash.slice(1);
}
function go(h) {
  if (!USE_PATH) { if (location.hash.slice(1) === h) route(); else location.hash = h; return; }
  history.pushState(null, "", h ? "/" + h + "/" : "/");
  route();
}
function fixLinks() {
  if (!USE_PATH) return;
  document.querySelectorAll('a[href^="#"]').forEach(a => { if (a.dataset.lv) return; const h = a.getAttribute("href").slice(1); if (!h || isRoute(h)) a.setAttribute("href", h ? "/" + h + "/" : "/"); });
}
function setMeta(n, h) {
  const url = "https://www.pflegepedia.ch/" + (h ? h.split("/")[0] + "/" : "");
  const set = (sel, attr, v) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, v); };
  set('link[rel="canonical"]', "href", url); set('meta[property="og:url"]', "content", url);
  if (n) { set('meta[name="description"]', "content", n.teaser); set('meta[property="og:title"]', "content", n.title + " · Pflegepedia"); set('meta[property="og:description"]', "content", n.teaser); }
}
if (USE_PATH && location.hash && isRoute(location.hash.slice(1)) && location.pathname === "/") history.replaceState(null, "", "/" + location.hash.slice(1) + "/");
document.querySelector(".skip").addEventListener("click", e => { e.preventDefault(); const m = $("#app"); (m.querySelector("h1") || m).setAttribute("tabindex", "-1"); (m.querySelector("h1") || m).focus(); });
document.addEventListener("click", e => {
  if (!USE_PATH || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href]"); if (!a || a.dataset.lv || a.target) return;
  const raw = a.getAttribute("href");
  let h = null;
  if (raw.startsWith("#")) h = raw.slice(1);
  else if (a.origin === location.origin && !/\.[a-z0-9]+$/i.test(a.pathname)) h = decodeURIComponent(a.pathname).replace(/^\/+|\/+$/g, "");
  if (h === null || (h && !isRoute(h))) return;
  e.preventDefault(); go(h);
});
window.addEventListener("popstate", () => route());
let firstRoute = true;
function reveal() {
  const els = document.querySelectorAll(".rv:not(.in)");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(e => e.classList.add("in")); return; }
  if (!reveal.io) reveal.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); reveal.io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  els.forEach(e => reveal.io.observe(e));
}
function route() {
  if (dpRun) dpStop();
  if (TTS.on) ttsStop();
  const h = curRoute(), [hid, sub, sub2] = h.split("/");
  const isI = hid === "intern";
  const n = isI ? (sub && INTERN.map[sub]) : NUGGETS.find(x => x.id === hid);
  if (n) renderNugget(n, isI ? sub2 : sub);
  else if (isI) renderIntern(sub);
  else if (PAGES[h]) renderPage(h);
  else renderHome(h === "ueber" ? "ueber" : null);
  if (isI && n) internDecorate(n);
  internLegal(isI);
  document.title = isI && !n ? "Interne Lernnuggets · Pflegepedia" : n ? n.title + " · Pflegepedia" : h === "impressum" ? "Impressum · Pflegepedia" : h === "datenschutzerklaerung" ? "Datenschutz · Pflegepedia" : h === "quellen" ? "Quellen und Qualität · Pflegepedia" : h === "lernpfade" ? "Lernpfade · Pflegepedia" : h === "berufsbildner" ? "Für Berufsbildner · Pflegepedia" : h === "funktionen" ? "So lernst du mit Pflegepedia" : "Pflegepedia";
  if (h !== "ueber") window.scrollTo(0, 0);
  if (n && (isI ? sub2 : sub) === "vertiefung" && $("#s-vertiefung")) setTimeout(() => $("#s-vertiefung").scrollIntoView(), 30);
  setMeta(n, n || PAGES[h] || h === "ueber" ? h : "");
  fixLinks();
  if (!firstRoute && h !== "ueber") { const t = $("#app h1"); if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); } }
  firstRoute = false;
  reveal();
}
(function () {
  const b = document.getElementById("menubtn"), nv = document.getElementById("mainnav"); if (!b || !nv) return;
  const set = o => { nv.classList.toggle("open", o); b.setAttribute("aria-expanded", o); };
  b.addEventListener("click", () => set(!nv.classList.contains("open")));
  nv.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
})();
document.querySelector(".levels").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  setLevel(b.dataset.level);
  const h = curRoute();
  if (NUGGETS.some(x => x.id === h.split("/")[0]) || h.split("/")[0] === "intern" || h === "lernpfade" || h === "berufsbildner") route(); else if ($("#herobox")) { refreshHome(); fixLinks(); }
});
document.querySelector("footer").addEventListener("click", e => {
  const a = e.target.closest("[data-lv]"); if (!a) return;
  e.preventDefault(); setLevel(a.dataset.lv); if (curRoute()) go(""); else route();
});
syncLevels();
const setHH = () => document.documentElement.style.setProperty("--hh", document.querySelector(".top").offsetHeight + "px");
setHH(); window.addEventListener("resize", setHH);
const tt = document.createElement("button"); tt.className = "totop"; tt.setAttribute("aria-label", "Nach oben"); tt.textContent = "↑"; document.body.appendChild(tt);
tt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => tt.classList.toggle("show", window.scrollY > 700), { passive: true });
window.addEventListener("hashchange", () => { if (USE_PATH && isRoute(location.hash.slice(1))) { history.replaceState(null, "", "/" + location.hash.slice(1) + "/"); } route(); });
route();
