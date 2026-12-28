---
title: Az AI írta a kódot. Ki felel érte?
focus: [felel, kódot]
note: Tulajdonjog, másolás, szállítói védelem és felelősség a generatív AI-jal írt kódnál.
description: Bírósági döntések, szállítói feltételek és új uniós szabályok összevetése a generatív AI-jal írt kódról. Kié a kód, mit vállalnak a szállítók, ki felel érte, és hol érdemes kezdeni.
date: 2026-12-28T16:00:00Z
---

Egy 2026 közepén végzett [JetBrains-felmérésben](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/) a fejlesztők úgy becsülték, hogy az előző hónapban a munkahelyi kódjuk körülbelül 47%-át agent-ök írták. Hogy jogilag mi ez a kód, az még nem dőlt el. Ez a cikk bírósági döntéseket, szállítói feltételeket és új uniós szabályokat tesz egymás mellé, kizárólag a generatív AI-jal írt szoftverekről. A tágabb képről a [Régi törvények, új rendszerek](/hu/articles/old-laws-new-systems) című cikk szól.

Három dolgot olvasok ki a forrásokból.

1. **A tulajdonjog bizonytalan.** Az Egyesült Államokban és az EU-ban a szerzői jog valószínűleg nem védi azt a kódot, amelyet a prompton túl senki sem alakított.
2. **A másolás kérdése továbbra is nyitott.** A GitHub Copilot elleni legismertebb per szeptemberben elveszítette a fő követelését, de a bíróság nem mondta ki, hogy a Copilot kimenete sérthet-e szerzői jogot.
3. **A felelősség annál a cégnél marad, amelyik kiadja a szoftvert.** A szállítók adnak valamennyi védelmet, de a feltételeik eltérnek, és a Microsofté idén meg is változott.

Mérnök vagyok, nem jogász. Ez nyilvános források összevetése, nem jogi tanács.

## A kérdések egy pillantásra

| Kérdés | Hol tart 2026 decemberében | Első lépés |
| --- | --- | --- |
| A miénk a kód? | Az USA-ban emberi szerző kell hozzá, és az EU-ban is erre lehet számítani. Hogy mennyi emberi munka elég, az nem dőlt el. | Rögzíteni, mit terveztek, választottak és módosítottak emberek |
| Lemásolt valakit? | Az általam talált tesztekben ritka, de előfordul. A Copilot-ítélet nyitva hagyta a kérdést. | Bekapcsolni a nyilvános kóddal való összevetést |
| Eltüntethet az AI egy licencet átírással? | Nem találtam róla bírósági döntést | Úgy kezelni, hogy az eredeti licenc továbbra is érvényes |
| Megvéd minket a szállító? | Sok üzleti csomagnál igen, kivételekkel | Írásban rákérdezni a módosított kódra |
| Titok még a kódunk? | A fióktól és a feltételeitől függ | Csak üzleti fiókok |
| Ki fizet, ha hibázik? | Az EU-ban a termék gyártója, a december 9-én életbe lépett szabályok szerint | Egy megnevezett ember, aki jóváhagyja a kiadást |

## A miénk, amit az agent írt?

