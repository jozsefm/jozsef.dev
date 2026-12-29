---
title: Egy incidens okának megtalálása
industry: Fizetési szolgáltató
description: Ha éjszaka lelassul a kártyás fizetés, az AI felsorolja a valószínű okokat, mindegyikhez a bizonyítékokkal. Az ügyeletes mérnök dönt.
order: 1
date: 2026-12-29
ledger:
  baseline: { value: 84 perc, text: az első riasztástól a normál működésig }
  owner: { value: Az ügyeletes mérnök, text: 'ellenőrzi a bizonyítékokat, és kiválasztja a javítást' }
  measure: { value: 73 perc, text: 'hat hónap után, 110 incidens alapján' }
steps:
  - { who: rule, what: 'A friss kiadások, konfigurációs változások, naplók és mérések összegyűjtése az érintett szolgáltatásról és mindenről, amitől függ', by: 'Azok a mérnökök írták, akik az adott szolgáltatást ismerik' }
  - { who: rule, what: 'Azoknak a változásoknak a kizárása, amelyek nem érhették el az érintett szolgáltatást', by: A szolgáltatások és felelőseik térképe alapján }
  - { who: ai, what: 'Legfeljebb három valószínű ok rangsorolása, mindegyikhez a bizonyítékokkal és az ellenőrzés módjával', by: 'Az éles adatokat olvashatja, de semmit sem módosíthat' }
  - { who: ai, what: '„Nincs megbízható válasz” jelzés, ha gyengék a bizonyítékok', by: A küszöböt a csapat állítja be }
  - { who: person, what: 'A bizonyítékok ellenőrzése, a javítás kiválasztása és elvégzése', by: Az ügyeletes mérnök }
  - { who: person, what: 'A megerősített ok rögzítése, amely az asszisztens új tesztje lesz', by: 'A csapat, az incidens utólagos átnézésekor' }
figures:
  - kind: windows
    title: Egy ablak egy incidens
    buildings:
      - label: 110 incidens hat hónap alatt
        columns: 10
        groups:
          - { look: ai, count: 47, text: a megerősített ok a javaslatok között volt }
          - { look: soft, count: 27, text: 'volt javaslat, de az ok nem szerepelt köztük' }
          - { look: empty, count: 36, text: nem volt megbízható válasz }
  - kind: bars
    title: Medián idő a riasztástól a normál működésig
    rows:
      - { look: person, value: 84, label: Előtte, text: 84 perc }
      - { look: ai, value: 73, label: Utána, text: 73 perc }
results:
  - [Súlyos incidensek, '120', '110']
  - ['Incidensek, amelyeknél az asszisztens választ adott', nincs adat, '110-ből 74']
  - [A megerősített ok a javaslatai között volt, nincs adat, 'ebből a 74-ből 47']
  - [Medián idő a riasztástól a normál működésig, 84 perc, 73 perc]
published:
  - { value: '42%', text: 'a Meta korábbi vizsgálatainak ekkora részében volt a valódi ok az első öt javaslat között', source: Meta, url: 'https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/' }
  - { value: '10%', text: 'ennyivel rövidült átlagosan az incidensek elhárítása a Google-nél, pusztán egy javaslattól', source: Google, url: 'https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/' }
  - { value: '11%', text: '335 hiba ekkora részét oldotta meg a legjobb modell egy 2025-ös kutatási tesztben', source: OpenRCA, url: 'https://iclr.cc/virtual/2025/poster/32093' }
---

## A helyzet

Egy európai fizetési szolgáltató 140 szolgáltatást működtet, ezekért 25 mérnökcsapat felel. Ha hajnali kettőkor lelassul a kártyás fizetés, az ügyeletes mérnök hat különböző eszközt nyit meg, hogy kiderítse, mi változott. A javítás gyakran gyors. Kideríteni, mit kell javítani, nem az.

A cég ezt megmérte, mielőtt bármit épített volna. Hat hónap alatt 120 súlyos incidense volt. Az első riasztástól addig, amíg az ügyfelek kiszolgálása helyreállt, a medián idő 84 perc volt, és ebből 50 az ok megtalálására ment el.

## Ki mit végez

Egy asszisztens a riasztás pillanatában munkához lát, így az eredményei készen állnak, amikor a mérnök megnyitja az incidenst. Az éles adatokat olvashatja, de semmit sem módosíthat.

{{steps}}

## Mi romlott el először

