---
title: LangGraph, vagy elég egy SDK? Amit a csapatok tanultak
focus: [LangGraph, SDK]
note: Mikor éri meg egy gráfalapú keretrendszer, és mikor elég a modellszolgáltató SDK-ja.
description: 'Nyilvános tanulmányok, gyártói útmutatók és mérnöki beszámolók egyetlen kérdésről: mikor éri meg a LangGraph, és mikor jobb az egyszerű kód a modellszolgáltató SDK-jával.'
date: 2026-12-28
---

Egy olyan ügynökhöz, amely egy ültő helyében befejezi a feladatát, elég az egyszerű kód a modellszolgáltató SDK-jával. A nyilvános bizonyítékok többsége erre mutat. Egy gráfalapú keretrendszer, mint a LangGraph, akkor éri meg, ha a munkának meg kell állnia, emberre kell várnia, és újraindítás után folytatódnia kell.

Ez a határvonal kevésbé vitatott, mint amennyire a vita sejteti. Az Anthropic, az OpenAI és a LangChain 2024-ben és 2025-ben nyilvánosan vitázott a keretrendszerekről. Ha egymás mellett olvassuk őket, az azóta megjelent tanulmányokkal és mérnöki beszámolókkal együtt, a legtöbb kérdésben egyetértenek.

## Két kérdés egyben

Az „egyszerű SDK” két különböző dolgot takar, és a „keretrendszer” egyiknek sem az ellentéte. A lehetőségek abban különböznek, hogy ki írja az ügynök ciklusát, és hol él az állapot. A ciklus az a kör, amelyben a modell eszközt választ, a kód lefuttatja, az eredmény pedig visszakerül a modellhez.

