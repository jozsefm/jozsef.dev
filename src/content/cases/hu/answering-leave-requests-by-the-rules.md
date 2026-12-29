---
title: Szabadságkérelmek, a szabályzat szerint
industry: Gyártóvállalat
description: Az AI megérti a kérelmet, és elmagyarázza a választ. A szabályzat dönt, az elutasításokat pedig mindig ember kezeli.
order: 3
date: 2026-12-29
ledger:
  baseline: { value: 3 nap, text: a medián várakozás a válaszra }
  owner: { value: Egy megnevezett HR-tanácsadó, text: kezel minden elutasítást és minden kivételt }
  measure: { value: 4 óra, text: 'az egyértelmű esetekben, hat hónap után' }
steps:
  - { who: ai, what: 'A kérelem elolvasása a dolgozó nyelvén, és a hiányzó adatok bekérése', by: Soha nem kell értelmeznie a szabályzatot }
  - { who: rule, what: 'Az ország, a szerződés és a belépés dátumának kikeresése', by: 'A HR-rendszerből. Ezeket az AI soha nem találgatja' }
  - { who: rule, what: 'Döntés: engedélyezett, nem engedélyezett, vagy emberre tartozik', by: 'A HR szabályzatért felelős csapata írta, és az övé' }
  - { who: ai, what: 'A válasz elmagyarázása közérthetően, a szabályzat megfelelő bekezdésére mutató hivatkozással', by: 'Azt a szabályt idézi, amelyik döntött' }
  - { who: rule, what: A jóváhagyott kérelem rögzítése a HR-rendszerben, by: Csak egyértelmű igen esetén }
  - { who: person, what: 'Minden elutasítás és minden kivétel kezelése, valamint bármi, ami egészségről, gyászról vagy vitáról szól', by: 'Egy megnevezett HR-tanácsadó, aki összefoglalót kap az esetről' }
  - { who: rule, what: 'Minden kérelem tényeinek, a szabály verziójának és az eredménynek a naplózása', by: A HR-szakértők bármikor megnézhetik }
figures:
  - kind: windows
    title: Egy ablak egy kérelem a százból
    buildings:
      - label: Ki zárta le a kérelmeket
        columns: 10
        groups:
          - { look: ai, count: 58, text: 'egyértelmű jóváhagyás, rögzített szabályok alapján' }
          - { look: person, count: 42, text: HR-tanácsadó kezelte }
  - kind: bars
    title: Medián várakozás a válaszra
    rows:
      - { look: person, value: 72, label: Előtte, text: 3 nap }
      - { look: person, value: 36, label: 'Utána, emberi döntés', text: '1,5 nap' }
      - { look: ai, value: 4, label: 'Utána, egyértelmű esetek', text: 4 óra }
results:
  - ['Medián várakozás, egyértelmű esetek', 3 nap, 4 óra]
  - ['Medián várakozás, tanácsadó által kezelt esetek', 3 nap, '1,5 nap']
  - [Tanácsadó nélkül lezárt kérelmek, egy sem, '58%']
  - ['A szabályzattól eltérő döntések, 500 kérelem ellenőrzésekor', '20', '6']
  - [Ember által eldöntött elutasítások, mind, mind]
published:
  - { value: '94%', text: 'az IBM gyakori HR-kérdéseinek ekkora részét oldja meg az asszisztens továbbítás nélkül', source: IBM, url: 'https://ibm.com/case-studies/ibm-askhr' }
  - { value: '−35', text: 'az IBM HR-jének ajánlási mutatója (NPS) az első évben, miután a dolgozóknak az asszisztenst kellett használniuk', source: Fortune, url: 'https://fortune.com/2024/07/12/ibm-chro-ai-chatbot-rollout-strategy-lessons/' }
  - { value: 50% alatt, text: 'maradt az írott céges szabályokhoz kötött feladatok sikere egy vezető modellel, egy 2024-es tesztben', source: τ-bench, url: 'https://arxiv.org/abs/2406.12045v1' }
---

## A helyzet

Egy gyártóvállalat 9000 embert foglalkoztat az Egyesült Királyságban, Németországban és Magyarországon. HR-szolgáltató csapata havonta 2600 olyan kérelmet kezel, amely túlmutat a szokásos szabadságon: szülői szabadság, hozzátartozó gondozása, gyász, hosszú betegség. A helyes válasz az országtól, a szerződéstől, a szolgálati időtől és a helyi szakszervezeti megállapodástól függ.

A válaszra várakozás mediánja három nap volt. Egy belső ellenőrzés 500 lezárt kérelemből 20-at talált, amely nem követte a szabályzatot, többnyire azért, mert két tanácsadó másképp olvasta ugyanazt a bekezdést.

## Ki mit végez

{{steps}}

Az AI-nak soha nem kell értelmeznie a szabályzatot. Ha a szabályok nem terjednek ki egy esetre, az emberhez kerül.

Az egyértelmű jóváhagyás nem vár szakértői megerősítésre. Mindegyik bekerül viszont a naplóba, és egy szakértő bármikor bármelyiket ellenőrizheti.

## Mi romlott el először

A szabályzatok szabályokká alakítása kilenc hétig tartott, jóval tovább, mint az asszisztens megépítése. A cégnek 14 helyi változata volt, és ezek közül kettő ellentmondott egymásnak a részmunkaidős gondozók szabadságáról. Ezt előbb a HR-nek kellett rendeznie. A csapat ma ezt tartja a projekt leghasznosabb részének.

