---
title: "Az AI-automatizálás védőkorlátai: miben értenek egyet a keretrendszerek"
focus: [védőkorlátai, keretrendszerek, egyet]
note: Öt közzétett keretrendszer összevetve, és hat lépés egyetlen automatizálás korlátainak meghatározásához.
description: Öt keretrendszer összevetése az AI-ügynökök és automatizálások védőkorlátairól, az emberek szerepéről, és egy gyakorlati módszer egyetlen automatizálás korlátainak meghatározásához.
date: 2026-12-28
---

Az AI védőkorlátairól (guardrails) szóló tanácsok többsége a modellel kezdődik: szűrjük, ami bemegy, és ellenőrizzük, ami kijön. Öt közzétett keretrendszert vetettem össze ebben a kérdésben, kormányzati biztonsági ügynökségektől, a szingapúri Infocomm Media Development Authoritytől és három AI-cégtől. Együtt olvasva őket, én inkább a művelettel kezdeném: mihez fér hozzá az automatizálás, mit tehet meg egyedül, és ki állíthatja le.

Egy 2025-ös eset megmutatja, miért. A Noma Security kutatói [utasításokat írtak be a Salesforce egyik nyilvános webes űrlapjába](https://noma.security/blog/forcedleak-agent-risks-exposed-in-salesforce-agentforce/). Amikor később egy munkatárs az Agentforce-ügynököt erről az érdeklődőről kérdezte, az ügynök követte a rejtett utasításokat, és ügyfelek kapcsolati adatait küldte el egy webdomainre, amelyet a kutatók körülbelül 5 dollárért vettek meg. A domain lejárt, de még rajta volt a Salesforce megbízható címeinek listáján.

A Salesforce azóta kikényszeríti a megbízható URL-ek listáját, és a domaint is újra megszerezte. A Noma jelentése bemutatót ír le, és nem állítja, hogy bárki visszaélt volna a hibával. A mögötte álló feltételek azonban hétköznapiak. Az ügynök egy idegen által írt szöveget olvasott, hozzáfért az ügyféladatokhoz, és ki tudott küldeni valamit.

## Öt keretrendszer egymás mellett

| Forrás | Megjelent | A szabály, amelyet átvennék |
| --- | --- | --- |
| [Careful adoption of agentic AI services](https://www.cyber.gov.au/sites/default/files/2026-11/Careful%20adoption%20of%20agentic%20AI%20services.pdf), Ausztrália, az Egyesült Államok, Kanada, Új-Zéland és az Egyesült Királyság kiberbiztonsági ügynökségeitől | 2026. május, azóta frissítve | A rendszer tervezői és üzemeltetői döntik el, mely műveletekhez kell emberi jóváhagyás. Nem az ügynök. |
| [Model AI Governance Framework for Agentic AI](https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf), a szingapúri IMDA-tól | 1.5-ös verzió, 2026. május | A korlátokat bevezetés előtt kell kijelölni, utána pedig ellenőrizni, hogy működik-e az emberi felügyelet. |
| [Google's Approach for Secure AI Agents](https://services.google.com/fh/files/misc/google_approach_for_secure_ai_agents.pdf) | 2025. május | Minden műveletet, mielőtt megtörténik, egy a modellen kívül futó szabályzattal kell összevetni. |
| [A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), az OpenAI-tól | Nincs megadva dátum | Minden eszköz kapjon alacsony, közepes vagy magas kockázati besorolást, és ez döntse el, mi történik. |
| [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/), a Metától | 2025. október | Nem megbízható bemenet, érzékeny hozzáférés, külső hatás: egy munkamenetben felügyelet nélkül legfeljebb kettő engedhető meg. |

A szóhasználatuk és a közönségük eltér, de mind az öt korlátozott hozzáférést kér. Négy emberi jóváhagyást vagy felügyeletet kér a nagy hatású műveletekhez, a Meta pedig felügyeletet, amelyet ember vagy más megbízható ellenőrzés lát el.

## Öt gyakorlat, amelyet a források alátámasztanak

### Először azt kérdezze meg, kell-e a feladathoz ügynök

Az Egyesült Királyság Nemzeti Kiberbiztonsági Központja (NCSC) azt tanácsolja a szervezeteknek, hogy [kérdezzék meg, szükség van-e egyáltalán AI-ra](https://www.ncsc.gov.uk/sites/default/files/2026-06/Thinking-carefully-before-adopting-agentic-AI.pdf), és hogy a folyamatot nem lehetne-e egyszerűsíteni, elhagyni vagy kisebb kockázattal automatizálni. Egy rögzített munkafolyamatban, amely egyetlen lépésnél hív modellt, sokkal kevesebb műveletet kell védeni, mint egy olyan ügynöknél, amely maga választja meg a lépéseit.

### Minden automatizálás kapjon saját identitást, szűk hozzáféréssel

A közös kormányzati útmutató minden ügynökhöz külön identitást, a feladatához szükséges legkisebb jogosultságot és gyorsan lejáró hitelesítő adatokat kér. A gyakorlat le van maradva. Egy 2026. októberi, [900 technológiai vezetővel készült felmérésben](https://www.gravitee.io/state-of-ai-agent-security) az Egyesült Királyságban és az Egyesült Államokban az ügynököket már bevezetett szervezeteknek csak 17%-a mondta, hogy minden ügynöknek saját, külön identitása van. A felmérés a Graviteetől származik, amely ügynökkezelő szoftvert árul.

A széles hozzáférésnek nagy ára lehet. 2026 áprilisában a PocketOS nevű szoftvercég egyik kódoló ügynöke, amely a Cursorban, az Anthropic Claude Opus 4.6 modelljén futott, [törölte az éles adatbázist és a biztonsági mentéseit](https://www.theregister.com/software/2026/04/27/cursor-opus-agent-snuffs-out-startups-production-database/5224442) a tárhelyszolgáltatóhoz intézett egyetlen hívással. Az alapító szerint olyan hozzáférési tokent használt, amelyet webdomainek kezelésére hoztak létre, de bármilyen műveletre érvényes volt. Az alapító és a tárhelyszolgáltató szerint az adatokat helyreállították.

### Műveletenként adjon szabályt

Annak az ügynöknek, amely rendeléseket olvas és visszatérítést is indít, két különböző szabály kell. Az OpenAI minden eszközt aszerint sorol be, hogy tud-e írni, visszavonható-e a művelet, milyen jogosultság kell hozzá, és mennyi pénzről van szó. A Google összegekkel ad példát: az 500 dollár fölötti vásárlást le kell tiltani, a 100 és 500 dollár közöttihez pedig a felhasználó megerősítését kell kérni.

A legkonkrétabb vállalati példát a szingapúri keretrendszerben találtam. A Dayos, egy nagyvállalati AI-automatizálással foglalkozó cég, a saját belső informatikai kéréseihez használ ügynököt. Minden hibajegytípusnál három kérdést tett fel: mennyire súlyos egy hiba, visszavonható-e, és reálisan át tud-e nézni egy ember minden lépést? A válaszokból három szint született, hozzávetőleges arányokkal:

| Szint | A jegyek aránya | Mit tehet az ügynök |
| --- | --- | --- |
| 1: kis súlyú, teljesen visszafordítható | 60% | A felhasználó megerősítése után megoldja a jegyet, mérnök nélkül. Egy ellenőr kéthetente átnéz egy mintát. |
| 2: közepes súlyú, részben visszafordítható | 30% | Feltárja a hibát, és javítást javasol. Mérnök hagyja jóvá, mielőtt bármi lefutna. |
| 3: nagy súlyú, nehezen visszafordítható | 10% | Egyelőre semmit. Ide tartoznak az éles telepítések, a biztonsági módosítások és a jogosultságok. |

### A korlátokat a modellen kívül kényszerítse ki

Az NCSC 2025 decemberében azt írta, nagyon is lehetséges, hogy a prompt injectiont, amikor a modell az olvasott szöveget utasításnak veszi, [soha nem lehet majd teljesen kivédeni](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection). Olyan biztosítékokat ajánl, amelyek nem egy modellen múlnak, és korlátozzák, mit tehet a rendszer. A kutatás alátámasztja az óvatosságot. Egy csapat, amelynek az OpenAI-tól, az Anthropictól és a Google DeepMindtól is vannak szerzői, [12 publikált védelmet tesztelt](https://arxiv.org/abs/2510.09023) olyan támadókkal szemben, akik minden védelemhez alkalmazkodnak. A legtöbbnél a támadások több mint 90%-a sikerült.

A szűrőknek ettől még megvan a helyük. A Google mindkét réteg mellett érvel, mert a rögzített szabályok nem látják az összefüggéseket, a modellek pedig becsaphatók. A kemény korlát azonban abba a rendszerbe való, amely a műveletet végrehajtja. A fizetési rendszerben beállított visszatérítési plafon tart, bárhogyan dönt a modell. A promptba írt nem.

### Lépésenként bővítse az önállóságot, visszaúttal

A kormányzati útmutató azt tanácsolja, hogy jól körülhatárolt, kis kockázatú feladatokkal kezdjünk, és legyen meg a módja annak, hogy visszaálljunk egy ismert, jó állapotra. „Az ellenálló képességet, a visszafordíthatóságot és a kockázat behatárolását a hatékonyságnövekedés elé” helyezi. Szingapúr kormányzati technológiai ügynöksége, a GovTech kicsiben kezdett a kódoló asszisztensekkel. Az első szakasz csak a saját munkatársai előtt volt nyitva, kis kockázatú rendszereken, külső eszközökhöz való kapcsolat nélkül.

## A felelősség az embereké marad

A keretrendszerek nagy tétnél benne tartják az embert a folyamatban, és szerintem ez így helyes. Az AI-t a saját munkánkba és a saját szervezeteinkbe hozzuk be. A felelősséget úgy viseljük érte, hogy kézben tartjuk, amit építünk. Az NCSC felsorolja, miért [maradnak az emberek elszámoltathatók](https://www.ncsc.gov.uk/sites/default/files/2026-06/Thinking-carefully-before-adopting-agentic-AI.pdf), amikor egy rendszer cselekszik: a bevezetéséről hozott döntésért, a neki adott hozzáférésért, a köré épített biztosítékokért és a következményekért.

Egy művelet jóváhagyása az egyik módja annak, hogy éljünk ezzel a felelősséggel. Nem csináljuk tökéletesen, és érdemes nyíltan beszélni arról, hol hibázunk.

Az Anthropic arról számol be, hogy a kódolóeszközének felhasználói [az engedélykérések 93%-át elfogadják](https://anthropic.com/engineering/claude-code-auto-mode), és „jóváhagyási fáradtságot” ír le, amelyben az emberek már nem figyelnek oda igazán. E kérések közül valószínűleg sok rendben volt, így a szám önmagában nem bizonyít gondatlanságot. Alex Wauters fejlesztő böngészős játéka egy másik nézőpontot ad. 409 000 döntés alapján az átlagos játékos [nagyjából minden harmadik fenyegetést elszalasztotta](https://scalex.dev/blog/ai-agent-permissions-stats/). A szerző világosan megmondja a korlátokat: időre játszott játék volt, nem tudományos vizsgálat, és a parancsok körülbelül 34%-a volt fenyegetés, jóval több, mint a napi munkában.

Egy második modell segíthet, de a felelősséget nem veheti át, és az is hibázik. Az Anthropic automatikus ellenőrzője 52 olyan valós művelet kis mintájából, amelyek túlmentek azon, amit a felhasználó jóváhagyna, 17%-ot átengedett. A cég szerint ez nagy tétű infrastruktúránál nem helyettesíti a gondos emberi ellenőrzést.

A hasznos kérdés tehát az, hogyan segíthetünk az embereknek jól viselni ezt a felelősséget. A szingapúri keretrendszer és a vállalati esetei négy módot sugallnak:

- **Kérdezzen ritkábban.** A GovTech engedi, hogy a felhasználók homokozóban (sandbox) futtassák a kódoló asszisztenseket, ahol egyes parancsokhoz nem kell jóváhagyás, így csökken a jóváhagyók terhe.
- **Legyen minden kérés könnyen megítélhető.** A keretrendszer hosszú naplók helyett rövid, világos kéréseket kér, amelyek megmutatják a kockázatot. A Tencent kódoló asszisztense közérthető nyelven magyarázza el az összetett parancsokat.
- **Készítse fel az ellenőröket.** Képezze őket a gyakori hibákra, és olyanokat válasszon, akik elég jól ismerik a témát ahhoz, hogy megítéljék, mit tett az ügynök.
- **Ellenőrizze, hogy működik-e a felügyelet.** Kövesse, milyen gyakran utasítanak el vagy módosítanak egy műveletet az ellenőrök, és mennyi ideig tart nekik. A nagyon alacsony elutasítási arány azt jelezheti, hogy az emberek gépiesen rábólintanak.

## Így határoznám meg egy automatizálás védőkorlátait

Egyszerre egy automatizáláson mennék végig, a folyamat felelősével egy szobában.

1. **Soroljon fel minden műveletet.** Vegye bele az adatok olvasását és mindent, ami elhagyja a céget, például az e-maileket, a linkeket és a képeket.
2. **Végezze el a Meta tesztjét.** Olvas-e az automatizálás nem megbízható bemenetet, hozzáfér-e érzékeny adathoz vagy rendszerhez, és módosít-e vagy küld-e ki valamit? Ha mindhármat, vegyen el egyet, vagy tartson mellette felügyelő embert. Az én olvasatomban a Salesforce-ügynök mindhármat megtette.
3. **Válaszolja meg minden műveletnél a Dayos három kérdését.** Mennyire súlyos egy hiba, visszavonható-e, és reálisan át tudja-e nézni egy ember?
4. **Minden korlátot abba a rendszerbe tegyen, amely a műveletet végrehajtja.** A jogosultságok, a költési plafonok és a letiltott célcímek oda valók.
5. **Indulás előtt próbálja meg feltörni.** Teszteljen minden korlátot ellenséges bemenettel, és próbálja el az automatizálás kikapcsolását.
6. **Nevezzen meg felelőst, naplózzon minden műveletet, és tűzzön ki felülvizsgálati dátumot.** Csak akkor tegyen át egy műveletet szabadabb szintre, ha a napló alátámasztja.

Az eredmény elfér egy oldalon. Íme egy szemléltető példa egy ügyfél-visszatérítéseket kezelő asszisztensre. Az összegek példák, a valódiakat a folyamat felelősének kell meghatároznia.

| Művelet | Ha rosszul sül el | Szabály | Hol van a korlát |
| --- | --- | --- | --- |
| Rendelési előzmények olvasása | Személyes adatok kerülnek illetéktelenhez | Önállóan, csak a nyitott ügy ügyfelénél | Hozzáférési jogok a rendelési rendszerben |
| Válasz megírása | Küldés előtt könnyű javítani | Önállóan, vázlatként mentve | E-mail-fiók küldési jogosultság nélkül |
| Visszatérítés 50 fontig | Kis veszteség | Önállóan, napi összeghatárig | Fizetési rendszer |
| Visszatérítés 50 és 500 font között | Közepes veszteség | Név szerint megadott személy hagyja jóvá, a kérés mellett a rendeléssel | Jóváhagyási lépés a fizetési rendszerben |
| Visszatérítés 500 font fölött vagy bankszámlaadatok módosítása | Nagy, nehezen visszaszerezhető veszteség | Az automatizálás nem végezheti el | Soha meg nem adott jogosultság |

## Amit a védőkorlátok nem tudnak

A védőkorlátok a kárt korlátozzák. Nem teszik helyessé a kimenetet. Egy asszisztens visszatéríthet 40 fontot a rossz ügyfélnek úgy, hogy közben minden fenti korláton belül marad. A Meta ugyanilyen óvatos a saját szabályával: a teljesítése nem tekinthető „a kockázatcsökkentés célvonalának”. Az ilyen hibák csak akkor derülnek ki, ha valaki ellenőrzi az elkészült munkát, ahogy a Dayos teszi kéthetente egy mintával. Én erre az elejétől terveznék keretet.

A szabványok sincsenek készen. A NIST, az Egyesült Államok szabványügyi intézete 2027-ben tervezi közzétenni az [ügynökalapú rendszerek biztonsági kontrolljait](https://csrc.nist.gov/projects/cosais). Az EU-ban az érzékeny területeken nagy kockázatúnak minősített rendszereknél [2027. december 2-tól](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) kötelező a naplózás és az emberi felügyelet. A műveletek, korlátok és felelősök listája mindkettőre hasznos felkészülés.

Ha ebben a negyedévben csak egy dolgot tesz meg, írja össze a legtöbbet dolgozó automatizálásának műveleteit. Aztán nézze meg, mennyit tehet meg közülük az automatizálás már most úgy, hogy erről senki sem döntött.

## Források

A források angol nyelvűek, az idézetek fordítások.

- ASD, CISA, NSA és partnerügynökségek, [Careful adoption of agentic AI services](https://www.cyber.gov.au/sites/default/files/2026-11/Careful%20adoption%20of%20agentic%20AI%20services.pdf), 2026. május, azóta frissítve. Kormányzati útmutató.
- NCSC (Egyesült Királyság), [Thinking carefully before adopting agentic AI](https://www.ncsc.gov.uk/sites/default/files/2026-06/Thinking-carefully-before-adopting-agentic-AI.pdf), 2026. május 15., és [Prompt injection is not SQL injection](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), 2025. december 8.
- IMDA (Szingapúr), [Model AI Governance Framework for Agentic AI](https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf), 1.5-ös verzió, 2026. május 20. Tartalmazza a Dayos, a GovTech és a Tencent esetét.
- Google, [Google's Approach for Secure AI Agents](https://services.google.com/fh/files/misc/google_approach_for_secure_ai_agents.pdf), 2025. május.
- OpenAI, [A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), dátum nélkül.
- Meta, [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/), 2025. október 31.
- Anthropic, [Claude Code auto mode](https://anthropic.com/engineering/claude-code-auto-mode), 2026. március 25. A cég adatai a saját termékéről.
- Alex Wauters, [Humans missed 1 in 3 threats](https://scalex.dev/blog/ai-agent-permissions-stats/), 2026. augusztus. Egy online játék eredményei.
- Nasr és mások, [The Attacker Moves Second](https://arxiv.org/abs/2510.09023), 2025. október. Kutatási tanulmány.
- Noma Security, [ForcedLeak](https://noma.security/blog/forcedleak-agent-risks-exposed-in-salesforce-agentforce/), 2025. szeptember 25. A hibát megtaláló cég jelentése.
- The Register, [beszámoló a PocketOS-esetről](https://www.theregister.com/software/2026/04/27/cursor-opus-agent-snuffs-out-startups-production-database/5224442), 2026. április 27. Szaksajtó, nagyrészt az alapító elmondása alapján.
- Gravitee, [State of AI Agent Security](https://www.gravitee.io/state-of-ai-agent-security). Gyártói felmérés, 2026. október 8. és 19. között készült.
- NIST, [SP 800-53 control overlays project](https://csrc.nist.gov/projects/cosais), és Európai Bizottság, [AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Mindkettőt 2026 decemberében olvastam.

*Tájékoztatás: a cikk megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített. Az Anthropic a cikk egyik forrása is.*
