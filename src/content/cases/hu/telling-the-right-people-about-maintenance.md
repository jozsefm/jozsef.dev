---
title: Karbantartási értesítés annak, akit érint
industry: Repülőtér-üzemeltető
description: A nyilvántartás dönti el, kit érint egy karbantartás. Az AI elmagyarázza, mit jelent ez az illető műszakjában, és jó pillanatot választ hozzá.
order: 2
date: 2026-12-29
ledger:
  baseline: { value: 31 értesítésből 4, text: szólt havonta a kolléga saját munkájáról }
  owner: { value: A karbantartás tervezője, text: 'hagy jóvá mindent, ami a biztonságot vagy az utasokat érinti' }
  measure: { value: 8 értesítésből 6, text: 'releváns, hat hónap után' }
steps:
  - { who: rule, what: 'A berendezés, az időpont és a munka átvétele a jóváhagyott karbantartási bejegyzésből', by: Bejegyzés nélkül nincs értesítés }
  - { who: rule, what: Az érintett helyek és műszakok meghatározása, by: A berendezések térképe és a beosztás alapján }
  - { who: ai, what: 'Üzenet írása minden érintett munkakörnek: mi áll le, mit jelent ez a műszakban, mi a teendő helyette', by: 'Csak a bejegyzést és a jóváhagyott helyettesítő tervet használja' }
  - { who: rule, what: 'Az üzenetben szereplő minden időpont, hely és berendezés összevetése a bejegyzéssel', by: Eltérés esetén az üzenet nem mehet ki }
  - { who: person, what: 'Mindennek a jóváhagyása, ami a biztonságot vagy az utasforgalmat érinti', by: A karbantartás tervezője }
  - { who: ai, what: 'Az üzenet megjelenítése abban a rendszerben, amelyet a kolléga éppen használ, amikor befejezett egy feladatot, és még odafigyel', by: A sürgős és a biztonsági értesítések nem várnak }
  - { who: person, what: '„Ez nem az én munkámról szól” gomb, ha az értesítés célt tévesztett', by: 'A kolléga, aki kapta' }
messages:
  before: { label: 'Előtte: mindenkinek, e-mailben', text: 'Tervezett munka BHS 3. vonal, VSD firmware-frissítés és TMK, 11.14. 02:00–04:30. Kérdések: Műszaki Irányítás.' }
  after: { label: 'Utána: a check-in csoportvezetőnek, a képernyőn, közvetlenül egy feladat befejezése után', text: 'A 3-as poggyászszalag ma éjjel 02:00 és 04:30 között áll. Ez érinti az Ön 03:45-ös nyitását a 21–30-as pultoknál. Kérjük, helyettük a 31–40-es pultokat nyissa meg, ezek a 4-es szalagot használják. Kérdések: Műszaki Irányítás, 4410-es mellék.' }
figures:
  - kind: windows
    title: Egy ablak egy értesítés havonta
    buildings:
      - label: 'Előtte: 31 kollégánként'
        columns: 4
        groups:
          - { look: ai, count: 4, text: releváns }
          - { look: empty, count: 27, text: nem releváns }
      - label: 'Utána: 8 kollégánként'
        columns: 4
        groups:
          - { look: ai, count: 6, text: releváns }
          - { look: empty, count: 2, text: nem releváns }
  - kind: bars
    title: 'Fennakadások hat hónap alatt, amelyekről a csapat nem kapott értesítést'
    rows:
      - { look: person, value: 11, label: Előtte, text: '11' }
      - { look: ai, value: 4, label: Utána, text: '4' }
results:
  - [Értesítések kollégánként havonta, '31', '8']
  - ['Releváns értesítések, felmérés szerint', '31-ből 4', '8-ból 6']
  - ['A tervező ideje értesítésenként, ellenőrzéssel együtt', 35 perc, 10 perc]
  - ['Fennakadások, amelyekről az érintett csapat nem kapott értesítést', '11', '4']
  - [Az automatikus összevetés által visszatartott vázlatok, nincs adat, '1150-ből 35']