A kísérleti telephelyen az asszisztens a HR telefonvonala helyébe lépett. A nehéz helyzetben lévő dolgozók úgy érezték, hogy egy géphez küldik őket, és ezt szóvá is tették. A telefonvonal egy hónapon belül visszatért, és azóta minden válasz felkínál egy név szerint megnevezett embert.

## Az eredmény

{{figures}}

Az 58% szándékosan alacsony. Magasabb arány azt jelentené, hogy kevesebb elutasítás és érzékeny eset kerül emberhez.

{{results}}

## A valódi esetek a példa mögött

{{published}}

- **Az IBM** szerint a HR-asszisztense [a gyakori kérdések 94%-át](https://ibm.com/case-studies/ibm-askhr) továbbítás nélkül megoldja, az összetetteket pedig emberi tanácsadók veszik át. A mögötte álló technológiát az IBM árulja. Az indulás nehéz volt. Miután a dolgozóknak a HR megkeresése helyett ezt kellett használniuk, a részleg [ajánlási mutatója (NPS) −35-re esett](https://fortune.com/2024/07/12/ibm-chro-ai-chatbot-rollout-strategy-lessons/) az első éven belül. 2024-re az IBM ismét magas elégedettségről számolt be, a kötelességszegést és a gyenge teljesítményt pedig továbbra is emberek kezelik.
- **A Microsoft** azt tanácsolja, hogy az asszisztens bevezetése előtt nézzék át a HR-tartalmakat, [nincs-e köztük elavult vagy ismétlődő anyag](https://www.microsoft.com/insidetrack/blog/deploying-the-employee-self-service-agent-our-blueprint-for-enterprise-scale-success). Amikor egy szabályváltozásról mindent egyetlen dokumentumba gyűjtött, a témában adott válaszokkal való elégedettség 85%-ról 98%-ra nőtt. A terméket a Microsoft árulja, és a minta méretét nem közli.
- **A University of Iowa** [csak a saját HR-munkatársainak](https://its.uiowa.edu/node/9916) indított kísérletet, ellenőrzött belső dokumentumokkal és HR-szakértők felülvizsgálatával. A munka hiányosságokat tárt fel a dokumentációban, amelyekkel ezután foglalkoztak.
- **A kutatás** megmutatja, miért állnak a szabályok az AI-n kívül. Egy 2024-es tesztben, amelyben asszisztenseknek egy cég írott szabályait kellett követniük, egy akkor vezető modell [a feladatok kevesebb mint felét](https://arxiv.org/abs/2406.12045v1) teljesítette. A kiskereskedelmi feladatoknál az esetek kevesebb mint negyedében járt sikerrel mind a nyolc próbálkozásnál. Azóta újabb modellek váltották fel, ezért mielőtt erre a számra támaszkodna, teszteljen egy mait. Egy rögzített szabály minden alkalommal ugyanazt a választ adja.

Az EU-ban a munkaviszonyok kezelésére használt AI magas kockázatúnak minősülhet, amelyhez [2027. december 2-tól](https://www.mccannfitzgerald.com/knowledge/technology/employment-spotlight-eu-ai-act-draft-guidelines-on-high-risk-ai-classification) kötelezettségek társulnak. A Bizottság 2026. májusi iránymutatás-tervezete a szabályzattal kapcsolatos kérdésekre válaszoló, beléptetést segítő chatbotot olyan példaként említi, amely nem tartozik ebbe a körbe. A szabadságról szóló döntéseket az általam olvasott összefoglaló nem említi, ezért egy ilyen projekthez saját jogi ellenőrzés kell.

## A saját munkámból

Azért tartok embert a folyamatban, mert az AI-rendszerek természetüknél fogva nem determinisztikusak: ugyanarra a bemenetre más választ is adhatnak. Ez ismert kockázat, és egy jól szabályozott folyamat kezeli az ismert kockázatait. Ennek a kezelésére az általam ismert legjobb megoldás az automatizált folyamat szakértője.

## Források

- IBM, [Transforming HR support with agentic AI](https://ibm.com/case-studies/ibm-askhr). A cég beszámolója a saját termékéről.
- Fortune, [interjú az IBM HR-vezetőjével](https://fortune.com/2024/07/12/ibm-chro-ai-chatbot-rollout-strategy-lessons/), 2024. július.
- Microsoft, [Deploying the Employee Self-Service Agent](https://www.microsoft.com/insidetrack/blog/deploying-the-employee-self-service-agent-our-blueprint-for-enterprise-scale-success), 2026. március. A cég beszámolója a saját termékéről.
- University of Iowa, [Human Resource Assistant chatbot pilot](https://its.uiowa.edu/node/9916), 2025. Pontossági adatot nem közöl.
- [τ-bench](https://arxiv.org/abs/2406.12045v1), 2024. június. Kutatási teszt a Sierrától, amely AI-agent-öket árul, az akkori modellekkel.
- McCann FitzGerald, [az uniós iránymutatás-tervezet összefoglalója](https://www.mccannfitzgerald.com/knowledge/technology/employment-spotlight-eu-ai-act-draft-guidelines-on-high-risk-ai-classification), 2026. Egy ügyvédi iroda értelmezése.

*Tájékoztatás: az esettanulmány megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített.*