Az Egyesült Államokban a szerzői joghoz emberi szerző kell. Ezt egy szövetségi fellebbviteli bíróság megerősítette a *Thaler kontra Perlmutter* ügyben, a Legfelsőbb Bíróság pedig 2026 márciusában [nem vállalta a felülvizsgálatát](https://www.bakerdonelson.com/supreme-court-denies-certiorari-in-thaler-v-perlmutter-ai-cannot-be-an-author-under-the-copyright-act). Az ügy egy olyan képről szólt, amelynek egyetlen szerzőjeként egy gépet neveztek meg, ezért nem dőlt el benne, [mennyi emberi munka elég](https://copyrightlately.com/thaler-is-dead-ai-copyright-questions/).

Az [amerikai szerzői jogi hivatal](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf) szerint a mai technológia mellett a prompt önmagában nem ad elég irányítást az ember kezébe. Amit emberek kreatívan elrendeznek vagy módosítanak, az esetenként elbírálva védelmet kaphat. Az [Európai Parlament egyik októberi háttéranyaga](https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/796995/EPRS_BRI(2026)796995_EN.pdf) hasonlóan olvassa az uniós jogot.

Az Egyesült Királyság egyelőre kivétel. A törvénye a számítógép által létrehozott műveknek is megnevez szerzőt, de a kormány [márciusban azt javasolta](https://www.hsfkramer.com/notes/ip/2026-03/uk-government-report-on-copyright-and-ai-concludes-more-evidence-is-needed-although-s9-3-cdpa-could-go), hogy töröljék ezt a szabályt, ha semmi sem igazolja a hasznát.

A szállítói szerződések nem töltik ki ezt a rést. Az [Anthropic](https://www.anthropic.com/legal/commercial-terms) és az [OpenAI](https://cdn.openai.com/osa/openai-services-agreement.pdf) is átruházza az ügyfélre a kimenethez fűződő jogait, „ha vannak ilyenek”. Olyan jogot, amely nem létezik, a szállító sem tud átadni.

Hogy ez mennyit számít, az a szoftvertől függ. Egy belső eszköznél szerintem keveset. Egy eladott vagy licencbe adott terméknél, vagy egy olyan cégnél, amelyet megvásárolhatnak, arra számítanék, hogy valaki megkérdezi, mi áll védelem alatt. A használható válasz a dokumentáció: tervezési döntések, elvetett változatok, és azok a részek, amelyeket emberek írtak vagy dolgoztak át.

## Lemásolta valaki más kódját?

A mért arányok alacsonyak. A GitHub a saját kutatására hivatkozva azt mondja, hogy a Copilot kimenetének [kevesebb mint 1%-a](https://copilot.github.trust.page/faq) egyezhet a tanításához használt kóddal. A [LiCoEval](https://www.arxiv.org/pdf/2408.02487) nevű, legutóbb 2025 elején frissített kutatás 14 modellt tesztelt, és a legjobb modellek az esetek 0,88–2,01%-ában adtak feltűnően hasonló kódot. A nehezebb probléma a forrás megjelölése volt: a legtöbb modell egyetlen helyes adatot sem adott a copyleft licencekről. Ezek azok a licencek, például a GPL, amelyek előírhatják, hogy a származtatott kód is nyílt maradjon.

A legismertebb ügy a *Doe kontra GitHub*, amelyet programozók indítottak a GitHub, a Microsoft és az OpenAI ellen. A [kilencedik körzeti fellebbviteli bíróság](https://cdn.ca9.uscourts.gov/datastore/opinions/2026/09/16/24-7700.pdf) szeptember 16-án elutasította azt a követelést, amely szerint a Copilot jogellenesen távolítja el a kódból a szerző és a licenc adatait. A bíróság érvelése szerint az az eszköz, amely új kódot ír, nem távolított el semmit egy meglévő példányból.

Ez segíti a szállítókat, de két kérdést nyitva hagy:

- **Jogsértés.** A bíróság „nem foglalt állást” arról, hogy a hasonló kimenet sérthet-e szerzői jogot.
- **Licencfeltételek.** Két szerződéses követelés még folyamatban van. Az ügy [visszakerült az alsóbb fokú bíróságra](https://chatgptiseatingtheworld.com/2026/12/02/doe-1-v-github-is-back-in-district-court-parties-dispute-over-contract-claim/), ahol a felek azon vitáznak, hogy van-e egyáltalán érvényes szerződéses követelés.

Európa más útra léphet. Egy [müncheni bíróság](https://ailawsuittracker.com/cases/gema-v-openai/) 2025 novemberében kimondta, hogy az OpenAI modelljei által megjegyzett dalszövegek másolatnak számítanak, és nem vonatkozik rájuk az adatbányászati kivétel. A kimenetért az OpenAI-t tette felelőssé, nem a felhasználóit. Az ügy dalszövegekről szól, nem kódról, és az OpenAI fellebbezett.

A licencütközés ettől függetlenül is gyakori, és egy nagy auditsorozat szerint egyre gyakoribb. A [Black Duck](https://assets.blackduck.com/image/upload/rep-ossra.pdf) az általa vizsgált 947 kódbázis 68%-ában talált ilyet, az előző jelentésében még 56%-ban. Fő okként az összetevők növekvő számát nevezi meg, további forrásként pedig az AI-asszisztenseket. Egy külön felmérésében a válaszadók 76%-a mondta, hogy a szervezete biztonsági szempontból ellenőrzi az AI által írt kódot, de csak 54% mondta ugyanezt a szellemi tulajdon és a licencek kockázatairól. A Black Duck ilyen ellenőrzéseket árul.

## Eltüntethet az AI egy licencet átírással?

2026 márciusában a chardet nevű Python-könyvtár lett a próbaeset. A karbantartója a Claude-dal íratta újra, és [megváltoztatta a licencét](https://www.theregister.com/software/2026/03/06/chardet-dispute-shows-how-ai-will-kill-software-licensing/4118822): a megosztási kötelezettségekkel járó LGPL-ről a megengedő MIT-licencre váltott. Közlése szerint az új változat 1,3%-nál kisebb mértékben hasonlít bármelyik korábbira. Valaki, aki az eredeti szerző nevében írt, azt kifogásolta, hogy nem független az az újraírás, amelyet a régi kódot ismerő emberek készítettek. Bírósági döntést nem találtam az ügyben.

Egy [novemberi preprint](https://arxiv.org/abs/2611.07887) megmutatja, miért gyenge bizonyíték a hasonlósági pontszám. A kutatók hat copyleft licencű Python-projektet írattak újra AI-modellekkel. A fő, megismételt tesztben az alapoktól újraírt 54 változatból 42 maradt 25% hasonlóság alatt. Amikor ugyanazt a beállítást háromszor futtatták, 18 esetből 7-ben az eredmények e határ mindkét oldalára estek. A szerzők szerint a függetlenséget arra kell alapozni, hogy dokumentálták, hogyan készült a kód.

Egy cégnél egyszerű szabályt tartanék: ha az agent látta az eredetit, az átirata megtartja az eredeti licencet, amíg egy jogász mást nem mond.

## Mit vállal a szállító?

Több szállító ígéri, hogy megvédi az üzleti ügyfeleit a szellemi tulajdonnal kapcsolatos követelésektől. Én először a kivételeket olvasom el, mert a kód ritkán kerül ki pontosan úgy, ahogy az AI megírta.

| Szállító | Mire vonatkozik | Többek között mire nem |
| --- | --- | --- |
| [Anthropic](https://www.anthropic.com/legal/commercial-terms), üzleti feltételek | A fizetett használatra és a kimenetre | A követelés azon részére, amely az ügyfél módosításaiból, más technológiával való kombinálásból vagy a kimenetben használt szabadalomból ered |
| [OpenAI](https://openai.com/policies/service-terms/), API és Enterprise | A kimenet használatára és terjesztésére | Módosított vagy máshonnan származó termékekkel kombinált kimenetre, illetve ha a hivatkozási vagy biztonsági funkciókat figyelmen kívül hagyták vagy kikapcsolták |
| [Microsoft](https://www.microsoft.com/licensing/terms/en-US/product/ForOnlineServices/all), a GitHub Copilot üzleti csomagjait is beleértve | A kimenet használatára és terjesztésére | Ha a szűrőket kikapcsolták, vagy ha a kimenetet úgy módosították vagy használták, hogy az ügyfélnek tudnia kellett volna: ez valószínűleg jogsértő |
| [Cursor](https://cursor.com/terms/msa), üzleti szerződés | A szolgáltatásra és a javaslataira | Mások módosításaira, ha a követelés a módosítással függ össze, illetve ha a biztonsági rendszereket kikapcsolták |

A csomag is számít. Az OpenAI a kimenetről szóló pontokban az API-ügyfeleit, valamint az Enterprise, az Edu és a Healthcare csomagját nevezi meg. A ChatGPT Businesst nem találtam köztük. A GitHub GYIK-oldala a Copilot Business és Enterprise ügyfeleinek ígér védelmet.

A feltételek is változnak. A Microsoft 2026. április 3. óta [már nem kéri](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/customer-copyright-commitment) a védelem feltételeként, hogy a Copilotban be legyen kapcsolva a nyilvános kóddal egyező javaslatok szűrője. A [GitHub saját GYIK-oldalának](https://copilot.github.trust.page/faq) általam olvasott változata viszont továbbra is a szűrőt kéri, vagy azt, hogy az ügyfél tartsa be a megjelölt licenceket, és „módosítatlan kimenetről” beszél. Ha egy cégcsoport két oldala eltér egymástól, írásban kérném a választ.

A szűrőt mindenképpen bekapcsolva hagynám, mert a szállítói védelem csak akkor segít, amikor a követelés már megérkezett.

## Titok még a kódunk?

2026 januárjában egy amerikai bíróság elutasította egy olyan felhasználó üzleti titokra alapozott követelését, aki egy nyilvános AI-eszközben dolgozta ki az ötleteit. [Önként osztotta meg őket](https://www.dlapiper.com/en/insights/publications/2026/10/trinidad-v-openai-trade-secret-protection) egy olyan céggel, amelyet vele szemben nem kötött titoktartás. A felhasználó ügyvéd nélkül járt el, az ítélet más bíróságokat nem köt, és nem foglalkozott a titoktartási feltételekkel kötött üzleti fiókokkal. Én mégis figyelmeztetésnek olvasom a személyes fiókokkal kapcsolatban.

A fiók típusa dönti el, mi történik a kóddal. A GitHub április 24. óta a [Copilot Free, Pro és Pro+](https://blog.github.com/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/) használati adataival is tanítja a modelljeit, hacsak a felhasználó le nem tiltja. A Business és az Enterprise kimarad ebből. A [Claude Code](https://code.claude.com/docs/en/data-usage) hasonló határt húz: a személyes csomagok adatait akkor használják tanításra, ha ez a beállítás be van kapcsolva, az üzleti csomagokét pedig nem, hacsak az ügyfél nem dönt a részvétel mellett.

## Ki felel, ha a kód hibázik?

Két uniós szabály teszi ezt kézzelfoghatóvá azoknak a cégeknek, amelyek szoftvert vagy hálózatra kapcsolt terméket árulnak. A fő kötelezettség mindkettőnél a gyártóé. Az én olvasatomban nem számít, hogy ember vagy agent írta-e a kódot.

- **Termékfelelősség.** Az új [irányelv](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32024L2853) a 2026. december 9-től forgalomba hozott termékekre vonatkozik, és a szoftvert is terméknek tekinti. Akit kár ér, a gyártó vétkességének bizonyítása nélkül követelhet kártérítést, és ezt a jogát szerződés nem veheti el. A kizárólag szakmai célra használt vagyontárgyak kára nem tartozik ide. Néhány ország, köztük Franciaország és Spanyolország, november végéig [még nem fogadta el](https://theeuropeanpost.eu/european-affairs/product-liability-directive-puts-software-makers-on-notice-this-week/) a saját törvényét. Magyarország a határidő előtt elkészült vele.
- **Biztonsági bejelentés.** A [kiberrezilienciáról szóló rendelet](https://www.arthurcox.com/knowledge/countdown-to-compliance-the-cyber-resilience-act-reporting-deadline-has-arrived/) (Cyber Resilience Act) szerint a digitális elemeket tartalmazó termékek gyártóinak 24 órán belül korai figyelmeztetést kell küldeniük, ha tudomást szereznek arról, hogy egy sérülékenységet aktívan kihasználnak. Ez 2026. szeptember 11. óta érvényes, a rendelet egésze pedig 2027. december 11-től alkalmazandó.

Az ellenőrzést az eszközök szállítói nem veszik át. A Cursor feltételei szerint például az ügyfél „felel minden kockázat értékeléséért”, amely egy javaslat használatával jár.

## Ami már most segít

A kép nem csak nyitott kérdésekből áll. Három gyakorlatot emelnék ki.

- **Ember írja alá.** A [Linux-kernel](https://github.com/torvalds/linux/blob/master/Documentation/process/coding-assistants.rst) elfogad AI segítségével írt kódot. Az agent viszont nem írhatja alá. Embernek kell átnéznie, ellenőriznie a licencet, és vállalnia „a teljes felelősséget a hozzájárulásért”. A [Red Hat](https://www.redhat.com/en/blog/ai-assisted-development-and-open-source-navigating-legal-issues) ugyanebben a szellemben olvassa az aláírást: a valódi lényege a felelősség.
- **Az egyezés látszik.** A Copilot le tudja tiltani a nyilvános kóddal egyező javaslatokat, vagy meg tudja mutatni a forrást és a hozzá tartozó licencadatokat, ha vannak. Ugyanezen a GitHub-oldalon az áll, hogy a tiltó szűrő a kódoló agent-re nem vonatkozik, ezért az agent-ök kimenetét külön is átvizsgálnám.
- **A licencből lépés lesz.** Egy [novemberi preprint](https://arxiv.org/abs/2611.23299) szerint a kódoló agent-ök gyakran nem veszik észre a licenckötelezettségeket. Jobban teljesítettek, amikor a licencadat konkrét lépéshez vezetett, például egy függőség lecseréléséhez vagy egy kiadás visszatartásához.

Nekem a kernel szabálya tetszik a legjobban, mert nem tesz úgy, mintha az eszköz felelős lehetne. Mi döntünk arról, hogy megépítjük és kiadjuk a szoftvert, és a felelősséget úgy viseljük, hogy kézben tartjuk. Ezt nem csináljuk tökéletesen. Az ezredik generált sort kevesen olvassák olyan figyelmesen, mint az elsőt, ezért annak, aki aláír, kisebb módosításokra, jó eszközökre és a nemet mondás jogára van szüksége.

## Hol kezdeném

1. **Mindenki üzleti fiókot használjon.** A céges kódnál tiltsa le a személyes fiókokat. A fióktól függ az is, mi történik a kóddal, és az is, hogy a szállító megvédi-e a céget.
2. **Olvassa el, mi vonatkozik a módosított kódra.** Kérdezze meg írásban minden szállítótól, hogy a szerkesztett és kombinált kódra is érvényes-e a védelem, és milyen beállításokat kér hozzá.
3. **Vizsgáltassa át, amit az agent-ök írnak.** A bejelentett függőségek mellett a kódrészleteket is ellenőrizzék, és licencütközésnél álljon le a build.
4. **Vezessenek egyszerű nyilvántartást.** Írják fel, melyik eszközt használták, mit döntöttek el emberek, és ki hagyta jóvá. Ennek nagy része elfér a commitüzenetekben és a pull requestekben.
5. **Jelölje ki a legfontosabb kódot.** Azoknál a részeknél, amelyek megkülönböztetik a terméket, végezzék emberek a tervezés és az írás nagyobb részét, és őrizzék meg a bizonyítékát.
6. **Hozzájárulás előtt nézzen utána.** A nyílt forráskódú projektek eltérnek. A [Gentoo](https://wiki.gentoo.org/wiki/Project:Council/AI_policy) például nem fogad el AI-eszközökkel készült hozzájárulást.

Ennek a nagy része megszokott mérnöki fegyelem, csak korábban alkalmazva. Ha ebben a hónapban csak egy dolgot tesz meg, üljön le egy jogásszal, és nézzenek végig együtt egy valódi pull requestet.

## Amit ez nem mutat meg

Az itt szereplő ügyek többsége amerikai, és több még nyitott. Nem találtam olyan nyilvános pert, amelyet egy cég ellen azért indítottak, mert AI-asszisztens által írt kódot használt, de ez egy keresés eredménye, nem bizonyíték arra, hogy nincs ilyen. A két novemberi tanulmány preprint, és a másodiknak csak az összefoglalóját olvastam. Néhány ítéletet ügyvédi irodák összefoglalói alapján írok le. Az egyedileg kialkudott szerződések eltérhetnek a nyilvános feltételektől. Minden adat a 2026. december 28-i állapotot tükrözi.

## Források

A források angol nyelvűek. Az idézetek fordítások.

- Használat: [JetBrains](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/), 2026. augusztus, önbevallás alapján.
- Tulajdonjog: [Baker Donelson](https://www.bakerdonelson.com/supreme-court-denies-certiorari-in-thaler-v-perlmutter-ai-cannot-be-an-author-under-the-copyright-act) és [Copyright Lately](https://copyrightlately.com/thaler-is-dead-ai-copyright-questions/) a Thaler-ügyről; [US Copyright Office, a jelentés 2. része](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf), 2025. január; [az Európai Parlament Kutatószolgálata](https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/796995/EPRS_BRI(2026)796995_EN.pdf), 2026. október; [Herbert Smith Freehills Kramer](https://www.hsfkramer.com/notes/ip/2026-03/uk-government-report-on-copyright-and-ai-concludes-more-evidence-is-needed-although-s9-3-cdpa-could-go), 2026. március.
- Másolás: [a Doe kontra GitHub ügyben hozott ítélet](https://cdn.ca9.uscourts.gov/datastore/opinions/2026/09/16/24-7700.pdf), 2026. szeptember; [ChatGPT Is Eating the World](https://chatgptiseatingtheworld.com/2026/12/02/doe-1-v-github-is-back-in-district-court-parties-dispute-over-contract-claim/), 2026. december; [AI Lawsuit Tracker a GEMA kontra OpenAI ügyről](https://ailawsuittracker.com/cases/gema-v-openai/); [LiCoEval](https://www.arxiv.org/pdf/2408.02487), 2025; [Black Duck, OSSRA-jelentés](https://assets.blackduck.com/image/upload/rep-ossra.pdf), 2026, egy kódvizsgálatot áruló cégtől.
- Átírás: [The Register a chardetről](https://www.theregister.com/software/2026/03/06/chardet-dispute-shows-how-ai-will-kill-software-licensing/4118822), 2026. március; [Moumoula és munkatársai](https://arxiv.org/abs/2611.07887), 2026. november.
- Szállítói feltételek, 2026 decemberében olvasva, némelyik október óta mentett másolatból: [Anthropic](https://www.anthropic.com/legal/commercial-terms), az OpenAI [szerződése](https://cdn.openai.com/osa/openai-services-agreement.pdf) és [szolgáltatási feltételei](https://openai.com/policies/service-terms/), a Microsoft [termékfeltételei](https://www.microsoft.com/licensing/terms/en-US/product/ForOnlineServices/all) és [kötelező intézkedései](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/customer-copyright-commitment), [GitHub Copilot GYIK](https://copilot.github.trust.page/faq), [Cursor](https://cursor.com/terms/msa).
- Titoktartás: [DLA Piper a Trinidad kontra OpenAI ügyről](https://www.dlapiper.com/en/insights/publications/2026/10/trinidad-v-openai-trade-secret-protection), 2026. október; [GitHub](https://blog.github.com/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/), 2026. március; [a Claude Code dokumentációja](https://code.claude.com/docs/en/data-usage).
- Uniós szabályok: [(EU) 2024/2853 irányelv](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32024L2853); [The European Post](https://theeuropeanpost.eu/european-affairs/product-liability-directive-puts-software-makers-on-notice-this-week/), 2026. december; [Arthur Cox a kiberrezilienciáról szóló rendeletről](https://www.arthurcox.com/knowledge/countdown-to-compliance-the-cyber-resilience-act-reporting-deadline-has-arrived/).
- Gyakorlat: [a Linux-kernel dokumentációja](https://github.com/torvalds/linux/blob/master/Documentation/process/coding-assistants.rst); [Red Hat](https://www.redhat.com/en/blog/ai-assisted-development-and-open-source-navigating-legal-issues), 2025. október; [Narayanan és Vishwakarma](https://arxiv.org/abs/2611.23299), 2026. november; [a Gentoo AI-szabályzata](https://wiki.gentoo.org/wiki/Project:Council/AI_policy).

*Tájékoztatás: a cikk megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített. A Claude Code is az Anthropic terméke. Az Anthropic feltételei a források között vannak, és a chardet újraírásához is a Claude-ot használták.*