published:
  - { value: '53%', text: 'ennyivel kevesebb idő kellett a Google-nél a vezetőknek szóló incidens-tájékoztatók megírásához, AI-vázlatokkal', source: Google, url: 'https://security.googleblog.com/2024/04/accelerating-incident-response-using.html' }
  - { value: Közel a fele, text: 'megszűnt az összes riasztásnak egy tengerjáró hajón hat hónap alatt, új technológia nélkül', source: 'Lloyd’s Register', url: 'https://www.lr.org/en/knowledge/press-room/press-listing/press-release/2026/alarm-overload-is-undermining-safety-at-sea-as-new-research-shows-crews-face-tens-of-thousands-of-daily-alerts/' }
  - { value: 'Akár 60,7%', text: 'ennyivel több kattintás a jól időzített alkalmazás-értesítésekre, egy 382 518 fős tesztben', source: Yahoo Japan, url: 'https://research.lycorp.co.jp/en/publications/376' }
---

## A helyzet

Egy repülőtér-üzemeltetőnek 3500 dolgozója van két terminálban. A poggyászszalagok, a check-in pultok, a liftek és a beosztáskezelő alkalmazás mind karbantartást igényelnek, és ez mindig máshol derül ki: egy érzékelő kopást jelez, egy szállító frissítést jelent be, egy biztonsági javítás esedékessé válik.

Minden értesítés e-mailben ment ki, széles terjesztési listákra, a mérnökök saját szavaival. Egy átlagos hónapban egy kolléga 31-et kapott, és egy felmérés szerint ebből nagyjából 4-nek volt köze a munkájához. Az emberek már nem olvasták el őket. Hat hónap alatt 11 fennakadást súlyosbított, hogy az érintett csapat elmondása szerint nem tudott róla.

## Ki mit végez

{{steps}}

Ha senkit sem érint, senki sem kap értesítést. A technikusoknak szóló biztonsági utasításokat soha nem az AI írja. Az ő üzenetük a jóváhagyott dokumentumra mutat.

A jó pillanat kiválasztásához követni kell, mit csinálnak az emberek a képernyőn, ezért az üzemeltető előbb korlátokat szabott. Az AI azt látja, hogy egy feladat nyitva van-e vagy befejeződött, és senkinek a tempójáról vagy teljesítményéről nem marad meg semmi. A dolgozók a bekapcsolás előtt tájékoztatást kaptak a működéséről.

## Egy munka, előtte és utána

{{messages}}

A másik terminál biztonsági csapata semmit sem kap.

## Mi romlott el először

A második héten 22 ember rossz pultokhoz ment. Az üzenet jól volt megírva, és egyezett a bejegyzéssel. A berendezések térképe volt elavult, mert egy szalagot áthelyeztek egy felújításkor. Azóta minden berendezésnek van felelőse, aki negyedévente megerősíti a bejegyzését, az „ez nem az én munkámról szól” gomb pedig neki küldi a hibákat.

A tervező minden éjjel listát is kap azokról a csapatokról, amelyek egy-egy munkáról nem kaptak értesítést. A hiányzó értesítést nehezebb észrevenni, mint a hibásat.

## Az eredmény

{{figures}}

{{results}}

## A valódi esetek a példa mögött

{{published}}