| Lehetőség | Ki írja a ciklust | Hol él az állapot |
| --- | --- | --- |
| Kliens-SDK: az Anthropic vagy az OpenAI API-kliense | Ön | Ahová a kódja teszi |
| A szolgáltató ügynök-SDK-ja: [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview), [OpenAI Agents SDK](https://developers.openai.com/docs/guides/agents) | A gyártó | Helyi munkamenetfájlokban vagy a saját tárhelyén |
| Gráfalapú futtatókörnyezet: [LangGraph](https://www.langchain.com/blog/langchain-langgraph-1dot0) | Ön, csomópontokként és élekként | Ellenőrzőpont-tárban, amelybe a futtatókörnyezet a gráf futása közben ír |

A LangChain is ugyanitt húzza meg a határokat. A [2025. októberi rendszerezése](https://www.langchain.com/blog/agent-frameworks-runtimes-and-harnesses-oh-my) a LangGraphot a futtatókörnyezetek közé sorolja, az olyan tartós végrehajtást adó motorok mellé, mint a Temporal. A Claude Agent SDK-t harnessként kezeli, vagyis olyan rétegként, amely promptokkal és eszközökkel együtt érkezik.

A kérdés tehát kettéválik. Saját kézben akarom-e tartani a ciklust? És kell-e a munkához olyan állapot, amely túléli a folyamatot?

## Mit mondanak a források

Az érvek nagy részét kilenc forrás hordozza. Mindegyiknek van olyan érdeke, amelyet érdemes észben tartani, ezért az utolsó oszlop megnevezi.

| Forrás | Mire épül | Mit mond | Érdekeltség |
| --- | --- | --- | --- |
| [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), 2024. december | „Több tucat csapattal” végzett munka | A legsikeresebb megvalósítások egyszerű, összerakható mintákat használtak, nem összetett keretrendszereket. Közvetlenül az LLM API-val érdemes kezdeni. | Modellt és saját ügynök-SDK-t árul |
| [OpenAI, A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), 2025 | „Számos ügyfélnél történt bevezetés” | A csomópontokból és élekből álló gráfok „gyorsan nehézkessé válhatnak”, ahogy a munkafolyamatok dinamikusabbá válnak. Előbb a kódot ajánlja, és sok ügynök előtt egyet. | Modellt és saját ügynök-SDK-t árul |
| [LangChain, How to think about agent frameworks](https://www.langchain.com/blog/how-to-think-about-agent-frameworks), 2025. április | A vezérigazgató, Harrison Chase esszéje | A nehéz rész az, hogy a modell minden lépésnél a megfelelő kontextust kapja. A LangGraph értéke az összehangolás: állapotmegőrzés, emberi jóváhagyás, streaming. | A LangGraph karbantartója, és a köré épülő platformot árulja |
| [UC Berkeley és partnerei, Measuring Agents in Production](https://arxiv.org/html/2512.04123v3), 2025. december | 20 esettanulmány-interjú és 306 szakember felmérése | A 20 esettanulmány csapatai közül 17 házon belül épít, közvetlen API-hívásokra. A felmérésben a bevezetett ügynökök 61%-a használ keretrendszert, 29 válasz alapján. | Egyetemi kutatás, kis minták |
| [Datadog, State of AI Engineering](https://www.datadoghq.com/state-of-ai-engineering/), 2026. április | Az ügyfeleitől származó telemetria | Az ügynök-keretrendszert futtató szervezetek aránya egy év alatt valamivel több mint 9%-ról majdnem 18%-ra nőtt. | Megfigyelhetőségi (observability) eszközt árul, ügyfelei között sok az intenzív felhőhasználó |
| [Thoughtworks Technology Radar, LangGraph](https://www.thoughtworks.com/radar/languages-and-frameworks/langgraph), 2025. áprilistól 2026. áprilisig | Tanácsadóinak projekttapasztalata | A LangGraphot 2025 novemberében Adopt, 2026 áprilisában ismét Trial besorolásba tette. | Tanácsadó cég, amely saját ügynökplatformot is kínál, az [Agent/worksöt](https://www.thoughtworks.com/about-us/news/2026/thoughtworks-launches-agent-works) |
| [LinkedIn Engineering](https://news.linkedin.com/2025/linkedin-s-ai-stack--expanding-to-build-tomorrow-s-agents), 2025. szeptember | A saját ügynökplatformja | Bevezette a LangGraphot, és egyedi providerekkel kötötte a saját üzenetküldő és memóriarendszeréhez. | Egyetlen platformot ír le, mérőszámok nélkül |
| [Grid Dynamics](https://temporal.io/blog/prototype-to-prod-ready-agentic-ai-grid-dynamics), 2025. szeptember | Egy kutatóügynök egy gyártó cégnek | A Redisben tárolt állapottal és saját újrapróbálkozási kóddal kiegészített LangGraph „a gyakorlatban hihetetlenül törékeny” volt. A csapat áttért a Temporalra. | Annak a gyártónak a blogján jelent meg, amelyre áttértek |
| [Temporal, State of Development 2026](https://temporal.io/reports/state-of-developement-2026), 2026. augusztus | 554, ügynököket használó mérnök felmérése | Az állapot követése a legfőbb akadály, 35,7% nevezte meg. | Tartós végrehajtást adó motort árul |

Négy gyakorlati bejegyzés egy-egy csapat részleteivel egészíti ki a képet: az [Octomind](https://octomind.dev/blog/why-we-no-longer-use-langchain-for-building-our-ai-agents) és a [Vettio](https://dev.to/tufailkhan457/why-we-replaced-langchain-with-the-raw-anthropic-sdk-in-production-3611) arról, miért hagyta el a LangChaint, két fejlesztő pedig arról, miért [hagyta el a LangGraphot](https://dev.to/deadlocker/why-i-stopped-using-langgraph-4jo2), illetve miért [tartotta meg három újraíráson át](https://dev.to/elenarevicheva/three-langgraph-rewrites-what-production-checkpointing-actually-costs-i3f).

## Amiben egyetértenek

**Kezdjük keretrendszer nélkül.** Az Anthropic azt javasolja a fejlesztőknek, hogy „kezdjék az LLM API-k közvetlen használatával”. Az OpenAI ajánlása az, hogy „előbb egyetlen ügynök képességeit használjuk ki a lehető legjobban”. Chase azt írja, hogy annak a csapatnak, amelynek nem kell állapotmegőrzés, emberi jóváhagyás és streaming, „lehet, hogy nincs szüksége” keretrendszerre. A Microsoft [ISE mérnökcsapata](https://devblogs.microsoft.com/ise/earning-agentic-complexity/) továbbmegy, és „egyszerű, promptalapú, rögzített útvonalú megoldást” kér viszonyítási alapnak, amelyet minden további összetettségnek le kell győznie.

**A rejtett promptok jelentik az igazi költséget.** Az Anthropic arra figyelmeztet, hogy a keretrendszerek elfedhetik a mögöttes promptokat és válaszokat, és ez megnehezíti a hibakeresést. Chase ugyanezt a problémát nevezi meg a másik oldalról: a nehéz rész az, „hogy az LLM minden lépésnél megfelelő kontextussal rendelkezzen”, az ügynök-absztrakciók pedig útban vannak. A gyakorlati bejegyzések a tünetet írják le. A Vettiónál egyetlen keretrendszerhívás 14 belső hívási szinten ment át, mielőtt a csapat közvetlen ciklusra cserélte.

**Az éles ügynökök rövidek és felügyeltek.** A Berkeley-tanulmányban a bevezetett ügynökök 68%-a kevesebb mint 10 lépést futott, mielőtt ember lépett közbe, 47%-uk kevesebb mint 5-öt. Dex Horthy, aki legalább 100 SaaS-fejlesztővel beszélt a [12-Factor Agents](https://github.com/humanlayer/12-factor-agents) anyagához, azt írja, hogy az AI-ügynökként hirdetett termékek többsége nem túlzottan ügynökszerű, és sok közülük „többnyire determinisztikus kód, amelybe éppen a megfelelő pontokon szórtak LLM-lépéseket”. Egy ilyen rövid ciklushoz ritkán kell gráf.

## Amiben nem értenek egyet

**Hány csapat használ keretrendszert.** A számok ellentmondónak tűnnek, amíg szét nem választjuk, kiket mértek. A Berkeley 20 esettanulmányának csapatai többnyire házon belül építenek, míg a felmérésében szereplő bevezetett ügynökök 61%-a használ keretrendszert, mindössze 29 válasz alapján. A Datadog szervezeteket számol, a keretrendszereket a megfigyelt szolgáltatások függőségeiből ismeri fel, és majdnem 18%-ot közöl.

Az én olvasatomban a keretrendszerek használata alacsony szintről gyorsan nő, a legközelebbről vizsgált csapatok pedig többnyire még mindig saját kézben tartják a ciklusukat. A Berkeley esettanulmányai közül két csapat a CrewAI keretrendszerrel készített prototípust, majd az éles változatot egyszerű kódban építette újra. Indokként a rugalmasságot, az egyszerűséget és a biztonságot adták meg.

**Gráf vagy kód.** Az OpenAI szerint nehézkessé válik, ha minden elágazást gráfként kell deklarálni. Chase azt feleli, hogy ez „hamis ellentétpárokra” épül, mert a LangGraph vegyíti a deklaratív és az imperatív stílust. A Thoughtworks nyilvánosan gondolta meg magát. Öt hónappal azután, hogy a LangGraphot Adopt besorolásba tette, ezt írta: „már nem tekintjük alapértelmezett választásnak minden ügynökalapú rendszer építéséhez.” Az indoka az, hogy az egyetlen, globálisan megosztott állapot nem mindig a legjobb kialakítás. Az egyszerű ügynököket, amelyek csak a szükséges állapotot látják, könnyebb tesztelni és hibakeresni.

**Hová való a tartósság.** A LangGraph 1.0 2025 októberében a tartós állapotot tette a középpontba: a munkafolyamat a szerver újraindítása után onnan folytatódik, ahol megállt. Két alkalmazója máshová tette ezt a feladatot. A LinkedIn megtartotta a gráfot, de az üzeneteket a saját üzenetküldő rendszere kézbesíti sorrendben, és az próbálkozik újra kitartóan. A Grid Dynamics a gráf csomópontjait Temporal-tevékenységekké alakította, és az átállás egyik legkielégítőbb részének nevezi, hogy törölhetett „több ezer sornyi egyedi újrapróbálkozási és hibakezelő kódot”. Mindkettő infrastruktúrának tekinti a tartós állapotot, ezért új réteg hozzáadása előtt érdemes megnézni, mit üzemeltet már a platformcsapat.

## Mit ad és mibe kerül mindegyik

Minden lehetőség máshová helyezi át a munkát. Az egyszerű kód a saját csapathoz, az ügynök-SDK egyetlen gyártóhoz, a futtatókörnyezet pedig egy olyan függőségbe, amelyet meg kell tanulni és üzemeltetni kell.

| Lehetőség | Beszámolók szerinti erősségek | Beszámolók szerinti gyengeségek |
| --- | --- | --- |
| Kliens-SDK és egyszerű kód | Egy képernyőn elférő ciklus, ahol a promptok, a tokenek és a hibák teljesen láthatók. A Vettio szerint az integrációs kód 812 sorról 187-re csökkent, egyetlen szolgáltatás kéthetes összehasonlításában. A szerző ilyen munkára tanácsadást is kínál. | Az újrapróbálkozást, az állapotmegőrzést és a jóváhagyásokat Önnek kell megépítenie. A Vettio közzétett ciklusa egyiket sem mutatja. A Grid Dynamics azért tért át a Temporalra, hogy megszabaduljon a saját újrapróbálkozási és állapotkezelő kódtól. |
| A szolgáltató ügynök-SDK-ja | A ciklus, az eszközök, a jogosultságok és a munkamenetek készen érkeznek, és a gyártó tartja karban őket. | Elsősorban a saját gyártója modelljeihez készült. A Claude Agent SDK [munkamenetfájljai](https://code.claude.com/docs/en/agent-sdk/sessions) „azon a gépen vannak, amelyik létrehozta őket”, hacsak nem adunk hozzá munkamenettárat. Az OpenAI SDK-jához a Temporal [külön integrációt](https://docs.temporal.io/develop/python/integrations/openai-agents-sdk) dokumentál, hogy a munka túlélje a workerek újraindítását. |
| LangGraph | Beépített állapotmegőrzés, folytatás újraindítás után, megállás emberi jóváhagyásra. Explicit vezérlés. Az ígéret szerint a 2.0-ig nem lesz kompatibilitást törő változás. | A Thoughtworks szerint meredekebb tanulási görbe. Olyan állapotkezelés, amely csendben is elromolhat: egy fejlesztőnél egy hiányzó állapotbeállítás miatt nagyjából három hétig hiányos kontextussal futottak a feladatok. Egyszerű pipeline-oknál egy másik azt találta, hogy „a keretrendszer többletterhe meghaladta a tényleges probléma összetettségét”. |

Két költség minden keretrendszerre igaz. A Datadog megjegyzi, hogy a keretrendszerek „költséges üzemeltetési összetettséget is hozhatnak”, és azt tanácsolja, hogy telemetriával keressük meg azt az importált logikát, amelyet érdemes saját munkafolyamatokra cserélni.

A második az ellátási lánc. 2026. március 24-én két PyPI-n megjelent LiteLLM-kiadás hitelesítő adatokat lopó kódot tartalmazott. A [LiteLLM saját jelentése](https://docs.litellm.ai/blog/security-update-march-2026) az érintettek között sorolja fel azokat a projekteket, amelyek közvetve, ügynök-keretrendszereken keresztül húzzák be a könyvtárat. A Berkeley-tanulmány hozzáteszi, hogy a nagyvállalati biztonsági szabályzatok néha tiltanak bizonyos külső könyvtárakat. Kevesebb réteg kevesebb rögzítendő és auditálandó csomagot jelent.

## Így döntenék

Az ajánlásom az elején feltett két kérdést követi: kié a ciklus, és túl kell-e élnie az állapotnak a folyamatot.

| Ha a munka | Válassza | Mert |
| --- | --- | --- |
| Egyetlen kérésen belül, néhány lépésben befejeződik | Kliens-SDK és egyszerű kód | A ciklus olvasható marad, és semmi sem rejti el a promptot. A Berkeley-tanulmányban a legtöbb bevezetett ügynök 10-nél kevesebb lépést fut. |
| Olyasmi, amire egy gyártó harnesse készült, például kódolás vagy fájlkezelés | Annak a gyártónak az ügynök-SDK-ja | Az eszközök és a jogosultságok beépítve érkeznek. Az egy gyártóhoz kötöttséget tudatosan vállalja. |
| Órákat vagy napokat vár jóváhagyásra, vagy túl kell élnie egy telepítést | Futtatókörnyezet: LangGraph vagy a már üzemeltetett munkafolyamat-motor | Az ebben az összevetésben szereplő kudarctörténetek a kézzel épített újrapróbálkozási és állapotkezelő kódnál kezdődnek. |
| Prototípus | Ami a leggyorsabb, az újraírással a költségvetésben | A Berkeley-tanulmány két csapata keretrendszerrel készített prototípust, majd az éles változathoz újraépítette. |

Három szokás minden sorban érvényes.

1. Előbb a rögzített útvonalú változatot építse meg, és minden új rétegnek mért eredményben kelljen legyőznie.
2. Minden prompt és modellhívás legyen látható a naplózott futásokban (traces), bármelyik réteg küldi is.
3. A megőrzött állapot maradjon kicsi, és rögzítse minden függőség verzióját.

Ritkán a keretrendszer dönti el az eredményt. A [LangChain legutóbbi felmérésében](https://www.langchain.com/state-of-agent-engineering), 1106 válaszadóval, 41% szerint az élesítés előtt az üzleti logika viszi el a legtöbb mérnöki időt. Egyharmaduk a biztonságot és a megfelelőséget nevezi meg legfőbb akadályként, egy évvel korábban ez 16% volt. Csak 12% biztos nagyon abban, hogy éles környezetben gyorsan észrevenné a minőség romlását.

Ezért én a munkához illő legkisebb gépezetet választanám, a megtakarított energiát pedig tesztekre és kontrollokra fordítanám.

## Források

Minden oldalt 2026. december 28-án olvastam. A források angol nyelvűek, az idézetek fordítások.

### Gyártói útmutatók

- Anthropic, [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), 2024. december 19., az oldal 2026 októberében frissült
- OpenAI, [A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), 2025, a dokumentumon nincs dátum
- Harrison Chase, LangChain, [How to think about agent frameworks](https://www.langchain.com/blog/how-to-think-about-agent-frameworks), 2025. április 20.
- Harrison Chase, LangChain, [Agent frameworks, runtimes, and harnesses](https://www.langchain.com/blog/agent-frameworks-runtimes-and-harnesses-oh-my), 2025. október 25.
- LangChain, [LangChain and LangGraph 1.0](https://www.langchain.com/blog/langchain-langgraph-1dot0), 2025. október 22.
- Anthropic, Claude Agent SDK, [áttekintés](https://code.claude.com/docs/en/agent-sdk/overview) és [munkamenetek](https://code.claude.com/docs/en/agent-sdk/sessions)
- OpenAI, [Agents guide](https://developers.openai.com/docs/guides/agents), és Temporal, [OpenAI Agents SDK integration](https://docs.temporal.io/develop/python/integrations/openai-agents-sdk)

### Tanulmányok és adatok

- Pan és mások, UC Berkeley, Intesa Sanpaolo, UIUC, Stanford és IBM Research, [Measuring Agents in Production](https://arxiv.org/html/2512.04123v3), 3. verzió, 2026. február
- Datadog, [State of AI Engineering](https://www.datadoghq.com/state-of-ai-engineering/), 2026. április 21.
- Thoughtworks, [Technology Radar: LangGraph](https://www.thoughtworks.com/radar/languages-and-frameworks/langgraph), a 2025. áprilisi, a 2025. novemberi és a 2026. áprilisi bejegyzés
- Temporal, [The State of Development Report 2026](https://temporal.io/reports/state-of-developement-2026), 2026. augusztus 25.
- LangChain, [2027 State of Agent Engineering](https://www.langchain.com/state-of-agent-engineering), a felmérés 2026. november 3. és december 7. között készült

### Mérnöki beszámolók

- LinkedIn, [The LinkedIn Generative AI Application Tech Stack: Extending to Build AI Agents](https://news.linkedin.com/2025/linkedin-s-ai-stack--expanding-to-build-tomorrow-s-agents), 2025. szeptember 10.
- Mezhensky, Larko és Steinberg, Grid Dynamics, [From prototype to production-ready agentic AI solution](https://temporal.io/blog/prototype-to-prod-ready-agentic-ai-grid-dynamics), 2025. szeptember 29.
- Michael Lanzetta, Microsoft ISE, [Earning agentic complexity](https://devblogs.microsoft.com/ise/earning-agentic-complexity/), 2024. szeptember 9.
- Dex Horthy, HumanLayer, [12-Factor Agents](https://github.com/humanlayer/12-factor-agents), 2025
- Fabian Both, Octomind, [Why we no longer use LangChain for building our AI agents](https://octomind.dev/blog/why-we-no-longer-use-langchain-for-building-our-ai-agents), 2024
- Tufail Khan, Vettio, [Why we replaced LangChain with the raw Anthropic SDK in production](https://dev.to/tufailkhan457/why-we-replaced-langchain-with-the-raw-anthropic-sdk-in-production-3611), 2026. április
- DeadLocker, [Why I stopped using LangGraph](https://dev.to/deadlocker/why-i-stopped-using-langgraph-4jo2), 2026. április
- Elena Revicheva, [Three LangGraph rewrites: what production checkpointing actually costs](https://dev.to/elenarevicheva/three-langgraph-rewrites-what-production-checkpointing-actually-costs-i3f), dátum nélkül
- LiteLLM, [Security update: suspected supply chain incident](https://docs.litellm.ai/blog/security-update-march-2026), 2026. március

*Tájékoztatás: a cikk megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített. Az Anthropic készíti a Claude Agent SDK-t is, és a fent összehasonlított útmutatók egyikét is.*
