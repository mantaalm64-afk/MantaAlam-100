/* MantaAlam taxi booking form.
   Prices per car, one way, in EUR, same as the competitor's public price list:
   [hotel, Marsa Alam airport car, minivan, Hurghada airport car, minivan, to/from Hurghada hotels car]
   null = price on WhatsApp. Car 1-3 people, SUV 4 people (car price x 1.5, rounded up), minivan 5-8.
   Airport prices include the airport fee. Other rides: Hurghada hotels priced, everything else on WhatsApp. */
(function () {
  var H = [["The Three Corners Sea Beach", 12, 24, 62, 124, 62], ["Akassia Sentido", 22, 44, 62, 124, 50], ["Akassia Swiss Resort", 22, 44, 62, 124, 62], ["Alam B&B Hostel", 25, 50, 70, 140, 72], ["Alexander the Great Resort", 22, 44, 65, 130, 65], ["Amarina Jannah Resort", 12, 24, 62, 124, 50], ["Amarina Queen Resort", 20, 40, 75, 150, 65], ["Beach Safari Resort", 22, 44, 80, 160, 80], ["Best Western Solitaire", 22, 44, null, null, null], ["Blend Elphinstone", 20, 40, 80, 160, 65], ["Bliss Nada Beach Resort", 17, 34, 75, 150, 75], ["Blue Lagoon", 32, 64, 92, 184, 92], ["Blue Reef", 19, 38, 80, 160, 65], ["Blue Vision Diving Hotel", 25, 50, 70, 140, 70], ["Brayka Bay", 20, 40, 80, 160, 65], ["Calimera Akassia", 30, 60, 50, 100, 50], ["Cardina Beach Resort (ex Aurora Bay)", 22, 44, 80, 160, 80], ["Casa Blue Resort", 16, 32, 75, 150, 75], ["Casa Mare Resort", 16, 32, 75, 150, 75], ["Cleopatra Signature Marsa Alam", 22, 44, null, null, null], ["Concorde Moreen Beach", 19, 38, 75, 150, 75], ["Coral Hills Resort", 22, 44, 62, 124, 62], ["Crystal Beach Resort", 19, 38, 65, 130, 65], ["Deep Blue Inn", 25, 50, 80, 160, 65], ["Deep South Eco Lodge", 27, 54, 85, 170, 80], ["Diamond Beach by Pearl Resort", 22, 44, null, null, null], ["Diving Station Reef Villa", 22, 44, 70, 140, 70], ["Dolphin Continental Hotel", 25, 50, null, null, 70], ["Dolphin Hotel Tourism", 22, 44, null, null, null], ["Dream Lagoon", 32, 64, 92, 184, 92], ["Dreams Beach Resort", 27, 54, 52, 104, 50], ["Eco Lodge Bedouin Valley", 27, 54, 70, 140, 80], ["El Quseir Hotel", 27, 54, 50, 100, 50], ["Fanadir Resort", 27, 54, 50, 100, 50], ["Fantazia", 40, 80, 92, null, 92], ["Flamenco Beach Resort", 29, 58, 50, 100, 50], ["Floriana Dream Lagoon", 32, 64, 92, 184, 92], ["Floriana Emerald Lagoon", 32, 64, 80, 160, 85], ["Gemma Beach Resort", 32, 64, 92, 184, 92], ["Gorgonia Resort", 42, 84, 100, 200, 100], ["Hilton Marsa Alam Nubian", 19, 38, 75, 150, 75], ["Hotelux Oriental Coast", 20, 40, 52, 104, 50], ["Jaz Costa Mares", 12, 24, 62, 124, 62], ["Jaz Elite Amara", 12, 24, 62, 124, 62], ["Jaz Elite Maraya Resort", 12, 24, 62, 124, 62], ["Jaz Elite Riviera", 12, 24, 62, 124, 62], ["Jaz Lamaya Resort", 12, 24, 62, 124, 62], ["Jaz Neo Dar El Madina", 12, 24, 62, 124, 62], ["Jaz Neo Grand Marsa (Resta)", 12, 24, 62, 124, 62], ["Jaz Neo Reef", 12, 24, 62, 124, 62], ["Jaz Samaya", 12, 24, 62, 124, 62], ["Jaz Solaya", 12, 24, 62, 124, 62], ["Julia Beach", 22, 44, 70, 140, 65], ["La Casa Guest House", 25, 50, 85, 170, 85], ["Lady Queen Apartments", 22, 44, 70, 140, 70], ["Laguna Beach Resort", 27, 54, 70, 140, 70], ["Lahami Bay", 52, 104, 112, 224, 112], ["Lazuli Hotel", 22, 44, 62, 124, 62], ["Light House Marsa Alam", 25, 50, 70, 140, 70], ["Malikia Resort Abu Dabbab", 20, 40, 80, 160, 65], ["Mangrove Bay Resort", 27, 54, 52, 104, 50], ["Marina Lodge Port Ghalib", 12, 24, 62, 124, 62], ["Marina Residence Port Ghalib", 12, 24, 62, 124, 62], ["Marsa Nakari", 27, 54, 92, 184, 92], ["Marsa Shagara Village", 19, 38, 75, 150, 75], ["Moon Resort Marsa Alam", 22, 44, 70, 140, 80], ["Mövenpick Resort El Quseir", 29, 58, 62, 124, 62], ["Novotel Resort", 20, 40, 62, 124, 50], ["Onatti Beach", 25, 50, 52, 104, 50], ["Oriental Bay", 20, 40, 62, 124, 62], ["Oyster Bay Beach", 19, 38, 65, 130, 65], ["Pensée Royal Garden Beach", 22, 44, null, null, null], ["Pickalbatros Oasis", 12, 24, 62, 124, 62], ["Pickalbatros Palace", 12, 24, 62, 124, 62], ["Pickalbatros Sands", 12, 24, 62, 124, 62], ["Pickalbatros Sea World", 22, 44, 62, 124, 62], ["Pickalbatros Villaggio Portofino", 20, 40, 75, 150, 75], ["Pickalbatros Vita Portofino", 20, 40, 75, 150, 75], ["Protels Crystal Beach Resort", 20, 40, 65, 130, 65], ["Radisson Marina Port Ghalib", 12, 24, 62, 124, 62], ["Rayhana Guest House", 25, 50, 85, null, 85], ["Red Sea Hotel Marsa Alam", 25, 50, null, null, 65], ["Reef House Marsa Alam", 25, 50, 65, 130, 65], ["Reef Oasis Suakin", 32, 64, 92, 184, 92], ["Rohanou Beach Resort & Ecolodge", 27, 54, 52, 104, 65], ["Roots Red Sea", 25, 50, null, null, 70], ["Royal Brayka Beach Resort", 20, 40, 80, 160, 65], ["Sataya Resort", 22, 44, 80, 160, 80], ["Sea Dream Hotel El Quseir", 27, 54, null, null, null], ["Sea View House Marsa Alam", 27, 54, 70, 140, 80], ["Sentido Reef Oasis Suakin", 32, 64, null, null, 92], ["Serina Beach", 32, 64, null, null, 92], ["Shams Alam", 42, 84, 100, 200, 100], ["Shoni Bay", 17, 34, 72, 144, 65], ["Silver Beach Red Sea Resort", 27, 54, 52, 104, 50], ["Solymar Reef", 12, 24, 52, 104, 52], ["Steigenberger Alaya", 12, 24, 62, 124, 62], ["Steigenberger Coraya", 12, 24, 62, 124, 62], ["Sultan Palace", 27, 54, null, null, null], ["Sunrise Anjum", 32, 64, 92, 184, 92], ["Swisstouch Oriental Resort", 22, 44, null, null, null], ["Swissôtel Resort El Quseir", 29, 58, 62, 124, 50], ["The Oasis Marsa Alam", 19, 38, 80, 160, 65], ["Three Corners Equinox El Naaba", 20, 40, 80, 160, 80], ["Three Corners Fayrouz Plaza", 12, 24, 62, 124, 62], ["Three Corners Happy Life", 20, 40, 75, 150, 75], ["Tondoba Ecolodge (Deep South Diving)", 32, 64, null, null, null], ["True Beach Resort", 32, 64, 92, 184, 92], ["Tui Blue Samaya", 12, 24, null, null, 52], ["Utopia Resort", 24, 48, 62, 124, 50], ["Veraclub Emerald Lagoon", 34, 68, null, null, null], ["Wadi Lahami Village", 52, 104, 112, 224, 112], ["Wadi Lahmy Azur", 52, 104, 112, 224, 112], ["Wadi Sabarah Lodge", 20, 40, 80, 160, 65], ["Zabargad", 52, 104, null, null, null]];
  var WA = "201141488101";
  var T = {
    fr: { fl: "Numéro de vol", flPh: "ex. LH 1234", flErr: "Indiquez votre numéro de vol (ex. LH 1234) pour que le chauffeur puisse suivre votre vol.", h: "Réservez votre taxi", sub: "Prix fixe par voiture · frais d'aéroport inclus · paiement le jour même", subR: "De votre hôtel vers n'importe où · paiement le jour même",
      arr: "Arrivée", dep: "Départ", ride: "Autre trajet", air: "Aéroport", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Votre hôtel", from: "Départ (votre hôtel)", ph: "Tapez le nom de votre hôtel…", to: "Destination", toPh: "Où ? ex. Port Ghalib",
      none: "Pas dans la liste ? Gardez le nom de votre hôtel, nous vous enverrons le prix sur WhatsApp.", noneTo: "Tapez n'importe quel lieu : nous vous enverrons le prix sur WhatsApp.", base: "notre base",
      pax: "Personnes", adL: "Adultes", kidL: "Enfants", infL: "Moins de 5 ans", car: "Voiture", suv: "SUV", van: "Minibus", more: "Plus de 8 personnes ? Écrivez-nous sur WhatsApp.",
      date: "Date", tA: "Heure d'atterrissage", tD: "Heure de prise en charge", price: "Votre prix", ask: "sur WhatsApp", per: "par voiture, aller simple", pp: "par personne", min2: "min. 2 personnes", btn: "Réserver sur WhatsApp",
      dPG: "Marina de Port Ghalib", dAD: "Plage d'Abu Dabbab", dHH: "Hurghada (tout hôtel)", dMA: "Ville de Marsa Alam",
      hi: "Bonjour Meko ! 👋 Je voudrais réserver un taxi :", fN: "Vol", mAd: "Adultes", mKid: "Enfants (5–11)", mInf: "Moins de 5 ans", prN: "Prix", pay: "paiement le jour même",
      ref: "Réf.", sent: "Envoyé via mantaalam.com", loc: "fr-FR", req: "Veuillez remplir ce champ.", less: "Moins", plus: "Plus" },
    nl: { fl: "Vluchtnummer", flPh: "bijv. LH 1234", flErr: "Vul je vluchtnummer in (bijv. LH 1234), zodat de chauffeur je vlucht kan volgen.", h: "Boek je taxi", sub: "Vaste prijs per auto · luchthaventoeslag inbegrepen · betalen op de dag zelf", subR: "Van je hotel naar elke bestemming · betalen op de dag zelf",
      arr: "Aankomst", dep: "Vertrek", ride: "Andere rit", air: "Luchthaven", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Je hotel", from: "Van (je hotel)", ph: "Typ de naam van je hotel…", to: "Naar", toPh: "Waarheen? bijv. Port Ghalib",
      none: "Staat het er niet bij? Laat je hotelnaam staan, dan sturen we je de prijs via WhatsApp.", noneTo: "Typ een willekeurige plek: we sturen je de prijs via WhatsApp.", base: "onze basis",
      pax: "Personen", adL: "Volwassenen", kidL: "Kinderen", infL: "Jonger dan 5", car: "Auto", suv: "SUV", van: "Minibus", more: "Meer dan 8 personen? Stuur ons een bericht op WhatsApp.",
      date: "Datum", tA: "Landingstijd", tD: "Ophaaltijd", price: "Jouw prijs", ask: "via WhatsApp", per: "per auto, enkele reis", pp: "per persoon", min2: "min. 2 personen", btn: "Boek via WhatsApp",
      dPG: "Jachthaven Port Ghalib", dAD: "Strand Abu Dabbab", dHH: "Hurghada (elk hotel)", dMA: "Marsa Alam stad",
      hi: "Hoi Meko! 👋 Ik wil graag een taxi boeken:", fN: "Vlucht", mAd: "Volwassenen", mKid: "Kinderen (5–11)", mInf: "Jonger dan 5 jaar", prN: "Prijs", pay: "betalen op de dag zelf",
      ref: "Ref.", sent: "Verstuurd via mantaalam.com", loc: "nl-NL", req: "Vul dit veld in.", less: "Minder", plus: "Meer" },
    ro: { fl: "Numărul zborului", flPh: "ex. LH 1234", flErr: "Scrie numărul zborului (ex. LH 1234), ca șoferul să-ți poată urmări zborul.", h: "Rezervă taxiul", sub: "Preț fix pe mașină · taxa de aeroport inclusă · plătești în ziua cursei", subR: "De la hotel oriunde vrei · plătești în ziua cursei",
      arr: "Sosire", dep: "Plecare", ride: "Altă cursă", air: "Aeroport", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Hotelul tău", from: "De la (hotelul tău)", ph: "Scrie numele hotelului…", to: "Până la", toPh: "Unde mergi? ex. Port Ghalib",
      none: "Nu e pe listă? Lasă numele hotelului și îți trimitem prețul pe WhatsApp.", noneTo: "Scrie orice loc: îți trimitem prețul pe WhatsApp.", base: "baza noastră",
      pax: "Persoane", adL: "Adulți", kidL: "Copii", infL: "Sub 5 ani", car: "Mașină", suv: "SUV", van: "Microbuz", more: "Sunteți mai mult de 8? Scrie-ne pe WhatsApp.",
      date: "Data", tA: "Ora aterizării", tD: "Ora preluării", price: "Prețul tău", ask: "pe WhatsApp", per: "pe mașină, un sens", pp: "de persoană", min2: "min. 2 persoane", btn: "Rezervă pe WhatsApp",
      dPG: "Portul Port Ghalib", dAD: "Plaja Abu Dabbab", dHH: "Hurghada (orice hotel)", dMA: "Orașul Marsa Alam",
      hi: "Bună, Meko! 👋 Aș vrea să rezerv un taxi:", fN: "Zbor", mAd: "Adulți", mKid: "Copii (5–11)", mInf: "Sub 5 ani", prN: "Preț", pay: "plata în ziua cursei",
      ref: "Ref.", sent: "Trimis de pe mantaalam.com", loc: "ro-RO", req: "Completează acest câmp.", less: "Mai puțin", plus: "Mai mult" },
    en: { fl: "Flight number", flPh: "e.g. LH 1234", flErr: "Please enter your flight number (e.g. LH 1234), so the driver can track your flight.", h: "Book your taxi", sub: "Fixed price per car · airport fee included · pay on the day", subR: "From your hotel to anywhere · pay on the day",
      arr: "Arrival", dep: "Departure", ride: "Other ride", air: "Airport", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Your hotel", from: "From (your hotel)", ph: "Type your hotel name…", to: "To", toPh: "Where to? e.g. Port Ghalib",
      none: "Not in the list? Keep your hotel name and we'll send you the price on WhatsApp.", noneTo: "Type any place: we'll send you the price on WhatsApp.", base: "our base",
      pax: "People", adL: "Adults", kidL: "Children", infL: "Under 5", car: "Car", suv: "SUV", van: "Minivan", more: "More than 8 people? Write to us on WhatsApp.",
      date: "Date", tA: "Landing time", tD: "Pickup time", price: "Your price", ask: "on WhatsApp", per: "per car, one way", pp: "per person", min2: "min. 2 people", btn: "Book on WhatsApp",
      dPG: "Port Ghalib marina", dAD: "Abu Dabbab beach", dHH: "Hurghada (any hotel)", dMA: "Marsa Alam town",
      hi: "Hi Meko! 👋 I'd like to book a taxi:", fN: "Flight", mAd: "Adults", mKid: "Children (5–11)", mInf: "Under 5 years", prN: "Price", pay: "pay on the day",
      ref: "Ref", sent: "Sent via mantaalam.com", loc: "en-GB", req: "Please fill in this field.", less: "Fewer", plus: "More" },
    de: { fl: "Flugnummer", flPh: "z. B. LH 1234", flErr: "Bitte geben Sie Ihre Flugnummer ein (z. B. LH 1234), damit der Fahrer Ihren Flug verfolgen kann.", h: "Taxi buchen", sub: "Festpreis pro Auto · inkl. Flughafengebühr · Zahlung am Tag", subR: "Vom Hotel zu jedem Ziel · Zahlung am Tag",
      arr: "Ankunft", dep: "Abreise", ride: "Andere Fahrt", air: "Flughafen", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Ihr Hotel", from: "Von (Ihr Hotel)", ph: "Hotelnamen eingeben…", to: "Nach", toPh: "Wohin? z. B. Port Ghalib",
      none: "Nicht in der Liste? Lassen Sie Ihren Hotelnamen stehen, wir schicken Ihnen den Preis per WhatsApp.", noneTo: "Geben Sie ein beliebiges Ziel ein: Den Preis schicken wir per WhatsApp.", base: "unser Standort",
      pax: "Personen", adL: "Erwachsene", kidL: "Kinder", infL: "Unter 5", car: "Auto", suv: "SUV", van: "Minivan", more: "Mehr als 8 Personen? Schreiben Sie uns per WhatsApp.",
      date: "Datum", tA: "Landezeit", tD: "Abholzeit", price: "Ihr Preis", ask: "per WhatsApp", per: "pro Auto, einfache Fahrt", pp: "pro Person", min2: "ab 2 Personen", btn: "Per WhatsApp buchen",
      dPG: "Port Ghalib Marina", dAD: "Abu Dabbab Strand", dHH: "Hurghada (jedes Hotel)", dMA: "Marsa Alam Stadt",
      hi: "Hallo Meko! 👋 Ich möchte ein Taxi buchen:", fN: "Flug", mAd: "Erwachsene", mKid: "Kinder (5–11)", mInf: "Unter 5 Jahren", prN: "Preis", pay: "Zahlung am Tag",
      ref: "Ref", sent: "Gesendet über mantaalam.com", loc: "de-DE", req: "Bitte füllen Sie dieses Feld aus.", less: "Weniger", plus: "Mehr" },
    it: { fl: "Numero di volo", flPh: "es. LH 1234", flErr: "Inserisci il numero di volo (es. LH 1234), così l'autista può seguire il tuo volo.", h: "Prenota il taxi", sub: "Prezzo fisso ad auto · tassa aeroportuale inclusa · paghi il giorno stesso", subR: "Dal tuo hotel a qualsiasi meta · paghi il giorno stesso",
      arr: "Arrivo", dep: "Partenza", ride: "Altra corsa", air: "Aeroporto", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Il tuo hotel", from: "Da (il tuo hotel)", ph: "Scrivi il nome dell'hotel…", to: "A", toPh: "Dove? es. Port Ghalib",
      none: "Non è in lista? Lascia il nome dell'hotel e ti mandiamo il prezzo su WhatsApp.", noneTo: "Scrivi qualsiasi luogo: ti mandiamo il prezzo su WhatsApp.", base: "la nostra base",
      pax: "Persone", adL: "Adulti", kidL: "Bambini", infL: "Sotto i 5", car: "Auto", suv: "SUV", van: "Minivan", more: "Più di 8 persone? Scrivici su WhatsApp.",
      date: "Data", tA: "Ora di atterraggio", tD: "Ora di partenza", price: "Il tuo prezzo", ask: "su WhatsApp", per: "ad auto, solo andata", pp: "a persona", min2: "min. 2 persone", btn: "Prenota su WhatsApp",
      dPG: "Marina di Port Ghalib", dAD: "Spiaggia di Abu Dabbab", dHH: "Hurghada (qualsiasi hotel)", dMA: "Marsa Alam città",
      hi: "Ciao Meko! 👋 Vorrei prenotare un taxi:", fN: "Volo", mAd: "Adulti", mKid: "Bambini (5–11)", mInf: "Sotto i 5 anni", prN: "Prezzo", pay: "pagamento il giorno stesso",
      ref: "Rif", sent: "Inviato da mantaalam.com", loc: "it-IT", req: "Compila questo campo.", less: "Meno", plus: "Più" },
    pl: { fl: "Numer lotu", flPh: "np. LH 1234", flErr: "Podaj numer lotu (np. LH 1234), aby kierowca mógł śledzić Twój lot.", h: "Zarezerwuj taksówkę", sub: "Stała cena za auto · z opłatą lotniskową · płatność w dniu przejazdu", subR: "Z hotelu w dowolne miejsce · płatność w dniu przejazdu",
      arr: "Przylot", dep: "Wylot", ride: "Inny kurs", air: "Lotnisko", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Twój hotel", from: "Skąd (twój hotel)", ph: "Wpisz nazwę hotelu…", to: "Dokąd", toPh: "Dokąd? np. Port Ghalib",
      none: "Nie ma go na liście? Zostaw nazwę hotelu, a podamy cenę na WhatsAppie.", noneTo: "Wpisz dowolne miejsce: cenę podamy na WhatsAppie.", base: "nasza baza",
      pax: "Osoby", adL: "Dorośli", kidL: "Dzieci", infL: "Poniżej 5 lat", car: "Auto", suv: "SUV", van: "Minivan", more: "Więcej niż 8 osób? Napisz do nas na WhatsAppie.",
      date: "Data", tA: "Godzina lądowania", tD: "Godzina odbioru", price: "Twoja cena", ask: "na WhatsAppie", per: "za auto, w jedną stronę", pp: "za osobę", min2: "min. 2 osoby", btn: "Rezerwuj przez WhatsApp",
      dPG: "Marina Port Ghalib", dAD: "Plaża Abu Dabbab", dHH: "Hurghada (dowolny hotel)", dMA: "Marsa Alam miasto",
      hi: "Cześć Meko! 👋 Chcę zarezerwować taksówkę:", fN: "Lot", mAd: "Dorośli", mKid: "Dzieci (5–11)", mInf: "Poniżej 5 lat", prN: "Cena", pay: "płatność w dniu przejazdu",
      ref: "Nr", sent: "Wysłano z mantaalam.com", loc: "pl-PL", req: "Wypełnij to pole.", less: "Mniej", plus: "Więcej" },
    cs: { fl: "Číslo letu", flPh: "např. LH 1234", flErr: "Zadejte prosím číslo letu (např. LH 1234), aby řidič mohl sledovat váš let.", h: "Rezervujte taxi", sub: "Pevná cena za auto · letištní poplatek v ceně · platba v den jízdy", subR: "Z hotelu kamkoli · platba v den jízdy",
      arr: "Přílet", dep: "Odlet", ride: "Jiná jízda", air: "Letiště", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Váš hotel", from: "Odkud (váš hotel)", ph: "Napište název hotelu…", to: "Kam", toPh: "Kam? např. Port Ghalib",
      none: "Není v seznamu? Nechte název hotelu a cenu vám pošleme přes WhatsApp.", noneTo: "Napište jakékoli místo: cenu vám pošleme přes WhatsApp.", base: "naše základna",
      pax: "Osoby", adL: "Dospělí", kidL: "Děti", infL: "Mladší 5 let", car: "Auto", suv: "SUV", van: "Minivan", more: "Více než 8 osob? Napište nám přes WhatsApp.",
      date: "Datum", tA: "Čas přistání", tD: "Čas vyzvednutí", price: "Vaše cena", ask: "přes WhatsApp", per: "za auto, jedním směrem", pp: "za osobu", min2: "min. 2 osoby", btn: "Rezervovat přes WhatsApp",
      dPG: "Marina Port Ghalib", dAD: "Pláž Abu Dabbab", dHH: "Hurghada (jakýkoli hotel)", dMA: "Marsa Alam město",
      hi: "Ahoj Meko! 👋 Chci si rezervovat taxi:", fN: "Let", mAd: "Dospělí", mKid: "Děti (5–11)", mInf: "Mladší 5 let", prN: "Cena", pay: "platba v den jízdy",
      ref: "Č.", sent: "Odesláno z mantaalam.com", loc: "cs-CZ", req: "Vyplňte prosím toto pole.", less: "Méně", plus: "Více" }
  };
  var L = T[document.documentElement.lang] || T.en;
  var RV = {
    fr: { rt: "Vérifiez vos informations", rx: "Si tout est correct, envoyez-le à Meko sur WhatsApp. Il confirme généralement sous 2 heures.", rb: "Confirmer et envoyer sur WhatsApp", st: "Presque fini !", sx: "Appuyez sur envoyer dans WhatsApp. Meko confirme généralement sous 2 heures.", sb: "Rouvrir WhatsApp", ed: "Modifier", lr: "Trajet", lg: "Voyageurs", lv: "Véhicule" },
    nl: { rt: "Controleer je gegevens", rx: "Klopt alles? Stuur het dan via WhatsApp naar Meko. Hij bevestigt meestal binnen 2 uur.", rb: "Bevestigen en via WhatsApp versturen", st: "Bijna klaar!", sx: "Tik in WhatsApp op versturen. Meko bevestigt meestal binnen 2 uur.", sb: "WhatsApp opnieuw openen", ed: "Gegevens wijzigen", lr: "Route", lg: "Gasten", lv: "Voertuig" },
    ro: { rt: "Verifică datele", rx: "Dacă totul e în regulă, trimite-i-le lui Meko pe WhatsApp. De obicei confirmă în cel mult 2 ore.", rb: "Confirmă și trimite pe WhatsApp", st: "Aproape gata!", sx: "Apasă „trimite” în WhatsApp. Meko confirmă de obicei în cel mult 2 ore.", sb: "Deschide din nou WhatsApp", ed: "Modifică datele", lr: "Traseu", lg: "Pasageri", lv: "Vehicul" },
    en: { rt: "Check your details", rx: "If everything is right, send it to Meko on WhatsApp. He usually confirms within 2 hours.", rb: "Confirm and send on WhatsApp", st: "Almost done!", sx: "Tap send in WhatsApp. Meko usually confirms within 2 hours.", sb: "Open WhatsApp again", ed: "Edit details", lr: "Route", lg: "Guests", lv: "Vehicle" },
    de: { rt: "Bitte prüfen Sie Ihre Angaben", rx: "Wenn alles stimmt, senden Sie es per WhatsApp an Meko. Er bestätigt meist innerhalb von 2 Stunden.", rb: "Bestätigen und per WhatsApp senden", st: "Fast geschafft!", sx: "Tippen Sie in WhatsApp auf Senden. Meko bestätigt meist innerhalb von 2 Stunden.", sb: "WhatsApp erneut öffnen", ed: "Angaben ändern", lr: "Strecke", lg: "Gäste", lv: "Fahrzeug" },
    it: { rt: "Controlla i tuoi dati", rx: "Se è tutto giusto, invialo a Meko su WhatsApp. Di solito conferma entro 2 ore.", rb: "Conferma e invia su WhatsApp", st: "Quasi fatto!", sx: "Premi invio su WhatsApp. Meko di solito conferma entro 2 ore.", sb: "Riapri WhatsApp", ed: "Modifica i dati", lr: "Percorso", lg: "Ospiti", lv: "Veicolo" },
    pl: { rt: "Sprawdź swoje dane", rx: "Jeśli wszystko się zgadza, wyślij to do Meko na WhatsApp. Zwykle potwierdza w ciągu 2 godzin.", rb: "Potwierdź i wyślij na WhatsApp", st: "Prawie gotowe!", sx: "Naciśnij wyślij w WhatsApp. Meko zwykle potwierdza w ciągu 2 godzin.", sb: "Otwórz WhatsApp ponownie", ed: "Zmień dane", lr: "Trasa", lg: "Goście", lv: "Pojazd" },
    cs: { rt: "Zkontrolujte své údaje", rx: "Pokud je vše v pořádku, pošlete to Mekovi přes WhatsApp. Obvykle potvrdí do 2 hodin.", rb: "Potvrdit a odeslat přes WhatsApp", st: "Skoro hotovo!", sx: "V WhatsAppu klepněte na odeslat. Meko obvykle potvrdí do 2 hodin.", sb: "Znovu otevřít WhatsApp", ed: "Upravit údaje", lr: "Trasa", lg: "Hosté", lv: "Vozidlo" }
  };
  var V = RV[document.documentElement.lang] || RV.en;
  var box = document.getElementById("taxiBook");
  if (!box) return;
  var D = [[L.dPG, "pg"], [L.dAD, "ad"], [L.dHH, "hh"], [L.dMA, ""], ["El Quseir", ""], ["Makadi Bay", ""], ["Sahl Hasheesh", ""], ["El Gouna", ""], ["Berenice", ""], ["Hamata", ""]]
    .concat(H.map(function (h) { return [h[0], ""]; }));

  var css = ".tb{background:var(--sand,#F4EBDC);border-radius:18px;padding:clamp(16px,3vw,24px);margin:16px 0 26px;scroll-margin-top:90px}" +
    ".tb h2{margin:0 0 2px}.tb-sub{margin:0 0 14px;color:var(--muted,#56687A);font-size:.85rem}" +
    ".tb-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-bottom:12px}" +
    ".tb-lab{display:block;font-size:.8rem;font-weight:700;color:var(--navy,#0C2C42);margin:0 0 5px}.tb-lab small{font-weight:500;color:var(--muted,#56687A);margin-inline-start:6px}" +
    ".tb-in{font:500 16px var(--sans,system-ui);padding:12px;border:1px solid #D6CBB6;border-radius:12px;background:#fff;color:var(--ink,#17242F);width:100%;min-height:48px}" +
    ".tb-row>div{min-width:0}.tb-in[type=date],.tb-in[type=time]{-webkit-appearance:none;appearance:none;display:block;min-width:0;max-width:100%;text-align:start;line-height:22px}.tb-in::-webkit-date-and-time-value{text-align:start}" +
    ".tb-in:focus{outline:2px solid var(--ocean,#14628C);outline-offset:1px}" +
    ".tb-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.tb-seg label{cursor:pointer;display:block}.tb-seg input{position:absolute;opacity:0;pointer-events:none}" +
    ".tb-seg span{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;height:100%;border:1px solid #D6CBB6;background:#fff;border-radius:12px;padding:8px 10px;font-weight:700;font-size:.95rem;color:var(--navy,#0C2C42);text-align:center;line-height:1.2}" +
    ".tb-seg input:checked+span{border-color:var(--navy,#0C2C42);background:var(--navy,#0C2C42);color:#fff}" +
    ".tb-seg input:focus-visible+span{outline:2px solid var(--ocean,#14628C);outline-offset:2px}.tb-seg.sm span{font-size:.9rem;min-height:44px}" +
    ".tb-seg.three{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.tb-seg.three span{flex-direction:column;gap:2px;padding:8px 4px;font-size:.85rem;min-height:56px}.tb-seg.three i{font-style:normal;font-size:1.15rem;line-height:1}" +
    ".tb-cb{position:relative;margin-bottom:12px}.tb-list{position:absolute;z-index:30;left:0;right:0;top:100%;margin:4px 0 0;padding:4px;list-style:none;background:#fff;border:1px solid #D6CBB6;border-radius:12px;max-height:290px;overflow-y:auto;box-shadow:0 10px 30px rgba(12,44,66,.16)}" +
    ".tb-list li{display:flex;justify-content:space-between;gap:12px;padding:11px 10px;border-radius:8px;cursor:pointer;font:500 .95rem var(--sans,system-ui);color:var(--ink,#17242F)}" +
    ".tb-list li b{font-family:var(--serif,Georgia);color:var(--navy,#0C2C42);white-space:nowrap}.tb-list li em{font-style:normal;color:var(--coral,#E9705E);font-size:.78rem;margin-inline-start:6px}" +
    ".tb-list li[aria-selected=true],.tb-list li:hover{background:#EEF5F8}.tb-list .tb-none{cursor:default;color:var(--muted,#56687A);font-size:.85rem}" +
    ".tb-ppl{background:#fff;border:1px solid #D6CBB6;border-radius:12px;padding:2px 6px 2px 12px;margin-bottom:12px}" +
    ".tb-pr{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:48px;padding:4px 0}.tb-pr+.tb-pr{border-top:1px solid #EFE7D8}" +
    ".tb-pt{font-weight:700;color:var(--navy,#0C2C42);font-size:.95rem}.tb-pt small{display:block;font-weight:500;color:var(--muted,#56687A);font-size:.78rem}" +
    ".tb-st{display:flex;align-items:center;gap:4px;flex:none}.tb-st button{width:38px;height:38px;border-radius:50%;border:1px solid #D6CBB6;background:var(--sand,#F4EBDC);font:700 1.2rem/1 var(--sans,system-ui);color:var(--navy,#0C2C42);cursor:pointer}" +
    ".tb-st button:disabled{opacity:.35;cursor:default}.tb-st output{min-width:28px;text-align:center;font:700 1.1rem var(--sans,system-ui);color:var(--navy,#0C2C42)}" +
    ".tb-tot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 18px;margin-top:4px;padding:14px 16px;background:#fff;border-radius:14px;border:1px solid #E2D9C8}" +
    ".tb-tot .tb-pl{font-size:.8rem;color:var(--muted,#56687A);font-weight:700}.tb-tot .tb-pv{display:block;font:700 2rem/1.05 var(--serif,Georgia);color:var(--navy,#0C2C42)}" +
    ".tb-tot .tb-rt{display:block;font-size:.8rem;color:var(--muted,#56687A)}.tb-tot .btn{flex:none}" +
    ".tb-done{background:#fff;border:1px solid #E2D9C8;border-radius:16px;overflow:hidden}.tb-done[hidden]{display:none}.tb-dh{background:var(--navy,#0C2C42);color:#fff;padding:18px 20px;display:flex;gap:12px;align-items:flex-start}" +
    ".tb-dh svg{width:28px;height:28px;flex:none;color:#4FD1C5;margin-top:2px}.tb-dh h3{color:#fff;margin:0 0 4px;font-size:1.25rem}.tb-dh p{margin:0;color:rgba(255,255,255,.85);font-size:.92rem}" +
    ".tb-sum{margin:0;padding:4px 20px}.tb-sum div{display:grid;grid-template-columns:6.5rem minmax(0,1fr);gap:12px;padding:10px 0;border-bottom:1px solid #EFE7D8}.tb-sum div[hidden]{display:none}" +
    ".tb-sum dt{color:var(--muted,#56687A);font-size:.9rem}.tb-sum dd{margin:0;font-weight:600;overflow-wrap:anywhere;white-space:pre-line}.tb-sum .tb-big dd{font-weight:700;color:var(--navy,#0C2C42)}" +
    ".tb-ref{padding:8px 20px 0;margin:0;color:var(--muted,#56687A);font-size:.9rem}.tb-ref b{color:var(--navy,#0C2C42);letter-spacing:.05em}" +
    ".tb-done .btn{display:flex;justify-content:center;margin:14px 20px 4px;width:calc(100% - 40px)}.tb-edit{display:block;background:none;border:0;color:var(--ocean,#14628C);text-decoration:underline;margin:0 auto 14px;padding:6px;font:500 .95rem var(--sans,system-ui);cursor:pointer}" +
    ".tb-err{color:#B42318;font-size:.85rem;font-weight:600;margin:8px 0 0}" +
    "@media(max-width:600px){.tb-tot{flex-direction:column;align-items:stretch}.tb-tot .btn{justify-content:center}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { s = String(s).toLowerCase(); try { s = s.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {} return s.replace(/[^a-z0-9]+/g, " ").trim(); }
  function pill(name, val, text, emo, on) {
    return '<label><input type="radio" name="' + name + '" value="' + val + '"' + (on ? " checked" : "") + '><span>' + (emo ? "<i aria-hidden=\"true\">" + emo + "</i>" : "") + esc(text) + "</span></label>";
  }
  function step(id, label, age) {
    return '<div class="tb-pr"><span class="tb-pt">' + esc(label) + '<small>' + age + '</small></span>' +
      '<span class="tb-st"><button type="button" data-k="' + id + '" data-d="-1" aria-label="' + esc(L.less + " – " + label) + '">−</button>' +
      '<output id="' + id + 'N" aria-live="polite"></output>' +
      '<button type="button" data-k="' + id + '" data-d="1" aria-label="' + esc(L.plus + " – " + label) + '">+</button></span></div>';
  }
  function cb(id, lab, ph) {
    return '<label class="tb-lab" for="' + id + '" id="' + id + 'L">' + esc(lab) + '</label>' +
      '<input class="tb-in" id="' + id + '" type="search" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + 'List" placeholder="' + esc(ph) + '">' +
      '<ul class="tb-list" id="' + id + 'List" role="listbox" hidden></ul>';
  }

  box.className = "tb";
  box.innerHTML =
    '<h2>' + esc(L.h) + '</h2><p class="tb-sub" id="tbSub">' + esc(L.sub) + '</p>' +
    '<form id="tbForm" novalidate>' +
    '<div class="tb-seg three" role="radiogroup" aria-label="' + esc(L.h) + '">' +
      pill("tbDir", "a", L.arr, "✈️", true) + pill("tbDir", "d", L.dep, "🏨") + pill("tbDir", "r", L.ride, "📍") + '</div>' +
    '<div class="tb-cb">' + cb("tbHotel", L.hotel, L.ph) + '</div>' +
    '<div id="tbAirB"><span class="tb-lab" id="tbAirL">' + esc(L.air) + '</span>' +
      '<div class="tb-seg sm" role="radiogroup" aria-labelledby="tbAirL">' + pill("tbAir", "r", L.rmf, "", true) + pill("tbAir", "h", L.hrg) + '</div>' +
      '<label class="tb-lab" for="tbFlight">' + esc(L.fl) + ' *</label><input class="tb-in" id="tbFlight" type="text" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="10" required aria-required="true" placeholder="' + esc(L.flPh) + '"></div>' +
    '<div class="tb-cb" id="tbToB" hidden>' + cb("tbTo", L.to, L.toPh) + '</div>' +
    '<span class="tb-lab">' + esc(L.pax) + '<small id="tbVeh"></small></span>' +
    '<div class="tb-ppl">' + step("tbAd", L.adL, "12+") + step("tbKid", L.kidL, "5–11") + step("tbInf", L.infL, "0–4") + '</div>' +
    '<div class="tb-row"><div><label class="tb-lab" for="tbDate">' + esc(L.date) + '</label><input class="tb-in" id="tbDate" type="date"></div>' +
      '<div><label class="tb-lab" for="tbTime" id="tbTimeL">' + esc(L.tA) + '</label><input class="tb-in" id="tbTime" type="time"></div></div>' +
    '<div class="tb-tot"><div><span class="tb-pl">' + esc(L.price) + '</span><span class="tb-pv" id="tbPrice">–</span><span class="tb-rt" id="tbRoute"></span></div>' +
    '<button class="btn btn-wa" type="submit"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>' + esc(L.btn) + '</span></button></div>' +
    '<p class="tb-err" id="tbErr" hidden></p></form>' +
    '<div class="tb-done" id="tbDone" hidden aria-live="polite"><div class="tb-dh"><svg aria-hidden="true"><use href="#i-check"/></svg><div><h3 id="tbDT">' + esc(V.rt) + '</h3><p id="tbDX">' + esc(V.rx) + '</p></div></div>' +
    '<dl class="tb-sum"><div><dt>' + esc(V.lr) + '</dt><dd id="tbSR"></dd></div><div><dt>' + esc(L.date) + '</dt><dd id="tbSD"></dd></div>' +
    '<div><dt id="tbSTL"></dt><dd id="tbST"></dd></div><div><dt>' + esc(V.lg) + '</dt><dd id="tbSG"></dd></div><div><dt>' + esc(V.lv) + '</dt><dd id="tbSV"></dd></div>' +
    '<div id="tbSFlW"><dt>' + esc(L.fl) + '</dt><dd id="tbSFl"></dd></div>' +
    '<div class="tb-big"><dt>' + esc(L.prN) + '</dt><dd id="tbSP"></dd></div></dl>' +
    '<p class="tb-ref">' + esc(L.ref) + ' <b id="tbSF"></b></p>' +
    '<button type="button" class="btn btn-wa" id="tbSend"><svg aria-hidden="true"><use href="#i-wa"/></svg><span id="tbSB">' + esc(V.rb) + '</span></button>' +
    '<button type="button" class="tb-edit" id="tbEdit">' + esc(V.ed) + '</button></div>';

  function $(id) { return document.getElementById(id); }
  var form = $("tbForm"), hin = $("tbHotel"), tin = $("tbTo"), veh = $("tbVeh"), sub = $("tbSub"),
      price = $("tbPrice"), route = $("tbRoute"), dt = $("tbDate"), tm = $("tbTime"), tl = $("tbTimeL"), err = $("tbErr");
  var chosen = null, dest = null;
  var N = { tbAd: 2, tbKid: 0, tbInf: 0 }, MIN = { tbAd: 1, tbKid: 0, tbInf: 0 }, MAXP = 8;
  function radio(n) { return form.querySelector('input[name="' + n + '"]:checked').value; }
  function setR(n, v) { var r = form.querySelector('input[name="' + n + '"][value="' + v + '"]'); if (r) r.checked = true; }
  function setDest(k) { for (var i = 0; i < D.length; i++) if (D[i][1] === k) { dest = D[i]; tin.value = D[i][0]; } }
  try { var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); dt.min = t.toISOString().slice(0, 10); } catch (e) {}

  function isRide() { return radio("tbDir") === "r"; }
  function total() { return N.tbAd + N.tbKid + N.tbInf; }
  /* Same vehicles as the competitor: car up to 3 people, SUV 4, minivan 5-8 (everyone counts, babies too). */
  function vi() { var n = total(); return n <= 3 ? 0 : n === 4 ? 1 : 2; }
  function vName() { return [L.car, L.suv, L.van][vi()]; }
  function byVeh(car, van) { if (car == null) return null; return [car, Math.ceil(car * 1.5), van != null ? van : car * 2][vi()]; }
  function cost(h, d) {
    if (!h) return null;
    if (!isRide()) return radio("tbAir") === "r" ? byVeh(h[1], h[2]) : byVeh(h[3], h[4]);
    if (!d) return null;
    if (d[1] === "hh") return byVeh(h[5], null);
    return null;
  }
  function eur(v) { var d = v % 1 ? 2 : 0; try { return new Intl.NumberFormat(L.loc, { style: "currency", currency: "EUR", minimumFractionDigits: d, maximumFractionDigits: d }).format(v); } catch (e) { return "€" + v; } }
  function unit() { return L.per; }
  function path(ht) {
    if (isRide()) return ht + " → " + (tin.value.trim() || "…");
    var ap = radio("tbAir") === "r" ? L.rmfL : L.hrgL;
    return radio("tbDir") === "a" ? ap + " → " + ht : ht + " → " + ap;
  }

  /* Searchable list (combobox) */
  function combo(inp, items, label, priceOf, onPick, noneText) {
    var ul = $(inp.id + "List"), act = -1, shown = [];
    function render() {
      var q = norm(inp.value), out = [], all = items();
      for (var i = 0; i < all.length; i++) if (!q || norm(all[i][0]).indexOf(q) > -1) out.push(all[i]);
      shown = out; if (act >= out.length) act = out.length - 1;
      ul.innerHTML = out.length ? out.map(function (it, i) {
        var p = priceOf(it);
        return '<li role="option" id="' + inp.id + 'o' + i + '" data-i="' + i + '" aria-selected="' + (i === act) + '"><span>' + label(it) + "</span>" +
          (p === undefined ? "" : "<b>" + (p ? eur(p) : esc(L.ask)) + "</b>") + "</li>";
      }).join("") : '<li class="tb-none">' + esc(noneText) + "</li>";
      inp.setAttribute("aria-activedescendant", act > -1 ? inp.id + "o" + act : "");
    }
    function open() { ul.hidden = false; inp.setAttribute("aria-expanded", "true"); render(); }
    function close() { ul.hidden = true; inp.setAttribute("aria-expanded", "false"); act = -1; }
    function pick(it) { inp.value = it[0]; close(); onPick(it); }
    function move(d) { if (ul.hidden) open(); act = Math.max(0, Math.min(shown.length - 1, act + d)); render(); var a = $(inp.id + "o" + act); if (a) a.scrollIntoView({ block: "nearest" }); }
    inp.addEventListener("focus", open);
    inp.addEventListener("input", function () {
      act = -1; var q = norm(inp.value), all = items(), m = null;
      for (var i = 0; i < all.length; i++) if (norm(all[i][0]) === q) m = all[i];
      onPick(m); open();
    });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter" && !ul.hidden && act > -1 && shown[act]) { e.preventDefault(); pick(shown[act]); }
      else if (e.key === "Escape") close();
    });
    ul.addEventListener("mousedown", function (e) { e.preventDefault(); });
    ul.addEventListener("click", function (e) { var li = e.target.closest("li[data-i]"); if (li) pick(shown[+li.getAttribute("data-i")]); });
    inp.addEventListener("blur", function () { setTimeout(close, 120); });
    return { render: function () { if (!ul.hidden) render(); }, close: close };
  }
  var hc = combo(hin, function () { return H; },
    function (h) { return esc(h[0]) + (h === H[0] ? "<em>" + esc(L.base) + "</em>" : ""); },
    function (h) { return isRide() ? undefined : cost(h); },
    function (h) { chosen = h; update(); }, L.none);
  var dc = combo(tin, function () { return D; },
    function (d) { return esc(d[0]); },
    function (d) { var p = chosen ? cost(chosen, d) : null; return p ? p : undefined; },
    function (d) { dest = d; update(); }, L.noneTo);

  function update() {
    var ride = isRide();
    for (var k in N) {
      $(k + "N").textContent = N[k];
      form.querySelector('[data-k="' + k + '"][data-d="-1"]').disabled = N[k] <= MIN[k];
      form.querySelector('[data-k="' + k + '"][data-d="1"]').disabled = total() >= MAXP;
    }
    veh.textContent = "· " + vName();
    sub.textContent = ride ? L.subR : L.sub;
    $("tbHotelL").textContent = ride ? L.from : L.hotel;
    $("tbAirB").hidden = ride; $("tbToB").hidden = !ride;
    tl.textContent = radio("tbDir") === "a" ? L.tA : L.tD;
    var p = cost(chosen, dest), ht = chosen ? chosen[0] : (hin.value.trim() || L.hotel);
    var asked = hin.value.trim() && (!ride || tin.value.trim());
    price.textContent = p ? eur(p) : (asked ? L.ask : "–");
    route.textContent = path(ht) + (p ? " · " + unit() : "");
    hc.render(); dc.render();
  }
  form.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button[data-k]") : null;
    if (!b) return;
    var k = b.getAttribute("data-k"), d = +b.getAttribute("data-d");
    if (d > 0 && total() >= MAXP) { err.textContent = L.more; err.hidden = false; return; }
    if (d < 0 && N[k] <= MIN[k]) return;
    N[k] += d; err.hidden = true; update();
  });
  document.addEventListener("click", function (e) { if (!box.contains(e.target)) { hc.close(); dc.close(); } });
  form.addEventListener("change", function (e) { if (/^tb(Dir|Air)$/.test(e.target.name)) { err.hidden = true; update(); } });

  try {
    var qs = new URLSearchParams(location.search), qa = qs.get("air"), qr = qs.get("ride");
    if (qa === "r" || qa === "h") setR("tbAir", qa);
    if (qr === "pg" || qr === "ad") { setR("tbDir", "r"); setDest(qr); }
  } catch (e) {}
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("[data-air],[data-ride]") : null;
    if (!a) return; e.preventDefault();
    if (a.hasAttribute("data-ride")) { setR("tbDir", "r"); setDest(a.getAttribute("data-ride")); }
    else { if (isRide()) setR("tbDir", "a"); setR("tbAir", a.getAttribute("data-air")); }
    update(); box.scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(function () { hin.focus(); }, 400);
  });

  function fmt(s) { var p = s.split("-"); if (p.length !== 3) return s; try { return new Intl.DateTimeFormat(L.loc, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date(+p[0], +p[1] - 1, +p[2])); } catch (e) { return p[2] + "." + p[1] + "." + p[0]; } }
  function ref(s) { var a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = ""; for (var i = 0; i < 3; i++) r += a.charAt(Math.floor(Math.random() * a.length)); var p = s.split("-"); return "TX-" + (p.length === 3 ? p[2] + p[1] : "") + "-" + r; }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); err.hidden = true;
    var ride = isRide(), need = ride ? [hin, tin, dt, tm] : [hin, dt, tm];
    for (var i = 0; i < need.length; i++) if (!need[i].value.trim()) { err.textContent = L.req; err.hidden = false; need[i].focus(); return; }
    var fl = $("tbFlight"), fv = fl.value.toUpperCase().replace(/\s+/g, " ").trim();
    if (!ride && !/^(?=.*\d)[A-Z0-9][A-Z0-9 \-]{2,9}$/.test(fv)) { err.textContent = L.flErr; err.hidden = false; fl.focus(); return; }
    fl.value = fv;
    var arr = radio("tbDir") === "a", ht = hin.value.trim(), p = cost(chosen, dest);
    var ppl = L.mAd + ": " + N.tbAd + (N.tbKid ? " · " + L.mKid + ": " + N.tbKid : "") + (N.tbInf ? " · " + L.mInf + ": " + N.tbInf : "");
    var rf = ref(dt.value);
    var m = L.hi + "\n\n🚕 *" + path(ht) + "*\n" +
      "📅 " + fmt(dt.value) + " · 🕐 " + tm.value + " (" + (arr ? L.tA : L.tD) + ")" +
      "\n👥 " + ppl + "\n🚗 " + vName() + (ride ? "" : "\n✈️ " + L.fN + ": " + fv) +
      "\n\n💶 *" + L.prN + ": " + (p ? eur(p) : L.ask) + "*" + (p ? " (" + unit() + ", " + L.pay + ")" : "") +
      "\n\n" + L.ref + ": " + rf + "\n_" + L.sent + "_";
    url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(m);
    $("tbSR").textContent = path(ht); $("tbSD").textContent = fmt(dt.value);
    $("tbSTL").textContent = arr ? L.tA : L.tD; $("tbST").textContent = tm.value;
    $("tbSG").textContent = ppl.split(" · ").join("\n"); $("tbSV").textContent = vName(); $("tbSFlW").hidden = ride; $("tbSFl").textContent = ride ? "" : fv;
    $("tbSP").textContent = p ? eur(p) + " · " + unit() + ", " + L.pay : L.ask; $("tbSF").textContent = rf;
    $("tbDT").textContent = V.rt; $("tbDX").textContent = V.rx; $("tbSB").textContent = V.rb;
    form.hidden = true; sub.hidden = true; done.hidden = false;
    try { box.scrollIntoView({ block: "start" }); } catch (x) {}
  });
  var url = "", done = $("tbDone");
  $("tbSend").addEventListener("click", function () {
    var w = window.open(url, "_blank"); if (w) { w.opener = null; } else { location.href = url; }
    $("tbDT").textContent = V.st; $("tbDX").textContent = V.sx; $("tbSB").textContent = V.sb;
  });
  $("tbEdit").addEventListener("click", function () {
    done.hidden = true; form.hidden = false; sub.hidden = false;
    try { box.scrollIntoView({ block: "start" }); } catch (x) {}
  });

  update();
})();
