/*
 * Town pages (/standorte/<key>/). Each text is written for that one town: Google treats copies with a
 * swapped town name as spam. Only state public facts about the town, never customers or jobs we did not have there.
 * Links inside block texts: [link text](service key) or [link text](bauunternehmen), as in landing.js.
 */
export default {
    graefelfing: {
        name: 'Gräfelfing',
        seoTitle: 'Gebäudereinigung Gräfelfing – Büro, Treppenhaus | GoganBau',
        description: 'Gebäudereinigung in Gräfelfing und Lochham: Büroreinigung, Treppenhausreinigung, Grundreinigung und Baureinigung, dazu Entkernung. Kostenloses Angebot.',
        h1: 'Gebäudereinigung in *Gräfelfing*',
        lead: 'Wir reinigen Büros, Treppenhäuser und Gewerbeflächen in Gräfelfing und im Ortsteil Lochham. Bei Umbau und Sanierung übernehmen wir auch Entkernung und Baureinigung.',
        h2: 'Unsere Leistungen in *Gräfelfing*',
        blocks: [
            ['Büros und Kanzleien im Würmtal', 'Gräfelfing liegt direkt am westlichen Stadtrand von München. Für kleinere Firmensitze passt eine [Büroreinigung](bueroreinigung) mit zwei oder drei festen Terminen pro Woche, auf Wunsch nach Feierabend.'],
            ['Wohnhäuser und kleine Wohnanlagen', 'Wo sich nur wenige Parteien ein Treppenhaus teilen, bleibt das Putzen oft an einer Person hängen. Mit unserer [Treppenhausreinigung](treppenhausreinigung) entfällt der Putzplan, auch bei kleinen Eigentümergemeinschaften.'],
            ['Sanierung älterer Häuser', 'Vor der Sanierung übernehmen wir die [Entkernung](entkernung) von Hand, vor dem Einzug die [Bauendreinigung](bauendreinigung). So haben Sie für beides denselben Ansprechpartner.'],
        ],
        faq: [
            { q: 'Reinigen Sie auch im Ortsteil Lochham?', a: 'Ja. Lochham gehört für uns genauso zum Einsatzgebiet wie der Ortskern von Gräfelfing und die Nachbargemeinden im Würmtal.' },
            { q: 'Lohnt sich die Anfrage für ein kleines Büro?', a: 'Ja. Wir übernehmen auch kleine Aufträge. Nennen Sie uns Fläche, Räume und gewünschte Tage, dann erhalten Sie ein kostenloses Angebot.' },
            { q: 'Übernehmen Sie nach der Entkernung auch die Entsorgung?', a: 'Ja. Wir trennen das Material beim Ausbau, entsorgen es und übergeben die Fläche beräumt.' },
        ],
    },
    planegg: {
        name: 'Planegg',
        seoTitle: 'Gebäudereinigung Planegg & Martinsried | GoganBau',
        description: 'Gebäudereinigung in Planegg und Martinsried: Reinigung von Büros, Praxen und Gewerbeflächen nach festem Plan, dazu Rückbau von Mieterausbauten.',
        h1: 'Gebäudereinigung in *Planegg* und Martinsried',
        lead: 'Vom Firmensitz in Martinsried bis zur Praxis im Ortskern: Wir reinigen Büros, Praxen und Gemeinschaftsflächen in Planegg nach einem festen Plan.',
        h2: 'Reinigung und Rückbau in *Planegg*',
        blocks: [
            ['Büroflächen in Martinsried', 'Martinsried ist als Standort für Forschung und Biotechnologie bekannt. Für Firmen vor Ort übernehmen wir die [Unterhaltsreinigung](unterhaltsreinigung) von Büros, Besprechungsräumen, Teeküchen und Fluren.'],
            ['Praxen im Ortskern', 'Für Arzt- und Therapiepraxen kommen wir nach der letzten Sprechstunde. Die [Praxisreinigung](praxisreinigung) richtet sich nach Ihren Vorgaben, zum Beispiel aus dem Hygieneplan.'],
            ['Mieterwechsel in Gewerbeflächen', 'Zieht ein Unternehmen um, muss die alte Fläche oft in den vereinbarten Zustand zurück. Den [Rückbau](rueckbau) von Trennwänden und Einbauten erledigen wir, auf Wunsch mit anschließender [Grundreinigung](grundreinigung).'],
        ],
        faq: [
            { q: 'Welche Räume reinigen Sie in Martinsried?', a: 'Büros, Besprechungsräume, Empfang, Teeküchen, Sanitärräume und Flure. Gibt es Bereiche mit besonderen Vorschriften, sprechen wir das vor dem Angebot mit Ihnen durch.' },
            { q: 'Können Sie abends oder früh morgens kommen?', a: 'Ja. Wir stimmen die Zeiten auf Ihren Betrieb ab, damit Besprechungen und Sprechstunden ungestört bleiben.' },
            { q: 'Bringen Sie alles Nötige mit?', a: 'Ja. Reinigungsmittel, Geräte und Maschinen bringen wir zu jedem Einsatz in Planegg mit.' },
        ],
    },
    pullach: {
        name: 'Pullach',
        seoTitle: 'Gebäudereinigung Pullach im Isartal | GoganBau',
        description: 'Gebäudereinigung in Pullach im Isartal und Höllriegelskreuth: Reinigung von Gewerbe, Büro und Wohnanlagen, Baureinigung und Innenabbruch.',
        h1: 'Gebäudereinigung in *Pullach* im Isartal',
        lead: 'Wir reinigen Gewerbeflächen, Büros und Wohnanlagen in Pullach und Höllriegelskreuth und unterstützen Bauunternehmen mit Baureinigung und Innenabbruch.',
        h2: 'Reinigung und Abbruch in *Pullach*',
        blocks: [
            ['Gewerbe in Höllriegelskreuth', 'Im Süden der Gemeinde liegt das Gewerbegebiet Höllriegelskreuth. Verwaltung, Eingänge, Sozialräume und Flure reinigen wir im Rahmen der [Gebäudereinigung](gebaeudereinigung), mit eigenem Rhythmus für jeden Bereich.'],
            ['Neubau und Sanierung', 'Auf Baustellen halten wir mit der [Baureinigung](baureinigung) Wege und Räume frei. Als [Subunternehmer](bauunternehmen) stimmen wir uns direkt mit Ihrer Bauleitung ab.'],
            ['Innenabbruch in Wohnlagen', 'Wo nebenan gewohnt wird, zählt Rücksicht. Wände, Bäder und Einbauten entfernen wir bei [Abbrucharbeiten](abbruch) mit handgeführten Geräten statt mit schweren Maschinen.'],
        ],
        faq: [
            { q: 'Gehört Höllriegelskreuth zum Einsatzgebiet?', a: 'Ja. Wir arbeiten in ganz Pullach, also auch in Höllriegelskreuth und Großhesselohe.' },
            { q: 'Arbeiten Sie in Pullach auch als Subunternehmer?', a: 'Ja. Bauunternehmen können uns für einzelne Bauabschnitte oder die gesamte Baureinigung beauftragen.' },
            { q: 'Bohren Sie auch ein einzelnes Loch für eine Klimaanlage?', a: 'Ja. Auch eine einzelne Kernbohrung in Beton oder Stahlbeton übernehmen wir. Durchmesser, Wandstärke und ein Foto genügen für den Anfang.' },
        ],
    },
};
