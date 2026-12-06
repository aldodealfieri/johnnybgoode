/*
  MENU DI JOHNNY B. GOODE - qui si modificano piatti e prezzi.

  Ogni piatto è una riga così:
    { n: "Nome del piatto", d: "Ingredienti o descrizione", p: 7.5 },

  - n = nome (obbligatorio)
  - d = descrizione / ingredienti (facoltativa, si può togliere)
  - p = prezzo, SENZA simbolo euro e con il PUNTO per i decimali (7.5 = 7,50 €)
  - s: true = aggiunge il simbolo del ghiaccio (può contenere ingredienti surgelati)
  - nuovo: true = aggiunge il badge "Novità"
  - c = codice del panino, es. c: "J1" (facoltativo)
  - Per i piatti con più misure (birre): v: [["33 cl", 5], ["50 cl", 7]] al posto di p

  Attenzione: ogni riga finisce con la virgola e i nomi stanno tra virgolette.
  Per aggiungere un piatto copia una riga, incollala sotto e cambia i dati.
*/

const MENU = [
  {
    nome: "Birre",
    gruppi: [
      {
        titolo: "Alla spina",
        piatti: [
          { n: "Löwenbräu Urtyp", v: [["20 cl", 3], ["40 cl", 5], ["1 lt", 12]] },
          { n: "Leffe Rouge", v: [["33 cl", 5], ["50 cl", 7], ["1 lt", 14]] },
          { n: "Leffe Blonde", v: [["33 cl", 5], ["50 cl", 7], ["1 lt", 14]] },
          { n: "Leffe Rituel 9°", v: [["30 cl", 5.5], ["50 cl", 7.5], ["1 lt", 15]] },
          { n: "Tennent's Super", v: [["20 cl", 3.5], ["40 cl", 6.5], ["1 lt", 15]] },
          { n: "Franziskaner Weissbier", v: [["33 cl", 4], ["50 cl", 6], ["1 lt", 12]] },
        ],
      },
      {
        titolo: "In bottiglia",
        piatti: [
          { n: "Corona", d: "35 cl", p: 4 },
          { n: "Ceres Strong Ale", d: "33 cl", p: 4 },
          { n: "Guinness", d: "33 cl", p: 4 },
          { n: "Birra gluten free", d: "33 cl", p: 4.5 },
          { n: "Tourtel analcolica", d: "33 cl", p: 3 },
        ],
      },
    ],
  },
  {
    nome: "Soft drinks",
    gruppi: [
      {
        piatti: [
          { n: "Coca Cola alla spina", v: [["33 cl", 2.5], ["50 cl", 4]] },
          { n: "Coca Cola in vetro", d: "33 cl", p: 2.5 },
          { n: "Coca Cola Zero in vetro", d: "33 cl", p: 2.5 },
          { n: "Fanta in vetro", d: "33 cl", p: 2.5 },
          { n: "Sprite in vetro", d: "33 cl", p: 2.5 },
          { n: "Acqua Electa minerale naturale in vetro", d: "50 cl", p: 1.5 },
          { n: "Acqua Ferrarelle minerale in vetro", d: "50 cl", p: 1.5 },
          { n: "Fuze Tea a pesca", p: 3 },
          { n: "Fuze Tea al limone", p: 3 },
        ],
      },
    ],
  },
  {
    nome: "Antipasti",
    gruppi: [
      {
        piatti: [
          { n: "Salamini sott'olio, porzione grande", d: "Con provola, funghi muschio e olive.", p: 13 },
          { n: "Salamini sott'olio, porzione media", d: "Con provola, funghi muschio e olive.", p: 7 },
          { n: "Bruschetta Amalfi", d: "Provola, pomodorini.", p: 7 },
          { n: "Bruschetta Parma", d: "Crudo, provola.", p: 8 },
          { n: "Bruschetta Bresaola", d: "Bresaola, rucola, limone, provola, grana, olio.", p: 9 },
          { n: "Bruschetta Mortadella", d: "Mortadella IGP, stracciata di bufala, crema di pistacchio.", p: 10 },
          { n: "Bruschetta Salmone", d: "Maionese, salmone, uova di lompo.", p: 10 },
          { n: "Bruschetta Johnny B. Goode", d: "Salsiccia, provola, friarielli.", p: 9 },
          { n: "Mais all'insalata", p: 4 },
          { n: "Mais al burro", p: 5 },
          { n: "Mais, prosciutto cotto e formaggio", p: 6 },
        ],
      },
    ],
  },
  {
    nome: "Sfizierie",
    gruppi: [
      {
        piatti: [
          { n: "Patate fritte", p: 4, s: true },
          { n: "Patate americane", p: 4.5, s: true },
          { n: "Patate fritte con wurstel", p: 5, s: true },
          { n: "Patate fritte con formaggio", p: 5 },
          { n: "Patate fritte con salsiccia", p: 5.5, s: true },
          { n: "Patate americane con salsiccia", p: 6, s: true },
          { n: "Patate fritte con kebab", p: 5.5, s: true },
          { n: "Patate fritte con kebab e formaggio", p: 6.5, s: true },
          { n: "Patate fritte Johnny B. Goode", d: "Con salsiccia e formaggio.", p: 6.5, s: true },
          { n: "Patate fritte con polpettine e formaggio", p: 6.5, s: true },
          { n: "Patate a barchetta", p: 4.5, s: true },
          { n: "Patate a barchetta con salsiccia", p: 5.5, s: true },
          { n: "Patate a barchetta con polpettine e fonduta", p: 8.5, s: true },
          { n: "Patate chips fresche", p: 4.5 },
          { n: "Patate chips fresche e fonduta", p: 7 },
          { n: "Misto Johnny B. Goode", d: "Per 2 persone.", p: 13.5, s: true },
          { n: "Speedy Bandidos", d: "Filetti di pollo croccanti.", p: 7, s: true },
          { n: "Chik'n Double Stick", d: "4 pezzi.", p: 7, s: true },
          { n: "Nuggets di pollo", d: "6 pezzi.", p: 6, s: true },
          { n: "Chele di granchio", d: "5 pezzi.", p: 6, s: true },
          { n: "Jalapenos messicani", d: "4 pezzi.", p: 6, s: true },
          { n: "Anelli di cipolla", d: "6 pezzi.", p: 4, s: true },
          { n: "Chicken 'n Bacon", d: "4 pezzi.", p: 7.5, s: true },
          { n: "Alette di pollo", d: "5 pezzi.", p: 6.5, s: true },
          { n: "Mozzarella sticks", d: "6 pezzi.", p: 6, s: true },
        ],
      },
    ],
  },
  {
    nome: "Insalatone",
    gruppi: [
      {
        piatti: [
          { n: "Johnny B. Goode", d: "Insalata capricciosa con maionese, olive, pomodori, mais, provola.", p: 10 },
          { n: "Caraibi", d: "Insalata capricciosa con maionese, pomodori, filetto di tonno all'olio d'oliva (200 gr.), mais, provola, olive.", p: 10 },
          { n: "Hawaii", d: "Insalata, pomodori, mais, rucola, filetto di tonno all'olio d'oliva (200 gr.), provola, olive.", p: 10 },
          { n: "Cuba", d: "Bresaola, rucola, grana, olive.", p: 10 },
          { n: "Chicken", d: "Insalata, pomodori, mais, cotoletta di pollo, provola.", p: 10, s: true },
          { n: "Positano", d: "Basilico, insalata, provola, pomodori, origano, olio extravergine.", p: 10 },
          { n: "Caesar", d: "Insalata, rucola, petto di pollo, pomodorini, grana, formaggio dolce, salsa caesar.", p: 10, s: true },
        ],
      },
    ],
  },
  {
    nome: "Piatti",
    gruppi: [
      {
        piatti: [
          { n: "Hamburger marchigiano Johnny B. Goode al piatto", d: "Hamburger di allevamento marchigiano (gr. 280) con patate americane.", p: 13 },
          { n: "Hamburger di Black Angus irlandese al piatto", d: "200 grammi, con chips fresche.", p: 13 },
          { n: "Carpaccio di Black Angus irlandese", d: "Carpaccio di Black Angus irlandese, rucola, pomodorini, scaglie di grana.", p: 13 },
          { n: "Misto carne", d: "Hamburger con provola, salsiccia con bacon, porchetta d'Ariccia, contorno a scelta.", p: 13 },
          { n: "Entrecote di allevamento marchigiano", d: "Entrecote (gr. 300), rucola, scaglie di grana.", p: 23 },
          { n: "Tagliata di entrecote di allevamento marchigiano", d: "Tagliata di entrecote (gr. 300), rucola, scaglie di grana.", p: 23 },
          { n: "Filetto di allevamento marchigiano", d: "Filetto (gr. 300), rucola, scaglie di grana.", p: 25 },
          { n: "Tagliata di filetto di allevamento marchigiano", d: "300 grammi circa, con rucola e scaglie di grana.", p: 25 },
          { n: "Petto di pollo", d: "Con rucola, scaglie di grana e crema di aceto balsamico.", p: 12, s: true },
          { n: "Porzione di parmigiana di melanzane con ragù", p: 6 },
          { n: "Porzione di parmigiana di melanzane bianca con prosciutto cotto", p: 6 },
          { n: "Hamburger vegetariano al piatto con verdure grigliate", p: 12, s: true },
        ],
      },
    ],
  },
  {
    nome: "Panini gourmet",
    gruppi: [
      {
        piatti: [
          { n: "Richmond", nuovo: true, d: "Carpaccio di Black Angus irlandese, pesto di basilico home made, stracciata di bufala, pomodorini confit home made.", p: 12 },
          { n: "Denver", nuovo: true, d: "Hamburger di maialino nero affumicato 150 grammi, provola, bacon texano, crema di patate (home made).", p: 11 },
          { n: "Harlem", nuovo: true, d: "Hamburger di Black Angus irlandese 200 grammi, provola, cipolla di Tropea caramellata, chips fresche croccanti, pomodorini confit, rucola, bacon texano.", p: 13 },
          { n: "Naples", nuovo: true, d: "Hamburger di maialino nero affumicato 150 grammi, provola, crema di friarielli (home made), tarallo napoletano sbriciolato.", p: 11 },
          { n: "Time Square", d: "Hamburger di allevamento marchigiano 150 grammi, mortadella IGP, crema di pistacchio con granella di pistacchio, stracciata di bufala.", p: 11 },
          { n: "Queens", d: "Cheddar, hamburger, bacon texano caramellato, uova, salsa barbecue.", p: 10 },
          { n: "Tropea Burger", d: "Hamburger di allevamento marchigiano (150 gr.), provola, cipolla di Tropea caramellata, bacon texano, salsa barbecue.", p: 10 },
          { n: "Little Italy", d: "Polpette, provola, parmigiana di melanzane, maionese.", p: 10 },
          { n: "Brooklyn", d: "Straccetti di pollo croccanti, insalata, bacon texano caramellato, fonduta, maionese, salsa barbecue.", p: 10 },
          { n: "Long Island", d: "Salsiccia sbriciolata, provola, patate Fryn' Dipp, fonduta di formaggio (home made), bacon texano caramellato, maionese.", p: 10 },
        ],
      },
    ],
  },
  {
    nome: "Panini",
    gruppi: [
      {
        titolo: "Cheesesteak e kebab",
        piatti: [
          { n: "Cheese Steak Johnny B. Goode", d: "Cipolla, straccetti di carne bovina, formaggio, parmigiana di melanzane, maionese.", p: 9 },
          { n: "Cheese Steak Completo", d: "Pomodoro, straccetti di carne bovina, cipolla, formaggio, insalata, maionese.", p: 9 },
          { n: "Cheese Steak Special", d: "Straccetti di carne bovina, cipolla, formaggio, bacon texano, patate, maionese.", p: 9, s: true },
          { n: "Kebab Completo", d: "Kebab, insalata, pomodoro, patate, cipolla, maionese.", p: 7.5, s: true },
          { n: "Kebab Johnny B. Goode", d: "Kebab, patate, bacon texano, formaggio, cipolla, maionese.", p: 7.5, s: true },
        ],
      },
      {
        titolo: "Porchetta di Ariccia",
        piatti: [
          { c: "J1", n: "Johnny B. Goode", d: "Porchetta d'Ariccia, provola, friarielli, maionese.", p: 8 },
          { c: "J2", n: "Big Johnny B. Goode", d: "Peperoni, porchetta d'Ariccia, provola.", p: 8 },
          { c: "J3", n: "Johnny B. Goode Special", d: "Porchetta d'Ariccia, provola, funghi, maionese.", p: 8 },
          { c: "J44", n: "New Johnny B. Goode", d: "Porchetta d'Ariccia, provola, carciofini sott'olio, maionese.", p: 8 },
        ],
      },
      {
        titolo: "Porchetta",
        piatti: [
          { c: "P4", n: "Elvis", d: "Porchetta, provola, salamini, maionese.", p: 8 },
          { c: "P5", n: "Marilyn Monroe", d: "Porchetta, crudo di Parma (18 mesi), formaggio salmonato, provola, maionese.", p: 8 },
          { c: "P6", n: "The Beatles", d: "Porchetta, provola, funghi, maionese.", p: 7 },
          { c: "P7", n: "New York", d: "Porchetta, provola, peperoni, maionese.", p: 7 },
          { c: "P8", n: "Arizona", d: "Porchetta, provola, melanzane all'olio, maionese.", p: 7 },
        ],
      },
      {
        titolo: "Salsiccia",
        piatti: [
          { c: "S9", n: "The Doors", d: "Salsiccia, provola, friarielli.", p: 7 },
          { c: "S10", n: "U2", d: "Salsiccia, prosciutto crudo di Parma (18 mesi di stagionatura), provola, maionese.", p: 8 },
          { c: "S11", n: "American Graffiti", d: "Salsiccia, bacon texano, provola, piccante, maionese.", p: 8 },
          { c: "S12", n: "Grease", d: "Salsiccia, provola, melanzane a funghetto, piccante.", p: 7.5 },
          { c: "S13", n: "Manhattan", d: "Salsiccia, provola, peperoni.", p: 7 },
          { c: "S14", n: "Little Rock", d: "Salsiccia, provola, patate, maionese, piccante.", p: 7, s: true },
        ],
      },
      {
        titolo: "Hamburger",
        piatti: [
          { c: "H15", n: "Jimi Hendrix", d: "Prosciutto cotto, hamburger, provola, maionese, ketchup.", p: 7 },
          { c: "H16", n: "Pink Floyd", d: "Hamburger, bacon texano, provola, maionese, ketchup.", p: 7 },
          { c: "H17", n: "Police", d: "Hamburger, prosciutto cotto, provola, funghi, maionese.", p: 7.5 },
          { c: "H18", n: "San Francisco", d: "Hamburger, prosciutto cotto, provola, melanzane a funghetto, maionese.", p: 7.5 },
          { c: "H19", n: "Hollywood", d: "Hamburger, insalata capricciosa con maionese, provola, pomodoro.", p: 7 },
          { c: "H20", n: "Fender", d: "Hamburger, bacon texano, provola, funghi, maionese, ketchup.", p: 7.5 },
          { c: "H21", n: "Cheeseburger", d: "Hamburger, formaggio, insalata, pomodoro, cipolla, maionese, ketchup.", p: 7 },
          { c: "H46", n: "Buffalo", d: "Hamburger, prosciutto cotto, formaggio, uova, maionese, ketchup.", p: 7.5 },
          { c: "H47", n: "Onion-Burger", d: "Hamburger, bacon texano, formaggio, anelli di cipolla, maionese, salsa barbecue.", p: 7.5 },
        ],
      },
      {
        titolo: "Wurstel",
        piatti: [
          { c: "W22", n: "B.B. King", d: "Wurstel, crudo di Parma (18 mesi di stagionatura), provola, maionese.", p: 7 },
          { c: "W23", n: "Bob Dylan", d: "Crauti, wurstel, ketchup.", p: 6 },
          { c: "W24", n: "Rolling Stones", d: "Wurstel, formaggio, maionese, ketchup.", p: 6 },
          { c: "W25", n: "Columbia", d: "Wurstel, prosciutto cotto, provola, maionese, ketchup.", p: 6.5 },
        ],
      },
      {
        titolo: "Panini vari",
        piatti: [
          { c: "M28", n: "Bee Gees", d: "Pollo, provola, peperoni, maionese.", p: 6.5, s: true },
          { c: "M29", n: "Genesis", d: "Pollo, prosciutto cotto, formaggio, pomodoro, maionese.", p: 6.5, s: true },
          { c: "M30", n: "Miles Davis", d: "Pollo, provola, insalata capricciosa con maionese, pomodoro.", p: 6.5, s: true },
          { c: "M31", n: "Aerosmith", d: "Filetto di tonno all'olio d'oliva (200 gr.), provola, pomodoro, maionese.", p: 8 },
          { c: "M32", n: "Ray Charles", d: "Bresaola, provola, ruchetta, pomodoro, scaglie di parmigiano, maionese.", p: 7.5 },
          { c: "M34", n: "Washington", d: "Prosciutto crudo di Parma (18 mesi di stagionatura), provola, pomodoro, maionese.", p: 7 },
          { c: "M36", n: "Canada", d: "Provola, pomodoro, basilico, maionese.", p: 6 },
          { c: "M37", n: "Phoenix", d: "Melanzane a funghetto, peperoni, provola.", p: 6 },
          { c: "M38", n: "Mississippi", d: "Melanzane a funghetto, funghi, provola.", p: 6 },
        ],
      },
    ],
  },
  {
    nome: "Crostoni",
    gruppi: [
      {
        piatti: [
          { c: "C39", n: "Johnny B. Goode", d: "Porchetta, provola, friarielli.", p: 10 },
          { c: "C40", n: "The Beatles", d: "Porchetta, provola, funghi.", p: 10 },
          { c: "C41", n: "Washington", d: "Prosciutto crudo di Parma (18 mesi di stagionatura), provola, pomodoro.", p: 10 },
          { c: "C42", n: "The Doors", d: "Salsiccia, provola, friarielli.", p: 10 },
          { c: "C43", n: "Ray Charles", d: "Bresaola, provola, ruchetta, pomodoro, scaglie di parmigiano.", p: 10 },
        ],
      },
    ],
  },
  {
    nome: "Contorni",
    gruppi: [
      {
        piatti: [
          { n: "Melanzane a funghetto", p: 3 },
          { n: "Melanzane sott'olio", p: 3 },
          { n: "Melanzane arrostite", p: 3 },
          { n: "Zucchine arrostite", p: 3 },
          { n: "Carciofini grigliati", p: 4 },
          { n: "Mix di verdure grigliate", p: 6 },
          { n: "Funghi trifolati piastrati", p: 3 },
          { n: "Funghi muschio sott'olio", p: 4 },
          { n: "Friarielli", p: 3 },
          { n: "Peperoni", p: 3 },
        ],
      },
    ],
  },
  {
    nome: "Dolci",
    gruppi: [
      {
        piatti: [
          { n: "Cheesecake vari gusti", d: "Caramello, Nutella, cioccolato fondente, fragola, frutti di bosco, pistacchio, cioccolato bianco.", p: 6 },
          { n: "Torta della nonna", p: 6, s: true },
          { n: "Flûte al limoncello", p: 6, s: true },
          { n: "Delizia al limone", p: 6, s: true },
          { n: "Tiramisù", p: 6, s: true },
          { n: "Nutellotto", p: 6, s: true },
          { n: "Coppa spagnola", p: 6, s: true },
          { n: "Semifreddo al torroncino", p: 6, s: true },
          { n: "Aragonese all'amarena", p: 6, s: true },
          { n: "Aragonese al pistacchio", p: 6, s: true },
          { n: "Aragonese alla nocciola", p: 6, s: true },
          { n: "Buccacciello Kinder Bueno", p: 6, s: true },
          { n: "Buccacciello Baiocco", p: 6, s: true },
          { n: "Coppa crema e pistacchio", p: 6, s: true },
          { n: "Coppa stracciatella", p: 6 },
        ],
      },
    ],
  },
  {
    nome: "Distillati",
    gruppi: [
      {
        piatti: [
          { n: "Jack Daniel's", p: 5 },
          { n: "Rum Zacapa 23", p: 8 },
          { n: "Grappa OF", p: 6 },
          { n: "Amaro Jefferson", p: 6 },
          { n: "Amaro del Capo", p: 4 },
          { n: "Amaro Jägermeister", p: 4 },
        ],
      },
    ],
  },
];
