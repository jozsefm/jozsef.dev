// A magyar szövegek. The shape is checked against the English file.
// Formal address (Ön), first person, as on the English pages.
import type en from './en.ts';

const hu: typeof en = {
  lang: 'hu',
  dates: 'hu-HU',
  openGraph: 'hu_HU',
  name: 'Magyar',
  short: 'HU',

  site: {
    // Not a word for word translation: the three key words stand in the same
    // order as in English (the plan, the work, the result), so the drawing
    // tells the same story.
    slogan: 'AI, amely illik a munkához, és bizonyít is.',
    focus: ['munkához', 'bizonyít', 'illik'],
    story: [
      ['Megkeressük az', 'AI-nak való lépéseket.'],
      ['Ezeket az AI végzi.', 'A döntés az emberé.'],
      ['Újramérjük a folyamatot,', 'és megmutatjuk a különbséget.'],
    ],
    storyList: [
      { word: 'Illik.', text: 'Megkeressük az AI-nak való lépéseket.' },
      { word: 'Munka.', text: 'Ezeket a lépéseket az AI végzi. A döntés az emberé marad.' },
      { word: 'Bizonyít.', text: 'Újra megmérjük ugyanazt a folyamatot, és megmutatjuk a különbséget.' },
    ],
    labels: { ai: 'AI', person: 'Ember', saved: ['Nyert', 'idő'] },
    lead: 'Segítek a nagyvállalatoknak biztonságosan munkába állítani az AI-t, folyamatról folyamatra.',
    bio: 'Staff Product Engineer vagyok, kiterjedt tapasztalattal a nagyvállalati AI bevezetésében a Tescónál, a világ egyik legnagyobb kiskereskedelmi vállalatánál. Csapatokon átívelő kezdeményezéseket és több fejlesztőcsapatot vezettem, és az AI-t az elképzeléstől a biztonságos, működő megvalósításig vittem. Abban segítem a szervezeteket, hogy olyan AI-t vezessenek be, amely illik a munkához, és bizonyít is.',
  },

  nav: {
    skip: 'Ugrás a tartalomhoz',
    home: 'kezdőlap',
    main: 'Fő menü',
    pages: 'Oldalak',
    services: 'Szolgáltatások',
    approach: 'Módszer',
    insights: 'Elemzések',
    about: 'Rólam',
    contact: 'Kapcsolat',
    site: 'Oldal',
    email: 'E-mail',
    top: 'Vissza a tetejére',
    madeWithAi: 'Ez a weboldal teljes egészében AI-automatizálással készült.',
    book: 'Időpont egyeztetése',
    toLight: 'Váltás világos témára',
    toDark: 'Váltás sötét témára',
    language: 'Nyelv',
  },

  home: {
    eyebrow: 'Nagyvállalati AI-bevezetés, biztonságosan és mérhetően',
    measure: 'Így mérek',
    legend: 'Egy emelet egy lépés, a magassága pedig a ráfordított idő. Illusztráció, nem mérés.',
    pause: 'Animáció szüneteltetése',
    rules: {
      eyebrow: 'Így dolgozom',
      title: 'Három szabály, amelyet minden megbízásban betartok.',
      items: [
        { name: 'Nincs pilot kiinduló mérés nélkül.', text: 'Mielőtt bármilyen eszközt bekapcsolnánk, megmérjük, mennyi ideig tart ma a folyamat.' },
        { name: 'Nincs bevezetés felelős nélkül.', text: 'Minden lépésnek van név szerinti felelőse, aki jóváhagyja, és le is tudja állítani.' },
        { name: 'Nincs állítás mérés nélkül.', text: 'Ugyanazt a számot újra megmérjük. Ha nem változott, kimondjuk.' },
      ],
    },
    services: {
      title: 'Az együttműködés három módja',
      lead: 'Mindegyik egy Önöknél már működő folyamatból indul, és egy ellenőrizhető számmal zárul.',
      outcome: 'Amit kap',
      discuss: 'Beszéljünk róla',
      items: [
        {
          name: 'AI-bevezetési stratégia és megvalósítás',
          text: 'Kiválasztjuk azt a néhány felhasználási esetet, amelyet érdemes támogatni, rögzítjük a kiinduló értéket, és bevezetjük őket a napi munkába.',
          results: ['Felhasználási esetek rövid listája, érték és kockázat szerint rangsorolva', 'Kiinduló érték mindegyikhez', 'Bevezetési terv, lépésenként név szerinti felelőssel'],
        },
        {
          name: 'Biztonságos AI-szállítás és értékhez igazítás',
          text: 'A szabályzat, a tesztelés és a bizonyítékok a pipeline részévé válnak, és minden kiadás ahhoz az értékhez kötődik, amelyet hoznia kell.',
          results: ['Biztonsági és megfelelőségi ellenőrzések a pipeline-ban', 'Auditor számára is olvasható bizonyítékok', 'Értékmérő minden kiadáshoz'],
        },
        {
          name: 'Csapatok felkészítése',
          text: 'Olyan munkamódszereket adok a mérnököknek és a vezetőknek, amelyek a távozásom után is megmaradnak.',
          results: ['Munkaülések az Önök saját kódján és folyamatain', 'Kézikönyvek, amelyeket a csapatok megtartanak és frissítenek', 'Vezetők, akik értik a számokat'],
        },
      ],
    },
    approach: {
      title: 'Előbb mérjen, aztán automatizáljon',
      steps: [
        { name: 'A munka mérése, ahogy ma zajlik', text: 'Megegyezünk egy folyamatban és egy számban, és rögzítjük, mielőtt bármilyen eszközt bekapcsolnánk.' },
        { name: 'Az eszköz határainak kijelölése', text: 'Leírjuk, mely lépések maradnak embernél, ki hagy jóvá, és hogyan lehet az eszközt kikapcsolni.' },
        { name: 'Összehasonlítás, aztán döntés', text: 'Ugyanazt a számot újra megmérjük. Ha nem változott, módosítunk a megközelítésen, vagy leállunk.' },
      ],
      exhibit: '1. ábra',
      exhibitTitle: 'Egy folyamat, háromszor',
      plots: [
        { name: 'Ahogy ma fut', text: 'Minden lépés megmérve. A halvány emeletek AI-nak valók.' },
        { name: 'Működő AI-val', text: 'A kék emelet az AI. A fekete embernél marad.' },
        { name: 'Újra megmérve', text: 'Ugyanazok a lépések, újra megmérve.' },
      ],
      note: 'A módszer illusztrációja. Ügyféladatot nem tartalmaz.',
    },
    insights: { title: 'Legújabb gondolatok', all: 'Minden cikk', draft: 'Vázlat' },
    about: { title: 'Egy ember, aki a kiinduló méréstől az eredményig felel.' },
    talk: {
      title: 'Melyik folyamat túl lassú?',
      text: 'Írja meg, melyik az, és mennyi ideig tart ma. Megmondom, illik-e hozzá az AI, azt is, ha nem.',
    },
  },

  articles: {
    title: 'Cikkek',
    description: 'Cikkek a nagyvállalati AI-bevezetésről és a biztonságos AI-szállításról.',
    empty: 'Az első cikkek most készülnek.',
    draft: 'Vázlat, nincs közzétéve',
    updated: 'Frissítve:',
    minutes: 'perc olvasás',
    contents: 'A cikk tartalma',
    all: 'Minden cikk',
  },

  cases: {
    nav: 'Példák',
    eyebrow: 'Példák',
    home: {
      title: 'Ugyanaz a három szabály, három kitalált cégnél.',
      lead: 'A cégek és a számaik kitaláltak. Amire épülnek, az valódi: publikált esetek, amelyekre minden példában hivatkozás vezet, és a saját gyakorlati tapasztalatom, amelynek részletei bizalmasak maradnak.',
      all: 'A három példáról',
    },
    title: 'Három szemléltető esettanulmány',
    description: 'Három kitalált cég, mindegyiknél egy folyamat, amelyben az AI segíthet: incidensek, karbantartási értesítések és szabadságkérelmek. Mindegyik példa megmutatja, ki dönt, mi romlott el, és mit mutatnak a számok.',
    disclaimer:
      'Ez egy szemléltető példa. A cég és a számai kitaláltak. A történet publikált esetekre és a saját munkám tanulságaira épül, és nem ír le egyetlen munkáltatót vagy ügyfelet sem.',
    disclaimerAll:
      'Ezek szemléltető példák. A cégek és a számaik kitaláltak. A történetek publikált esetekre és a saját munkám tanulságaira épülnek, és nem írnak le egyetlen munkáltatót vagy ügyfelet sem.',
    label: 'Szemléltető példa',
    invented: 'Ehhez a példához kitalálva',
    exhibit: (n: number) => `${n}. ábra`,
    read: 'Az esettanulmány elolvasása',
    all: 'Mindhárom példa',
    next: 'Következő példa',
    contents: 'Az esettanulmány tartalma',
    ledger: { baseline: 'Kiinduló érték', owner: 'Felelős', measure: 'Mérés' },
    ledgerTitle: 'Így tartja be a három szabályt',
    who: { ai: 'AI', rule: 'Rögzített szabály', person: 'Ember' },
    whoShort: { ai: 'AI', rule: 'Szabály', person: 'Ember' },
    stepsTitle: 'Egy emelet egy lépés',
    messagesTitle: 'Ugyanaz a munka, kétféleképpen',
    resultsTitle: 'Hat hónap után',
    results: ['Mutató', 'Előtte', 'Utána'],
    publishedTitle: 'Publikált eredmények',
    publishedNote: 'Valódi szervezetek, a saját vagy a kutatóik közlése szerint',
    pdf: {
      title: 'Mindhárom egy PDF-ben, megőrzésre vagy továbbadásra',
      text: 'A teljes szöveg, minden infografika és az összes forrás, A4-es oldalakon.',
      link: 'A PDF letöltése',
      file: '/hu/case-studies/harom-ai-esettanulmany.pdf',
    },
    print: {
      kind: 'Szemléltető esettanulmányok',
      overview: 'Három cég, három szabály',
      overviewLead: 'Minden megbízásban három szabályt tartok be: van kiinduló érték, van felelős, és van mérés. Mindegyik példa megmutatja, hogyan tarthatja be ezeket egy cég.',
      table: 'Így tartják be a három szabályt',
      how: 'Hogyan olvassa az ábrákat',
      howFloor: 'Az épület egy emelete a munka egy lépése. A színe mutatja, ki végzi.',
      howWindow: 'Ahol az épület darabszámot jelöl, ott egy ablak egy megszámolt dolog.',
      howInvented: 'Ez a címke jelöl minden ábrát, amelyben kitalált számok vannak. A címke nélküli számok a mellettük megnevezett, publikált forrásból származnak.',
      sources: 'Források',
      disclosure: 'Az esettanulmányok megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített.',
      case: 'Példa',
    },
  },

  notFound: {
    title: 'Az oldal nem található',
    heading: 'Ez az oldal nem létezik.',
    text: 'Lehet, hogy a cím hibás, vagy az oldal elköltözött.',
    link: 'Tovább a kezdőlapra',
  },
};

export default hu;
