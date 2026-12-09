// Ustawienia makiety AVIA III (edytowane recznie).
// Mieszkania, ceny, statusy, rzuty i karty sa w dane.js (pobierane skryptem ze strony Moderatora).
window.MAKIETA_USTAWIENIA = {
  nazwa: "AVIA III",
  podtytul: "ul. Przyłęcka 3 i 5, Bydgoszcz",
  kolor: "#7a4b37",
  kontakt: { email: "sprzedaz@grupamoderator.pl", telefon: "796 909 909" },

  // Poziom 1: widok calego osiedla z kamery MAKIETA_OSIEDLE (wybranej przez Michala w avia3.blend, 02.12.2026), wersja realistyczna z Higgsfield
  // obraz realistyczny: render z modelu przerobiony w Higgsfield (Seedream 5.0 Pro, obrazy/ai/PROMPT.md); sam render: obrazy/osiedle.jpg
  osiedle: { obraz: "obrazy/osiedle-ai.jpg?v=20261204d", w: 2560, h: 1440 },
  opis_widoku: "Wizualizacja poglądowa osiedla (model 3D dopracowany przez AI)",
  opis_widoku_budynku: "Wizualizacja dewelopera",
  opis_rzutu: "Rzut kondygnacji dewelopera",
  stopka_karty: "Rzut i metraż z dokumentacji dewelopera. Ceny i dostępność ze strony grupamoderator.pl.",

  // Obrysy budynkow na widoku osiedla (piksele obrazu osiedle.jpg; liczone automatycznie z modelu 3D)
  budynki: [
    { nr: "3", nazwa: "Budynek 3", adres: "Przyłęcka 3", pinezka: [1548, 829],
      widok: "obrazy/widoki/budynek-3-ai.jpg?v=20261204d", widok_w: 2560, widok_h: 1440, opis_widoku: "Wizualizacja poglądowa budynku (model 3D dopracowany przez AI)",
      obrysy_pieter: {"0":[[183,886],[342,880],[1555,813],[2472,788],[2472,878],[1555,965],[342,1118],[184,1120]],"1":[[183,674],[342,663],[1555,674],[2472,705],[2472,788],[1555,813],[342,880],[183,886]],"2":[[182,419],[342,403],[1555,509],[2472,606],[2472,705],[1555,674],[342,663],[183,674]]},
      obrys: [[1920,551],[1950,552],[2047,585],[2279,730],[2221,868],[1123,1323],[1033,1361],[897,1047],[868,908]] },
    { nr: "5", nazwa: "Budynek 5", adres: "Przyłęcka 5",
      widok: "obrazy/widoki/budynek-5-ai.jpg?v=20261204d", widok_w: 2560, widok_h: 1440, opis_widoku: "Wizualizacja poglądowa budynku (model 3D dopracowany przez AI)",
      obrysy_pieter: {"0":[[32,1051],[544,1197],[1560,938],[2384,813],[2384,915],[1560,1120],[544,1440],[32,1304]],"1":[[32,820],[544,889],[1560,772],[2384,720],[2384,813],[1560,938],[544,1197],[32,1051]],"2":[[32,544],[544,520],[1560,573],[2384,608],[2384,720],[1560,772],[544,889],[32,820]]},
      obrys: [[1493,396],[1688,463],[1752,509],[1735,612],[1313,756],[874,878],[794,899],[703,731],[681,668],[661,587]] },
    { nr: "7", nazwa: "Budynek 7", wkrotce: "etap 2, wkrótce",
      obrys: [[1088,260],[1108,262],[1205,296],[1264,346],[1264,448],[690,580],[661,586],[661,590],[657,591],[607,600],[569,498],[539,384]] },
    { nr: "9", nazwa: "Budynek 9", wkrotce: "etap 2, wkrótce",
      obrys: [[829,162],[921,192],[954,227],[961,287],[726,341],[630,363],[625,363],[612,355],[604,334],[621,254],[707,180]] },
  ],

  // WERSJA DEMO dla Grupy Moderator (03.12.2026): otwiera sie tylko budynek 3 i tylko 1. pietro, reszta "wkrotce".
  // Pelna wersja: usun albo zakomentuj ten blok.
  demo: { budynki: ["3"], pietra: { "3": [1] }, komunikat: "wkrótce" },

  // rzuty 3D mieszkan z wirtualnego spaceru (3destate, widok z gory "Rzut 3D"), pokazywane w karcie zamiast rzutu 2D (03.12.2026)
  rzuty3d: { "3": {"10":"obrazy/rzut3d/b3-m10.webp?v=20261204d","11":"obrazy/rzut3d/b3-m11.webp?v=20261204d","12":"obrazy/rzut3d/b3-m12.webp?v=20261204d","13":"obrazy/rzut3d/b3-m13.webp?v=20261204d","15":"obrazy/rzut3d/b3-m15.webp?v=20261204d","16":"obrazy/rzut3d/b3-m16.webp?v=20261204d","17":"obrazy/rzut3d/b3-m17.webp?v=20261204d","18":"obrazy/rzut3d/b3-m18.webp?v=20261204d","39":"obrazy/rzut3d/b3-m39.webp?v=20261204d","40":"obrazy/rzut3d/b3-m40.webp?v=20261204d","41":"obrazy/rzut3d/b3-m41.webp?v=20261204d","42":"obrazy/rzut3d/b3-m42.webp?v=20261204d","43":"obrazy/rzut3d/b3-m43.webp?v=20261204d","44":"obrazy/rzut3d/b3-m44.webp?v=20261204d","45":"obrazy/rzut3d/b3-m45.webp?v=20261204d","46":"obrazy/rzut3d/b3-m46.webp?v=20261204d","47":"obrazy/rzut3d/b3-m47.webp?v=20261204d","48":"obrazy/rzut3d/b3-m48.webp?v=20261204d","49":"obrazy/rzut3d/b3-m49.webp?v=20261204d"} },

  // Opcjonalnie: filmy przejscia z osiedla do budynku (np. z Higgsfield), zamiast przyblizenia.
  // film b3: Higgsfield Kling 4.0, klatka startowa = obrazy/osiedle-ai.jpg, koncowa = obrazy/widoki/budynek-3-ai.jpg (oryginal: filmy/ai_przelot_b3_1.mp4)
  filmy: { "3": "filmy/przelot-b3.mp4?v=20261204d" },   // Kling 4.0, 02.12.2026: start obrazy/osiedle-ai.jpg, koniec obrazy/widoki/budynek-3-ai.jpg (oryginal filmy/ai_przelot_b3_0412.mp4, odnowiony 04.12.2026)
  filmy_wstecz: { "3": "filmy/przelot-b3-wstecz.mp4?v=20261204d" },   // powrot do osiedla: ten sam przelot od konca
  // przejscie z kadru budynku do przekroju 3D pietra (Kling 4.0, 03.12.2026; start obrazy/widoki/budynek-3-ai.jpg, koniec obrazy/przekroj-b3-p1-ai.jpg)
  filmy_pieter: { "3/1": "filmy/b3-p1.mp4?v=20261204d" },
  filmy_pieter_wstecz: { "3/1": "filmy/b3-p1-wstecz.mp4?v=20261204d" },   // powrot z pietra do budynku: ten sam film od konca
  // powrot z przekroju pietra prosto do widoku osiedla (Kling 4.0, 03.12.2026; start obrazy/przekroj-b3-p1-ai.jpg, koniec obrazy/osiedle-ai.jpg)
  filmy_pietro_osiedle: { "3/1": "filmy/b3-p1-osiedle.mp4?v=20261204d" },
  // 04.12.2026: WERSJA PIONOWA na telefon (silnik wlacza ja sam, gdy telefon jest trzymany pionowo).
  // Kamery MAKIETA_PION_* w avia3.blend (ustawione przez Michala), obrazy Seedream 9:16 (obrazy/ai/pion), filmy Kling 9:16.
  // Osiedle: wersja AI wybrana przez Michala (ai_pion_osiedle_1) - obrysy budynkow obrysowane recznie na tym obrazie;
  // pasy pieter B3 odczytane z obrazu AI (linie stropow), obrysy mieszkan z modelu (kamera MAKIETA_PION_PRZEKROJ_B3).
  pion: {"osiedle":{"obraz":"obrazy/pion/osiedle-ai.jpg?v=20261204h","w":1440,"h":2560},"budynki":{"9":{"obrys":[[341,501],[457,502],[518,547],[525,584],[523,643],[401,648],[217,656],[210,645],[227,558]]},"7":{"obrys":[[592,640],[626,640],[635,643],[704,696],[723,754],[715,847],[188,851],[86,853],[73,750],[94,662]]},"5":{"obrys":[[854,847],[901,847],[1039,952],[1065,1007],[1048,1090],[208,1130],[91,1132],[73,1021],[81,884],[87,853]]},"3":{"pinezka":null,"obrys":[[1204,1084],[1229,1091],[1300,1146],[1412,1330],[1366,1462],[173,1505],[61,1509],[60,1506],[38,1378],[84,1136]],"widok":"obrazy/pion/budynek-3-ai.jpg?v=20261204h","widok_w":1440,"widok_h":2560,"obrysy_pieter":{"0":[[0,1395],[1440,1051],[1440,972],[0,1215]],"1":[[0,1215],[1440,972],[1440,890],[0,985]],"2":[[0,985],[1440,890],[1440,785],[0,745]]}}},"przekroje":{"3":{"1":{"obraz":"obrazy/pion/przekroj-b3-p1-ai.jpg?v=20261204h","w":1440,"h":2560,"obrysy":{"17":[[1134.8,409.7],[923.3,367.9],[904.2,428.9],[931.1,434.2],[918.4,480.2],[1050.1,508.8],[1064.3,452.6],[1120.6,463.6]],"18":[[1048.8,508.5],[917.7,482.3],[890.4,575.9],[1023.6,604.5]],"10":[[1008.0,656.0],[878.4,628.8],[864.5,678.9],[857.7,677.5],[847.3,706.7],[855.5,708.4],[846.3,738.3],[977.1,767.9]],"11":[[977.1,767.9],[840.1,739.5],[820.8,797.6],[804.6,792.7],[788.4,844.8],[946.3,878.9]],"47":[[946.0,880.2],[789.4,846.4],[772.2,896.9],[787.7,900.4],[769.9,963.2],[913.8,996.6]],"48":[[914.9,998.3],[770.1,967.5],[734.4,1083.7],[881.5,1119.1]],"49":[[881.5,1119.1],[739.4,1087.9],[719.2,1153.8],[713.3,1152.4],[692.3,1226.2],[840.8,1266.6]],"39":[[807.8,1380.1],[655.0,1342.4],[595.2,1542.4],[751.2,1584.8]],"40":[[751.2,1584.8],[593.7,1542.0],[566.0,1637.8],[544.2,1635.4],[483.6,1824.6],[672.5,1875.8]],"16":[[922.0,372.0],[824.1,352.0],[811.4,389.7],[708.2,370.6],[681.6,432.9],[883.0,474.3],[895.8,429.5],[902.2,430.8]],"15":[[880.8,472.7],[730.2,444.8],[710.5,496.8],[739.1,501.5],[726.1,543.2],[858.3,570.4],[880.0,505.7],[873.5,504.4]],"14":[[858.3,570.4],[724.8,542.9],[701.6,609.9],[838.6,637.6]],"13":[[838.2,638.7],[699.9,610.8],[670.0,701.3],[809.5,730.3]],"12":[[809.1,731.5],[671.4,701.6],[633.9,810.1],[788.4,844.8],[802.5,794.8],[789.1,790.5]],"46":[[786.6,845.8],[637.0,809.5],[594.6,923.9],[738.6,955.9],[757.1,892.1],[769.4,896.2]],"45":[[738.2,957.2],[596.0,924.2],[553.4,1038.7],[700.0,1073.9]],"44":[[699.5,1075.3],[552.9,1040.0],[511.6,1159.3],[662.3,1193.7]],"43":[[661.8,1195.2],[511.2,1156.1],[467.3,1292.3],[599.8,1324.8],[604.1,1311.2],[622.2,1315.9]],"42":[[620.0,1333.3],[464.8,1294.9],[395.6,1489.9],[547.6,1531.3],[573.6,1454.2],[579.8,1455.9]],"41":[[555.4,1533.4],[394.5,1493.1],[307.8,1753.7],[416.4,1783.4],[410.6,1801.3],[483.6,1824.6],[548.9,1625.6],[525.6,1622.8]]}}}},"filmy":{"3":"filmy/pion/przelot-b3.mp4?v=20261204h"},"filmy_wstecz":{"3":"filmy/pion/przelot-b3-wstecz.mp4?v=20261204h"},"filmy_pieter":{"3/1":"filmy/pion/b3-p1.mp4?v=20261204h"},"filmy_pieter_wstecz":{"3/1":"filmy/pion/b3-p1-wstecz.mp4?v=20261204h"},"filmy_pietro_osiedle":{"3/1":"filmy/pion/b3-p1-osiedle.mp4?v=20261204h"}},
};
