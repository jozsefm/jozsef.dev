---
title: Hogyan mérjük, mit hoznak a nagyvállalati AI-eszközök
focus: [mérjük, hoznak]
note: Egy AI-asszisztens, négy értékelés, és amit az eredmények követéséről tanítanak.
description: Ugyanannak az AI-asszisztensnek négy értékelése, négy kísérlet mért javulással, és egy gyakorlati módszer a nagyvállalati AI eredményeinek követésére.
date: 2026-12-28
---

Mennyi időt takarít meg egy AI-asszisztens? A Microsoft 365 Copilotról közzétett értékelések szerint napi 26 percet, napi 19 percet, csak az e-maileken heti 1,4 órát, és nincs szilárd bizonyíték arra, hogy az időből nagyobb termelékenység lett. A termék ugyanaz. Az változik, hogy kit kérdeztek, kihez hasonlították, és mit számoltak bele.

Ezt a négy értékelést vetettem össze, hozzátettem négy kísérletet, amely máshol mért javulást, majd megnéztem, hogyan mérik a csapatok a kódolóeszközöket és az ügyfélszolgálati agent-öket. A következtetésem az, hogy az AI mérésének nagy része a bevezetés előtt történik, és hogy egyetlen szám sohasem elég.

## Egy eszköz, négy mérés