- **A Fidelity Investments** ugyanezzel a problémával szembesült a felhőrendszereiről szóló értesítéseknél: két év alatt több mint 150 000 érkezett. Az Amazon Web Servicesszel közösen tartott 2025-ös előadásának publikált összefoglalója szerint az első rendszere e-maileket küldött, amelyeket [a mérnökök végül figyelmen kívül hagytak](https://www.zenml.io/llmops-database/enterprise-scale-cloud-event-management-with-generative-ai-for-operational-intelligence). A későbbi változat hozzáteszi, mi mitől függ, az emberek megválaszthatják, hogyan kapnak értesítést, és AI foglalja össze az eseményeket, illetve javasol választ.
- **Az Amazon Web Services** 2026-ban olyan megoldástervet tett közzé, amely megkeresi az érintett rendszereket és a felelőseiket, és [senkit sem értesít, ha nincs hatás](https://aws.amazon.com/blogs/mt/use-aws-devops-agent-to-triage-and-route-aws-health-event-impact/). Ez egy szállító terve, ügyfelet nem nevez meg.
- **A Google** biztonsági incidensekről szóló tájékoztatók vázlatát íratta AI-jal. A [vezetőknek szóló üzenetekre fordított idő 53%-kal csökkent](https://security.googleblog.com/2024/04/accelerating-incident-response-using.html). Minden vázlatot ember néz át, és túl kevés bemenet esetén nem használják az AI-t, mert az a hézagokat kitalált tartalommal töltötte ki.
- **A Lloyd’s Register** 11 hajón vizsgálta a riasztásokat, és túlterhelt legénységet talált. Egy tengerjáró hajón [hat hónap alatt közel a felére csökkent az összes riasztás](https://www.lr.org/en/knowledge/press-room/press-listing/press-release/2026/alarm-overload-is-undermining-safety-at-sea-as-new-research-shows-crews-face-tens-of-thousands-of-daily-alerts/), új technológia nélkül. A fölösleges értesítések megszüntetése minden AI-t megelőz.
- **Az időzítés** is számít. Egy 2008-as kutatás szerint a feladatok közötti természetes szünetben megjelenő értesítések [kevesebb bosszúságot okoznak, és gyorsabb reakciót váltanak ki](https://www.sciweavers.org/node/202226), mint az azonnal megjelenők. A Yahoo Japan 2019-ben annak becslésével időzítette az alkalmazása értesítéseit, hogy az egyes felhasználókat mikor lehet megszakítani, és ezzel [akár 60,7%-kal](https://research.lycorp.co.jp/en/publications/376) növelte a kattintási arányt. Ők azonban telefonjukat használó fogyasztók voltak, nem dolgozók munka közben.

A három példa közül ez a legkevésbé dokumentált. Nem találtam olyan publikált esetet, amely frontvonalban dolgozóknak szóló, AI által írt karbantartási üzeneteket mért volna, így a legközelebbi bizonyítékok informatikai és biztonsági csapatoktól származnak.

A dolgozók tevékenységének követése jogi kérdés is. A brit adatvédelmi hatóság útmutatója arra kéri a munkáltatókat, hogy [a legkevésbé tolakodó módszert válasszák, tájékoztassák a dolgozókat, és kérjék ki a véleményüket](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/data-protection-and-monitoring-workers/). Ha a dolgozókat érő kockázat valószínűleg magas, adatvédelmi hatásvizsgálatot ír elő.

## A saját munkámból

Dolgoztam olyan megoldással, amelyben az AI nemcsak az üzenetet, hanem a pillanatot is megválasztotta. Követte, mit csinálnak a kollégák a rendszerben, és akkor jelenítette meg az értesítést, amikor éppen befejeztek egy feladatot, és még aktívan figyeltek.

## Források

- ZenML, [a Fidelity Investments és az AWS előadásának összefoglalója](https://www.zenml.io/llmops-database/enterprise-scale-cloud-event-management-with-generative-ai-for-operational-intelligence), 2025. Másodkézből: magát [a felvételt](https://www.youtube.com/watch?v=tWULplELhxI) nem tudtam megnyitni.
- Amazon Web Services, [megoldásterv a karbantartási események továbbítására](https://aws.amazon.com/blogs/mt/use-aws-devops-agent-to-triage-and-route-aws-health-event-impact/), 2026. augusztus. Egy szállító terve.
- Google, [Accelerating incident response using generative AI](https://security.googleblog.com/2024/04/accelerating-incident-response-using.html), 2024. április. A cég beszámolója a saját belső eszközéről.
- Lloyd’s Register, [sajtóközlemény a riasztásokról szóló kutatásáról](https://www.lr.org/en/knowledge/press-room/press-listing/press-release/2026/alarm-overload-is-undermining-safety-at-sea-as-new-research-shows-crews-face-tens-of-thousands-of-daily-alerts/), 2026. január. A kutatás nem AI-ról szól.
- Iqbal és Bailey, [Effects of intelligent notification management on users and their tasks](https://www.sciweavers.org/node/202226), 2008. Kutatási tanulmány, amelynek csak a kivonatát olvastam.
- Yahoo Japan, [az alkalmazás-értesítések alkalmazkodó időzítése](https://research.lycorp.co.jp/en/publications/376), 2019. A cég kutatása a saját alkalmazásán.
- UK Information Commissioner’s Office, [útmutató a dolgozók megfigyeléséről](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/data-protection-and-monitoring-workers/).

*Tájékoztatás: az esettanulmány megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített.*
