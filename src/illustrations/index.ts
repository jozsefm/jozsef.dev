// The illustrations of the articles. Each article has its own picture, in a
// light and a dark version: <article file name>.light.avif and .dark.avif in
// this folder. An article without one keeps the drawing of its title.
//
// The words describe the picture to people who can't see it, in each language
// of the site. They say what the picture shows, not what the article says.
import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/index.ts';

const alt: Record<string, Record<Locale, string>> = {
  'adoption-is-up-profit-impact-is-not': {
    en: 'Architectural model: seven blue towers, each taller than the last, with a blue line climbing over their roofs. In front of them stand seven black blocks of one equal, low height, under a flat black line.',
    hu: 'Építészeti makett: hét kék torony, mindegyik magasabb az előzőnél, a tetők fölött emelkedő kék vonallal. Előttük hét egyformán alacsony fekete épület áll, fölöttük vízszintes fekete vonal.',
  },
  'four-coding-agents': {
    en: 'Architectural model: four towers of different shapes on one shared base, two of them with windows set like lines of code. A blue line from each tower joins the others and passes through a single black gate.',
    hu: 'Építészeti makett: négy különböző formájú torony egy közös alapon, kettőnek az ablakai kódsorokra emlékeztetnek. A tornyokból induló kék vonalak egyesülnek, és egyetlen fekete kapun haladnak át.',
  },
  'langgraph-or-plain-sdk': {
    en: 'Architectural model: the same small blue building twice. On the left it stands inside a tall frame of nodes and edges with a blue path winding through it. On the right it stands alone, with one straight line and one loop.',
    hu: 'Építészeti makett: ugyanaz a kis kék épület kétszer. Bal oldalon csomópontokból és élekből álló magas keret veszi körül, amelyen kék útvonal kanyarog. Jobb oldalon önmagában áll, egy egyenes vonallal és egy hurokkal.',
  },
  'guardrails-for-ai-automations': {
    en: 'Architectural model: a raised road with guardrails between two towers. Blue cubes travel along it and wait at a closed barrier, in front of a black gatehouse that stands over the road.',
    hu: 'Építészeti makett: korláttal szegélyezett magasút két torony között. Kék kockák haladnak rajta, és egy zárt sorompónál várnak az út fölé épített fekete kapuház előtt.',
  },
  'measuring-what-enterprise-ai-tools-deliver': {
    en: 'Architectural model: the same blue tower four times in a row. Beside each stands a black measuring post with a scale, and each post holds its pointer at a different height in front of its tower.',
    hu: 'Építészeti makett: ugyanaz a kék torony négyszer egymás mellett. Mindegyik mellett fekete mérőoszlop áll beosztással, és a mutatója minden toronynál más magasságban van.',
  },
  'practical-ai-devsecops': {
    en: 'Architectural model: five terraces rise like steps. One blue line climbs them and passes through a black gate on each, with a blue tower standing behind. In front of three gates a white cube is set aside.',
    hu: 'Építészeti makett: öt terasz emelkedik lépcsőzetesen. Egyetlen kék vonal kapaszkodik fel rajtuk, és mindegyiken áthalad egy fekete kapun, amely mögött kék torony áll. Három kapu előtt egy-egy félretett fehér kocka látható.',
  },
  'old-laws-new-systems': {
    en: 'Architectural model: four blue towers stand on the roof of an old black colonnade. Beside it, a new hall of the same kind is only half built, with a few pale columns and two beams in place.',
    hu: 'Építészeti makett: négy kék torony áll egy régi, fekete oszlopcsarnok tetején. Mellette egy ugyanilyen új csarnok még csak félig készült el, néhány halvány oszlop és két gerenda áll belőle.',
  },
  'ai-wrote-the-code': {
    en: 'Architectural model: a large arch of blue blocks with windows set like lines of code, held together by one black keystone at the top. Beside it, a smaller pale arch has no top stone and rests on a black prop.',
    hu: 'Építészeti makett: kék tömbökből épült nagy boltív, a tömbökön kódsorokra emlékeztető ablakokkal, a tetején egyetlen fekete zárókővel. Mellette egy kisebb, halvány boltívnek hiányzik a zárókőve, és fekete állvány támasztja alá.',
  },
};

const files = import.meta.glob<ImageMetadata>('./*.avif', { eager: true, import: 'default' });

export interface Pictures {
  light: ImageMetadata;
  dark: ImageMetadata;
  alt: Record<Locale, string>;
}

// The pictures of an article, or nothing if it has none. Half a set is a mistake.
export function illustrationOf(slug: string): Pictures | undefined {
  const light = files[`./${slug}.light.avif`];
  const dark = files[`./${slug}.dark.avif`];
  if (!light && !dark && !alt[slug]) return undefined;
  if (!light || !dark || !alt[slug]) throw new Error(`illustrations: "${slug}" needs a light picture, a dark picture and a description`);
  return { light, dark, alt: alt[slug] };
}
