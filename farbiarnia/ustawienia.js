// Ustawienia makiety Lofty Farbiarnia (edytowane recznie), zalozone 11.12.2026.
// Lokale, ceny, statusy, rzuty kondygnacji i karty sa w dane.js (skrypt narzedzia/pobierz_z_farbiarni.py).
// STAN 11.12 (noc): widok osiedla, widok budynku i wersja pionowa z NASZEGO modelu 3D sa w kadry.js
// (model/skrypty/kadry_makiety.py + zloz_makiete.py; kadry.js nadpisuje tu osiedle, opisy i budynek F).
// Brak obrysow lokali na rzutach i przekrojow: lokale wybiera sie na razie z listy.
window.MAKIETA_USTAWIENIA = {
  nazwa: "Lofty Farbiarnia",
  podtytul: "ul. Świętej Trójcy 4–6, Bydgoszcz",
  kolor: "#9e5b40",                       // miedz z kart lokali dewelopera
  kontakt: { email: "biuro@nkpolska.eu", telefon: "669 790 030" },
  prefiks_mieszkania: "nr ",              // numery lokali jak u dewelopera: "Apartament nr 01"

  // Poziom 1: render dewelopera z lotu ptaka (z biblioteki strony, 2025); docelowo: render z naszego modelu
  osiedle: { obraz: "obrazy/widok-z-lotu-ptaka.jpg", w: 2560, h: 1440 },
  opis_widoku: "Wizualizacja dewelopera",
  opis_widoku_budynku: "Wizualizacja dewelopera, widok od Młynówki",
  opis_rzutu: "Rzut kondygnacji dewelopera",
  stopka_karty: "Karta lokalu dewelopera. Ceny brutto i dostępność ze strony loftyfarbiarnia.pl.",

  // Jeden budynek: klatki A i B maja wspolne rzuty kondygnacji (klatka jest zapisana przy kazdym lokalu w dane.js)
  budynki: [
    { nr: "F", nazwa: "Lofty Farbiarnia", adres: "Świętej Trójcy 4–6",
      obrys: null,                          // TODO: obrys budynku na widoku z lotu ptaka (edytor albo render z modelu)
      widok: "obrazy/widok-mlynowka.webp", widok_w: 1538, widok_h: 941 },
  ],

  // WERSJA DEMO (12.12.2026): otwiera sie tylko 1. pietro (rzuty 3D mieszkan, przekroj), reszta "poza wersja demo"
  demo: { budynki: ["F"], pietra: { "F": [1] }, komunikat: "poza wersją demo", etykieta: "poza demo" },
};