| Értékelés | Hogyan mértek | Eredmény |
| --- | --- | --- |
| [Az Egyesült Királyság kormánya, 12 szervezet](https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report/microsoft-365-copilot-experiment-cross-government-findings-report-html), 20 000 licenc | A felhasználók sávot választottak arra, szerintük mennyi időt takarítottak meg | napi 26 perc |
| [Brit munka- és nyugdíjügyi minisztérium (DWP)](https://www.gov.uk/government/publications/an-evaluation-of-dwps-microsoft-copilot-365-trial/an-evaluation-of-dwps-microsoft-365-copilot-trial), 3549 licenc | Felmérés felhasználók és nem használók körében, nyolc rutinfeladaton statisztikailag összehasonlítva | napi 19 perc |
| [Brit üzleti és kereskedelmi minisztérium (DBT)](https://assets.publishing.service.gov.uk/media/68adbe409e1cebdd2c96a19d/dbt-microsoft-365-copilot-evaluation.pdf), 1000 licenc | Naplók, interjúk, használati adatok és néhány megfigyelt feladat | Megtakarítás az írásnál és az összefoglalásnál, de nincs szilárd bizonyíték nagyobb termelékenységre |
| [Microsoft Research és Harvard](https://arxiv.org/abs/2504.11436), 7137 dolgozó 66 cégnél | Véletlenszerűen kiosztott licencek, a termék naplóiból kiolvasott tevékenység | heti 1,4 órával kevesebb e-mailezés, a megbeszélések idejében nincs szignifikáns változás |

Ezeket az eredményeket nem lehet sorba állítani. Más dolgozókról szólnak, és az utolsó sor az e-mailekre és a megbeszélésekre vonatkozik, nem a teljes munkára. Az üzleti és kereskedelmi minisztérium azt is megjegyzi, hogy a termelékenység nem volt az értékelés fő célja, ezért kevés adatot gyűjtött róla. Együtt olvasva mégis megmutatják, mennyire alakítja a módszer a választ.

## Mit tanít a négy értékelés

**Az érzett megtakarítás vélemény.** A 26 perc önbevallás. Egy 7115 választ hozó felmérésben az emberek egy sávot választottak, az öt percnél kevesebbtől az egy óránál többig. Az átlag minden sáv közepével számol, a legfelsőt pedig 60 percnek veszi. A jelentés ezt nyíltan leírja, és hozzáteszi, hogy nem tudta megállapítani, mire fordították a megtakarított időt.

**Az összehasonlító csoport segít, de kell hozzá kiinduló érték.** A munka- és nyugdíjügyi minisztérium 1716 felhasználó és 2535 nem használó válaszait hasonlította össze. A saját gyenge pontjait is megnevezi: a licenceket önként jelentkezők és mások által jelöltek kapták, és a Copilot bevezetése előtt semmit sem mértek. Utólag egyik hiány sem pótolható.

**A fel nem használt kimenet költség.** Az üzleti és kereskedelmi minisztérium többletmunkának számította a feladatot, ha az eredményt nem használták fel, vagy ha csak azért végezték el, mert ott volt az eszköz. Ezzel a korrekcióval a képgenerálás feladatonként 1,5 óra megtakarításról fél óra veszteségre fordult. A dokumentumok írása alig mozdult, 1,5 óráról 1,3-ra.

**A véletlenszerű kiosztás a legszűkebb kérdésre adja a legtisztább választ.** A Microsoft és a Harvard tanulmányában a véletlen döntötte el, ki kap licencet, ezért az e-mailezési idő csökkenése az eszköznek tulajdonítható. Az 1,4 óra mindenkinek az átlaga, aki licencet kapott, a tényleges használók körülbelül két órát takarítottak meg. A szerzők azt is leírják, hogy sem a munka tartalmát, sem a termelékenység bármilyen mérőszámát nem látták. A négy szerzőből három a Microsoftnál dolgozik, amely a terméket árulja.

## Ahol jól mérték a javulást

A javulás kimutatható, ha az összehasonlítást erre építik fel. Olyan tanulmányokat kerestem, amelyek pozitív eredményről számolnak be, véletlenszerűen kiválasztott csoportokat hasonlítanak össze, és nem véleményeket számolnak. Ez pozitív eredmények válogatása, nem az összes AI-projekt átlaga.

| Tanulmány | Mit hasonlítottak össze | Javulás | Mi marad nyitva |
| --- | --- | --- | --- |
| [Online kereskedelmi platform](https://arxiv.org/abs/2510.12049), 44 614 vásárló | AI-chatbot a vásárlás előtti kérdésekre, vagy automatikus értesítés arról, hogy nincs elérhető segítség | 16,3%-kal több eladás | A chatbot működtetésének költsége, és a hatás két hónapon túl |
| [Toborzás ügyfélszolgálati munkára](https://arxiv.org/abs/2607.28222), körülbelül 70 000 jelentkező | AI-hangagent vagy toborzó által vezetett interjú | 12%-kal több állásajánlat, 18%-kal több munkába álló | Más munkakörökre is igaz-e |
| [Szoftverfejlesztők](https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf) a Microsoftnál, az Accenture-nél és egy harmadik cégnél, 4867 fő | Hozzáférés a GitHub Copilothoz most vagy később | 26%-kal több elvégzett feladat az eszközt használóknál | A pontos mérték, mert nagy a hibahatár |
| [A UCLA Health orvosai](https://pubmed.ncbi.nlm.nih.gov/41497288/), 238 fő | Két AI-jegyzetelő egyike, vagy a szokásos dokumentálás | Az egyik jegyzetelővel 9,5%-kal kevesebb idő feljegyzésenként, a másikkal nincs szignifikáns változás | Egy intézményen és két hónapon túl is igaz-e |

**Az összehasonlítás határozza meg, mit jelent a javulás.** A chatbotot olyan vásárlókhoz mérték, akik a vásárlás előtt semmilyen segítséget nem kaptak, mert a platform az emberi munkatársait az eladás utáni kérdésekre tartotta fenn. A 16,3% ennek a hiánynak a pótlását értékeli, nem az emberek kiváltását. Ez volt a legjobb is az ugyanannál a cégnél kipróbált hét felhasználás közül, és a többi közül kettőnek nem volt szignifikáns hatása az eladásokra. A szerzők közül ketten a platform tanácsadói voltak, egy harmadik pedig ott dolgozott.

**A gyorsaság és a mennyiség mellett a minőséget is ellenőrizték.** A toborzási tanulmányban minden felvételi döntést emberi toborzó hozott. Az AI által interjúztatott jelentkezők közül többen dolgoztak még ott 30 nap után, az összes jelentkező 5,9%-a az 5,0%-kal szemben, és a felvettek nem dolgoztak kevésbé termelékenyen. A két szerző egyike azóta fizetés nélküli szerepet vállalt a toborzócégnél.

**Az átlag széles szórást takarhat.** A 26% három, 2022-ben és 2023-ban indult kísérletet von össze, és önmagában csak a microsoftos volt statisztikailag szignifikáns. A sikeres buildek arányában nem volt szignifikáns változás. A hat szerzőből kettő a Microsoftnál dolgozik, amelyé a GitHub.

**A módszer mellett a termék is számít.** A UCLA kísérlete megfordítja a Copilot-összevetést: a módszer azonos volt, és a termék változott. Az egyik jegyzetelő időt takarított meg, a másiknál nem volt szignifikáns megtakarítás. Mindkettő enyhítheti az orvosok megterhelését is, de ezt a szerzők szerint nagyobb kísérleteknek kell megerősíteniük.

Az összehasonlító csoport mind a négy esetben a bevezetés része volt, nem utólagos ötlet.

## Hol csúszik félre a követés

**A használat válik céllá.** 2026 áprilisában a [Fortune beszámolt](https://fortune.com/2026/04/09/meta-killed-employee-ai-token-dashboard/) egy ranglistáról, amelyet a Meta egyik munkatársa a cég közreműködése nélkül készített. A kollégákat az elhasznált AI-tokenek szerint rangsorolta, és olyan címeket osztott, mint a „Token Legend”. Két nappal a hír megjelenése után lekerült. A tokenszám hasznos a költségek kezeléséhez. Ha embereket pontoznak vele, a költekezést jutalmazza.

**Eltűnik a kontrollcsoport.** A kódolóeszközökkel kontrollált kísérleteket végző [METR](https://metr.org/blog/2026-02-24-uplift-update/) arról számol be, hogy a fejlesztőinek 30–50%-a nem adott be bizonyos feladatokat, mert nem akarta őket AI nélkül elvégezni. A saját adatait „csak nagyon gyenge bizonyítéknak” nevezi arra, mennyivel nőtt a gyorsulás. Ha egy eszköz egyszer népszerű lett, nehéz visszahozni a tisztességes összehasonlítást.

**Hasonló mérőszámok, eltérő válaszok.** Két, mérnöki elemzőszoftvert áruló cég is közölt idén telemetriai adatokat. A [Faros](https://www.faros.ai/research/ai-acceleration-whiplash) 22 000 fejlesztő adataiban ugyanazokon a szervezeteken belül hasonlította össze az alacsony és a magas AI-használatot, és pull requestenként 242,7%-kal több incidenst talált. A [következő kiadása](https://www.faros.ai/blog/ai-speed-trap-takeaways), amely más összehasonlításra épül, 14,5%-os növekedést közölt. A [DX](https://getdx.com/uploads/state-of-ai-impact-in-engineering-q3-report.pdf) több mint 500 szervezetet követett, és a hibás módosítások aránya egyik negyedévről a másikra kissé emelkedett, statisztikailag nem szignifikáns mértékben. A meghatározások és az összehasonlítások eltérnek, ezért egy külső viszonyítási szám nem pótolja a saját trendet.

**Kevesen mérnek pénzben.** A [Google Cloud 2403 felsővezetőt kérdezett meg](https://services.google.com/fh/files/misc/google_cloud_roi_of_ai_2026.pdf) arról, hogyan mérik az AI-t. 36% a működés javulását nevezte meg, 21% a közvetlen pénzügyi eredményt, 12% pedig az értéket követő formális keretet vagy a vezetői jelentést. A kiadásokra jobban figyelnek: a [State of FinOps 2026](https://data.finops.org/) felmérés válaszadóinak 98%-a már kezeli az AI-kiadásokat.

## Négy réteg, amelyet érdemes követni

Én négy réteget követnék, mert mindegyik magyarázza a következőt. Ez a saját összegzésem, nem közzétett szabvány.

| Réteg | Példa mérőszámra | Honnan jön az adat | Mit nem árul el önmagában |
| --- | --- | --- | --- |
| Használat | A célcsoport mekkora része használja hetente, feladatonként | A termék naplói | Ért-e valamit a használat |
| Minőség | Az újramunka nélkül elfogadott kimenetek aránya | Ellenőrzött minták, automatikus ellenőrzések | Jobb lett-e a folyamat |
| Folyamat | Óránként lezárt ügyek, átfutási idő, újranyitott ügyek aránya | A jegykezelő, ügykezelő vagy szállítási rendszer | Nyert-e vele a vállalat |
| Üzlet | Egy lezárva maradó ügy költsége, ügyfél-elégedettség, árbevétel | Pénzügyi és ügyfélrendszerek | Az AI volt-e az ok |

Elsőként a folyamat rétegét építeném ki. Olyan nyilvántartásokra épül, amelyek AI nélkül is léteznek, így van mihez hasonlítani. Egy [5172 ügyfélszolgálati munkatársat](https://arxiv.org/abs/2304.11771) vizsgáló tanulmány így dolgozott. Az óránként megoldott ügyeket számolta, és átlagosan 15%-os javulást talált. A minőséget is nézte: a kevésbé tapasztaltak gyorsaságban és minőségben is javultak, a legtapasztaltabbak viszont egy kicsit gyorsabbak lettek, és egy kicsit rontottak a minőségen.

### Egységköltség, amelyben minden benne van

A folyamatot és az üzletet egyetlen jó eredmény költsége köti össze:

**Egy ügy költsége = (modellhasználat + licencek + emberi ellenőrzés + újramunka) ÷ lezárva maradó ügyek**

Az utolsó szavak számítanak. Vegyünk egy kitalált példát. Az AI egy hónapban 700 ügyet zár le, összesen 4000 fontért, vagyis ügyenként 5,71 fontért. Ha ezekből 100-at újranyitnak, a valódi szám 6,67 font. Az a kimutatás, amely a lezárásokat számolja, az első számot közli.

## Az éles agent-ök követése

Egy agent minden új prompttal, modellel és eszközzel megváltozik, ezért az eredményeit kiadásonként kell mérni.

A Nubank világosan leírta, hogyan csinálja. A [2026-os tanulmánya](https://arxiv.org/abs/2606.08867) egy több mint 100 millió ügyfelet kiszolgáló bank ügyfélszolgálati agent-jeit mutatja be. Az új verziókat először offline pontozzák AI-bírálók. Amelyik átmegy, éles A/B-tesztbe kerül, a forgalom 1%-ával indulva, és az ügyfél-elégedettségen meg az önkiszolgálási arányon mérik le.

Három megállapítása a bankszektoron kívül is megállja a helyét.

- **Két mérőszám kordában tartja egymást.** Ha a nehéz ügyek emberhez kerülnek, nőhet az elégedettség, miközben csökken az automatizálás. A termékeket magyarázó agent elégedettsége 12,3 ponttal nőtt, az önkiszolgálási aránya viszont 1,5 ponttal csökkent, amit a szerzők sikertelen modellhívásokra vezetnek vissza. Az elégedettségi pontszám ezt egymagában elrejtette volna.
- **Az emberi mérce az ábrán marad.** A kártyakézbesítéssel foglalkozó agent 37 ponttal nagyobb elégedettséget ért el a korábbi verzióknál, és még mindig 10 ponttal maradt a szakértő munkatársak alatt.
- **A bírálót is tesztelni kell.** Az egyik AI-bíráló először az esetek 68,9%-ában egyezett az emberi címkékkel. Aki mindig a leggyakoribb választ adja, 77,8%-ot ért volna el. Hangolás után a bíráló 88,9%-ra jutott.

A tanulmány alacsonyabb működési költséget állít, de számot nem ad, így a pénzügyi réteg még itt is hiányzik.

Kevés csapat biztos a saját monitorozásában. A [LangChain legutóbbi, 1106 választ gyűjtő felmérésében](https://www.langchain.com/state-of-agent-engineering?report=2027) a csapatok 87%-a futtat kiértékeléseket, de csak 12% biztos nagyon abban, hogy gyorsan észrevenné a minőség érdemi romlását éles üzemben. A LangChain kiértékelő eszközöket árul.

### Mit érdemes rögzíteni

Az OpenTelemetry, a monitorozási adatok nyílt szabványa, ma már az AI-ra is ad konvenciókat: tokenekre, időtartamra, agentfuttatásokra és eszközhívásokra. Ezek [még fejlesztés alatt állnak](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained), ezért a nevek kiadásról kiadásra változhatnak. Az általam használt útmutató sem a költségre, sem az üzleti eredményre nem sorol fel mezőt.

Én minden agentfuttatáshoz három mezőt adnék: az ügy számát az üzleti rendszerből, a prompt és a modell verzióját, valamint a végeredményt. Az ügyszám a legfontosabb. Nélküle a műszaki és az üzleti adatokat később nem lehet összekapcsolni.

## Mit állítanék be először

1. **Rögzítse a kiinduló értéket, mielőtt bárki hozzáférést kap.** Négy–nyolc hétnyi adat a mennyiségről, az átfutási időről, az újranyitott ügyekről és az ügyenkénti költségről jó kezdet.
2. **Vezesse be hullámokban, lehetőleg véletlen sorrendben.** A várakozó csapatok adják az összehasonlító csoportot, és végleg senkitől sem tagadják meg az eszközt.
3. **Írja le a döntési szabályt.** Az első számok érkezése előtt egyezzenek meg abban, melyik eredmény jelent bővítést, változtatást vagy leállást, és ki dönt.
4. **Minden gyorsasági mérőszám mellé tegyen minőségit.** Az óránként lezárt ügyek mellé az újranyitott ügyek valók.
5. **Igazítsa a ritmust a réteghez.** A minőséget hetente, a folyamatot és az egységköltséget havonta, az üzleti eredményt negyedévente nézzék, a pénzügy részvételével.
6. **Csapatokat és folyamatokat mérjen, ne egyéneket.** A személyes pontszám arra ösztönöz, hogy az emberek a pontszámnak dolgozzanak.
7. **Tartsa meg a felméréseket, és jelölje meg, hogy azok.** Megmutatják, hol bosszantja az embereket az eszköz. Azt nem bizonyítják, mennyit takarított meg.

A hetek és az időközök az én kiindulópontjaim, nem a források megállapításai. Ha ezek közül csak egy lépésre van mód, az elsőt választanám. A másik hat később is javítható, de a kiinduló értéket utólag nem lehet pótolni.

## Források

Minden forrás nyilvános és angol nyelvű, az idézetek fordítások. A linkek és a számok a 2026. december 28-i állapotot tükrözik.

- [Az Egyesült Királyság kormánya, Microsoft 365 Copilot Experiment: Cross-Government Findings Report](https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report/microsoft-365-copilot-experiment-cross-government-findings-report-html). A kísérlet 2024. szeptember 30. és december 31. között zajlott.
- [Department for Work and Pensions, a Microsoft 365 Copilot kísérletének értékelése](https://www.gov.uk/government/publications/an-evaluation-of-dwps-microsoft-copilot-365-trial/an-evaluation-of-dwps-microsoft-365-copilot-trial), 2026. január. A kísérlet 2024 októberétől 2025 márciusáig tartott.
- [Department for Business and Trade, Evaluation of the M365 Copilot pilot](https://assets.publishing.service.gov.uk/media/68adbe409e1cebdd2c96a19d/dbt-microsoft-365-copilot-evaluation.pdf), 2025. augusztus. Pilot 2024 októberétől decemberéig, 300 naplóval és 11 résztvevővel a megfigyelt feladatokban.
- [Dillon, Jaffe, Immorlica és Stanton, Shifting Work Patterns with Generative AI](https://arxiv.org/abs/2504.11436), 2025. novemberi változat. Terepkísérlet 2023-ból és 2024-ből.
- [Brynjolfsson, Li és Raymond, Generative AI at Work](https://arxiv.org/abs/2304.11771), 2024. novemberi változat. Kutatási tanulmány.
- [Fang, Yuan, Zhang, Donati és Sarvary, Generative AI and Sales Productivity](https://arxiv.org/abs/2510.12049), 2026. júniusi változat, a Management Science folyóiratban is megjelent. Hét terepkísérlet 2023-ból és 2024-ből.
- [Jabarian és Henkel, Voice AI in Firms](https://arxiv.org/abs/2607.28222), 2026. szeptemberi változat. Terepkísérlet a Fülöp-szigeteken. A munkába állás és a megtartás adatai [egy korábbi változatból](https://business.columbia.edu/sites/default/files-efs/imce-uploads/ai/images/Jabarian_Voice%20AI%20in%20Firms.pdf) származnak.
- [Cui, Demirer, Jaffe, Musolff, Peng és Salz, The Effects of Generative AI on High-Skilled Work](https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf). A [Management Science folyóiratban megjelent](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2025.00535) tanulmány kézirata.
- [Ambient AI Scribes in Clinical Practice: A Randomized Trial](https://pubmed.ncbi.nlm.nih.gov/41497288/), NEJM AI, 2025. december. A kísérlet 2024 novemberétől 2025 januárjáig tartott, a dátumok forrása a [UCLA Health](https://www.uclahealth.org/news/release/ucla-study-finds-ai-scribes-may-reduce-documentation-time).
- [METR, frissítés a fejlesztői termelékenységről szóló tanulmányhoz](https://metr.org/blog/2026-02-24-uplift-update/), 2026. február.
- [Faros, AI Engineering Report Q2 2026](https://www.faros.ai/research/ai-acceleration-whiplash) és a [harmadik negyedéves kiadás tanulságai](https://www.faros.ai/blog/ai-speed-trap-takeaways), 2026. szeptember. Gyártói telemetria.
- [DX, State of AI Impact in Engineering, Q3 2026](https://getdx.com/uploads/state-of-ai-impact-in-engineering-q3-report.pdf). Gyártói telemetria és felmérések.
- [Google Cloud, ROI of AI 2026](https://services.google.com/fh/files/misc/google_cloud_roi_of_ai_2026.pdf). Gyártói felmérés.
- [FinOps Foundation, State of FinOps 2026](https://data.finops.org/). Felmérés 1192 válaszadóval.
- [Nubank, Building Customer Support AI Agents at 100M-User Scale](https://arxiv.org/abs/2606.08867), KDD 2026. A cég adatai a saját agent-jeiről.
- [LangChain, 2027 State of Agent Engineering](https://www.langchain.com/state-of-agent-engineering?report=2027). Gyártói felmérés 2026 novemberéből és decemberéből.
- [Dash0, OpenTelemetry GenAI semantic conventions explained](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained), 2026. szeptember. Gyártói útmutató.
- [Fortune a Meta tokenranglistájáról](https://fortune.com/2026/04/09/meta-killed-employee-ai-token-dashboard/), 2026. április. Sajtó.

*Tájékoztatás: a cikk megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített.*