Az első teszt kiválónak tűnt. A csapat 40 korábbi incidenst játszott vissza, és az asszisztens 29-nél megtalálta az okot. A visszajátszások azonban csak azokat a naplókat tartalmazták, amelyek utólag fontosnak bizonyultak. Amikor egy átlagos éjszaka teljes zaja visszakerült, már csak 19-et talált meg.

Az éles használat harmadik hetében egy magabiztos, de téves javaslat 25 percébe került egy mérnöknek. A csapat ezután úgy alakította át a képernyőt, hogy a bizonyíték előbb látsszon, mint a következtetés, és magasabbra tette azt a küszöböt, amely fölött az asszisztens egyáltalán választ ad.

## Az eredmény

{{figures}}

A megerősített ok az összes incidens 43%-ában szerepelt a javaslatok között, a helyreállítás medián ideje pedig 13%-kal csökkent. A cég nem állítja, hogy az egész javulás az AI-nak köszönhető, mert az összehasonlítás előtte-utána alapú, kontrollcsoport nélkül. Az incidensek kisebb számát sem írja az asszisztens javára.

{{results}}

## A valódi esetek a példa mögött

{{published}}

- **A Meta** hasonló megoldást próbált ki korábbi vizsgálatokon, a fő webes kódbázisában. A valódi ok [az esetek 42%-ában szerepelt az első öt javaslat között](https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/), pusztán abból, amit a vizsgálat kezdetén tudni lehetett. A Meta arra figyelmeztet, hogy a téves javaslatok félrevezethetik a mérnököket, ezért az alacsony megbízhatóságú válaszokat visszatartja.
- **A Google** egyetlen valószínű okot ad az ügyeletes mérnököknek, és lépéseket az ellenőrzéséhez. Egy A/B tesztben pusztán ez az információ [átlagosan 10%-kal rövidítette az incidensek elhárításának idejét](https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/). A minta méretét a Google nem közli.
- **A Microsoftnál** mérnökök írják azokat a szabályokat, amelyek összegyűjtik a bizonyítékokat. A rendszernek ezt a részét [több mint 30 csapat használta több mint négy éve](https://arxiv.org/pdf/2305.15778), amikor a tanulmány 2023-ban megjelent. Az AI-ra épülő rész, amely az ok típusát jelzi előre, egyetlen szolgáltatásig jutott el.
- **A Datadog**, amely incidenskezelő asszisztenst árul, azt tapasztalta, hogy [a valósághű zaj nélküli tesztesetek jobbnak mutatták az eredményeit a valóságosnál](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/). Amikor kijavította őket, a sikeres tesztek aránya mintegy 11%-kal esett.

A publikált állítások széles skálán mozognak. Egy 2025-ös kutatási tesztben az akkori legjobb modell [335 hiba 11%-át oldotta meg](https://iclr.cc/virtual/2025/poster/32093). Egy szállító, a Traversal [82%-os pontosságról számol be egy meg nem nevezett pénzügyi cégnél](https://www.traversal.com/blog/ai-sre-root-cause-analysis-accuracy), amelyet saját maga mért, a projektbe bevont alkalmazásokon.

## A saját munkámból

Dolgoztam olyan mérnökcsapatokkal, amelyek hasonló, AI-ra épülő megközelítést vezettek be, hogy levegyék a mérnökökről az éles rendszerek támogatásával járó szellemi teher egy részét. A munka hatékonyabb lett, és az előnyök hosszú hónapokon át megmaradtak. Azt is megtanultuk, hogyan javíthatunk rajta tovább: jobb utasításokat adtunk a munkát végző agent-öknek.

## Források

- Meta, [Leveraging AI for efficient incident response](https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/), 2024. június. A cég beszámolója a saját belső eszközéről.
- Google, [AI engineering for reliable operations](https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/), dátum nélkül. A cég beszámolója a saját belső eszközeiről.
- Microsoft, [Automatic root cause analysis via large language models for cloud incidents](https://arxiv.org/pdf/2305.15778), 2023. Kutatási tanulmány a Microsoft saját incidenseiről.
- Datadog, [az incidenskezelő agent értékelő platformja](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/). A szállító beszámolója a saját termékéről.
- [OpenRCA](https://iclr.cc/virtual/2025/poster/32093), ICLR 2025. Kutatási teszt, az akkori modellekkel.
- Traversal, [How accurate are AI SRE agents at root cause analysis?](https://www.traversal.com/blog/ai-sre-root-cause-analysis-accuracy), dátum nélkül. A szállító beszámolója a saját termékéről.

*Tájékoztatás: az esettanulmány megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített.*
