/*
 * GoganBau & Gebäudereinigung — all website content in one place.
 * Edit text here; every page is generated from this file (see site/pages.js).
 * The long texts of the service pages (problem, solution, details, benefits, steps) are in landing.js.
 *
 * SEO: titles (browser tab / Google result, best 50–60 characters) and descriptions
 * (grey text under the Google result, best 120–160 characters) carry the keywords from
 * the keyword list: Abbruch/Entkernung/Rückbau on the demolition pages,
 * Gebäudereinigung/Baustellenreinigung/Unterhaltsreinigung on the cleaning pages.
 */
export default {
    // Public address of the site, used for the sitemap, robots.txt and canonical links.
    siteUrl: 'https://goganbau.de',

    // The home page shows the cleaning services; demolition and the rest are on /leistungen/.
    homeTitle: 'Abbruchfirma & Gebäudereinigung München | GoganBau',
    homeDescription:
        'Abbruchfirma & Gebäudereinigung in München: Unterhalts-, Büro-, Bau- und Treppenhausreinigung, Abbruch und Entkernung – kostenloses Angebot, 24/7.',

    name: 'GoganBau & Gebäudereinigung',
    shortName: 'GoganBau',
    founded: 2019,
    region: 'München & Bayern',
    claim: 'Wir sind da, wenn es zählt.',
    motto: 'Praktisch denken. Direkt handeln. Verlässlich liefern.',
    // Home hero: heroTitle is the big headline and the page's h1; the slogan (claim) sits above it.
    eyebrow: 'Abbruchfirma & Gebäudereinigung in München',
    heroTitle: 'Abbruch und Gebäudereinigung in München',
    tagline: 'Innenabbruch, Entkernung und Rückbau in ganz Bayern. Regelmäßige Reinigung und Baureinigung in München und bis zu 50 km Umgebung. Ein fester Ansprechpartner für Ihr Projekt.',

    // Short facts under the hero: [value, label]. Only real data.
    facts: [
        ['Seit 2019', 'in München tätig'],
        ['Abbruch & Rückbau', 'in ganz Bayern'],
        ['Reinigung', 'in München + 50 km'],
        ['1 Ansprechpartner', 'für Ihr Projekt'],
    ],

    // "Für wen wir arbeiten" on the home page: [title, text, service keys].
    audiences: [
        ['Für Bauunternehmen', 'Abbruch, Entkernung und Rückbau, dazu Bau- und Bauendreinigung – als Subunternehmer für Ihre Baustelle.', ['abbruch', 'entkernung', 'rueckbau', 'baureinigung', 'bauendreinigung']],
        ['Für Unternehmen & Praxen', 'Regelmäßige Reinigung von Büros, Geschäftsräumen und Praxen – nach festem Plan.', ['bueroreinigung', 'unterhaltsreinigung', 'praxisreinigung']],
        ['Für Hausverwaltungen', 'Treppenhäuser, Eingänge und Gemeinschaftsflächen – regelmäßig und zuverlässig gepflegt.', ['treppenhausreinigung', 'gebaeudereinigung', 'grundreinigung']],
    ],

    // "Ihr Ansprechpartner" on the home page — shown only once public/images/cosmin-gogan.jpg exists.
    contactPerson: {
        name: 'Cosmin Gogan',
        role: 'Inhaber',
        text: 'Seit 2019 unterstütze ich mit GoganBau Bauunternehmen, Hausverwaltungen und Gewerbekunden. Leistungsumfang, Termine und Übergabe stimmen Sie direkt mit mir ab.',
        photo: 'images/cosmin-gogan.jpg',
    },

    // Checklist next to the hero photo: [title, text].
    heroFeatures: [
        ['Abbruch und Reinigung aus einer Hand', 'Innenabbruch, Entkernung und Rückbau in ganz Bayern – und danach die Bau- und Bauendreinigung vom selben Team.'],
        ['Fester Ansprechpartner', 'Sie stimmen Umfang, Termine und Übergabe direkt mit uns ab – rund um die Uhr erreichbar.'],
        ['Kostenloses Angebot', 'Beschreiben Sie Ihr Projekt kurz – Sie erhalten ein Angebot mit klar beschriebenem Leistungsumfang.'],
    ],

    // "Sie kennen das bestimmt": [title, the problem with other cleaning firms, our answer].
    painIntro:
        'Sie möchten saubere Räume, ohne sich selbst darum kümmern zu müssen. Mit der falschen Reinigungsfirma wird Sauberkeit aber schnell zur zusätzlichen Aufgabe.',
    painPoints: [
        ['Ständig neue Gesichter', 'Jedes Mal jemand anderes – und niemand weiß, was vereinbart war.', 'Bei uns: ein fester Ansprechpartner.'],
        ['Absprachen ohne Verlass', 'Termine und Aufgaben werden nicht eingehalten, Sie müssen alles nachkontrollieren.', 'Bei uns: ein klarer Reinigungsplan.'],
        ['Niemand erreichbar', 'Wenn es schnell gehen muss, geht niemand ans Telefon.', 'Bei uns: rund um die Uhr erreichbar.'],
    ],

    // "Ihre Vorteile auf einen Blick": [icon, title, text]. Only promise what we always do.
    advantages: [
        ['clock', 'Zeit sparen', 'Sie beauftragen uns einmal – um Reinigungsplan, Personal und Ablauf kümmern wir uns.'],
        ['user', 'Ein Ansprechpartner', 'Fragen und Änderungen klären Sie direkt mit uns, rund um die Uhr.'],
        ['calendar', 'Planbare Sauberkeit', 'Fester Reinigungsplan: täglich, wöchentlich oder monatlich – so, wie es zu Ihnen passt.'],
        ['helmet', 'Auch für Baustellen', 'Bau- und Bauendreinigung vor der Abnahme – von einem Team, das selbst auf Baustellen zu Hause ist.'],
    ],

    // "Über uns" text on the home page: intro paragraphs, then the topic blocks below them. Only state facts.
    about: [
        'GoganBau wurde 2019 in München gegründet und wird von Inhaber Cosmin Gogan geführt. Seitdem arbeiten wir für Bauunternehmen, Generalunternehmer, Bauträger, Hausverwaltungen und Gewerbekunden – nach einem einfachen Grundsatz: praktisch denken, direkt handeln, verlässlich liefern.',
        'GoganBau ist Abbruchfirma und Reinigungsfirma in einem. Abbrucharbeiten, Entkernung, Rückbau und Kernbohrungen übernehmen wir in ganz Bayern. In München und im Umkreis von bis zu 50 km sorgen wir mit Baureinigung, Bauendreinigung und Unterhaltsreinigung dafür, dass Flächen sauber übergeben werden.',
        'Als Subunternehmer arbeiten wir für Bauunternehmen und Generalunternehmer: für einzelne Bauabschnitte, als zusätzliche Kapazität oder in langfristiger Zusammenarbeit.',
    ],
    aboutBlocks: [
        ['Was wir machen', 'Als Abbruchfirma übernehmen wir Innenabbruch und Teilabbruch, die Entkernung bis auf den Rohbau, den selektiven Rückbau mit sauberer Materialtrennung sowie Kernbohrungen in Beton und Stahlbeton. In der Reinigung reicht unser Angebot von der Baureinigung während der Bauphase über die Bauendreinigung vor der Abnahme bis zur regelmäßigen Unterhalts-, Büro-, Treppenhaus- und Praxisreinigung. Ergänzend montieren wir Tektalan-Dämmplatten und unterstützen bei der Baustellenlogistik.'],
        ['Wie wir arbeiten', 'Wir arbeiten manuell und mit handgeführten Geräten – präzise und kontrolliert, auch in bestehenden Gebäuden und auf engem Raum. Umfang, Termin und Ablauf stimmen wir vorab mit Ihnen oder Ihrer Bauleitung ab. Während der Arbeiten halten wir Laufwege frei, trennen Materialien sauber und übergeben die Flächen besenrein oder übergabefertig – an das nächste Gewerk, den Bauherrn oder den Mieter.'],
        ['Für wen wir arbeiten', 'Bauunternehmen und Generalunternehmer setzen uns als Subunternehmer für einzelne Bauabschnitte oder als zusätzliche Kapazität ein. Für Bauträger übernehmen wir die Bau- und Bauendreinigung vor der Übergabe. Für Hausverwaltungen, Unternehmen, Kanzleien und Praxen übernehmen wir die laufende Reinigung – mit festem Reinigungsplan und festem Ansprechpartner.'],
        ['Alles aus einer Hand', 'Abbruch, Entkernung und Reinigung greifen auf der Baustelle direkt ineinander. Wenn ein Team die Flächen erst zurückbaut und anschließend reinigt, entfallen Abstimmungen zwischen mehreren Firmen und Wartezeiten zwischen den Gewerken. Sie haben einen Ansprechpartner, der rund um die Uhr erreichbar ist, den Ablauf im Blick behält und Ihnen ein kostenloses Angebot macht.'],
    ],

    // Impressum details.
    legal: {
        owner: 'Cosmin Gogan',
        legalForm: 'Einzelunternehmen',
        // USt-IdNr. (format DE + 9 digits). Shown in the Impressum only when filled in.
        vatId: '',
        // Steuernummer from the Finanzamt. Shown in the Impressum only when filled in.
        taxNumber: '147/146/01297',
    },

    contact: {
        phone: '+49 1575 9283617',
        phoneHref: 'tel:+4915759283617',
        street: 'Rambaldistraße 37',
        postalCode: '81929',
        city: 'München',
        email: 'info@goganbau.de',
        // WhatsApp number in international format, digits only (used for wa.me links).
        whatsapp: '4915759283617',
    },

    // "Per E-Mail senden" goes through Web3Forms (https://web3forms.com), which e-mails each
    // inquiry to the address the key was created with (info@goganbau.de). The key is
    // public by design. While it is empty, the button opens the visitor's mail app instead.
    web3formsKey: '',
    // Fallback recipient for the mail-app fallback.
    inquiryEmail: 'info@goganbau.de',

    // Groups for the service list and menus, in this order.
    serviceGroups: {
        reinigung: 'Reinigung',
        abbruch: 'Abbruch & Rückbau',
        montage: 'Montage & Logistik',
    },

    // Places named under "Einsatzgebiet" on each service page (key = the service's area).
    // Cleaning only lists towns within ~50 km of München.
    // Munich districts named for the cleaning area (local searches like "Büroreinigung Schwabing").
    areaDistricts: {
        'München und Umkreis bis 50 km': ['Schwabing', 'Bogenhausen', 'Maxvorstadt', 'Altstadt-Lehel', 'Au-Haidhausen', 'Sendling', 'Neuhausen-Nymphenburg', 'Pasing', 'Laim', 'Moosach', 'Milbertshofen', 'Berg am Laim', 'Trudering-Riem', 'Ramersdorf-Perlach', 'Giesing', 'Schwanthalerhöhe', 'Feldmoching-Hasenbergl', 'Aubing-Freiham', 'Allach-Untermenzing', 'Obersendling', 'Solln', 'Hadern'],
    },

    areaPlaces: {
        'ganz Bayern': ['München', 'Augsburg', 'Ingolstadt', 'Regensburg', 'Landshut', 'Rosenheim', 'Nürnberg', 'Fürth', 'Erlangen', 'Würzburg', 'Kempten', 'Passau', 'Straubing', 'Freising', 'Erding', 'Dachau', 'Fürstenfeldbruck', 'Starnberg', 'Ebersberg'],
        'München und Umkreis bis 50 km': ['München', 'Dachau', 'Freising', 'Erding', 'Fürstenfeldbruck', 'Starnberg', 'Ebersberg', 'Garching', 'Unterschleißheim', 'Oberschleißheim', 'Ismaning', 'Unterföhring', 'Germering', 'Unterhaching', 'Ottobrunn', 'Haar', 'Vaterstetten', 'Poing', 'Gräfelfing', 'Planegg', 'Puchheim', 'Olching', 'Karlsfeld', 'Grünwald', 'Pullach', 'Taufkirchen', 'Neubiberg', 'Aschheim', 'Kirchheim', 'Gilching', 'Gauting', 'Holzkirchen'],
    },

    // The key of each service is its URL (/leistungen/<key>/).
    // title: name in menus and lists · short: one line on the home page
    // · the texts of the service page itself are in landing.js · seoTitle / description: for Google · area: Einsatzgebiet
    // · image: alt text of the service picture: public/images/leistungen/<key>.jpg (photo, shown as
    //   "Symbolbild") if present, else <key>.svg (drawn by site/illustrations.js)
    // · scope: "Leistungsumfang" list · faq: questions on the service page (only state facts).
    // We work manually and with hand-held tools — no heavy machinery, so no "Gebäudeabbruch" claims.
    services: {
        abbruch: {
            group: 'abbruch',
            area: 'ganz Bayern',
            title: 'Abbrucharbeiten',
            short: 'Innenabbruch und Teilabbruch.',
            seoTitle: 'Innenabbruch München & Bayern – Abbruchfirma | GoganBau',
            description:
                'Abbrucharbeiten in München und ganz Bayern: Innenabbruch, Teilabbruch und Abbruch von Wänden und Mauerwerk – mit Entsorgung, für Bau und Gewerbe.',
            points: ['Innenabbruch und Teilabbruch', 'Innenwände und Mauerwerk', 'Manuell, präzise, kontrolliert'],
            image: 'Abbrucharbeiten: Arbeiter bricht eine Betonwand mit handgeführtem Abbruchhammer ab',
            scope: [
                'Innenabbruch von nichttragenden Innenwänden und Mauerwerk',
                'Teilabbruch einzelner Räume und Bauabschnitte',
                'Abbruch von Bädern, Küchen und Sanitärbereichen',
                'Abbruch von Trockenbauwänden und Vorwänden',
                'Abbrucharbeiten in Wohnungen, Büros, Läden und Gewerbeflächen',
                'Manuell und mit handgeführten Abbruchhämmern',
                'Bauschutt sortiert und entsorgt, Flächen beräumt',
                'Als Subunternehmer für Bauunternehmen und Generalunternehmer',
            ],
            faq: [
                { q: 'Was kosten Abbrucharbeiten?', a: 'Die Kosten für Abbrucharbeiten hängen von Fläche, Material, Wandstärke und Zugang ab. Für ein Angebot brauchen wir Ort, Umfang und Zeitraum – gern mit Fotos oder Plänen per WhatsApp oder über das Anfrageformular.' },
                { q: 'Arbeiten Sie mit Bagger oder schweren Maschinen?', a: 'Nein. Wir arbeiten manuell und mit handgeführten Geräten wie Abbruchhämmern. Das passt besonders für Innenabbruch und Teilabbruch in bestehenden Gebäuden, wo präzise gearbeitet werden muss.' },
                { q: 'Übernehmen Sie Abbrucharbeiten als Subunternehmer?', a: 'Ja. Bauunternehmen und Generalunternehmer setzen uns als Subunternehmer (Nachunternehmer) für einzelne Bauabschnitte oder als zusätzliche Kapazität ein – in München und in ganz Bayern.' },
                { q: 'Entsorgen Sie auch den Bauschutt?', a: 'Ja. Wir sortieren den Bauschutt, beräumen die Fläche und übernehmen die Entsorgung. Was dabei anfällt, klären wir vorab und nehmen es ins Angebot auf.' },
                { q: 'Wie kurzfristig können Sie anfangen?', a: 'Wir sind rund um die Uhr erreichbar. Den Starttermin stimmen wir je nach Umfang direkt mit Ihnen ab.' },
            ],
        },
        entkernung: {
            group: 'abbruch',
            area: 'ganz Bayern',
            title: 'Entkernung',
            short: 'Entkernung bis auf den Rohbau.',
            seoTitle: 'Entkernung München – Entkernungsfirma | GoganBau',
            description:
                'Entkernung in München und ganz Bayern: Rückbau von Trennwänden, Decken, Bodenbelägen, Fliesen und Estrich – als Vorbereitung für Sanierung und Umbau.',
            points: ['Trennwände, Decken, Bodenbeläge', 'Fliesen, Estrich, Bäder, Küchen', 'Sauber getrennt und entsorgt'],
            image: 'Entkernung: Arbeiter entfernen Putz und Innenausbau bis auf das Mauerwerk',
            scope: [
                'Rückbau von Trennwänden und Trockenbau',
                'Entfernen abgehängter Decken und Deckenverkleidungen',
                'Entfernen von Bodenbelägen: Teppich, Parkett, Laminat, PVC',
                'Fliesen abschlagen und Estrich entfernen',
                'Rückbau von Bädern, Küchen und Sanitärobjekten',
                'Ausbau von Türen, Zargen und Einbauten, mit Entsorgung',
                'Entkernung bis auf den Rohbau vor Kernsanierung oder Umbau',
                'Für Wohnungen, Häuser, Büros und Gewerbeimmobilien',
            ],
            faq: [
                { q: 'Was kostet eine Entkernung?', a: 'Das hängt von Fläche und Aufbau ab – etwa ob Estrich, Fliesen oder abgehängte Decken entfernt werden. Für ein Angebot brauchen wir Ort, Umfang und Zeitraum – gern mit Fotos oder Plänen per WhatsApp oder über das Anfrageformular.' },
                { q: 'Was bedeutet „Entkernung bis auf den Rohbau“?', a: 'Alle nichttragenden Bauteile und der Innenausbau werden entfernt: Trennwände, Decken, Bodenbeläge, Fliesen, Estrich und Einbauten. Übrig bleibt der Rohbau, auf dem Kernsanierung oder Umbau aufbauen.' },
                { q: 'Ist die Entsorgung bei der Entkernung dabei?', a: 'Ja, wir übernehmen sie. Holz, Metall, Gips und Bauschutt trennen wir schon beim Ausbau und entsorgen das Material anschließend.' },
                { q: 'Entkernen Sie auch einzelne Wohnungen oder Etagen?', a: 'Ja. Wir entkernen einzelne Wohnungen, Etagen und Büroflächen ebenso wie ganze Gewerbeimmobilien – in München und in ganz Bayern.' },
                { q: 'Was ist der Unterschied zwischen Entkernung und Rückbau?', a: 'Bei der Entkernung wird der gesamte Innenausbau entfernt, bis der Rohbau frei liegt. Beim selektiven Rückbau werden nur bestimmte Bauteile oder Abschnitte in fester Reihenfolge ausgebaut, zum Beispiel ein Mieterausbau.' },
            ],
        },
        rueckbau: {
            group: 'abbruch',
            area: 'ganz Bayern',
            title: 'Rückbau',
            short: 'Selektiver Rückbau für Umbau und Sanierung.',
            seoTitle: 'Rückbau München & Bayern – selektiver Rückbau | GoganBau',
            description:
                'Rückbau in München und ganz Bayern: selektiver, abschnittsweiser Rückbau von Büro- und Gewerbeimmobilien als Vorbereitung für Umbau und Sanierung.',
            points: ['Selektiv und abschnittsweise', 'Büro- und Gewerbeimmobilien', 'Abgestimmt mit der Bauleitung'],
            image: 'Rückbau: Arbeiter bauen Mauerwerk mit Brechstange und Abbruchhammer zurück, Material getrennt in Containern',
            scope: [
                'Selektiver Rückbau, nach Materialien getrennt',
                'Abschnittsweiser Rückbau im laufenden Bauablauf',
                'Rückbau von Mieterausbauten in Büro- und Gewerbeflächen',
                'Rückbau von Trockenbau, Glastrennwänden und Innenausbau',
                'Rückbau von Ladenflächen vor dem Mieterwechsel',
                'Trennung und Entsorgung von Holz, Metall, Gips und Bauschutt',
                'Beräumte, übergabefertige Flächen',
                'Abgestimmt mit Bauleitung und Gewerken',
            ],
            faq: [
                { q: 'Was ist selektiver Rückbau?', a: 'Beim selektiven Rückbau werden Bauteile Schritt für Schritt ausgebaut und die Materialien – etwa Holz, Metall, Gips und Bauschutt – direkt getrennt. So werden Flächen gezielt für Umbau oder Sanierung vorbereitet.' },
                { q: 'Bauen Sie Mieterausbauten zurück?', a: 'Ja. Wir bauen Büro-, Laden- und Gewerbeflächen auf den vereinbarten Zustand zurück, zum Beispiel vor einem Mieterwechsel.' },
                { q: 'Wer entsorgt das ausgebaute Material?', a: 'Das machen wir. Nach dem Ausbau entsorgen wir die getrennten Materialien, sodass Sie eine beräumte Fläche zurückbekommen.' },
                { q: 'Was kostet ein Rückbau?', a: 'Das hängt von Fläche, Bauteilen und Materialien ab. Für ein Angebot brauchen wir Ort, Umfang und Zeitraum – gern mit Fotos oder Plänen per WhatsApp oder über das Anfrageformular.' },
                { q: 'Ist Rückbau im laufenden Betrieb möglich?', a: 'Ja. Büros und Läden können geöffnet bleiben, während wir abschnittsweise und mit handgeführten Geräten arbeiten. Welche Bereiche wann an der Reihe sind, klären wir vorab mit Ihnen, der Bauleitung oder der Verwaltung.' },
            ],
        },
        kernbohrungen: {
            group: 'abbruch',
            area: 'ganz Bayern',
            title: 'Kernbohrungen',
            short: 'Kernbohrungen in Beton und Stahlbeton.',
            seoTitle: 'Kernbohrungen München & Bayern – Kernbohrfirma | GoganBau',
            description:
                'Kernbohrungen in München und ganz Bayern: Bohrungen in Beton und Stahlbeton für Lüftung, Klima, Sanitär, Elektro sowie Rohr- und Kabeldurchführungen.',
            points: ['Beton und Stahlbeton', 'Wände, Decken und Böden', 'Für Lüftung, Sanitär, Elektro'],
            image: 'Kernbohrung in einer Betonwand mit wandgeführtem Kernbohrgerät und Wasserkühlung',
            scope: [
                'Kernbohrungen in Beton und Stahlbeton',
                'Bohrungen in Wänden, Decken und Bodenplatten',
                'Durchbrüche für Lüftung, Klima und Abluft',
                'Rohrdurchführungen für Sanitär, Heizung und Abwasser',
                'Kabeldurchführungen für Elektro',
                'Bohrungen für Hausanschlüsse',
                'Diamantbohrungen mit Wasserkühlung',
                'Für Haustechnik-Firmen, Bauunternehmen und Generalunternehmer',
            ],
            faq: [
                { q: 'Was kostet eine Kernbohrung?', a: 'Der Preis hängt vor allem von Durchmesser, Bohrtiefe, Material und Anzahl der Bohrungen ab. Schicken Sie uns diese Angaben, gern mit Fotos – dann erhalten Sie ein Angebot.' },
                { q: 'Kommen Sie auch für eine einzelne Kernbohrung?', a: 'Ja. Wir übernehmen auch kleine Aufträge, zum Beispiel eine einzelne Bohrung für Abluft, Klimaanlage oder ein Abwasserrohr.' },
                { q: 'Wofür braucht man eine Kernbohrung?', a: 'Für saubere, runde Öffnungen in Beton und Stahlbeton – etwa für Lüftungs- und Klimaanlagen, Abwasser- und Heizungsrohre, Kabel oder Hausanschlüsse.' },
                { q: 'Bohren Sie auch in Decken und Bodenplatten?', a: 'Ja. Wir führen Kernbohrungen in Wänden, Decken und Böden aus – in München und in ganz Bayern.' },
                { q: 'Welche Angaben brauchen Sie für eine Kernbohrung?', a: 'Durchmesser, Bohrtiefe, Material, Anzahl und Lage der Bohrungen sowie Informationen zum Zugang. Ein Foto oder ein Plan mit markierten Positionen hilft zusätzlich.' },
            ],
        },
        unterhaltsreinigung: {
            group: 'reinigung',
            area: 'München und Umkreis bis 50 km',
            title: 'Unterhaltsreinigung',
            short: 'Regelmäßige Reinigung nach festem Plan.',
            seoTitle: 'Unterhaltsreinigung München – für Unternehmen | GoganBau',
            description:
                'Unterhaltsreinigung in München: regelmäßige Reinigung von Büros, Geschäftsräumen und Gewerbeflächen – täglich, wöchentlich oder monatlich, nach festem Plan.',
            points: ['Fester Reinigungsplan', 'Täglich, wöchentlich oder monatlich', 'Büros, Geschäftsräume, Gewerbe'],
            image: 'Unterhaltsreinigung im Büro: Glastür wird gereinigt, Boden gesaugt, Reinigungswagen im Einsatz',
            scope: [
                'Regelmäßige Reinigung von Büros und Geschäftsräumen',
                'Fester Reinigungsplan: täglich, wöchentlich oder monatlich',
                'Böden saugen und wischen',
                'Oberflächen, Tische und Kontaktflächen',
                'Sanitäranlagen und Teeküchen',
                'Abfallbehälter leeren',
                'Treppenhäuser und Eingangsbereiche',
                'Fester Ansprechpartner',
            ],
            faq: [
                { q: 'Was gehört zur Unterhaltsreinigung?', a: 'Die laufende Reinigung nach festem Plan: Böden, Oberflächen, Sanitär, Teeküchen und Abfall. Umfang und Rhythmus legen wir gemeinsam mit Ihnen fest.' },
                { q: 'Was kostet eine Unterhaltsreinigung?', a: 'Das hängt von Fläche, Art der Räume und Reinigungsrhythmus ab. Nennen Sie uns Fläche, Häufigkeit und Wunschzeiten – dann erhalten Sie ein Angebot.' },
                { q: 'Müssen wir Reinigungsmittel und Geräte stellen?', a: 'Nein. Reinigungsmittel, Geräte und Maschinen bringen wir mit.' },
                { q: 'Wo bieten Sie Unterhaltsreinigung an?', a: 'In München und im Umkreis von bis zu 50 km – zum Beispiel in Garching, Unterschleißheim, Ismaning, Germering, Dachau, Freising und Erding.' },
                { q: 'Können wir unsere Reinigungsfirma wechseln?', a: 'Ja. Wenn Sie mit Ihrer bisherigen Reinigungsfirma unzufrieden sind, besprechen wir Umfang, Reinigungsplan und Startdatum mit Ihnen und übernehmen die Unterhaltsreinigung mit einem festen Ansprechpartner.' },
            ],
        },
        bueroreinigung: {
            group: 'reinigung',
            area: 'München und Umkreis bis 50 km',
            title: 'Büroreinigung',
            short: 'Regelmäßige Reinigung von Büros.',
            seoTitle: 'Büroreinigung München – Büroreinigungsfirma | GoganBau',
            description:
                'Büroreinigung in München: regelmäßige Reinigung von Büroräumen, Besprechungsräumen, Empfang, Teeküchen und Sanitär – nach Absprache auch nach Feierabend.',
            points: ['Arbeitsplätze und Besprechungsräume', 'Empfang, Teeküche, Sanitär', 'Zeiten nach Absprache'],
            image: 'Büroreinigung: Schreibtische werden gereinigt und Böden gesaugt',
            scope: [
                'Arbeitsplätze, Schreibtische und Besprechungsräume',
                'Empfang und Eingangsbereich',
                'Teeküchen und Sozialräume',
                'Sanitäranlagen',
                'Böden saugen und wischen',
                'Abfallbehälter leeren',
                'Reinigung nach Feierabend oder zu festen Zeiten',
                'Für kleine Büros, Kanzleien, Agenturen und Großraumbüros',
            ],
            faq: [
                { q: 'Reinigen Sie Büros auch abends?', a: 'Ja. Die Zeiten richten sich nach Ihrem Betrieb – auf Wunsch nach Feierabend, damit Ihr Team ungestört arbeiten kann.' },
                { q: 'Wie oft sollte ein Büro gereinigt werden?', a: 'Das hängt von Größe und Nutzung ab. Viele Büros lassen täglich oder mehrmals pro Woche reinigen, kleinere Büros oft wöchentlich. Den Rhythmus stimmen wir mit Ihnen ab.' },
                { q: 'Bringen Sie Staubsauger und Putzmittel mit?', a: 'Ja. Ihr Büro muss nichts anschaffen: Staubsauger, Reinigungsmittel und weiteres Zubehör haben wir dabei.' },
                { q: 'Was kostet Büroreinigung?', a: 'Das hängt von Bürofläche, Anzahl der Räume und Reinigungsrhythmus ab. Nennen Sie uns diese Angaben – dann erhalten Sie ein Angebot.' },
                { q: 'Gehören Teeküche und Sanitärräume zur Büroreinigung?', a: 'Ja. Teeküchen, Sozialräume und Sanitärbereiche gehören bei uns zur Büroreinigung dazu – genauso wie Arbeitsplätze, Besprechungsräume und der Empfang.' },
            ],
        },
        grundreinigung: {
            group: 'reinigung',
            area: 'München und Umkreis bis 50 km',
            title: 'Grundreinigung',
            short: 'Intensivreinigung von Böden und Flächen.',
            seoTitle: 'Grundreinigung München – Intensivreinigung | GoganBau',
            description:
                'Grundreinigung in München: Intensivreinigung von Büros, Gewerbeflächen, Böden und Sanitäranlagen – wenn die regelmäßige Reinigung nicht ausreicht.',
            points: ['Bodenreinigung und Oberflächen', 'Sanitäranlagen', 'Vor Mieterwechsel oder Neustart'],
            image: 'Grundreinigung eines Bodens mit Einscheibenmaschine',
            scope: [
                'Gründliche Reinigung aller Böden',
                'Entfernen von hartnäckigem Schmutz und Ablagerungen',
                'Intensive Reinigung der Sanitäranlagen',
                'Küchen und Teeküchen',
                'Oberflächen, Türen und Heizkörper',
                'Vor Mieterwechsel, Neueröffnung oder Start der Unterhaltsreinigung',
                'Für Büros, Praxen, Gewerbeflächen und Treppenhäuser',
                'Einmalig oder in festen Abständen',
            ],
            faq: [
                { q: 'Was ist der Unterschied zwischen Grundreinigung und Unterhaltsreinigung?', a: 'Die Unterhaltsreinigung hält Räume regelmäßig sauber. Die Grundreinigung ist eine einmalige, gründliche Intensivreinigung – etwa wenn sich Schmutz festgesetzt hat, vor einem Mieterwechsel oder bevor eine regelmäßige Reinigung startet.' },
                { q: 'Machen Sie Grundreinigung vor dem Mieterwechsel?', a: 'Ja. Wir reinigen Büros, Praxen und Gewerbeflächen gründlich, damit sie sauber übergeben werden können.' },
                { q: 'Haben Sie eigene Reinigungsmaschinen?', a: 'Ja. Für größere Hartböden bringen wir eigene Maschinen mit, zum Beispiel Scheuersaug- oder Einscheibenmaschine, dazu die passenden Reinigungsmittel.' },
                { q: 'Was kostet eine Grundreinigung?', a: 'Das hängt von Fläche, Bodenbelag und Verschmutzung ab. Schicken Sie uns Fläche und gern ein paar Fotos – dann erhalten Sie ein Angebot.' },
                { q: 'Wann ist eine Grundreinigung sinnvoll?', a: 'Zum Beispiel nach dem Auszug, vor der Neuvermietung, nach längerem Leerstand, nach Handwerkerarbeiten oder einmal im Jahr als Frühjahrsputz für Büro, Praxis und Gewerbe.' },
            ],
        },
        treppenhausreinigung: {
            group: 'reinigung',
            area: 'München und Umkreis bis 50 km',
            title: 'Treppenhausreinigung',
            short: 'Saubere Treppenhäuser und Eingänge.',
            seoTitle: 'Treppenhausreinigung München – Hausverwaltungen | GoganBau',
            description:
                'Treppenhausreinigung in München: regelmäßige Reinigung von Treppen, Eingängen und Fluren – für Hausverwaltungen, WEGs und Wohnanlagen.',
            points: ['Treppen, Flure und Eingänge', 'Fester Reinigungsrhythmus', 'Mehrfamilienhäuser und Wohnanlagen'],
            image: 'Treppenhausreinigung: Geländer wird gereinigt und Treppe gewischt',
            scope: [
                'Treppen, Podeste und Handläufe',
                'Flure und Eingangsbereiche',
                'Briefkastenanlagen, Türen und Klingeltableaus',
                'Gemeinschaftsflächen',
                'Fester Rhythmus: wöchentlich oder alle 14 Tage',
                'Für Hausverwaltungen, Eigentümergemeinschaften (WEG) und Vermieter',
                'Mehrfamilienhäuser und Wohnanlagen',
                'Fester Ansprechpartner',
            ],
            faq: [
                { q: 'Arbeiten Sie für Hausverwaltungen und WEGs?', a: 'Ja. Wir übernehmen die Treppenhausreinigung für Hausverwaltungen, Eigentümergemeinschaften und Vermieter – nach festem Plan, mit einem festen Ansprechpartner.' },
                { q: 'Wie oft wird das Treppenhaus gereinigt?', a: 'Üblich ist wöchentlich oder alle 14 Tage. Den Rhythmus legen wir gemeinsam mit Ihnen fest.' },
                { q: 'Muss die Hausverwaltung Putzmittel bereitstellen?', a: 'Nein. Alles, was wir für das Treppenhaus brauchen, bringen wir zu jedem Termin mit.' },
                { q: 'Was kostet eine Treppenhausreinigung?', a: 'Der Preis richtet sich nach Anzahl der Etagen, Größe des Treppenhauses und Reinigungsrhythmus. Nennen Sie uns diese Angaben – dann erhalten Sie ein Angebot.' },
                { q: 'Reinigen Sie auch Aufzug und Kellerabgänge?', a: 'Ja, nach Absprache gehören Aufzugskabine, Kellerabgänge und Gemeinschaftsräume mit zum Reinigungsplan.' },
            ],
        },
        baureinigung: {
            group: 'reinigung',
            area: 'München und Umkreis bis 50 km',
            title: 'Baureinigung',
            short: 'Baustellenreinigung während der Bauphase.',
            seoTitle: 'Baureinigung & Baustellenreinigung München | GoganBau',
            description:
                'Baureinigung und Baustellenreinigung in München: Grob- und Bauzwischenreinigung während der Bauphase – für Bauunternehmen, Generalunternehmer und Bauträger.',
            points: ['Grob- und Zwischenreinigung', 'Sichere Laufwege', 'Saubere Übergaben zwischen Gewerken'],
            image: 'Baureinigung auf der Baustelle: Bauschutt wird zusammengekehrt und Baustaub gesaugt',
            scope: [
                'Baugrobreinigung während der Bauphase',
                'Bauzwischenreinigung zwischen den Gewerken',
                'Zusammentragen von Bauresten und Verpackungen',
                'Baustaub saugen, Böden kehren',
                'Sichere, freie Laufwege',
                'Für Neubau, Umbau und Sanierung',
                'Für Bauunternehmen, Generalunternehmer und Bauträger',
                'Als Subunternehmer, Termine nach Absprache',
            ],
            faq: [
                { q: 'Was ist der Unterschied zwischen Baureinigung und Bauendreinigung?', a: 'Die Baureinigung (Grob- und Zwischenreinigung) läuft während der Bauphase und hält die Baustelle sauber und sicher. Die Bauendreinigung ist die Feinreinigung am Ende, direkt vor Abnahme oder Übergabe.' },
                { q: 'Übernehmen Sie Baureinigung als Subunternehmer?', a: 'Ja. Bauunternehmen, Generalunternehmer und Bauträger setzen uns für Baustellenreinigung in München und im Umkreis bis 50 km ein – einmalig oder regelmäßig während der Bauphase.' },
                { q: 'Was kostet eine Baureinigung?', a: 'Das hängt von Fläche, Bauphase und Verschmutzung ab. Nennen Sie uns Baustelle, Fläche und Zeitraum – dann erhalten Sie ein Angebot.' },
                { q: 'Übergeben Sie die Baustelle besenrein?', a: 'Ja. Nach Abbruch, Entkernung oder einzelnen Bauabschnitten kehren wir Bauschutt und Reste zusammen, saugen Baustaub und übergeben die Flächen besenrein an das nächste Gewerk.' },
            ],
        },
        bauendreinigung: {
            group: 'reinigung',
            area: 'München und Umkreis bis 50 km',
            title: 'Bauendreinigung',
            short: 'Baufeinreinigung vor der Abnahme.',
            seoTitle: 'Bauendreinigung & Baufeinreinigung München | GoganBau',
            description:
                'Bauendreinigung in München: Baufeinreinigung und Bauschlussreinigung vor der Abnahme – Glasflächen, Rahmen, Böden und Sanitär, fertig zur Übergabe.',
            points: ['Glasflächen und Rahmen', 'Böden und Sanitär', 'Bereit für die Abnahme'],
            image: 'Bauendreinigung im Neubau: Fensterrahmen und Böden werden vor der Übergabe gereinigt',
            scope: [
                'Baufeinreinigung vor Abnahme und Übergabe',
                'Fenster, Glasflächen und Rahmen',
                'Entfernen von Schutzfolien und Aufklebern',
                'Böden, Fliesen und Sockelleisten',
                'Sanitär- und Küchenbereiche',
                'Türen, Schalter und Heizkörper',
                'Für Neubau, Wohnungen, Einfamilienhäuser und Bürogebäude',
                'Übergabefertig für Bauherr oder Mieter',
            ],
            faq: [
                { q: 'Was gehört zur Bauendreinigung?', a: 'Die gründliche Feinreinigung nach Abschluss aller Arbeiten: Fenster und Rahmen, Böden, Sanitär, Küchen, Türen und Schalter – inklusive Schutzfolien und Aufkleber. Danach ist alles bereit für Abnahme und Einzug.' },
                { q: 'Wann sollte die Bauendreinigung stattfinden?', a: 'Wenn alle Gewerke fertig sind, kurz vor der Abnahme oder dem Einzug. Den Termin stimmen wir mit Ihrer Bauleitung ab.' },
                { q: 'Was kostet eine Bauendreinigung?', a: 'Das hängt von Fläche, Anzahl der Fenster und Verschmutzung ab. Nennen Sie uns diese Angaben – dann erhalten Sie ein Angebot.' },
                { q: 'Können Sie kurzfristig vor der Übergabe reinigen?', a: 'Sprechen Sie uns an: Wir sind rund um die Uhr erreichbar und stimmen den Termin so kurzfristig wie möglich mit Ihrer Bauleitung ab.' },
            ],
        },
        gebaeudereinigung: {
            group: 'reinigung',
            area: 'München und Umkreis bis 50 km',
            title: 'Gebäudereinigung',
            short: 'Gewerbliche Reinigung und Sonderreinigung.',
            seoTitle: 'Gebäudereinigung München – Reinigungsfirma | GoganBau',
            description:
                'Gebäudereinigung in München: gewerbliche Reinigung und Sonderreinigung für Unternehmen und Hausverwaltungen – mit direktem Ansprechpartner.',
            points: ['Gewerbe- und Verwaltungsflächen', 'Sonderreinigung nach Bedarf', 'Alles aus einer Hand'],
            image: 'Gebäudereinigung am Eingang eines Bürogebäudes: Glasflächen und Eingangsbereich werden gereinigt',
            scope: [
                'Reinigung von Büro- und Verwaltungsgebäuden',
                'Eingangsbereiche, Foyers und Aufzüge',
                'Treppenhäuser und Flure',
                'Sanitäranlagen und Sozialräume',
                'Sonderreinigung nach Bedarf',
                'Für Hausverwaltungen und Gewerbeimmobilien',
                'Unterhalts-, Grund- und Baureinigung aus einer Hand',
                'Fester Ansprechpartner, rund um die Uhr erreichbar',
            ],
            faq: [
                { q: 'Welche Gebäude reinigen Sie?', a: 'Bürogebäude, Gewerbeimmobilien, Praxen, Wohnanlagen und Treppenhäuser – in München und im Umkreis von bis zu 50 km.' },
                { q: 'Was ist eine Sonderreinigung?', a: 'Eine einmalige Reinigung außerhalb des normalen Plans – etwa nach einem Umbau, einer Veranstaltung oder vor einem Mieterwechsel.' },
                { q: 'Was kostet Gebäudereinigung?', a: 'Das hängt von Gebäude, Fläche und Reinigungsrhythmus ab. Nennen Sie uns diese Angaben – dann erhalten Sie ein Angebot.' },
                { q: 'Können wir auch nur einzelne Leistungen beauftragen?', a: 'Ja. Sie können zum Beispiel mit der Treppenhausreinigung beginnen und später Büroreinigung oder eine Grundreinigung ergänzen. Ihr Ansprechpartner bleibt derselbe.' },
            ],
        },
        praxisreinigung: {
            group: 'reinigung',
            area: 'München und Umkreis bis 50 km',
            title: 'Praxisreinigung',
            short: 'Gründliche Reinigung von Arztpraxen.',
            seoTitle: 'Praxisreinigung München – Arztpraxen | GoganBau',
            description:
                'Praxisreinigung in München: gründliche, regelmäßige Reinigung von Arzt- und Therapiepraxen – Wartebereiche, Behandlungsräume und Sanitär.',
            points: ['Wartebereich und Empfang', 'Behandlungsräume und Sanitär', 'Zeiten nach Ihrer Praxis'],
            image: 'Praxisreinigung: Behandlungsliege wird desinfiziert, Boden gesaugt',
            scope: [
                'Wartebereich und Empfang',
                'Behandlungsräume',
                'Sanitäranlagen',
                'Kontaktflächen wie Türgriffe, Theken und Stühle',
                'Böden in allen Räumen',
                'Reinigung nach Praxisschluss',
                'Für Arztpraxen, Zahnarztpraxen, Physiotherapie- und Therapiepraxen',
                'Fester Rhythmus und fester Ansprechpartner',
            ],
            faq: [
                { q: 'Wann reinigen Sie die Praxis?', a: 'Außerhalb Ihrer Sprechzeiten, zum Beispiel abends nach Praxisschluss – so, wie es zu Ihrem Ablauf passt.' },
                { q: 'Welche Praxen reinigen Sie?', a: 'Arztpraxen, Zahnarztpraxen sowie Physiotherapie- und Therapiepraxen in München und im Umkreis von bis zu 50 km.' },
                { q: 'Wer stellt Reinigungsmittel und Geräte?', a: 'Wir bringen beides mit. Gibt Ihr Hygieneplan bestimmte Mittel vor, stimmen wir das vor dem Start mit Ihnen ab.' },
                { q: 'Was kostet eine Praxisreinigung?', a: 'Das hängt von Praxisgröße, Anzahl der Räume und Reinigungsrhythmus ab. Nennen Sie uns diese Angaben – dann erhalten Sie ein Angebot.' },
                { q: 'Richten Sie sich nach unserem Hygieneplan?', a: 'Ja. Umfang und Abläufe der Praxisreinigung stimmen wir mit Ihnen ab und richten uns dabei nach Ihren Vorgaben, zum Beispiel aus Ihrem Hygieneplan.' },
            ],
        },
        tektalan: {
            group: 'montage',
            title: 'Tektalan-Montage',
            short: 'Fachgerechte Montage von Dämmplatten.',
            seoTitle: 'Tektalan-Montage München – Dämmplatten | GoganBau',
            description:
                'Tektalan-Montage in München: fachgerechte Montage von Tektalan-Dämmplatten an Decken und Wänden in Tiefgaragen, Kellern und Gewerbeflächen.',
            points: ['Tiefgaragen, Keller, Gewerbeflächen', 'Decken- und Wandmontage', 'Fachgerechte Befestigung'],
            image: 'Tektalan-Montage: Dämmplatten werden an der Betondecke montiert',
            scope: [
                'Montage von Tektalan-Dämmplatten',
                'Deckenmontage in Tiefgaragen und Kellern',
                'Wandmontage in Gewerbeflächen',
                'Zuschnitt an Rohren, Stützen und Kanten',
                'Für Wärme-, Brand- und Schallschutz',
                'Abschnittsweise nach Bauablauf',
                'Abgestimmt mit der Bauleitung',
                'Als Subunternehmer für Bauunternehmen',
            ],
            faq: [
                { q: 'Was sind Tektalan-Platten?', a: 'Tektalan-Platten sind mehrschichtige Dämmplatten mit einer Oberfläche aus Holzwolle. Sie werden an Decken und Wänden eingesetzt, wenn Wärme-, Brand- und Schallschutz gefragt sind.' },
                { q: 'Wo werden Tektalan-Platten montiert?', a: 'Typische Orte sind Tiefgaragen, Keller und Gewerbeflächen – also Bereiche, in denen die Decke sichtbar bleibt und trotzdem gedämmt werden soll.' },
                { q: 'Was kostet die Montage?', a: 'Das hängt von Fläche, Deckenhöhe, Plattenstärke und der Anzahl der Zuschnitte ab. Schicken Sie uns diese Angaben, gern mit Plan oder Fotos – dann erhalten Sie ein kostenloses Angebot.' },
                { q: 'Arbeiten Sie als Subunternehmer?', a: 'Ja. Wir übernehmen die Montage für Bauunternehmen als eigenen Abschnitt und stimmen Termine und Reihenfolge mit der Bauleitung ab.' },
            ],
        },
        logistik: {
            group: 'montage',
            title: 'Baustellenlogistik',
            short: 'Material, Lieferungen und Abläufe koordiniert.',
            seoTitle: 'Baustellenlogistik München – Koordination | GoganBau',
            description:
                'Baustellenlogistik in München: Wir koordinieren Materialbedarf, Lieferungen, Lagerflächen und Einsatzzeiten, damit Ihre Gewerke ohne Leerlauf arbeiten.',
            points: ['Materialbedarf und Lieferungen', 'Anlieferfenster und Lagerflächen', 'Einsatzzeiten der Gewerke'],
            image: 'Baustellenlogistik: Materialanlieferung wird auf der Baustelle koordiniert',
            scope: [
                'Materialbedarf nach Bauzeitenplan',
                'Anlieferfenster mit Lieferanten abstimmen',
                'Abladestellen und Zufahrten planen',
                'Lagerflächen auf der Baustelle einteilen',
                'Einsatzzeiten der Gewerke koordinieren',
                'Ansprechpartner für Rückfragen',
                'Entlastung der Bauleitung',
                'Für Bauunternehmen in München',
            ],
            faq: [
                { q: 'Was gehört zur Baustellenlogistik?', a: 'Bei uns gehören dazu die Planung des Materialbedarfs, die Abstimmung von Anlieferfenstern und Lagerflächen sowie die Koordination der Einsatzzeiten der Gewerke.' },
                { q: 'Fahren Sie auch selbst Material?', a: 'Nein. Wir koordinieren Lieferungen und Abläufe, Transporte mit eigenen Fahrzeugen bieten wir nicht an.' },
                { q: 'Wann lohnt sich externe Koordination?', a: 'Vor allem bei engen Baustellen, vielen Gewerken oder wenn die Bauleitung mit Lieferungen und Rückfragen stark ausgelastet ist.' },
                { q: 'Was kostet Baustellenlogistik?', a: 'Das richtet sich nach Dauer, Größe der Baustelle und Umfang der Koordination. Beschreiben Sie uns Ihr Projekt – dann erhalten Sie ein kostenloses Angebot.' },
            ],
            note: 'Wir koordinieren – Transporte mit eigenen Fahrzeugen bieten wir nicht an.',
        },
    },

    // "Für Bauunternehmen" page (/bauunternehmen/) — B2B page for contractors.
    b2b: {
        seoTitle: 'Subunternehmer Abbruch & Baureinigung Bayern | GoganBau',
        description:
            'Subunternehmer für Bauunternehmen: Abbruch, Entkernung, Rückbau und Kernbohrungen in ganz Bayern, Baureinigung in München – 24/7 erreichbar.',
        h1: 'Abbruch, Rückbau und Baureinigung für Bauunternehmen und Generalunternehmer',
        intro: [
            'Als Subunternehmer (Nachunternehmer) unterstützen wir Bauunternehmen, Generalunternehmer, Bauträger und Sanierungsunternehmen – dort, wo zusätzliche Kapazität gebraucht wird.',
            'Abbrucharbeiten, Entkernung, Rückbau und Kernbohrungen übernehmen wir in ganz Bayern. Baureinigung, Bauendreinigung, Unterhaltsreinigung und Gebäudereinigung bieten wir in München und im Umkreis von bis zu 50 km an. Wir arbeiten manuell und mit handgeführten Geräten.',
        ],
        // How we can be booked (from the original partnership models).
        models: [
            ['Bauabschnitte', 'Unterstützung in klar definierten Projektphasen.'],
            ['Zusätzliche Kapazität', 'Entlastung, wenn Zeitplan oder Umfang mehr Personal erfordern.'],
            ['Wiederkehrende Aufträge', 'Verlässliche Unterstützung bei ähnlichen Leistungsbereichen.'],
            ['Langfristige Zusammenarbeit', 'Partnerschaft mit Blick auf weitere Projekte.'],
        ],
        // The 5-step workflow (from the original process).
        process: [
            ['Kontakt', 'Projekt, Standort, Bedarf und Zeitfenster aufnehmen.'],
            ['Abstimmung', 'Leistungsumfang, Termine und Zuständigkeiten verbindlich klären.'],
            ['Koordination', 'Material, Personal, Einsatzzeiten und Abläufe organisieren.'],
            ['Ausführung', 'Vereinbarte Leistungen strukturiert umsetzen.'],
            ['Übergabe', 'Ergebnis kontrollieren und den nächsten Schritt festlegen.'],
        ],
    },

    // Vorher / Nachher. Put the photos in public/images/projekte/ — a project only shows
    // on the site once both of its files exist. Set symbolbild: true for stock or AI
    // images, so they are labelled as such (not your own project photos).
    projects: [
        {
            service: 'gebaeudereinigung',
            title: 'Eingangsbereich eines Wohnhauses',
            before: 'images/projekte/eingang-vorher.jpg',
            after: 'images/projekte/eingang-nachher.jpg',
            symbolbild: false,
        },
        {
            service: 'entkernung',
            title: 'Entkernung Bürogeschoss',
            before: 'images/projekte/abbruch-vorher.jpg',
            after: 'images/projekte/abbruch-nachher.jpg',
            symbolbild: false,
        },
        {
            service: 'bauendreinigung',
            title: 'Bauendreinigung vor Übergabe',
            before: 'images/projekte/reinigung-vorher.jpg',
            after: 'images/projekte/reinigung-nachher.jpg',
            symbolbild: false,
        },
    ],

    // "Aus unserer Arbeit" on the home page: own photos from public/images/arbeiten/ as [file, caption].
    gallery: [
        ['neubau-wohnung', 'Endreinigung einer Neubauwohnung'],
        ['neubau-bad', 'Bad nach der Bauendreinigung'],
        ['treppenhaus', 'Treppenhausreinigung in einer Wohnanlage'],
        ['scheuersaugmaschine', 'Grundreinigung mit Scheuersaugmaschine'],
        ['bad-altbau', 'Badreinigung in einer Altbauwohnung'],
        ['hauseingang-altbau', 'Reinigung eines Altbau-Hauseingangs'],
        ['altbau-balkon', 'Reinigung in einer Altbauwohnung'],
        ['treppenhaus-einfamilienhaus', 'Grundreinigung im Einfamilienhaus'],
        ['bad-marmor', 'Bad nach der Reinigung'],
        ['matratzenreinigung', 'Matratzenreinigung'],
    ],
    // Our own before/after shots, already combined in one picture: [file, caption].
    galleryBeforeAfter: [
        ['vn-treppe', 'Treppe nach Bauarbeiten'],
        ['vn-duschwanne', 'Duschwanne: Kalk und Rost entfernt'],
        ['vn-duschglas', 'Duschwand: Kalk entfernt'],
        ['vn-duschtuer', 'Duschtür: Kalk entfernt'],
        ['vn-duschprofil', 'Duschprofil: Ablagerungen entfernt'],
        ['vn-armatur', 'Armatur und Wannenrand'],
        ['vn-brausekopf', 'Brausekopf entkalkt'],
        ['vn-kochfeld', 'Kochfeld'],
        ['vn-teppich', 'Teppichboden'],
        ['vn-teppich-2', 'Teppichboden'],
        ['vn-matratze', 'Matratze'],
    ],

    // Real Google reviews (5 stars), copied word for word; shortened ones end where Google cuts them.
    reviews: [
        ['Spy Clean', 'Wir haben mit dieser Reinigungsfirma zusammengearbeitet und waren sehr zufrieden. Die Zusammenarbeit war stets professionell, zuverlässig und unkompliziert.'],
        ['S.', 'Ein Unternehmen, das großen Wert auf Qualität und Professionalität legt. Sehr zufrieden mit der Zusammenarbeit!'],
        ['Adrian Penica', 'Die beste Firma! Sehr empfehlenswert! Super Leute!'],
    ],
    googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=GoganBau+%26+Geb%C3%A4udereinigung+M%C3%BCnchen',

    // "So funktioniert's" on the home page: [title, text] per step. Only promise what we always do.
    steps: [
        ['Projekt beschreiben', 'Sie nennen uns Leistung, Standort und gewünschten Zeitraum – per Formular, WhatsApp oder Telefon. Fotos helfen bei der Einschätzung.'],
        ['Umfang gemeinsam klären', 'Wir prüfen Ihre Angaben und vereinbaren bei Bedarf einen Vor-Ort-Termin.'],
        ['Kostenloses Angebot erhalten', 'Sie erhalten ein kostenloses Angebot mit klar beschriebenem Leistungsumfang.'],
    ],

    // "Häufige Fragen" on the home page. Answers are collapsed until tapped; only state facts.
    faq: [
        {
            q: 'Sind Sie wirklich rund um die Uhr erreichbar?',
            a: 'Ja. Für Anfragen und projektbezogene Abstimmungen sind wir 24/7 erreichbar – per Telefon, WhatsApp oder über das Anfrageformular. Einsatzzeiten und Umfang stimmen wir projektbezogen mit Ihnen ab.',
        },
        {
            q: 'In welchem Gebiet sind Sie tätig?',
            a: 'Abbruch, Entkernung, Rückbau und Kernbohrungen übernehmen wir in ganz Bayern – zum Beispiel in München, Augsburg, Ingolstadt, Regensburg, Landshut und Rosenheim. Unsere Reinigungsleistungen bieten wir in München und im Umkreis von bis zu 50 km an, etwa in Dachau, Freising, Erding, Fürstenfeldbruck und Starnberg.',
        },
        {
            q: 'Arbeiten Sie als Subunternehmer für Bauunternehmen?',
            a: 'Ja. Wir unterstützen Bauunternehmen und Generalunternehmer als Subunternehmer – für einzelne Bauabschnitte, als zusätzliche Kapazität bei engem Zeitplan oder bei wiederkehrenden Aufträgen.',
        },
        {
            q: 'Kann ich mehrere Leistungen kombinieren?',
            a: 'Ja. Abbruch, Entkernung, Baureinigung und Bauendreinigung lassen sich in einem Projekt zusammenführen – mit einem Ansprechpartner statt mehrerer Firmen.',
        },
        {
            q: 'Was ist der Unterschied zwischen Baureinigung und Bauendreinigung?',
            a: 'Die Baureinigung (Baustellenreinigung) findet während der Bauphase statt: Grob- und Zwischenreinigung für sichere Laufwege und saubere Übergaben zwischen den Gewerken. Die Bauendreinigung ist die gründliche Schlussreinigung vor der Abnahme – Glasflächen, Rahmen, Böden und Sanitär.',
        },
        {
            q: 'Übernehmen Sie auch Transporte?',
            a: 'Unsere Baustellenlogistik umfasst die Koordination von Materialbedarf, Anlieferfenstern, Lagerflächen und Einsatzzeiten. Transporte mit eigenen Fahrzeugen bieten wir nicht an.',
        },
        {
            q: 'Wie läuft eine Anfrage ab?',
            a: 'Sie schreiben uns kurz, was, wo und wann. Wir klären Leistungsumfang, Termine und Zuständigkeiten, koordinieren Personal und Material, führen die Arbeiten aus und übergeben das Ergebnis mit klaren nächsten Schritten.',
        },
    ],

    // "Über uns" — one short line each.
    highlights: [
        '24/7 erreichbar – auch nach Feierabend.',
        'Ein direkter Ansprechpartner.',
        'Flexible Kapazität für jede Bauphase.',
        'Mehrere Leistungen aus einer Hand.',
        'Manuell und mit handgeführten Geräten.',
        'Kostenloses Angebot für Ihr Projekt.',
    ],
};
