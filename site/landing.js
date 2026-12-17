/*
 * Landing page texts: one entry per service (same keys as gb.services in content.js), plus b2b for
 * /bauunternehmen/. Every page follows the same order: hero → problem → solution → details →
 * benefits → steps → FAQ (the questions are in content.js).
 *
 * h1 / h2 texts: the part between *stars* gets the orange highlight box.
 * lead: intro under the h1 · problem.points / solution.points: [title, text], answering each other 1:1
 * details.blocks: [h3, text] · benefits.items: [icon, title, text] (icons: lineIcon in pages.js)
 * steps.items: [title, text] · details.photos: optional, one [file in public/images, alt text] per block
 * Links inside details texts: [link text](service key) or [link text](bauunternehmen).
 *
 * Write for this one service — repeated text across pages is bad for Google. Only state facts:
 * no heavy machinery, no window or facade cleaning, no fixed prices or guarantees.
 */
export default {
    unterhaltsreinigung: {
        h1: '*Unterhaltsreinigung* in München für Büro und Gewerbe',
        lead: 'Saubere Räume, ohne dass Sie daran denken müssen: Wir reinigen Büros, Geschäftsräume und Gewerbeflächen in München und im Umkreis von 50 km – täglich, wöchentlich oder monatlich nach festem Plan.',
        problem: {
            h2: 'Das *Problem*: Reinigung, die Ihnen Arbeit macht',
            intro: 'Eine Reinigungsfirma soll entlasten. Viele Unternehmen erleben das Gegenteil und suchen deshalb nach einem neuen Partner für die Unterhaltsreinigung.',
            points: [
                ['Keiner weiß, was vereinbart ist', 'Mal wird der Boden gewischt, mal nicht. Ohne klaren Plan hängt das Ergebnis davon ab, wer gerade da ist.'],
                ['Sie kontrollieren selbst nach', 'Volle Abfallbehälter, vergessene Teeküche: Am Ende läuft jemand aus Ihrem Team durch die Räume und schreibt Mängellisten.'],
                ['Reklamationen laufen ins Leere', 'Die Hotline notiert, die Reinigungskraft weiß von nichts – und in der nächsten Woche ist alles wie vorher.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Unterhaltsreinigung mit festem Plan',
            text: 'Bei GoganBau legen wir vor dem Start mit Ihnen fest, welche Räume wann und in welchem Umfang gereinigt werden. Danach läuft die Reinigung, und Sie haben den Kopf frei.',
            points: [
                ['Ein Plan, der für alle gilt', 'Räume, Aufgaben und Häufigkeit stehen im Reinigungsplan. So ist jederzeit klar, was dazugehört.'],
                ['Sauberkeit ohne Nachlaufen', 'Sanitär, Teeküche, Böden und Abfall sind feste Bestandteile der Reinigung – nicht Glückssache.'],
                ['Ein direkter Draht', 'Sie sprechen mit Ihrem festen Ansprechpartner, nicht mit einer Hotline. Rund um die Uhr, auch per WhatsApp.'],
            ],
        },
        details: {
            h2: 'Unsere Leistungen in der *Unterhaltsreinigung*',
            intro: 'Die Unterhaltsreinigung ist die laufende Pflege Ihrer Räume. Sie hält Böden, Oberflächen und Sanitäranlagen dauerhaft in gutem Zustand. Reinigungsmittel und Geräte bringen wir mit. Welche Aufgaben dazugehören, entscheiden Sie.',
            blocks: [
                ['Böden, Oberflächen und Kontaktflächen', 'Wir saugen und wischen Böden, reinigen Tische, Ablagen und Fensterbänke und nehmen uns Türklinken und Lichtschalter vor – die Stellen, die täglich durch viele Hände gehen. Den Aufgang übernimmt auf Wunsch unsere [Treppenhausreinigung](treppenhausreinigung).'],
                ['Sanitäranlagen und Teeküchen', 'WCs, Waschbecken, Spülen und Arbeitsplatten werden in jedem vereinbarten Durchgang gereinigt, Abfallbehälter geleert. Gerade hier merken Mitarbeiter und Besucher sofort, ob der Plan stimmt.'],
                ['Reinigungsintervalle nach Nutzung', 'Ein Showroom mit Laufkundschaft braucht einen anderen Rhythmus als die [Büroreinigung](bueroreinigung) für ein kleines Team. Wir stimmen die Intervalle raumweise ab: täglich, mehrmals pro Woche, wöchentlich oder monatlich.'],
                ['Reinigungsfirma wechseln', 'Sie sind mit Ihrem jetzigen Dienstleister unzufrieden? Wir besprechen Umfang, Plan und Startdatum mit Ihnen, sodass die neue Reinigung direkt an die alte anschließt. Auf Wunsch beginnt sie mit einer [Grundreinigung](grundreinigung).'],
            ],
        },
        benefits: {
            h2: 'Ihre *Vorteile* mit regelmäßiger Reinigung',
            items: [
                ['clock', 'Mehr Zeit fürs Kerngeschäft', 'Niemand in Ihrem Team muss Putzpläne schreiben, Aufgaben verteilen oder hinterhertelefonieren.'],
                ['building', 'Räume, die länger gut aussehen', 'Regelmäßige Pflege verhindert, dass sich Schmutz festsetzt, und schont Böden und Oberflächen.'],
                ['user', 'Guter Eindruck bei Kunden', 'Gepflegte Eingänge, Böden und Sanitärräume fallen auf, schon bevor das Gespräch beginnt.'],
                ['calendar', 'Reinigung nach Ihren Zeiten', 'Früh morgens, abends oder zwischendurch: Wir richten uns nach Ihren Geschäftszeiten.'],
            ],
        },
        steps: {
            h2: 'So startet Ihre *Unterhaltsreinigung*',
            items: [
                ['Objekt beschreiben', 'Sie nennen uns Adresse, Fläche, Art der Räume und den gewünschten Rhythmus.'],
                ['Umfang festlegen', 'Wir gehen die Räume mit Ihnen durch, bei Bedarf direkt vor Ort.'],
                ['Kostenloses Angebot erhalten', 'Sie bekommen ein Angebot, in dem Aufgaben und Intervalle klar beschrieben sind.'],
                ['Reinigung startet', 'Zum vereinbarten Datum beginnen wir. Änderungen am Plan klären Sie direkt mit uns.'],
            ],
        },
    },

    bueroreinigung: {
        h1: '*Büroreinigung* in München – auch nach Feierabend',
        lead: 'Wir reinigen Büros, Kanzleien und Agenturen in München und im Umkreis von 50 km. Arbeitsplätze, Besprechungsräume, Teeküche und Sanitär sind sauber, wenn Ihr Team morgens kommt.',
        problem: {
            h2: 'Das *Problem*: Wenn das Büro nur halb sauber ist',
            intro: 'Krümel auf dem Konferenztisch, eine klebrige Teeküche, Staub hinter dem Bildschirm: Kleinigkeiten, über die im Büro trotzdem alle sprechen.',
            points: [
                ['Reinigung stört den Betrieb', 'Der Staubsauger läuft, während im Nebenraum telefoniert wird, und der Besprechungsraum ist gerade gesperrt.'],
                ['Die Teeküche bleibt liegen', 'Schreibtische ja, Küche nein: Was nicht genau abgesprochen wurde, bleibt am eigenen Team hängen.'],
                ['Das Office Management springt ein', 'Statt sich um das Büro zu kümmern, koordiniert jemand Ausfälle, Schlüssel und Beschwerden.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Büroreinigung, die niemand bemerkt',
            text: 'Gute Büroreinigung fällt nur durch das Ergebnis auf. Deshalb klären wir vorab, welche Räume wann frei sind, und richten die Reinigung danach aus.',
            points: [
                ['Gereinigt wird, wenn Sie Ruhe haben', 'Nach Feierabend, früh morgens oder zu festen Zeiten – so, dass Ihr Team ungestört arbeitet.'],
                ['Teeküche und WC gehören dazu', 'Sozialräume und Sanitärbereiche sind fester Teil der Büroreinigung und stehen im Plan.'],
                ['Eine Person für alle Fragen', 'Neue Mitarbeiter, Umzug ins nächste Stockwerk, Veranstaltung am Freitag? Ein Anruf genügt.'],
            ],
        },
        details: {
            h2: 'Das umfasst unsere *Büroreinigung*',
            intro: 'Als Büroreinigungsfirma betreuen wir Einzelbüros ebenso wie Großraumflächen. Grundlage ist immer ein Plan, der zu Ihrer Bürofläche und Ihrem Arbeitsalltag passt.',
            blocks: [
                ['Arbeitsplätze und Besprechungsräume', 'Wir reinigen Schreibtische, Konferenztische, Fensterbänke und Ablagen. Unterlagen und Geräte bleiben, wo sie sind. Was wir nicht berühren sollen, halten wir vorher gemeinsam fest.'],
                ['Empfang, Flure und Glastüren', 'Der Eingangsbereich ist das Erste, was Kunden und Bewerber sehen. Wir kümmern uns um Theke, Sitzbereich, Böden, Glastüren und Türklinken.'],
                ['Teeküche, Sozialräume und Büro-WC', 'Spüle, Arbeitsflächen, Tische und Sanitärobjekte werden gereinigt, Abfallbehälter geleert. Das sind die Räume, in denen Sauberkeit im Team am meisten zählt. Gegen festsitzenden Kalk und Schmutz hilft eine [Grundreinigung](grundreinigung).'],
                ['Büroreinigung täglich oder wöchentlich', 'Viele Büros kommen mit zwei bis drei Terminen pro Woche gut aus, größere Teams brauchen oft tägliche Reinigung. Für Läden und andere Gewerbeflächen gibt es unsere [Unterhaltsreinigung](unterhaltsreinigung).'],
            ],
        },
        benefits: {
            h2: 'Was Ihr *Team* davon hat',
            items: [
                ['user', 'Ein Büro zum Wohlfühlen', 'Saubere Arbeitsplätze und eine gepflegte Küche machen den Arbeitstag angenehmer.'],
                ['clock', 'Keine Unterbrechungen', 'Durch abgestimmte Zeiten laufen Meetings und Telefonate ungestört weiter.'],
                ['building', 'Jederzeit bereit für Besuch', 'Empfang und Besprechungsräume sind vorzeigbar, auch wenn sich Kunden kurzfristig ankündigen.'],
                ['layers', 'Mehr als nur Büroreinigung', 'Grundreinigung, Treppenhaus oder Reinigung nach einem Umbau bekommen Sie vom selben Ansprechpartner.'],
            ],
        },
        steps: {
            h2: 'In vier Schritten zum *sauberen Büro*',
            items: [
                ['Büro beschreiben', 'Quadratmeter, Anzahl der Räume und Arbeitsplätze, gewünschte Tage – das reicht für den Anfang.'],
                ['Zeiten und Zugang klären', 'Wir besprechen Reinigungszeiten, Schlüssel und Räume mit besonderen Regeln.'],
                ['Kostenloses Angebot erhalten', 'Sie sehen genau, welche Bereiche wie oft gereinigt werden.'],
                ['Erster Reinigungstermin', 'Wir starten zum Wunschtermin nach Absprache und passen den Plan an, wenn sich etwas ändert.'],
            ],
        },
    },

    grundreinigung: {
        h1: '*Grundreinigung* in München für Gewerbe und Büro',
        lead: 'Wenn Wischen nicht mehr reicht: Wir entfernen festsitzenden Schmutz und Kalk von Böden, Oberflächen und Sanitäranlagen – einmalig oder in festen Abständen, in München und im Umkreis von 50 km.',
        problem: {
            h2: 'Das *Problem*: Schmutz, der beim Putzen bleibt',
            intro: 'Auch gut gepflegte Räume wirken irgendwann grau. Die laufende Reinigung ist dafür nicht gemacht, und viele Angebote lassen offen, was eigentlich gereinigt wird.',
            points: [
                ['Böden bleiben stumpf', 'In Fugen, Ecken und an Laufwegen hat sich Schmutz über Monate festgesetzt. Mit dem Wischmopp bewegt sich da nichts mehr.'],
                ['Vergessen wird, was man nicht sofort sieht', 'Heizkörper, Türrahmen und Fußleisten fehlen in vielen Angeboten und fallen erst bei der Übergabe auf.'],
                ['Der Termin passt nicht', 'Mieterwechsel oder Neueröffnung stehen fest, aber die Reinigung lässt sich nicht danach einplanen.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Grundreinigung von oben bis unten',
            text: 'Wir sehen uns Bodenbelag, Verschmutzung und Räume an und stimmen darauf das Vorgehen ab. So wissen Sie vorher, welche Bereiche danach wieder gepflegt aussehen sollen.',
            points: [
                ['Reinigung passend zum Belag', 'Fliesen, PVC und Linoleum reinigen wir gründlich, größere Flächen mit der Maschine.'],
                ['Alle Flächen auf der Liste', 'Türen, Zargen, Fußleisten, Heizkörper und schwer zugängliche Stellen legen wir vorab gemeinsam fest.'],
                ['Planung rund um Ihren Termin', 'Vor der Übergabe, zwischen zwei Mietern oder in den Betriebsferien: Wir planen vom Stichtag aus.'],
            ],
        },
        details: {
            h2: 'Leistungen unserer *Grundreinigung*',
            photos: [
                ['arbeiten/scheuersaugmaschine', 'Grundreinigung eines Steinbodens mit der Scheuersaugmaschine'],
                ['arbeiten/bad-altbau', 'Gründlich gereinigtes Bad in einer Altbauwohnung'],
                ['arbeiten/altbau-balkon', 'Reinigung einer Altbauwohnung mit Balkon'],
                ['arbeiten/hauseingang-altbau', 'Reinigung eines gefliesten Altbau-Hauseingangs'],
            ],
            intro: 'Die Grundreinigung ist eine Intensivreinigung. Sie geht dorthin, wo die [Unterhaltsreinigung](unterhaltsreinigung) aufhört, und bringt Büros, Praxen und Gewerbeflächen zurück in einen gepflegten Grundzustand.',
            blocks: [
                ['Grundreinigung von Böden', 'Hartböden reinigen wir mit eigener Scheuersaug- oder Einscheibenmaschine und lösen so auch älteren Schmutz aus Struktur und Fugen. In Ecken und an Rändern arbeiten wir von Hand nach.'],
                ['Sanitärräume und Küchen', 'Wir entfernen Kalk und Ablagerungen an Armaturen, Waschbecken, Fliesen und Duschbereichen und reinigen Küchen und Teeküchen gründlich durch.'],
                ['Grundreinigung bei Auszug und Mieterwechsel', 'Vor der Rückgabe oder Neuvermietung reinigen wir die leere Fläche komplett. Das hilft Mietern, Vermietern und Hausverwaltungen, sie ordentlich zu übergeben. Nach Bauarbeiten ist die [Bauendreinigung](bauendreinigung) die richtige Wahl.'],
                ['Jährliche Grundreinigung', 'Als Ergänzung zur laufenden Reinigung lohnt sich ein fester Termin im Jahr. Viele Betriebe nutzen dafür Ferien oder ruhige Wochen.'],
            ],
        },
        benefits: {
            h2: 'Das bringt Ihnen eine *Grundreinigung*',
            items: [
                ['sparkle', 'Sichtbarer Unterschied', 'Böden und Sanitärbereiche wirken wieder frisch, ohne dass Sie sanieren müssen.'],
                ['building', 'Belag und Ausstattung geschont', 'Schmutz, der nicht liegen bleibt, nutzt Böden und Oberflächen weniger ab.'],
                ['key', 'Entspannte Übergabe', 'Vermieter und neue Nutzer bekommen Räume, die wirklich sauber sind.'],
                ['calendar', 'Guter Start für die laufende Pflege', 'Nach der Grundreinigung hält die Unterhaltsreinigung das Niveau mit weniger Aufwand.'],
            ],
        },
        steps: {
            h2: 'So läuft die *Grundreinigung* ab',
            items: [
                ['Fotos schicken', 'Fläche, Bodenbelag und ein paar Bilder per WhatsApp zeigen uns, worum es geht.'],
                ['Bereiche festlegen', 'Wir klären, welche Flächen dazugehören und was vorher ausgeräumt wird.'],
                ['Kostenloses Angebot erhalten', 'Sie wissen vor dem Termin, welche Arbeiten enthalten sind.'],
                ['Reinigung und Übergabe', 'Wir reinigen zum vereinbarten Termin und gehen das Ergebnis auf Wunsch mit Ihnen durch.'],
            ],
        },
    },

    treppenhausreinigung: {
        h1: '*Treppenhausreinigung* in München für Hausverwaltungen',
        lead: 'Saubere Stufen, Handläufe und Eingänge in festem Rhythmus. Wir reinigen Treppenhäuser für Hausverwaltungen, WEGs und Vermieter in München und im Umkreis von 50 km.',
        problem: {
            h2: 'Das *Problem*: Beschwerden aus dem Treppenhaus',
            intro: 'Ist das Treppenhaus schmutzig, klingelt das Telefon der Hausverwaltung. Oft liegt es nicht am Willen, sondern daran, dass niemand wirklich zuständig ist.',
            points: [
                ['Die Kehrwoche funktioniert nicht', 'Der eine wischt gründlich, der andere gar nicht. Am Ende streiten Nachbarn statt zu putzen.'],
                ['Niemand weiß, ob gereinigt wurde', 'Mieter sagen nein, die Firma sagt ja, und Sie stehen als Verwaltung dazwischen.'],
                ['Nur die Stufen werden gewischt', 'Geländer, Briefkästen und Haustür bleiben außen vor, obwohl jeder sie anfasst und sieht.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: ein fester Rhythmus für Ihr Haus',
            text: 'Wir übernehmen die Treppenhausreinigung nach einem Plan, den Verwaltung und Bewohner kennen. Damit ist geregelt, wer reinigt, wann und was dazugehört.',
            points: [
                ['Klare Zuständigkeit', 'Die Reinigung liegt bei uns. Putzpläne im Flur und Diskussionen unter Nachbarn entfallen.'],
                ['Feste Reinigungstage', 'Wöchentlich oder alle 14 Tage: Sie können Bewohnern sagen, wann gereinigt wird.'],
                ['Das ganze Treppenhaus', 'Podeste, Handläufe, Klingeltableau, Haustür und Eingang gehören ebenso zum Plan wie die Stufen.'],
            ],
        },
        details: {
            h2: 'Leistungen der *Treppenhausreinigung*',
            photos: [
                ['arbeiten/treppenhaus-einfamilienhaus', 'Gereinigte Holztreppe mit Scheuersaugmaschine'],
                ['arbeiten/hauseingang-altbau', 'Gereinigter Eingangsflur mit Fliesen in einem Altbau'],
                ['arbeiten/scheuersaugmaschine', 'Scheuersaugmaschine auf dem Steinboden einer Gemeinschaftsfläche'],
                ['arbeiten/treppenhaus', 'Bodenreinigung im Eingang einer Wohnanlage'],
            ],
            intro: 'Ob Altbau in Haidhausen oder Wohnanlage im Umland: Umfang und Rhythmus der Hausflurreinigung richten sich nach Etagen, Material und Nutzung.',
            blocks: [
                ['Treppen, Podeste und Geländer', 'Wir kehren oder saugen und wischen Stufen und Podeste von oben nach unten. Handläufe und Geländer reinigen wir mit, weil sie täglich angefasst werden.'],
                ['Hauseingang, Briefkästen und Klingeltableau', 'Der Eingangsbereich prägt den Eindruck der ganzen Immobilie. Wir reinigen Haustür, Briefkastenanlage, Klingelschilder und den Boden im Eingang.'],
                ['Aufzug, Keller und Gemeinschaftsflächen', 'Aufzugskabine, Kellerabgang und Gemeinschaftsräume nehmen wir nach Absprache in den Reinigungsplan auf, auf Wunsch in größeren Abständen als das Treppenhaus. Für das ganze Objekt gibt es unsere [Gebäudereinigung](gebaeudereinigung).'],
                ['Reinigung im Winter', 'Streusalz und Splitt hinterlassen Ränder und machen Böden stumpf. Nach der kalten Jahreszeit entfernen wir die Rückstände aus Eingang und Treppenhaus, bei starken Spuren mit einer [Grundreinigung](grundreinigung) der Böden.'],
            ],
        },
        benefits: {
            h2: '*Vorteile* für Verwaltung und Eigentümer',
            items: [
                ['user', 'Weniger Anrufe von Mietern', 'Ein gepflegtes Treppenhaus und bekannte Reinigungstage nehmen vielen Beschwerden den Anlass.'],
                ['layers', 'Mehrere Objekte, ein Kontakt', 'Sie betreuen mehr als ein Haus? Termine und Änderungen laufen über denselben Ansprechpartner.'],
                ['building', 'Gepflegte Immobilie', 'Ein sauberer Eingang hilft bei Besichtigungen und trägt zum Werterhalt bei.'],
                ['calendar', 'Planbar übers ganze Jahr', 'Fester Rhythmus statt einzelner Aufträge: Sie müssen nicht jedes Mal neu beauftragen.'],
            ],
        },
        steps: {
            h2: 'Vom Erstkontakt zum *sauberen Treppenhaus*',
            items: [
                ['Haus beschreiben', 'Adresse, Anzahl der Etagen und Aufgänge sowie der gewünschte Rhythmus genügen.'],
                ['Umfang abstimmen', 'Wir klären Extras wie Aufzug oder Keller und sehen uns das Objekt bei Bedarf an.'],
                ['Kostenloses Angebot erhalten', 'Mit klarer Leistungsbeschreibung, die Sie auch Eigentümern vorlegen können.'],
                ['Reinigung nach Plan', 'Wir starten zum vereinbarten Termin und sind bei Änderungen direkt erreichbar.'],
            ],
        },
    },

    baureinigung: {
        h1: '*Baureinigung* in München während der Bauphase',
        lead: 'Baustellenreinigung für Neubau, Umbau und Sanierung: Wir räumen auf, kehren und saugen, damit Laufwege frei bleiben und das nächste Gewerk auf sauberen Flächen anfängt.',
        problem: {
            h2: 'Das *Problem*: Schmutz bremst die Baustelle',
            intro: 'Auf vielen Baustellen fühlt sich für die Reinigung niemand zuständig. Das kostet Zeit, sorgt für Ärger zwischen den Gewerken und macht Wege unsicher.',
            points: [
                ['Jedes Gewerk wartet auf das andere', 'Der Trockenbauer ist fertig, der Maler kann nicht beginnen, weil Verschnitt und Staub noch im Raum liegen.'],
                ['Fachkräfte greifen zum Besen', 'Ihre Leute räumen auf, statt die Arbeit zu machen, für die sie gebraucht werden.'],
                ['Stolperstellen auf den Wegen', 'Verpackungen, Reste und Kabel auf Fluren und Treppen sind ein Risiko für alle auf der Baustelle.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Baureinigung im Takt der Gewerke',
            text: 'Wir arbeiten selbst auf Baustellen und kennen die Abläufe. Unsere Einsätze richten sich nach Ihrem Bauzeitenplan, nicht umgekehrt.',
            points: [
                ['Saubere Übergabe zwischen Gewerken', 'Wir reinigen nach Bauabschnitten, damit der nächste Trupp direkt loslegen kann.'],
                ['Ihre Fachkräfte bleiben bei ihrer Arbeit', 'Kehren, Saugen und Zusammentragen übernehmen wir als Subunternehmer.'],
                ['Freie Wege', 'Flure, Treppen und Zugänge halten wir im vereinbarten Rhythmus von Resten frei.'],
            ],
        },
        details: {
            h2: 'Leistungen der *Baureinigung*',
            intro: 'Baureinigung, oft auch Baustellenreinigung genannt, umfasst die Grob- und Zwischenreinigung während der Bauzeit. Die Feinreinigung vor der Abnahme ist die [Bauendreinigung](bauendreinigung).',
            blocks: [
                ['Baugrobreinigung', 'Wir tragen Baureste, Verpackungen und groben Schmutz zusammen, kehren die Flächen und machen sie wieder begehbar. Typisch ist das nach Rohbau, Abbruch oder Entkernung.'],
                ['Bauzwischenreinigung', 'Zwischen Trockenbau, Estrich, Fliesen und Malerarbeiten saugen wir Baustaub und säubern Böden und Anschlüsse. So arbeitet das folgende Gewerk auf einem sauberen Untergrund.'],
                ['Regelmäßige Baustellenreinigung', 'Bei längeren Bauzeiten vereinbaren wir feste Termine für Laufwege, Treppen und Aufenthaltsbereiche, vom Wohnungsbau bis zum Bürokomplex. Mehr dazu lesen Sie unter [Subunternehmer für Bauunternehmen](bauunternehmen).'],
                ['Baureinigung nach Abbruch und Entkernung', 'Weil wir auch [Abbrucharbeiten](abbruch) und [Entkernung](entkernung) ausführen, bekommen Sie Rückbau und Reinigung auf Wunsch von einem Team. Die Flächen übergeben wir besenrein.'],
            ],
        },
        benefits: {
            h2: '*Vorteile* für Bauleitung und Bauherr',
            items: [
                ['calendar', 'Weniger Leerlauf', 'Gereinigte Abschnitte lassen sich sofort an das nächste Gewerk übergeben.'],
                ['helmet', 'Mehr Sicherheit auf der Baustelle', 'Aufgeräumte Laufwege verringern Stolpergefahren und erleichtern Transporte.'],
                ['user', 'Kurze Abstimmung', 'Die Bauleitung hat einen Ansprechpartner, der auch abends ans Telefon geht.'],
                ['layers', 'Bis zur Abnahme begleitet', 'Auf Wunsch schließen wir mit der Bauendreinigung an, ohne dass Sie neu ausschreiben müssen.'],
            ],
        },
        steps: {
            h2: 'So kommt die *Baureinigung* auf Ihre Baustelle',
            items: [
                ['Baustelle nennen', 'Adresse, Fläche, aktueller Bauabschnitt und gewünschter Zeitraum.'],
                ['Einsätze abstimmen', 'Mit der Bauleitung legen wir fest, wann welche Bereiche gereinigt werden.'],
                ['Kostenloses Angebot erhalten', 'Für einen einzelnen Einsatz oder für die gesamte Bauphase.'],
                ['Reinigen und übergeben', 'Wir reinigen den Abschnitt und melden ihn für das nächste Gewerk frei.'],
            ],
        },
    },

    bauendreinigung: {
        h1: '*Bauendreinigung* in München vor der Abnahme',
        lead: 'Baufeinreinigung nach Neubau, Umbau oder Sanierung: Wir reinigen Glasflächen, Rahmen, Böden, Bäder und Küchen, damit Sie Wohnungen, Büros und Läden übergabefertig präsentieren.',
        problem: {
            h2: 'Das *Problem*: Staub bei der Schlüsselübergabe',
            intro: 'Monate Arbeit stecken im Objekt, und dann spricht der Bauherr bei der Abnahme über Farbspritzer und Folienreste. Der letzte Eindruck entscheidet mit.',
            points: [
                ['Baustaub ist überall', 'Er sitzt in Fensterfalzen, Schaltern und Heizkörpern und legt sich nach dem ersten Wischen gleich wieder auf die Flächen.'],
                ['Für die Reinigung bleibt keine Zeit', 'Verzögert sich ein Gewerk, schrumpft das Zeitfenster vor der Übergabe auf wenige Tage.'],
                ['Aufkleber und Reste bleiben zurück', 'Etiketten auf Scheiben, Silikon an Fliesen, Folie auf Armaturen: Dafür fühlt sich am Ende niemand zuständig.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Baufeinreinigung zum Übergabetermin',
            text: 'Wir planen die Bauendreinigung vom Abnahmetermin rückwärts und gehen Raum für Raum vor, von der Decke bis zum Boden.',
            points: [
                ['Auch Falze, Schalter und Heizkörper', 'Wir saugen und wischen dort, wo sich Baustaub sammelt, nicht nur auf den sichtbaren Flächen.'],
                ['Abgestimmt mit der Bauleitung', 'Wir sind rund um die Uhr erreichbar und besprechen Terminverschiebungen direkt mit Ihnen.'],
                ['Rückstände werden entfernt', 'Schutzfolien, Aufkleber sowie Klebe- und Silikonreste gehören zur Bauendreinigung dazu.'],
            ],
        },
        details: {
            h2: 'Was zur *Bauendreinigung* gehört',
            photos: [
                ['arbeiten/neubau-wohnung', 'Fensterfront einer Neubauwohnung bei der Endreinigung'],
                ['arbeiten/treppenhaus-einfamilienhaus', 'Gereinigter Fliesenboden in einem Einfamilienhaus'],
                ['arbeiten/neubau-bad', 'Bad im Neubau nach der Bauendreinigung'],
                ['arbeiten/treppenhaus', 'Eingangsbereich einer Wohnanlage bei der Reinigung'],
            ],
            intro: 'Die Bauendreinigung heißt auch Baufeinreinigung oder Bauschlussreinigung. Sie findet statt, wenn alle Gewerke fertig sind, und macht das Objekt bezugsfertig. Während der Bauzeit übernimmt das die [Baureinigung](baureinigung).',
            blocks: [
                ['Glasflächen, Rahmen und Falze', 'Wir entfernen Folien und Etiketten, reinigen Scheiben und Rahmen und holen den Staub aus den Fensterfalzen. Klares Glas lässt neue Räume sofort fertig wirken.'],
                ['Böden, Fliesen und Sockelleisten', 'Nach dem Absaugen werden Böden passend zum Belag gereinigt. Fliesen, Ecken und Sockelleisten befreien wir von Staub und Resten der Verarbeitung.'],
                ['Bäder, WCs und Einbauküchen', 'Sanitärobjekte, Armaturen, Spiegel, Arbeitsplatten und Schränke reinigen wir so, dass sie direkt genutzt werden können.'],
                ['Wohnanlagen, Büros und Ladenflächen', 'Wir reinigen einzelne Wohnungen und Einfamilienhäuser genauso wie Mehrfamilienhäuser und Bürogebäude. Bei größeren Objekten gehen wir etagenweise vor. Nach dem Einzug folgt auf Wunsch die laufende [Gebäudereinigung](gebaeudereinigung).'],
            ],
        },
        benefits: {
            h2: 'Ihre *Vorteile* bei der Abnahme',
            items: [
                ['key', 'Übergabefertige Räume', 'Bauherren, Käufer und Mieter betreten ein Objekt, das fertig aussieht.'],
                ['sparkle', 'Der Blick fällt auf Ihre Arbeit', 'Auf sauberen Flächen ist das Ergebnis Ihrer Gewerke gut zu sehen und zu prüfen.'],
                ['clock', 'Entlastung in der heißen Phase', 'Ihr Team kümmert sich um Restarbeiten, wir um die Reinigung.'],
                ['layers', 'Ein Partner ab Rohbau', 'Baureinigung während der Bauzeit und Endreinigung am Schluss kommen aus einer Hand.'],
            ],
        },
        steps: {
            h2: 'In vier Schritten zur *Übergabe*',
            items: [
                ['Übergabetermin mitteilen', 'Dazu Fläche, Anzahl der Einheiten oder Fenster und der Stand der Arbeiten.'],
                ['Objekt ansehen', 'Wir klären anhand von Fotos oder vor Ort, was zu reinigen ist.'],
                ['Kostenloses Angebot erhalten', 'Mit allen Bereichen, die wir vor der Abnahme reinigen.'],
                ['Endreinigung und Übergabe', 'Wir reinigen nach Abschluss der Gewerke, Sie übergeben an Bauherrn oder Mieter.'],
            ],
        },
    },

    gebaeudereinigung: {
        h1: '*Gebäudereinigung* in München aus einer Hand',
        lead: 'Als Reinigungsfirma in München betreuen wir Bürogebäude, Geschäftshäuser, Wohnanlagen und Gewerbeimmobilien: von der täglichen Reinigung bis zur Sonderreinigung nach einem Umbau.',
        problem: {
            h2: 'Das *Problem*: ein Gebäude, zu viele Firmen',
            intro: 'Büros, Treppenhaus, Foyer, Umbau im zweiten Stock: Wer ein Gebäude betreut, hat schnell mehrere Reinigungsfirmen und noch mehr Absprachen.',
            points: [
                ['Für jeden Bereich ein anderer Vertrag', 'Eine Firma macht die Büros, eine das Treppenhaus, und für den Keller ist niemand zuständig.'],
                ['Sonderfälle werden zum Projekt', 'Nach Umbau oder Veranstaltung muss schnell gereinigt werden, doch im Vertrag steht davon nichts.'],
                ['Lange Wege bei kleinen Anliegen', 'Bis eine Änderung bei der Person ankommt, die reinigt, ist der Anlass längst vorbei.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: eine Reinigungsfirma fürs ganze Haus',
            text: 'GoganBau übernimmt die laufende Reinigung und die besonderen Einsätze. Sie haben einen Plan für das gesamte Objekt und einen Menschen, der ihn kennt.',
            points: [
                ['Alle Flächen in einem Plan', 'Büros, Eingänge, Treppen und Sozialräume sind abgestimmt – mit unterschiedlichen Intervallen, wo es sinnvoll ist.'],
                ['Sonderreinigung nach Bedarf', 'Grundreinigung, Einsatz nach Handwerkern oder vor einem Mieterwechsel stimmen wir zusätzlich mit Ihnen ab.'],
                ['Direkt beim Inhaber', 'GoganBau wird vom Inhaber geführt. Entscheidungen fallen schnell und ohne Umwege.'],
            ],
        },
        details: {
            h2: 'Unsere Leistungen in der *Gebäudereinigung*',
            intro: 'Gewerbliche Gebäudereinigung bedeutet für uns, das ganze Objekt im Blick zu haben. Sie können alle Leistungen zusammen oder einzeln beauftragen.',
            blocks: [
                ['Unterhaltsreinigung und Büroreinigung', '[Unterhaltsreinigung](unterhaltsreinigung) und [Büroreinigung](bueroreinigung) von Verwaltungsflächen, Sanitäranlagen und Sozialräumen bilden die Basis. Den Rhythmus legen wir für jeden Bereich einzeln fest.'],
                ['Foyer, Aufzug und Treppenhaus', 'Gemeinschaftlich genutzte Flächen werden stark beansprucht. Wir reinigen Eingänge, Flure und Aufzüge so oft, wie es die Besucherzahl verlangt, und übernehmen die [Treppenhausreinigung](treppenhausreinigung).'],
                ['Grund- und Sonderreinigung', 'Für stark verschmutzte Böden planen wir eine [Grundreinigung](grundreinigung), für leer stehende Einheiten oder die Zeit nach einer Veranstaltung einmalige Einsätze außerhalb des normalen Plans.'],
                ['Reinigung nach Umbau und Sanierung', 'Wird im Gebäude gebaut, übernehmen wir auch [Baureinigung](baureinigung) und [Bauendreinigung](bauendreinigung). Sitzt eine Arztpraxis im Haus, gehört die [Praxisreinigung](praxisreinigung) dazu. Gerade bei laufendem Betrieb hilft es, wenn beides gemeinsam geplant wird.'],
            ],
        },
        benefits: {
            h2: 'Ihre *Vorteile* als Eigentümer oder Verwaltung',
            items: [
                ['layers', 'Weniger Dienstleister', 'Ein Angebot, ein Ablauf und ein Kontakt für das gesamte Gebäude.'],
                ['building', 'Beitrag zum Werterhalt', 'Regelmäßige Objektreinigung schützt Oberflächen und hält die Immobilie ansehnlich.'],
                ['calendar', 'Anpassbar an die Belegung', 'Neue Mieter, leere Etage, mehr Besucher: Der Reinigungsplan wächst oder schrumpft mit.'],
                ['clock', 'Erreichbar, wenn etwas ist', 'Für Anfragen und Abstimmungen sind wir rund um die Uhr da.'],
            ],
        },
        steps: {
            h2: 'So übernehmen wir Ihre *Gebäudereinigung*',
            items: [
                ['Gebäude vorstellen', 'Art der Nutzung, Flächen und bisherige Reinigung in wenigen Sätzen.'],
                ['Bereiche durchgehen', 'Wir klären je Bereich Aufgaben und Häufigkeit, bei Bedarf mit Besichtigung.'],
                ['Kostenloses Angebot erhalten', 'Gegliedert nach Bereichen, damit Sie gut vergleichen können.'],
                ['Übernahme zum Stichtag', 'Wir starten am vereinbarten Tag und stimmen den Plan mit Ihnen laufend ab.'],
            ],
        },
    },

    praxisreinigung: {
        h1: '*Praxisreinigung* in München für Arzt und Therapie',
        lead: 'Wir reinigen Arzt-, Zahnarzt- und Therapiepraxen in München und im Umkreis von 50 km – gründlich, nach Ihren Vorgaben und außerhalb der Sprechzeiten.',
        problem: {
            h2: 'Das *Problem*: Patienten sehen jeden Fleck',
            intro: 'Im Wartezimmer haben Menschen Zeit, sich umzusehen. Mängel bei der Sauberkeit fallen in einer Praxis stärker auf als irgendwo sonst.',
            points: [
                ['Reinigung wie im Büro', 'Wer eine Praxis wie ein normales Büro behandelt, übersieht Liegen, Armlehnen, Theken und Griffe.'],
                ['Das Praxisteam putzt mit', 'Nach einem vollen Tag räumen und wischen die Mitarbeiterinnen und Mitarbeiter selbst, statt Feierabend zu machen.'],
                ['Vorgaben gehen unter', 'Jeder Raum hat eigene Regeln. Werden sie nicht besprochen, reinigt jeder nach Gefühl.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Reinigung nach Ihren Vorgaben',
            text: 'Vor dem ersten Termin gehen wir mit Ihnen durch, was in welchem Raum zu beachten ist. Grundlage sind Ihre Vorgaben, zum Beispiel aus Ihrem Hygieneplan.',
            points: [
                ['Blick für die Praxis', 'Kontaktflächen wie Türklinken, Handläufe, Lichtschalter und Armlehnen reinigen wir besonders gründlich.'],
                ['Ihr Team kann nach Hause gehen', 'Wir kommen nach Praxisschluss, sodass am nächsten Morgen alles bereit ist.'],
                ['Absprachen je Raum', 'Behandlungszimmer, Empfang, WC und Personalraum bekommen im Plan jeweils eigene Aufgaben.'],
            ],
        },
        details: {
            h2: 'Leistungen unserer *Praxisreinigung*',
            intro: 'Wir betreuen Hausarzt- und Facharztpraxen, Zahnärzte, Gemeinschaftspraxen sowie Physio- und Psychotherapie. Umfang und Reinigungstage richten sich nach Ihrem Praxisbetrieb.',
            blocks: [
                ['Empfang und Wartezimmer', 'Theke, Stühle, Tische, Garderobe und Boden: Hier beginnt der Besuch und hier entsteht der erste Eindruck. Wir reinigen diese Bereiche an jedem vereinbarten Termin.'],
                ['Behandlungs- und Sprechzimmer', 'Wir reinigen Liegen, Stühle, Ablagen, Waschbecken und Böden. Welche Geräte und Flächen Ihr Team selbst übernimmt, halten wir vorher eindeutig fest.'],
                ['Patienten-WC und Personalräume', 'Sanitärräume reinigen wir gründlich, bei hartnäckigem Kalk hilft eine [Grundreinigung](grundreinigung). Seife und Papierhandtücher füllen wir nach Absprache auf, damit morgens nichts fehlt.'],
                ['Reinigung nach Praxisschluss', 'Abends oder an sprechstundenfreien Nachmittagen stören wir weder Patienten noch Abläufe. Für Verwaltungsräume ohne Patienten genügt oft eine normale [Büroreinigung](bueroreinigung).'],
            ],
        },
        benefits: {
            h2: '*Vorteile* für Praxis und Patienten',
            items: [
                ['sparkle', 'Vertrauen ab dem Eingang', 'Saubere Räume geben Patienten vor dem ersten Gespräch ein gutes Gefühl.'],
                ['clock', 'Mehr Zeit für Patienten', 'Ihr Praxisteam konzentriert sich auf Empfang und Behandlung.'],
                ['calendar', 'Passend zu Ihren Sprechzeiten', 'Ändern sich Öffnungszeiten oder Urlaubswochen, stimmen wir die Termine neu ab.'],
                ['user', 'Diskret und direkt', 'Ein fester Ansprechpartner kennt die Absprachen zu Ihrer Praxis.'],
            ],
        },
        steps: {
            h2: 'So beginnt Ihre *Praxisreinigung*',
            items: [
                ['Praxis beschreiben', 'Fachrichtung, Anzahl der Räume, Sprechzeiten und gewünschte Reinigungstage.'],
                ['Vorgaben besprechen', 'Wir gehen Räume, Hygieneplan und Zuständigkeiten gemeinsam durch.'],
                ['Kostenloses Angebot erhalten', 'Mit einer Übersicht, was in welchem Raum gereinigt wird.'],
                ['Start nach Praxisschluss', 'Wir beginnen zum vereinbarten Termin und bleiben für Rückfragen erreichbar.'],
            ],
        },
    },

    abbruch: {
        h1: '*Abbrucharbeiten* in München und ganz Bayern',
        lead: 'Innenabbruch und Teilabbruch von Hand und mit handgeführten Geräten. Wir brechen Innenwände, Bäder und Einbauten ab – präzise, kontrolliert und passend für Arbeiten im Bestand.',
        problem: {
            h2: 'Das *Problem*: Der Umbau beginnt mit Verzögerung',
            intro: 'Der Abbruch ist das erste Gewerk. Läuft er nicht, verschiebt sich alles, was danach kommt. Gerade im Bestand reicht es nicht, einfach draufloszuschlagen.',
            points: [
                ['Keine Kapazität zum Starttermin', 'Die eigenen Leute sind auf anderen Baustellen gebunden, und die Folgegewerke sind schon bestellt.'],
                ['Schäden an dem, was bleiben soll', 'Wer im Bestand zu grob arbeitet, beschädigt angrenzende Wände, Leitungen oder Böden.'],
                ['Schutt blockiert die Fläche', 'Bleibt das Abbruchmaterial liegen, kommt der nächste Handwerker weder rein noch voran.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: kontrollierter Abbruch von Hand',
            text: 'Unser Schwerpunkt sind Abbrucharbeiten im Gebäudeinneren. Vor Beginn klären wir mit der Bauleitung, was weg kann, was bleibt und in welcher Reihenfolge wir arbeiten.',
            points: [
                ['Verstärkung für Ihr Projekt', 'Als Subunternehmer übernehmen wir einzelne Abschnitte oder springen ein, wenn der Zeitplan eng wird.'],
                ['Präzise statt grob', 'Handgeführte Abbruchhämmer erlauben saubere Kanten und schonen angrenzende Bauteile.'],
                ['Beräumte Flächen', 'Wir sortieren und entsorgen den Bauschutt und beräumen die Räume, damit es direkt weitergeht.'],
            ],
        },
        details: {
            h2: 'Unsere Leistungen bei *Abbrucharbeiten*',
            intro: 'Als Abbruchfirma arbeiten wir in Wohnungen, Büros, Läden und Gewerbeflächen. Schwere Maschinen setzen wir nicht ein, unser Feld ist der Abbruch im Inneren.',
            blocks: [
                ['Innenabbruch von Wänden und Mauerwerk', 'Wir brechen nichttragende Innenwände, Mauerwerk, Trockenbau und Vorwände ab, zum Beispiel um Grundrisse zu öffnen. Für runde Öffnungen in Beton gibt es [Kernbohrungen](kernbohrungen).'],
                ['Teilabbruch einzelner Bereiche', 'Nicht immer ist eine komplette [Entkernung](entkernung) nötig. Beim Teilabbruch entfernen wir nur die vereinbarten Räume oder Bauteile und trennen sie sauber vom Bestand.'],
                ['Abbruch von Bad und Küche', 'Fliesen, Vorwände, Sanitärobjekte und Einbauten bauen wir ab, sodass Installateur und Fliesenleger auf einer freien Fläche beginnen.'],
                ['Abbrucharbeiten als Subunternehmer', '[Bauunternehmen und Generalunternehmer](bauunternehmen) in München, Augsburg, Ingolstadt, Regensburg und ganz Bayern setzen uns für Bauabschnitte oder als zusätzliche Kapazität ein.'],
            ],
        },
        benefits: {
            h2: 'Ihre *Vorteile* mit GoganBau',
            items: [
                ['ruler', 'Schonend für den Bestand', 'Manuelles Arbeiten hält Erschütterungen und Schäden an bleibenden Bauteilen gering.'],
                ['building', 'Geeignet für enge Räume', 'Altbau, obere Etage, schmales Treppenhaus: Handgeführte Geräte kommen überall hin.'],
                ['calendar', 'Abgestimmt auf Folgegewerke', 'Reihenfolge und Termine richten sich nach Ihrem Bauzeitenplan.'],
                ['layers', 'Abbruch und Reinigung zusammen', 'In München und bis 50 km Umkreis übernehmen wir anschließend auch die Baureinigung.'],
            ],
        },
        steps: {
            h2: 'So laufen *Abbrucharbeiten* mit uns ab',
            items: [
                ['Projekt schildern', 'Ort, Bauteile und Zeitraum, gern mit Fotos oder Grundriss per WhatsApp.'],
                ['Umfang prüfen', 'Wir klären Material, Zugang und Grenzen des Abbruchs, bei Bedarf vor Ort.'],
                ['Kostenloses Angebot erhalten', 'Mit genauer Beschreibung, was abgebrochen wird und was stehen bleibt.'],
                ['Abbruch und Übergabe', 'Wir arbeiten in der vereinbarten Reihenfolge und übergeben die beräumte Fläche.'],
            ],
        },
    },

    entkernung: {
        h1: '*Entkernung* in München bis auf den Rohbau',
        lead: 'Wir entkernen Wohnungen, Büros und Gewerbeimmobilien in München und ganz Bayern. Trennwände, Decken, Böden und Bäder kommen raus, der Rohbau bleibt für Ihre Sanierung bereit.',
        problem: {
            h2: 'Das *Problem*: Im Bestand steckt mehr als geplant',
            intro: 'Eine Kernsanierung steht und fällt mit der Vorbereitung. Hinter Verkleidungen und unter alten Belägen warten oft Überraschungen.',
            points: [
                ['Schicht unter Schicht', 'Unter dem Teppich liegt PVC, darunter Parkett. Wer nur die Oberfläche kalkuliert, steht bald still.'],
                ['Gemischter Abfall', 'Landet alles auf einem Haufen, muss später mühsam sortiert werden.'],
                ['Viele Gewerke, kein Ablauf', 'Einer baut Decken aus, einer Böden, einer Bäder, und jeder wartet auf den anderen.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Entkernung aus einer Hand',
            text: 'Als Entkernungsfirma übernehmen wir den kompletten Innenausbau in einem Zug. Wir arbeiten uns von oben nach unten vor und halten die Bauleitung über den Stand auf dem Laufenden.',
            points: [
                ['Vorher genau hinsehen', 'Wir klären Aufbau und Beläge anhand von Plänen, Fotos oder vor Ort. Zeigt sich unterwegs etwas Neues, besprechen wir es sofort.'],
                ['Material sauber getrennt', 'Holz, Metall, Gips und Bauschutt trennen wir schon beim Ausbau und kümmern uns um die Entsorgung.'],
                ['Ein Team für alles', 'Decken, Wände, Böden und Sanitär baut dieselbe Firma aus. Das spart Absprachen und Wartezeit.'],
            ],
        },
        details: {
            h2: 'Leistungen bei der *Entkernung*',
            intro: 'Bei der Entkernung werden alle nichttragenden Bauteile und Einbauten entfernt. Übrig bleibt die tragende Struktur als Grundlage für Sanierung, Umbau oder neuen Innenausbau.',
            blocks: [
                ['Trennwände, Trockenbau und Decken', 'Wir bauen leichte Trennwände, abgehängte Decken und Verkleidungen zurück, damit der Zustand des Rohbaus sichtbar wird. Massive Innenwände gehören zu unseren [Abbrucharbeiten](abbruch).'],
                ['Bodenbeläge, Fliesen und Estrich', 'Teppich, Parkett, Laminat und PVC entfernen wir samt Unterlagen. Fliesen schlagen wir ab, Estrich bauen wir mit handgeführten Geräten aus.'],
                ['Bäder, Küchen und Einbauten', 'Sanitärobjekte, Küchenzeilen, Einbauschränke, Türen und Zargen demontieren wir und bereiten die Räume für neue Installationen vor. In München folgt auf Wunsch die [Baureinigung](baureinigung).'],
                ['Entkernung von Wohnung, Etage oder Gebäude', 'Ob Altbauwohnung, Büroetage oder Gewerbeimmobilie: Wir passen das Vorgehen an Größe und Zugang an. Soll nur ein Mieterausbau weichen, ist [selektiver Rückbau](rueckbau) die passende Lösung.'],
            ],
        },
        benefits: {
            h2: 'Warum sich eine *saubere Entkernung* lohnt',
            items: [
                ['ruler', 'Klare Planungsgrundlage', 'Ist der Rohbau frei, lassen sich Leitungen, Wände und Grundriss verlässlich planen.'],
                ['clock', 'Schneller Start der Sanierung', 'Beräumte Flächen können die Folgegewerke ohne Vorarbeiten übernehmen.'],
                ['layers', 'Auf Wunsch bis zur Bauendreinigung', 'In München und Umgebung begleiten wir Ihr Projekt vom Ausbau bis zur Abnahme.'],
                ['user', 'Direkter Kontakt zur Baustelle', 'Ihr Ansprechpartner kennt den Stand und ist rund um die Uhr erreichbar.'],
            ],
        },
        steps: {
            h2: 'In vier Schritten zum *Rohbau*',
            items: [
                ['Objekt vorstellen', 'Ort, Fläche, vorhandener Ausbau und geplanter Beginn der Sanierung.'],
                ['Ausbau festlegen', 'Wir gehen durch, welche Bauteile entfernt werden und was erhalten bleibt.'],
                ['Kostenloses Angebot erhalten', 'Aufgeschlüsselt nach Wänden, Decken, Böden und Einbauten.'],
                ['Entkernen und übergeben', 'Wir arbeiten Raum für Raum und übergeben die Fläche beräumt an Ihre Bauleitung.'],
            ],
        },
    },

    rueckbau: {
        h1: 'Selektiver *Rückbau* in München und Bayern',
        lead: 'Wir bauen Mieterausbauten, Ladenflächen und Gebäudeteile Schritt für Schritt zurück und trennen die Materialien. So sind Büro- und Gewerbeflächen rechtzeitig bereit für Umbau oder Rückgabe.',
        problem: {
            h2: 'Das *Problem*: Rückbau unter Zeitdruck',
            intro: 'Der Mietvertrag endet, der nächste Nutzer wartet oder der Umbau läuft schon. Beim Rückbau gibt es selten Spielraum, und Fehler werden teuer.',
            points: [
                ['Der Übergabetermin steht fest', 'Wird die Fläche nicht rechtzeitig frei, drohen Diskussionen mit Vermieter oder Nachmieter.'],
                ['Unklar, was zurückgebaut werden muss', 'Im Vertrag steht „ursprünglicher Zustand“, doch was das für Wände, Böden und Decken heißt, ist offen.'],
                ['Nebenan läuft der Betrieb weiter', 'Nachbarmieter oder andere Gewerke dürfen nicht gestört werden, die Wege sind eng.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Rückbau in klarer Reihenfolge',
            text: 'Wir teilen den Rückbau in Abschnitte und stimmen jeden Schritt mit Bauleitung oder Verwaltung ab. So bleibt sichtbar, was erledigt ist und was noch kommt.',
            points: [
                ['Planung vom Termin aus', 'Wir rechnen vom Übergabetag zurück und legen fest, wann welcher Bereich fertig sein muss.'],
                ['Umfang Punkt für Punkt', 'Vor dem Start halten wir fest, welche Bauteile entfernt werden und welcher Zustand vereinbart ist.'],
                ['Abschnitt für Abschnitt', 'Wir arbeiten mit handgeführten Geräten und halten Laufwege frei, auch wenn Büro oder Laden geöffnet bleibt.'],
            ],
        },
        details: {
            h2: 'Leistungen unseres *Rückbaus*',
            intro: 'Rückbau bedeutet, Bauteile geordnet auszubauen, statt sie wie beim [Abbruch](abbruch) einfach zu entfernen. Das hilft bei der Trennung der Materialien und schont die Bereiche, die bleiben.',
            blocks: [
                ['Rückbau von Mieterausbauten', 'Trennwände, Glaswände, Teeküchen, Podeste und Beläge bauen wir zurück, bis die Fläche dem vereinbarten Zustand entspricht. Das betrifft vor allem Büros vor dem Auszug.'],
                ['Rückbau von Ladenflächen', 'Vor dem Mieterwechsel im Einzelhandel entfernen wir Einbauten, Verkleidungen und Trockenbau. In München übergeben wir die Fläche nach einer [Grundreinigung](grundreinigung) auch gereinigt.'],
                ['Selektiver Rückbau nach Material', 'Holz, Metall, Gips und Bauschutt trennen wir direkt beim Ausbau. Sortenreines Material erleichtert die Verwertung, und die Entsorgung übernehmen wir.'],
                ['Rückbau als Vorbereitung für den Umbau', 'Wird nur ein Teil des Gebäudes verändert, bauen wir genau diesen Abschnitt zurück, damit die nächsten Gewerke anschließen. Muss der ganze Innenausbau raus, hilft eine [Entkernung](entkernung).'],
            ],
        },
        benefits: {
            h2: 'Ihre *Vorteile* beim selektiven Rückbau',
            items: [
                ['key', 'Geordnete Flächenrückgabe', 'Sie übergeben an Vermieter oder Bauherrn eine beräumte Fläche im vereinbarten Zustand.'],
                ['ruler', 'Überblick in jedem Abschnitt', 'Durch die feste Reihenfolge erkennen Sie früh, ob der Zeitplan passt.'],
                ['building', 'Rücksicht auf den Bestand', 'Bleibende Wände, Böden und Nachbarflächen werden beim Ausbau geschont.'],
                ['user', 'Ein Kontakt für alle Beteiligten', 'Mieter, Verwaltung und Bauleitung stimmen sich mit demselben Ansprechpartner ab.'],
            ],
        },
        steps: {
            h2: 'Ihr *Rückbau* in vier Schritten',
            items: [
                ['Fläche und Termin nennen', 'Adresse, Größe, Art des Ausbaus und Datum der Übergabe.'],
                ['Soll-Zustand klären', 'Wir gehen mit Ihnen durch, was der Mietvertrag oder die Planung verlangt.'],
                ['Kostenloses Angebot erhalten', 'Mit Abschnitten und einer klaren Liste der Bauteile.'],
                ['Rückbau und Freigabe', 'Wir arbeiten die Abschnitte ab und übergeben die beräumte Fläche.'],
            ],
        },
    },

    kernbohrungen: {
        h1: '*Kernbohrungen* in München und ganz Bayern',
        lead: 'Runde, saubere Öffnungen in Beton und Stahlbeton: Wir bohren Durchführungen für Lüftung, Klima, Sanitär, Heizung und Elektro in Wände, Decken und Böden.',
        problem: {
            h2: 'Das *Problem*: Ohne Loch geht nichts weiter',
            intro: 'Eine fehlende Öffnung klingt nach einer Kleinigkeit. Auf der Baustelle kann sie Lüftungsbauer, Installateur und Elektriker zugleich aufhalten.',
            points: [
                ['Der Bohrhammer reicht nicht', 'In Stahlbeton stößt normales Werkzeug an Grenzen: ausgefranste Ränder, Risse und viel Nacharbeit.'],
                ['Position und Durchmesser passen nicht', 'Ist die Bohrung versetzt oder zu klein, muss neu gebohrt oder die Leitung umgeplant werden.'],
                ['Wegen weniger Löcher kommt niemand', 'Für eine Handvoll Bohrungen finden viele Betriebe kaum jemanden, der sich in den Ablauf einfügt.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Diamantbohrung nach Maß',
            text: 'Mit Diamantbohrkronen und Wasserkühlung schneiden wir die Öffnung aus dem Beton, statt sie herauszuschlagen. Das ergibt glatte Ränder und schont das umliegende Bauteil.',
            points: [
                ['Das richtige Verfahren', 'Die Bohrkrone durchtrennt Beton und Bewehrung gleichmäßig, ganz ohne Schlagwerk.'],
                ['Erst abstimmen, dann bohren', 'Position, Durchmesser und Tiefe übernehmen wir aus Ihrer Planung und klären offene Punkte vor dem Ansetzen.'],
                ['Einzelne Bohrung oder ganze Serie', 'Wir bohren eine einzelne Durchführung ebenso wie alle Öffnungen eines Bauabschnitts.'],
            ],
        },
        details: {
            h2: 'Leistungen rund um *Kernbohrungen*',
            intro: 'Als Kernbohrfirma arbeiten wir für Haustechnik-Firmen, [Bauunternehmen und Generalunternehmer](bauunternehmen), im Neubau ebenso wie beim Umbau im Bestand.',
            blocks: [
                ['Kernbohrung für Lüftung und Klimaanlage', 'Zu- und Abluft, Dunstabzug, Klimaleitungen: Wir bohren die Wandöffnung im benötigten Durchmesser, damit Rohr und Dämmung sauber durchpassen.'],
                ['Durchführungen für Sanitär und Heizung', 'Für Abwasser-, Wasser- und Heizungsrohre bohren wir durch Wände und Geschossdecken, auch mehrere Öffnungen übereinander für einen Strang. Das alte Bad entfernen wir vorher bei der [Entkernung](entkernung).'],
                ['Bohrungen für Elektro und Hausanschluss', 'Kabelwege, Leerrohre und Anschlüsse für Strom, Wasser oder Glasfaser benötigen exakte Durchgänge in Außenwand oder Bodenplatte.'],
                ['Bohren in Beton und Stahlbeton', 'Ob Betonwand, Stahlbetondecke oder Bodenplatte: Entscheidend sind Stärke, Bewehrung und Zugang. Soll statt einer Öffnung eine ganze Innenwand weg, übernehmen wir den [Innenabbruch](abbruch).'],
            ],
        },
        benefits: {
            h2: '*Vorteile* der Kernbohrung',
            items: [
                ['ruler', 'Maßhaltige Öffnungen', 'Glatte Wandungen und runde Löcher erleichtern Einbau und Abdichtung.'],
                ['building', 'Wenig Erschütterung', 'Das Verfahren arbeitet ohne Schläge und eignet sich deshalb gut für Bestandsgebäude.'],
                ['clock', 'Kaum Nacharbeit', 'Saubere Ränder müssen nicht aufwendig beigeputzt werden.'],
                ['helmet', 'Eingebunden in den Bauablauf', 'Wir stimmen den Termin mit Bauleitung und Haustechnik ab.'],
            ],
        },
        steps: {
            h2: 'Von der Anfrage zur *Bohrung*',
            items: [
                ['Maße durchgeben', 'Durchmesser, Bohrtiefe, Material und Anzahl der Bohrungen, gern mit Foto oder Plan.'],
                ['Situation klären', 'Wir fragen nach Zugang, Wasser- und Stromanschluss und markierten Positionen.'],
                ['Kostenloses Angebot erhalten', 'Für Einzelbohrungen oder das gesamte Projekt.'],
                ['Bohren zum Termin', 'Wir bohren an den freigegebenen Stellen, danach kann die Installation beginnen.'],
            ],
        },
    },

    tektalan: {
        h1: '*Tektalan-Montage* in München',
        lead: 'Wir montieren Tektalan-Dämmplatten an Decken und Wänden in Tiefgaragen, Kellern und Gewerbeflächen – als Subunternehmer, abgestimmt mit Ihrer Bauleitung.',
        problem: {
            h2: 'Das *Problem*: Dämmung über Kopf kostet Kapazität',
            intro: 'Große Deckenflächen in Tiefgaragen und Kellern sind körperlich fordernd und zeitintensiv. Im Bauablauf werden sie oft unterschätzt.',
            points: [
                ['Das eigene Team fehlt woanders', 'Während Ihre Leute Platten über Kopf montieren, bleiben andere Arbeiten liegen.'],
                ['Viele Durchdringungen', 'Rohre, Kabeltrassen und Leuchten verlangen Zuschnitte. Ungenaue Anschlüsse fallen an der Decke sofort auf.'],
                ['Enge Zeitfenster', 'Installationen, Markierungen und Nutzung der Fläche müssen rund um die Montage geplant werden.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: Montage als eigener Bauabschnitt',
            text: 'Wir übernehmen die Plattenmontage als abgegrenztes Paket. Ihre Bauleitung stimmt Flächen und Termine einmal mit uns ab, danach arbeiten wir selbstständig.',
            points: [
                ['Zusätzliche Hände auf der Baustelle', 'Als Subunternehmer entlasten wir Ihr Stammpersonal bei großen Flächen.'],
                ['Sauberer Zuschnitt', 'Wir passen die Platten an Rohre, Stützen, Kanten und Aussparungen an.'],
                ['Abschnittsweise Montage', 'Wir arbeiten Feld für Feld, damit andere Gewerke und Zufahrten eingeplant werden können.'],
            ],
        },
        details: {
            h2: 'Leistungen der *Tektalan-Montage*',
            intro: 'Tektalan-Platten verbinden Dämmung mit einer widerstandsfähigen Oberfläche. Sie werden für Wärme-, Brand- und Schallschutz vor allem dort eingesetzt, wo Decken sichtbar bleiben.',
            blocks: [
                ['Deckendämmung in der Tiefgarage', 'Über Tiefgaragen liegen oft beheizte Räume. Wir montieren die Platten an der Unterseite der Betondecke und arbeiten um Stützen und Leitungen herum.'],
                ['Dämmung von Kellerdecken', 'In Kellern von Wohn- und Gewerbebauten befestigen wir Dämmplatten unter der Decke. Fehlt noch ein Durchgang für Rohre, setzen wir vorab eine [Kernbohrung](kernbohrungen).'],
                ['Wandmontage in Gewerbeflächen', 'Auch an Wänden in Technik-, Lager- und Nebenräumen montieren wir Tektalan-Platten nach den Vorgaben Ihrer Planung, meist [als Subunternehmer](bauunternehmen).'],
            ],
        },
        benefits: {
            h2: '*Vorteile* für Ihre Baustelle',
            items: [
                ['calendar', 'Planbarer Bauabschnitt', 'Die Montage läuft als eigenes Paket mit abgestimmten Terminen.'],
                ['helmet', 'Entlastung für Ihr Team', 'Die anstrengende Arbeit über Kopf geben Sie ab.'],
                ['ruler', 'Ordentliches Deckenbild', 'Gerade Fugen und passende Zuschnitte zählen, weil die Platten sichtbar bleiben.'],
                ['user', 'Abstimmung auf kurzem Weg', 'Ihre Bauleitung erreicht uns direkt und rund um die Uhr.'],
            ],
        },
        steps: {
            h2: 'So läuft die *Montage* ab',
            items: [
                ['Fläche und Platte nennen', 'Quadratmeter, Plattentyp und Stärke sowie Ort und Zeitraum.'],
                ['Baustelle abstimmen', 'Wir klären Deckenhöhe, Untergrund, Leitungen und Materiallagerung.'],
                ['Kostenloses Angebot erhalten', 'Auf Basis Ihrer Pläne oder Fotos.'],
                ['Montage nach Abschnitten', 'Wir montieren in der vereinbarten Reihenfolge und übergeben Feld für Feld.'],
            ],
        },
    },

    logistik: {
        h1: '*Baustellenlogistik* in München',
        lead: 'Das richtige Material zur richtigen Zeit am richtigen Ort: Wir koordinieren Bedarf, Anlieferung, Lagerflächen und Einsatzzeiten, damit Ihre Gewerke arbeiten können.',
        problem: {
            h2: 'Das *Problem*: Warten auf Material und Platz',
            intro: 'In der Stadt sind Baustellen eng und Zufahrten knapp. Fehlt die Koordination, stehen Handwerker bereit und können trotzdem nicht anfangen.',
            points: [
                ['Lieferungen kommen gleichzeitig', 'Zwei Lkw stehen vor der Einfahrt, auf der Baustelle ist niemand zum Annehmen eingeteilt.'],
                ['Material liegt im Weg', 'Was zu früh kommt, wird mehrfach umgeräumt und blockiert die Arbeitsflächen.'],
                ['Die Bauleitung macht alles nebenbei', 'Telefonate mit Lieferanten fressen die Zeit, die für Qualität und Termine gebraucht wird.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: eine Stelle, die koordiniert',
            text: 'Wir bringen Materialbedarf, Anlieferung und Einsatzzeiten in einen gemeinsamen Ablauf. Die Bauleitung bekommt einen Überblick statt vieler Einzelanrufe.',
            points: [
                ['Abgestimmte Anlieferfenster', 'Jede Lieferung bekommt ein Zeitfenster, das zu Zufahrt und Personal passt.'],
                ['Lagerflächen mit System', 'Wir legen fest, was wo und wie lange lagert, damit Wege und Räume frei bleiben.'],
                ['Entlastung der Bauleitung', 'Rückfragen zu Lieferungen und Einsatzzeiten laufen über uns.'],
            ],
        },
        details: {
            h2: 'Leistungen der *Baustellenlogistik*',
            intro: 'Unser Schwerpunkt ist die Organisation auf der Baustelle. Wir arbeiten für [Bauunternehmen](bauunternehmen), die bei der Koordination Unterstützung brauchen.',
            blocks: [
                ['Materialbedarf planen', 'Aus dem Bauzeitenplan leiten wir ab, welches Gewerk wann welches Material benötigt. So werden Bestellungen rechtzeitig ausgelöst.'],
                ['Anlieferung und Lagerung koordinieren', 'Wir stimmen Termine mit Lieferanten ab, planen Abladestellen und weisen Lagerflächen auf der Baustelle zu.'],
                ['Einsatzzeiten der Gewerke abstimmen', 'Wer arbeitet wann in welchem Bereich? Wir gleichen die Zeiten ab, damit sich Teams nicht gegenseitig blockieren. Auch [Rückbau](rueckbau) und [Baureinigung](baureinigung) planen wir so ein.'],
            ],
        },
        benefits: {
            h2: 'Was gute *Koordination* bringt',
            items: [
                ['clock', 'Weniger Wartezeiten', 'Material ist da, wenn es gebraucht wird, und die Gewerke bleiben im Fluss.'],
                ['building', 'Mehr Platz auf engen Baustellen', 'Geplante Lagerflächen schaffen freie Wege, gerade in der Innenstadt.'],
                ['user', 'Ein Kontakt für Rückfragen', 'Lieferanten und Gewerke wissen, an wen sie sich wenden.'],
                ['layers', 'Kombinierbar', 'Auf Wunsch übernehmen wir auch Rückbau und Baureinigung auf derselben Baustelle.'],
            ],
        },
        steps: {
            h2: 'So steigen wir in Ihr *Projekt* ein',
            items: [
                ['Projekt vorstellen', 'Standort, Bauphase, beteiligte Gewerke und aktuelle Engpässe.'],
                ['Aufgaben abgrenzen', 'Wir klären, was wir koordinieren und was bei Ihrer Bauleitung bleibt.'],
                ['Kostenloses Angebot erhalten', 'Passend zu Dauer und Umfang der Unterstützung.'],
                ['Koordination beginnt', 'Wir stimmen uns mit Lieferanten und Gewerken ab und halten Sie auf dem Laufenden.'],
            ],
        },
    },

    // "Für Bauunternehmen": the sections that page adds to its own texts (gb.b2b in content.js).
    b2b: {
        problem: {
            h2: 'Das *Problem*: Aufträge da, Leute fehlen',
            intro: 'Volle Auftragsbücher nützen wenig, wenn für Abbruch, Entkernung oder Reinigung das Personal fehlt. Viele Bauunternehmen kennen diese Situationen.',
            points: [
                ['Das Stammpersonal ist verplant', 'Der nächste Bauabschnitt müsste beginnen, aber Ihr Team steckt noch auf einer anderen Baustelle.'],
                ['Für jede Leistung eine eigene Firma', 'Abbruch, Entkernung und Reinigung einzeln zu vergeben bedeutet drei Angebote, drei Termine und drei Ansprechpartner.'],
                ['Subunternehmer sind nicht erreichbar', 'Ändert sich abends der Ablauf für den nächsten Morgen, erreicht die Bauleitung niemanden mehr.'],
            ],
        },
        solution: {
            h2: 'Die *Lösung*: ein Subunternehmer für mehrere Gewerke',
            text: 'GoganBau ergänzt Ihr Team dort, wo Kapazität fehlt. Sie entscheiden, ob wir einen Abschnitt, eine Leistung oder die ganze Kette vom Rückbau bis zur Endreinigung übernehmen.',
            points: [
                ['Kapazität nach Bedarf', 'Für einzelne Bauabschnitte, als Verstärkung bei engem Zeitplan oder für wiederkehrende Aufträge.'],
                ['Rückbau und Reinigung kombiniert', 'In München und bis 50 km Umkreis bekommen Sie beides von uns, ohne Wartezeit zwischen zwei Firmen.'],
                ['Rund um die Uhr ansprechbar', 'Ihre Bauleitung hat einen festen Ansprechpartner, per Telefon oder WhatsApp.'],
            ],
        },
        benefits: {
            h2: 'Ihre *Vorteile* als Bauunternehmen',
            items: [
                ['calendar', 'Termine halten', 'Mit zusätzlicher Kapazität bleiben Folgegewerke im Plan.'],
                ['layers', 'Weniger Schnittstellen', 'Mehrere Leistungen, ein Vertragspartner und eine Abstimmung.'],
                ['ruler', 'Präzise im Bestand', 'Wir arbeiten manuell und mit handgeführten Geräten, auch auf engem Raum.'],
                ['user', 'Klare Zuständigkeiten', 'Umfang, Termine und Übergabe sind vor Beginn abgestimmt.'],
            ],
        },
        faq: [
            { q: 'Welche Arbeiten übernehmen Sie als Subunternehmer?', a: 'Innenabbruch, Teilabbruch, Entkernung, selektiven Rückbau und Kernbohrungen in ganz Bayern. In München und im Umkreis von bis zu 50 km kommen Baureinigung, Bauendreinigung und laufende Reinigung dazu, außerdem Tektalan-Montage und Baustellenlogistik.' },
            { q: 'Können wir Sie nur für einen Bauabschnitt beauftragen?', a: 'Ja. Viele Einsätze sind klar abgegrenzt, etwa die Entkernung einer Etage oder die Endreinigung einzelner Einheiten. Den Umfang legen wir vorab gemeinsam fest.' },
            { q: 'Welche Angaben brauchen Sie für ein Angebot?', a: 'Standort, Art und Umfang der Arbeiten sowie den gewünschten Zeitraum. Pläne, Leistungsverzeichnis oder Fotos helfen uns, schneller ein genaues Angebot zu erstellen.' },
            { q: 'Übernehmen Sie auch die Entsorgung?', a: 'Ja. Bei Abbruch, Entkernung und Rückbau trennen und entsorgen wir den Bauschutt. Im Angebot steht, welche Mengen und Materialien eingeplant sind.' },
            { q: 'Arbeiten Sie mit schwerem Gerät?', a: 'Nein. Wir arbeiten manuell und mit handgeführten Geräten. Das ist unsere Stärke bei Arbeiten im Gebäudeinneren, im Bestand und auf engem Raum.' },
        ],
    },
};
