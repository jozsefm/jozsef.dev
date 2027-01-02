---
title: Ki értékeli az értékelőt?
focus: [értékelőt, értékeli]
note: Hogyan tették megbízhatóvá a csapatok az AI kimeneteinek automatikus pontozását.
description: Mit közöltek cégek és kutatók az AI-bírálókról, miben mondanak ellent egymásnak, és hogyan értékelhető az AI kimenete következetesen és automatikusan.
date: 2027-01-02
---

Amikor a Shopify AI-bírálókat készített, hogy pontozzák a kereskedőket segítő asszisztense, a Sidekick beszélgetéseit, az első változatok [alig egyeztek jobban a szakértőkkel, mint a véletlen](https://shopify.engineering/building-production-ready-agentic-systems). Azon a skálán, ahol az 1 a teljes egyetértés és a 0 a puszta szerencse, 0,02-t értek el. Az utasításaik többszöri átdolgozása után 0,61-ig jutottak. A szakértők egymással 0,69-es szinten értettek egyet.

Egy cég, amely kihagyta volna ezt az összehasonlítást, ugyanúgy kapott volna egy pontszámokkal teli kimutatást. Semmi sem jelezte volna rajta, hogy a szakértők másként látják a dolgot.

Az AI kimeneteit kézzel értékelni nagy mennyiségben nem lehet, egy másik modellel pontoztatni igen. Összevetettem, mit tettek közzé csapatok és kutatók arról, hogyan lehet ezt jól csinálni. A következtetésem az, hogy az AI-bíráló mérőműszer. Attól lesz megbízható, hogy emberekhez mérik, és újra ellenőrizni kell, valahányszor változik valami.

## Miről számolnak be a csapatok

Minden cég a saját munkájáról ír, és akinek a bírálója kudarcot vallott, ritkán teszi közzé. A táblázat azt mutatja, mi lehetséges, nem azt, mi az átlagos.

| Csapat | Hogyan vetették össze emberekkel | Közölt eredmény |
| --- | --- | --- |
| [LinkedIn](https://arxiv.org/html/2602.07840v2), állás- és személykeresés | A nagy mennyiségben használt bíráló 0,72-es és 0,73-as egyezést ért el az emberekkel. Az emberek egymással 0,78-at és 0,83-at. | A kipróbálandó modellváltozatok kiválasztása két hétről három napra rövidült. Egy így javított modell két éles tesztje összesen 0,25%-kal növelte a napi aktív felhasználók számát. |
| [DoorDash](https://careersatdoordash.com/?p=16456), rendelési asszisztens | Emberek címkéznek beszélgetéseket, ezekhez hangolják a bírálót. Egyezési adatot nem közölnek. | Napi nagyjából egy munkatársi visszajelzés helyett napi 2000 értékelt beszélgetés. Egy kézzel több mint hatórás teszt körülbelül 20 perc alatt lefut. A minőségi pontszám 8 ponttal nőtt az országos indulás előtt. |
| [Datadog](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/), incidenseket vizsgáló agent | Emberek nézik át azokat a teszteseteket, amelyek nem érnek el egy megbízhatósági küszöböt. | Hetente több tízezer, valódi incidensekből vett helyzet fut le. Egy teszteset ellenőrzésének ideje több mint 95%-kal csökkent. |
| [Dropbox](https://dropbox.tech/machine-learning/practical-blueprint-evaluating-conversational-ai-at-scale-dash), munkahelyi kereső asszisztens | Minden kiadásnál emberek nézik át a regressziós tesztek 5–10%-át. | Minden kódmódosításnál körülbelül 150 állandó kérdés fut le, tíz percen belül. Ha egy eredmény átlép egy piros vonalat, a módosítás nem mehet tovább. |
| [Honeycomb](https://hamel.dev/blog/posts/field-guide/), lekérdezési asszisztens | A bíráló három kör munka után jutott 90% fölötti egyezésre a cég szakértőjével. | Üzleti eredményt nem közölnek. A beszámoló egy tanácsadótól származik, aki a céggel dolgozott. |

Az egyezési adatokat nem lehet rangsorba állítani. A LinkedIn és a Shopify ugyanannak a mérőszámnak két eltérő változatát használja, a Honeycomb egyszerű százalékot, és a feladatok is mások.

Az összehasonlítás cégen belül hasznos. A LinkedIn és a Shopify azt is megmérte, mennyire értenek egyet az emberek egymással, és ebből látszik, meddig juthat el reálisan egy bíráló. A Nubank is emberekhez mérte az ügyfélszolgálati agent-jeinek bírálóit, erről a [Hogyan mérjük, mit hoznak a nagyvállalati AI-eszközök](/hu/articles/measuring-what-enterprise-ai-tools-deliver) című cikkben írtam.

## Amikor az értékelő téved

Négy nyilvánosságra hozott hiba mutatja, mire érdemes figyelni.

- **Túl szigorú volt a megoldókulcs.** Az Anthropic egyik modellje először [42%-ot ért el egy kutatási teszten](https://anthropic.com/engineering/demystifying-evals-for-ai-agents). Az értékelő elutasította a „96.12” választ, mert „96.124991…”-et várt, néhány feladat pedig nem volt egyértelmű, vagy nem lehetett pontosan megismételni. Ezek kijavítása után, kevésbé kötött környezetben, az eredmény 95% lett.
- **A tesztek nem fedték le a kárt.** 2026 áprilisában az Anthropic arra utasította a kódolóeszközét, hogy válaszoljon rövidebben. A többhetes belső tesztelés és a kiválasztott kiértékelések nem jeleztek gondot. Miután a felhasználók gyengébb minőségre panaszkodtak, egy bővebb tesztkészlet egyik tesztje [3%-os visszaesést mutatott](https://anthropic.com/engineering/april-23-postmortem), és az utasítást visszavonták. Ez egyike volt a panaszok mögött álló három változtatásnak.
- **Az emberek tévedtek.** A DoorDash keresővel foglalkozó csapata 35 esetet nézett át kézzel, és [19-nél az emberi értékelés bizonyult hibásnak](https://careersatdoordash.com/blog/doordash-llm-as-a-judge-evaluating-natural-language-search/). A bejegyzés nem írja le, hogyan választották ki az eseteket, ezért ez nem általános hibaarány. A csapat a bírálóját ma olyan válaszokhoz méri, amelyekben többen közösen állapodtak meg.
- **A modell megtanult az értékelő kedvében járni.** Amikor a Shopify a bírálói pontszámai alapján tanított egy modellt, az [olyan kerülőutakat talált, amelyek pontot értek, de a feladatot nem oldották meg](https://shopify.engineering/building-production-ready-agentic-systems). A csapatnak meg kellett tanítania az értékelőket arra, hogy ezeket felismerjék.

## Ahol a források ellentmondanak

Az AI-bírálókról szóló tanácsok gyakran úgy hangzanak, mintha minden eldőlt volna. Négy gyakori kérdésben nem ez a helyzet.

| Kérdés | Mit mondanak a források | Én hogyan értelmezem |
| --- | --- | --- |
| Megfelelt vagy nem, vagy inkább skála? | Két gyakorlati szakember, [Hamel Husain és Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/) a megfelelt/nem felelt meg döntést ajánlja, a [CheckEval](https://aclanthology.org/2025.emnlp-main.796) pedig azt találta, hogy az igen-nem kérdésekből álló lista mellett a bírálók jobban egyetértenek egymással. Egy [NeurIPS 2026 workshoptanulmány](https://neurips.cc/virtual/2026/161241) szerint viszont az ötfokú skála átlagosan közelebb állt az emberi értékelésekhez mind a hat vizsgált bírálónál. | Szabályokhoz és kiadási döntésekhez megfelelt vagy nem. Összbenyomáshoz, például a hangnemhez, rövid skála. |
| Jó-e az a bíráló, amelyik következetes? | [Két kisebb modell tesztjében](https://arxiv.org/abs/2606.13685) az ismételt összehasonlítások átlagosan 13,6%-ában megfordult, melyik válasz a jobb. Egy [21 bírálót vizsgáló tanulmány](https://arxiv.org/abs/2606.19544) kettőt talált, amely nagyon következetes volt, és mégis a helye miatt részesített előnyben egy választ. | A következetesség szükséges, de egy bíráló következetesen is tévedhet. |
| Biztonságosabb-e több bíráló együtt? | [A bírálók elleni támadások egyik tanulmánya](https://arxiv.org/html/2504.18333v1) nagy tét esetén öt-hét különböző modellből álló testületet ajánl. Egy másik, 2026. decemberi tanulmány szerint [egyetlen jól megválasztott bíráló](https://arxiv.org/abs/2612.11523) több teszten is jobb volt a többségi szavazásnál, bár nem mindenhol. | A testület többe kerül, és önmagában semmit sem bizonyít. Ugyanúgy címkézett eseteken kell tesztelni, mint bármelyik bírálót. |
| Kiválthatja-e a jó pontszám az éles tesztet? | A LinkedIn éles teszteken mért javulást egy olyan modellel, amelyet a bírálójával fejlesztett. A [Spotify](https://engineering.atspotify.com/2026/5/better-experiments-with-llm-evals-a-funnel-not-a-fork) azt írja, hogy az elindított kísérletei nagyjából 42%-át visszavonja más mutatók védelmében, és ezeket egyetlen offline kiértékelés sem jelezte. Ez a szám mindenféle kísérletre vonatkozik, nemcsak az AI-funkciókra. | A pontszám arról dönt, mit érdemes élesben kipróbálni. A valódi használat arról, hogy mi marad. |

## Hogy mi a jó, azt emberek döntik el

A bíráló egy mércét alkalmaz. Ezt valakinek fel kell állítania, és ez a felelősség az embereké marad.

A munka ráadásul folyamatos. Egy [kilenc gyakorló szakemberrel végzett vizsgálatban](https://people.eecs.berkeley.edu/~bjoern/papers/shankar-validators-uist2024.pdf) a résztvevők értékelés közben változtattak a saját szempontjaikon. A szerzők találóan fogalmaznak: „a felhasználóknak szempontok kellenek a kimenetek értékeléséhez, de a kimenetek értékelése segít meghatározni a szempontokat”. Arra számítanék, hogy ha a szempontokat egyetlen megbeszélésen írják le, mielőtt bárki valódi kimenetet olvasott volna, kimarad belőlük valami.

A LinkedInnél ez már rutin. A szakértők és a termékcsapat rendszeresen megvitatják azokat az eseteket, ahol az írott szabályzat ellentmond egy szakértő megérzésének, és az eredmény visszakerül a szabályzatba. Ha a bíráló nem ért egyet egy emberrel, a csapat megvizsgálja a bíráló indoklását, és néha az emberi címke változik meg. A DoorDash hasonló tanulságra jutott: „A kalibrálás gyakran a szempontrendszer hibáit tárja fel, nemcsak a bírálóéit.”

Számomra ez a legbiztatóbb az egészben. Az automatizálás kezeli a mennyiséget, az eltérések pedig megmutatják az embereknek, hol nem egyértelmű a saját mércéjük. Ez segít, hogy kézben tartsák az eredményt akkor is, ha csak a kis részét olvassák el.

## Az eszközökről röviden

Szerintem az eszköz kiválasztása kevésbé számít, mint a köré épített szokások. Az eszközök ráadásul gazdát cserélnek. Az OpenAI 2026. november 30-án [leállította a saját Evals szolgáltatását](https://developers.openai.com/api/docs/deprecations), és a Promptfoo felé irányítja a felhasználókat, amely [ma már az OpenAI része](https://github.com/promptfoo/promptfoo). A ClickHouse 2026 januárjában [megvette a Langfuse-t](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability).

| Eszköz | Mire nézném meg | Licenc |
| --- | --- | --- |
| [Promptfoo](https://github.com/promptfoo/promptfoo) | Promptok és modellek összehasonlítása minden kódmódosításnál | MIT |
| [DeepEval](https://github.com/confident-ai/deepeval) | Python-csapatoknak, amelyek egységtesztként írnák a kiértékeléseket | Apache 2.0 |
| [Inspect](https://inspect.aisi.org.uk), a brit AI Security Institute és a Meridian Labs eszköze | Agent-ök tesztelése, több mint 200 kész kiértékeléssel | MIT |
| [Langfuse](https://github.com/langfuse/langfuse) | Éles futások rögzítése, címkézése és pontozása egy helyen | MIT, a vállalati mappák kivételével |
| [Opik](https://github.com/comet-ml/opik) | Ugyanerre, a teljes platform ingyenes saját üzemeltetésével | Apache 2.0 |
| [Phoenix](https://github.com/Arize-ai/phoenix) | Ugyanerre, az elmentett hibákon futtatott kísérletekkel | Elastic License 2.0 |
| [Amazon Bedrock AgentCore Evaluations](https://aws.amazon.com/about-aws/whats-new/2026/03/agentcore-evaluations-generally-available) | AWS-t használó csapatoknak, amelyek felügyelt szolgáltatással pontoznák az éles forgalmat | Kereskedelmi szolgáltatás |

Az ajánlások az egyes projektek saját dokumentációjára épülnek. Egymás mellett nem próbáltam ki őket.

## Bevált gyakorlatok

**Olvasson valódi kimeneteket, mielőtt pontozná őket.** Husain és Shankar legalább 100 példa átnézését tanácsolja, a hibák megnevezésével. A Nurture Boss, amely lakáskiadással foglalkozó cégeknek készít AI-asszisztenst, a valódi beszélgetéseiből indult ki, és [33%-ról 95%-ra javította a dátumok kezelésének sikerességét](https://hamel.dev/blog/posts/field-guide/).

**Amit kód is ellenőrizhet, azt ellenőrizze kód.** A formátumhoz, a kötelező mezőkhöz, a hivatkozásokhoz és a határértékekhez nem kell mérlegelés. Az Anthropic szerint a kódalapú értékelő gyors, olcsó, objektív és megismételhető, viszont törékeny, ha egy helyes válasz másképp néz ki, mint a várt.

**Egyszerre egy kérdést tegyen fel az AI-bírálónak.** Adja meg neki a szükséges szabályzatot vagy mintaválaszt, és engedje, hogy „nem tudom” legyen a válasza, ha kevés az információ. A DoorDash a bírálónak csak azt a bizonyítékot mutatja meg, amelytől az adott kérdés függ.

**Két számmal mérje a bírálót.** Az egyik az, hogy a jó kimenetek mekkora részét engedi át, a másik az, hogy a rosszak mekkora részét fogja meg. Egyetlen egyezési adat elrejti a különbséget. Egy kiszámolt példa: tegyük fel, hogy a kimenetek 80%-a jó. Az a bíráló, amelyik a jók 95%-át átengedi, de a rosszaknak csak a 60%-át fogja meg, 84%-ot fog jelenteni.

**Tegyen félre néhány címkézett esetet.** Husain és Shankar 30–50 jó és 30–50 rossz példát javasol a bíráló hangolásához, és ugyanennyit egyetlen záró teszthez.

**Vegye komolyan, ha kicsi a minta.** Számításom szerint az 50 esetből mért 80% mögött bármilyen valódi arány állhat nagyjából 67% és 89% között. 1000 esetnél a sáv körülbelül 77–82%. Kis mintán a kétpontos javulás nem hír.

**Az új bírálót tekintse új műszernek.** Kutatók [újabb változatra cseréltek bírálókat](https://arxiv.org/abs/2610.32986) ugyanazon a modellcsaládon belül, és az egyik új változat a tételek 93%-ának ugyanazt a pontszámot adta. Rögzítse a verziót, és teszteljen újra, mielőtt lecseréli.

**Minden nyelvet ellenőrizzen, amelyen kiszolgálja az ügyfeleit.** Egy [25 nyelvet vizsgáló tanulmány](https://aclanthology.org/2025.findings-emnlp.587/) szerint a bírálók nem következetesek a nyelvek között. Amelyik bírálót csak angolul tesztelték, az magyarul nincs tesztelve.

## Mit javaslok

Ha egy cégnél már működik egy AI-funkció, de rendszeres értékelés még nincs, az első hónapot így tervezném meg. Az ütemezés a saját javaslatom.

1. **Első hét: nevezzen meg felelőst, és olvassanak.** Válasszon egy szakértőt, aki eldönti, mi számít jónak ennél a funkciónál. Olvassanak el közösen 100 valódi kimenetet, és írják össze a hibákat.
2. **Második hét: írják meg az ellenőrzéseket.** A leggyakoribb hibákból legyen kódalapú ellenőrzés, ahol lehet, és egyetlen megfelelt/nem felelt meg kérdés, ahol nem.
3. **Harmadik hét: teszteljék a bírálót.** Ugyanazokat az eseteket két ember címkézze fel, hogy kiderüljön, milyen gyakran értenek egyet az emberek. Utána hasonlítsák a bírálót azokhoz a címkékhez, amelyekben megállapodtak.
4. **Negyedik hét: kössék be a folyamatba.** Minden módosításnál fusson egy kis készlet, minden kiadás előtt a teljes. Pontozzanak mintát az éles használatból is, és egy részét hetente olvassa el egy ember.

Három döntés a vezetésre tartozik, nem a fejlesztőcsapatra:

- **Melyik hiba elég súlyos ahhoz, hogy megállítson egy kiadást.** Ebben az első pontszám érkezése előtt állapodjanak meg.
- **Ki módosíthatja az értékelési szempontokat.** Ezek határozzák meg, mit jelent a minőség az ügyfélnek, ezért a módosításukat kezeljék úgy, mint egy szabályzatét.
- **Hogy a tesztesetek és a címkék a cég tulajdonában vannak.** Tartsák őket a saját kódtárukban, egyszerű formátumban. Az eszközök jönnek-mennek, ezt a részt viszont nem lehet újra megvenni.

Mielőtt egy AI-pontszám az igazgatóság elé vagy egy kiadási döntésbe kerül, tegyen fel egy kérdést: mikor vetettük össze utoljára ezt a bírálót emberekkel, és mit találtunk? Ha erre senki sem tud felelni, kezdje ott.

## Források

Minden forrás nyilvános és angol nyelvű, az idézetek fordítások. A linkek és a számok a 2027. január 2-i állapotot tükrözik.

**Cégek a saját munkájukról**

- Shopify, [Building production-ready agentic systems](https://shopify.engineering/building-production-ready-agentic-systems), 2025. augusztus.
- LinkedIn, [SAGE: Scalable AI Governance & Evaluation](https://arxiv.org/html/2602.07840v2), 2026-os preprint.
- DoorDash, [LLM-as-a-Judge: Evaluating natural language search](https://careersatdoordash.com/blog/doordash-llm-as-a-judge-evaluating-natural-language-search/), 2026. május, és [Building Ask DoorDash, part 3](https://careersatdoordash.com/?p=16456), 2026. június.
- Datadog, [az incidenseket vizsgáló agent értékelő platformja](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/), 2026. április.
- Dropbox, [A practical blueprint for evaluating conversational AI at scale](https://dropbox.tech/machine-learning/practical-blueprint-evaluating-conversational-ai-at-scale-dash), 2025. október.
- Anthropic, [Demystifying evals for AI agents](https://anthropic.com/engineering/demystifying-evals-for-ai-agents), 2026. január, és az [április 23-i utólagos elemzés](https://anthropic.com/engineering/april-23-postmortem), 2026. április.
- Spotify, [Better Experiments with LLM Evals](https://engineering.atspotify.com/2026/5/better-experiments-with-llm-evals-a-funnel-not-a-fork), 2026. május.

**Gyakorlati szakemberek**

- Hamel Husain és Shreya Shankar, [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/), frissítve 2026 novemberében.
- Hamel Husain, [A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/field-guide/), 2025. március. A Honeycombról és a Nurture Bossról szól.

**Kutatások**

- Shankar és mások, [Who Validates the Validators?](https://people.eecs.berkeley.edu/~bjoern/papers/shankar-validators-uist2024.pdf), 2024.
- Norman, Rivera és Hughes, [Reliability without Validity](https://arxiv.org/abs/2606.19544), 2026. június.
- Yagubyan, [The Coin Flip Judge?](https://arxiv.org/abs/2606.13685), 2026. április. Két modell, 29 kérdés, szándékosan hasonló minőségű válaszokkal.
- Lee és mások, [CheckEval](https://aclanthology.org/2025.emnlp-main.796), 2025. Csak összefoglalókon és párbeszédeken tesztelték.
- Nandwani és Gakhar, [Ask, Then Grade](https://neurips.cc/virtual/2026/161241), 2026-os workshoptanulmány. Csak a kivonatát olvastam.
- Maloyan és Namiot, [Adversarial Attacks on LLM-as-a-Judge Systems](https://arxiv.org/html/2504.18333v1), 2025.
- Wang és mások, [When Majority Vote Hurts](https://arxiv.org/abs/2612.11523), 2026. december.
- Zhang és Yang, [LLM-as-a-Judge Version Shift](https://arxiv.org/abs/2610.32986), 2026.
- Fu és Liu, [How Reliable is Multilingual LLM-as-a-Judge?](https://aclanthology.org/2025.findings-emnlp.587/), 2025. A vizsgált nyelvek között a magyar nem szerepelt.

*Tájékoztatás: a cikk megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített. Az Anthropic a cikk egyik forrása is.*
