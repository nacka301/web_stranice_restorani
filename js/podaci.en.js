/*
  PODACI.JS
  =========
  Ovo je JEDINA datoteka koju treba mijenjati za svakog novog klijenta
  (uz boje u css/varijable.css). Sve što main.js prikazuje na stranici
  dolazi odavde. Ako neko polje ostavite praznim, prazan nizom ili ga
  potpuno obrišete, main.js će preskočiti taj dio stranice bez greške.

  Napomena o putanjama: uvijek pišite "slike/naziv.jpg", nikad
  "/slike/naziv.jpg" (s kosom crtom na početku) — stranica mora raditi
  i lokalno (dvoklik na index.html) i na Vercelu.
*/

const PODACI = {

  // ---------- OSNOVNI PODACI O LOKALU ----------
  naziv: "Maslina Tavern",
  slogan: "Adriatic food. Evenings to remember.",
  opisKratki: "Home-style Dalmatian cooking on the waterfront.",

  // Putanja do logotipa (neobavezno). Ako je prazno, u zaglavlju se prikazuje samo naziv teksta.
  logo: "",

  // ---------- KONTAKT ----------
  adresa: "Riva 10, 21450 Hvar, Croatia",
  telefon: "+385 91 234 5678",
  email: "info@example.com",

  // Poveznica za Google karte (gumb "Otvori u Google kartama")
  googleKarta: "https://www.google.com/maps/search/?api=1&query=Konoba+Maslina%2C+Riva+10%2C+21450+Hvar",

  // ---------- DRUŠTVENE MREŽE ----------
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/david_vacka12",

  // ---------- RADNO VRIJEME ----------
  // "zatvoreno: true" znači da je lokal taj dan zatvoren (prikazuje se "Zatvoreno").
  radnoVrijeme: [
    { dan: "Monday", od: "11:00", do: "23:00", zatvoreno: false },
    { dan: "Tuesday",      od: "11:00", do: "23:00", zatvoreno: false },
    { dan: "Wednesday",     od: "11:00", do: "23:00", zatvoreno: false },
    { dan: "Thursday",    od: "11:00", do: "23:00", zatvoreno: false },
    { dan: "Friday",       od: "11:00", do: "00:00", zatvoreno: false },
    { dan: "Saturday",      od: "11:00", do: "00:00", zatvoreno: false },
    { dan: "Sunday",    od: "", do: "", zatvoreno: true },
  ],

  // ---------- NASLOVNICA (HERO) ----------
  hero: {
    slika: "slike/hero.jpg",
  },

  // ---------- O NAMA ----------
  oNama: {
    naslov: "Tradition, served with character.",
    tekst: "At Maslina Tavern we cook home-style Dalmatian food from recipes passed down at the family table. Every day we choose fresh ingredients, quality meat, local cheese, fish and vegetables from nearby producers.\n\nOur cooking is simple, honest and full of flavour, from oven-fresh bread and olive oil to dishes made slowly, with care and respect for tradition. We want you to feel at home here, with good food, a glass of wine and a view of the sea.",
    slika: "slike/o-nama.jpg",
  },

  // ---------- JELOVNIK ----------
  // Putanja do PDF jelovnika (neobavezno). Ako je prazno, gumb za preuzimanje se ne prikazuje.
  jelovnikPdf: "",

  kategorijeJelovnika: [
    {
      naziv: "Starters",
      stavke: [
        {
          naziv: "Dalmatian platter",
          opis: "Prosciutto, Pag cheese, olives and homemade bread.",
          cijena: 12.50,
          slika: "slike/jela/predjelo-1.jpg",
          oznake: ["to share"],
        },
        {
          naziv: "Burrata & tomato",
          opis: "Creamy burrata, sweet tomatoes, basil and olive oil.",
          cijena: 10.00,
          slika: "slike/jela/predjelo-2.jpg",
          oznake: ["vegetarian"],
        },
        {
          naziv: "Seafood bruschetta",
          opis: "Toasted bread, marinated seafood, garlic and lemon.",
          cijena: 11.50,
          slika: "slike/jela/predjelo-3.jpg",
          oznake: [],
        },
      ],
    },
    {
      naziv: "Mains",
      stavke: [
        {
          naziv: "Black risotto",
          opis: "Traditional cuttlefish risotto, wine, garlic and fresh parsley.",
          cijena: 18.00,
          slika: "slike/jela/glavno-1.jpg",
          oznake: ["house special"],
        },
        {
          naziv: "Grilled sea bass",
          opis: "Sea bass fillet, chard with potatoes and local olive oil.",
          cijena: 24.00,
          slika: "slike/jela/glavno-2.jpg",
          oznake: ["gluten free"],
        },
        {
          naziv: "Beef & gnocchi",
          opis: "Slow-cooked beef in a rich wine and prune sauce.",
          cijena: 21.00,
          slika: "slike/jela/glavno-3.jpg",
          oznake: ["traditional"],
        },
      ],
    },
    {
      naziv: "Desserts",
      stavke: [
        {
          naziv: "Crème caramel",
          opis: "Creamy Dalmatian custard with caramel and orange.",
          cijena: 6.50,
          slika: "slike/jela/desert-1.jpg",
          oznake: ["homemade"],
        },
        {
          naziv: "Fresh fig cake",
          opis: "Almond sponge, figs and a light vanilla cream.",
          cijena: 7.00,
          slika: "slike/jela/desert-2.jpg",
          oznake: [],
        },
      ],
    },
    {
      naziv: "Drinks",
      stavke: [
        {
          naziv: "House white wine",
          opis: "A glass of Pošip from a local winemaker.",
          cijena: 4.50,
          slika: "",
          oznake: [],
        },
        {
          naziv: "Mint lemonade",
          opis: "Fresh lemon juice, mint and a little honey.",
          cijena: 4.00,
          slika: "",
          oznake: ["alcohol free"],
        },
      ],
    },
  ],

  // ---------- REZERVACIJA ----------
  rezervacija: {
    // Postavite na false da sekcija rezervacije potpuno nestane sa stranice i iz izbornika.
    ukljuceno: true,

    // Način rezervacije: "telefon", "whatsapp" ili "email"
    nacin: "whatsapp",

    // Broj za WhatsApp u međunarodnom formatu, bez razmaka i bez "+" (koristi se samo ako je nacin "whatsapp")
    whatsappBroj: "385998535380",

    // E-mail na koji stiže rezervacija (koristi se samo ako je nacin "email")
    emailZaRezervacije: "bookings@example.com",
  },

  // ---------- GALERIJA ----------
  galerija: [
    "slike/galerija/1.jpg",
    "slike/galerija/2.jpg",
    "slike/galerija/3.jpg",
    "slike/galerija/4.jpg",
    "slike/galerija/5.jpg",
    "slike/galerija/6.jpg",
  ],

  // ---------- PODNOŽJE ----------
  podnozje: {
    tekst: "All rights reserved.",
    autor: "Made by David Vacka",
  },

};
