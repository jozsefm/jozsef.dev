---
title: Négy kódoló ügynök, egy év valódi használat
focus: [ügynök, kódoló]
note: "Claude Code, Copilot, Codex és Cursor: ki mit használ, és mit mutatnak az adatok."
description: 2026 nyilvános felméréseinek, tanulmányainak és biztonsági jelentéseinek összevetése a Claude Code-ról, a GitHub Copilotról, a Codexről, a Cursorról és az újoncokról, döntési szempontokkal.
date: 2026-12-28
---

Kódoló ügynököt választani elsőre termék-összehasonlításnak tűnik a Claude Code, a GitHub Copilot, az OpenAI Codex és a Cursor között. Ez a cikk egymás mellé teszi 2026 nyilvános bizonyítékait: hat felmérést, két kísérletet a termelékenység mérésére, egy 7156 pull requestet feldolgozó tanulmányt és két biztonsági áttekintést.

A bizonyítékok három állítást támasztanak alá.

1. **A rangsor nem stabil.** A JetBrains adatai szerint a Claude Code a fejlesztők januári 18%-áról az év közepére körülbelül 39%-ra jutott, és megelőzte a Copilotot. Más felmérések más arányokat adnak, némelyik más sorrendet is, attól függően, hogy kit kérdeztek.
2. **Tisztán még senki sem mérte meg a hasznot.** A METR, amely kontrollált kísérletet végzett, a saját 2026-os adatait megbízhatatlannak nevezi, a DORA által közölt megtérülési szám pedig egy modellből származik.
3. **A gyengeségek közösek.** A prompt injection, az ellenőrzési teher és az egy mérnökre jutó költség mind a négy ügynököt érinti.

A következtetésem az, hogy az ügynök kiválasztása kevesebbet számít, mint az, hogy milyen feladatot kap, és milyen ellenőrzés és kontroll veszi körül.

## Ki mit használ

Öt felmérés kérdezte meg a fejlesztőket arról, melyik ügynököt használják, és nincs köztük kettő, amely ugyanazokat az arányokat adná.

| Felmérés | Kik válaszoltak | Mikor | Claude Code | Copilot | Codex | Cursor |
| --- | --- | --- | --- | --- | --- | --- |
| [JetBrains AI Pulse](https://blog.jetbrains.com/research/2026/04/which-ai-coding-tools-do-developers-actually-use-at-work/) | több mint 10 000 hivatásos fejlesztő, súlyozva | 2026. január | 18% | 29% | 3% | 18% |
| [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/ai-tooling-2026), csak a legkisebb cégek | összesen 906 hírlevél-előfizető | 2026. január–február | 75% | 35% | 26% | 42% |
| [Stack Overflow, gyorsfelmérés](https://stackoverflow.blog/2026/05/27/agents-on-a-leash-agentic-ai-remains-mostly-monitored-at-work) | 1100 fejlesztő és más dolgozó szakember | 2026. április vége | 26% | 41% | 22% | 22% |
| [JetBrains Developer Ecosystem Survey](https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/) | több mint 15 000 hivatásos fejlesztő, súlyozva | 2026. május–július | kb. 39% | 21% | 16% | 12% |
| [Stack Overflow Developer Survey](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/) | több mint 30 000 válaszadó | megjelent: 2026. október | 66% | 59% | nincs adat | nincs adat |

Az irányban a felmérések egyetértenek.

- **A Claude Code nőtt a leggyorsabban.** A JetBrains 2025 tavaszán körülbelül 3%-ot mért, 2026 januárjában 18%-ot, az év közepén körülbelül 39%-ot, az Egyesült Államokban 47%-ot. A Pragmatic Engineer olvasói már februárban ezt nevezték meg a legtöbbet használt eszközüknek.
- **A Copilot tartja a nagyvállalatokat.** A januári JetBrains-adatokban az 5000 főnél nagyobb cégeknél 40% volt az aránya, összességében 29%. A Pragmatic Engineer a 10 000 főnél nagyobb cégeknél 56%-ot talált, és ezt „a nagyvállalati beszerzésnek, nem az egyéni preferenciának” tulajdonítja.
- **A Codex későn és meredeken emelkedett.** A két JetBrains-hullám között 3%-ról 16%-ra jutott.
- **A Cursor veszített az arányából** a JetBrains adataiban, 18%-ról 12%-ra.

A szintekben viszont nem értenek egyet. A Copilot 21%-on áll a JetBrains 2026 közepén végzett felmérésében, és 59%-on a Stack Overflow októberben közölt felmérésében. Az eltérés oka a közönség és a kérdés. A JetBrains a munkahelyi használatra kérdez rá, és átsúlyozza a mintáját. A Pragmatic Engineer a saját előfizetőit kérdezi, akik tapasztalt szakemberek, és többnyire Európában és az Egyesült Államokban élnek. A Stack Overflow összefoglalója nem közli, mire vetítették a két arányt.

Még két dologra kell figyelni. A JetBrains saját kódolóeszközöket árul, amelyeket a válaszadóinak körülbelül 9%-a használ, és a jelentése erre a helyzetre nem tér ki. Az arányok ráadásul átfedik egymást: a JetBrains év közepi adataiban az összegük több, mint az a 90%, amely bármilyen ügynököt használ, tehát sok fejlesztő többet is használ.

Ezeket a felméréseket az irány miatt olvasom, nem a piaci részesedés miatt. Az irány azt mondja, hogy egy éven belül megváltozott az éllovas. És azt is, hogy amit a fejlesztők szabadon választanak, és amire a nagyvállalatok licencet vesznek, az két különböző lista.

## Az újoncok

Két újabb ügynök jelenik meg a használati adatokban, és mindkettő a modellválasztékkal és az árral versenyez.

**Az OpenCode** nyílt forráskódú ügynök, amely a terminálban fut, és a [The New Stack](https://thenewstack.io/claude-code-antigravity-codex-open-source/) szerint több mint 75 modellszolgáltatóhoz kapcsolódik, a fejlesztő saját gépén futó modelleket is beleértve. A JetBrains az év közepére 7%-os munkahelyi használatot mért. A Pragmatic Engineer a legnépszerűbb nyílt forráskódú kódoló ügynöknek nevezi, és a legkisebb cégeknél 13%-ot talált.

A szabadságának mások szabnak határt. 2026 februárjában az Anthropic egyértelművé tette, hogy a Claude-előfizetések bejelentkezése csak a saját termékeiben használható, az OpenCode pedig megszüntette ennek a támogatását, ahogy a [The Register](https://www.theregister.com/2026/02/20/anthropic_clarifies_ban_third_party_claude_access) beszámolt róla. A Claude-modellekhez az OpenCode-ban ma használatalapú díjazású API-kulcs kell.

**A Google Antigravity** 2025 novemberében indult, és mindkét JetBrains-hullámban 6%-on állt, Indiában 15%-on. A 2.0-s verzió 2026 májusában érkezett asztali alkalmazással, parancssori eszközzel, SDK-val és a Google Cloud ügyfeleinek szánt nagyvállalati réteggel. A [The New Stack féléves értékelése](https://thenewstack.io/claude-code-vs-cursor-vs-codex-vs-antigravity-2026/) március óta szűkebb kvótákról, az eredeti szerkesztő alapértelmezett szerepének megszűnése miatt elromlott beállításokról és megmaradt „előzetes verziós kockázatról” ír.

Az alábbi források egyike sem méri e két eszköz eredményeit. A következő szakaszok minden eredményadata a négy bevett ügynökre vagy általában a kódoló ügynökökre vonatkozik.

## Mit hoznak az ügynökök

2026-ban egyetlen nyilvános forrás sem ad megbízható számot arra, mennyivel növelik a kódoló ügynökök a termelékenységet. Négy forrás jut a közelébe, és mindegyik mást mér.

**A kontrollált kísérlet.** A [METR 2025-ös tanulmányát](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) máig idézik az ügynökök ellen: 16 tapasztalt nyílt forráskódú fejlesztő 246 valódi feladaton 19%-kal lassabb volt AI-val, miközben azt hitték, hogy 20%-kal gyorsabbak. Az a tanulmány a Cursort használta, 2025 eleji modellekkel. A [2026. februári frissítésben](https://metr.org/blog/2026-02-24-uplift-update/) a METR egy második körről számol be 57 fejlesztővel és több mint 800 feladattal, olyan ügynökökkel, mint a Claude Code és a Codex. A becslés 18%-os gyorsulás a visszatérő és 4%-os az új fejlesztőknél, és mindkét konfidenciaintervallum tartalmazza a nullát.

A METR ezt az adatot megbízhatatlan jelzésnek nevezi. A fejlesztők egyre gyakrabban utasították el, hogy AI nélkül dolgozzanak, és 30–50%-uk mondta, hogy kihagyott olyan feladatot, amelyet nem akart AI nélkül elvégezni. A METR úgy véli, hogy a valódi gyorsulás nagyobb, mint 2025-ben volt, és változtat a módszerén. A kísérlet azért bicsaklott meg, mert már túl kevés fejlesztő hajlandó AI nélkül dolgozni, és ez többet elárul, mint maga a szám.

**A megtérülési modell.** A DORA, a Google Cloud szoftverszállítást kutató csoportja 2026 tavaszán adta ki a „The ROI of AI-assisted Software Development” című jelentést. Az [InfoQ beszámolója](https://www.infoq.com/news/2026/05/dora-roi-ai-assisted-dev-report/) szerint az 500 mérnökkel számoló példa az első évben 39%-os megtérülést ad 8,4 millió dolláros befektetésre. Ez feltételezett bemenetekkel kidolgozott modell, nem mérés. A hasznos része az, hogy megnevezi a költségeket: a bevezetés alatti termelékenység-visszaesést, a generált kód ellenőrzésének „verifikációs adóját”, és azt a feltevést, hogy a hibás módosítások aránya 5%-ról 6%-ra nő.

**A kód aránya.** A [JetBrains felmérésében](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/) a fejlesztők azt mondták, hogy az előző hónapban a munkahelyi kódjuk körülbelül 47%-át teljes egészében ügynökök generálták, és a fejlesztők 22%-a 80% fölé tette ezt az arányt. A JetBrains megjegyzi, hogy az ilyen önbevallás nem feltétlenül pontos. A szám mennyiséget ír le, nem értéket.

**Az ellenőrzési sor.** A [LeadDev AI Code Review Report](https://leaddev.com/wp-content/uploads/2026/11/FINALL-AI-Code-Review-Report-2026.pdf) című jelentéséhez 2026 őszén 377 válaszadót kérdeztek meg. 45%-uk szerint az AI bevezetése óta a kódellenőrzési kapacitás a szállítás legnagyobb szűk keresztmetszete, felük pedig fejlesztőnként legalább 25%-kal több pull requestről számol be. Az éles rendszerbe jutó hibáknál 19% csökkenést, 22% növekedést látott, 42% nem látott változást. A jelentést a CodeRabbit szponzorálta, amely AI-alapú kódellenőrzést árul.

Összességében a források több kódot és hosszabb ellenőrzési sort mutatnak, a minőségre és a gyorsaságra gyakorolt hatás pedig eldöntetlen.

## Miben különböznek az ügynökök

Az egyetlen tanulmány, amely ugyanazzal a mércével hasonlítja össze az ügynököket, arra jut, hogy a feladat típusa többet számít, mint az ügynök. [Pinna és szerzőtársai](https://arxiv.org/abs/2602.08915) 7156, ügynök által írt pull requestet elemeztek legalább 100 csillagos nyilvános repositorykban, és megszámolták, hányat fogadtak el.

| Ügynök | Pull requestek | Elfogadva |
| --- | --- | --- |
| OpenAI Codex | 2002 | 77,9% |
| Cursor | 569 | 74,5% |
| Claude Code | 139 | 71,9% |
| GitHub Copilot | 2194 | 68,0% |
| Devin | 2252 | 61,6% |

A szerzők megjegyzik, hogy a feladattípusok közötti különbség nagyobb, mint az ügynökök közötti jellemző különbség. A dokumentációs módosítások 82,1%-át, az új funkciók 66,1%-át fogadták el. Egyik ügynök sem vezetett mindenhol: a Claude Code a dokumentációban és az új funkciókban, a Cursor a javításokban volt az első, a Codex pedig mind a kilenc feladattípusban egyenletesen magas értéket ért el.

A szerzők három korlátot neveznek meg. Az elfogadás nem minőség, mert a beolvasztott kódban is lehet hiba. Az adatok csak nyolc hónapot fednek le. A Claude Code mintája, 139 pull request, túl kicsi ahhoz, hogy megbízható legyen. Én hozzátennék egy negyediket: az ügynökök az adatgyűjtés óta megváltoztak.

A JetBrains adatai egy további különbséget mutatnak abban, hogyan használják az eszközöket. A Codex felhasználóinak 42%-a számol be arról, hogy a kódjának több mint 80%-át ügynökök generálják, a Claude Code-nál ez 32%, a Cursornál 28%.

A többi különbség formai, és egy vállalatnak többet számít, mint az elfogadási táblázat. A Claude Code a terminálban fut az Anthropic modelljein, és a kockázatos lépések előtt jóváhagyást kér. A Cursor szerkesztő, amely több gyártó modelljeivel is működik. A Codex a ChatGPT-csomagok része, a Business és az Enterprise csomagé is. A Copilot a GitHubon belül dolgozik, ahol a feladatok, az ellenőrzések és a pipeline-ok már ott vannak. Ezek a leírások a [The New Stack 2026. júniusi értékelését](https://thenewstack.io/claude-code-vs-cursor-vs-codex-vs-antigravity-2026/) követik.

## A közös gyengeségek

A források három gyengeséget neveznek meg, és egyik sem egyetlen gyártóé.

**Prompt injection.** Az ügynök hibajegyeket, weboldalakat és konfigurációs fájlokat olvas, és az ezekben elrejtett utasítások eltéríthetik. A [Cloud Security Alliance 2026. áprilisi kutatási jegyzete](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-coding-assistant-attack-surface-2026040/) mind a négyhez felsorol közzétett sérülékenységet: távoli kódfuttatást a Copilotban (CVE-2025-53773) és a Cursorban (CVE-2025-54135), valamint parancsinjektálást a Codex parancssori eszközében (CVE-2025-61260) és a Claude Code-ban (CVE-2025-54795). Idéz egy olyan kutatást is, amely mind a tíz megvizsgált AI-alapú szerkesztőt támadhatónak találta prompt injectionnel.

A védekezés egyelőre gyenge. Maloyan és Namiot [78 tanulmányt áttekintő munkája](https://arxiv.org/abs/2601.17548) szerint az alkalmazkodó támadások az esetek több mint 85%-ában sikeresek a jelenlegi védelmekkel szemben. A Cloud Security Alliance jegyzete a GitGuardian adatait is idézi, amelyek szerint az AI-val készült commitok 3,2%-ában szivárgott ki titok, a viszonyítási alap 1,5%.

**Ellenőrzési teher.** A többletkimenet az ellenőrzésnél torlódik fel. A LeadDev felmérésében csak 26% biztos nagyon abban, hogy egy AI által generált pull requestet ugyanolyan alaposan megért, mint egy ember által írtat. 82% beolvasztás előtt még mindig kézzel nézi át a generált kód nagy részét vagy egészét.

**Költség és korlátok.** A Pragmatic Engineer [második jelentése](https://newsletter.pragmaticengineer.com/p/the-impact-of-ai-on-software-engineers-2026) a Claude Code-ot, a Cursort és a Codexet intenzíven használók vállalati csomagjait mérnökönként havi 100–200 dollárra teszi, szemben a Copilot nagyjából 20 dollárjával. A válaszadóinak körülbelül 30%-a ütközött már használati korlátba, többségük a 20 dolláros csomagokban.

A fejlesztők óvatossággal válaszolnak. A Stack Overflow áprilisi felmérésében 63% ritkán vagy soha nem hagyja, hogy az ügynökök teljesen önállóan fussanak, és 60% nem engedi, hogy jóváhagyás nélkül módosítsák a rendszert.

## Mi alapján döntenék

A bizonyítékok nem neveznek meg legjobb ügynököt, ezért a bevezetést nem az ügynök kiválasztásával kezdeném. Öt dologról döntenék, ebben a sorrendben.

1. **Illeszkedés és kontroll a népszerűség előtt.** Hogy hol fut az ügynök, milyen modelleket hívhat, mit naplóz, és mit fednek le a meglévő szerződések, bármelyik felmérésnél gyorsabban szűkíti a listát. Az éllovas egy éven belül megváltozott, ezért az egyik ügynökhöz írt utasításoknak, szabályoknak és teszteknek egy másikkal is használhatónak kell maradniuk.
2. **Feladat az eszköz előtt.** Az elfogadás jobban függ a feladat típusától, mint az ügynöktől. A dokumentációval és a javításokkal érdemes kezdeni, az új funkciók alaposabb ellenőrzést érdemelnek.
3. **Ellenőrzési kapacitás a licencek előtt.** A sor az ellenőrzéshez kerül át. Az ellenőrzési időt, a pull requestek méretét és az éles rendszerbe jutó hibákat a bevezetés előtt és után is meg kell mérni. Az, hogy milyen gyorsnak érződik a munka, nem mérőszám, ahogy a METR 2025-ös tanulmánya megmutatta.
4. **Az ügynök mint kiemelt jogosultságú fiók.** A Cloud Security Alliance jegyzete azt javasolja, hogy a cégek telepítsék az ügynökök javításait, vezessenek listát a jóváhagyott eszközökről és bővítményekről, és kérjenek emberi jóváhagyást a biztonságosnak minősített listán kívüli parancsokhoz. Azt is javasolja, hogy a titkok kerüljenek ki a helyi fájlokból, és hogy az ügynökök utasításfájljait kezeljék érzékenyként.
5. **Reális költségvetés.** Az intenzív használat a fenti források szerint mérnökönként havi 100–200 dollárba kerül, nem 20-ba, és az olcsóbb csomagokban a használati korlátok megszakítják a munkát.

A bizonyítékoknak vannak korlátai. A többségük önbevallás, a pull requestek adatai nyilvános repositorykból származnak, és egyetlen nyilvános forrás sem hasonlítja össze a négy ügynök üzleti eredményeit. Az a cég, amelyik előtte és utána is megméri a saját ellenőrzési idejét és hibáit, többet fog tudni, mint amennyit ezek a felmérések bármelyike elárulhat.

## Források

Minden forrás nyilvános és angol nyelvű, az idézetek fordítások. A linkek és a számok a 2026. december 28-i állapotot tükrözik.

- [JetBrains, Which AI coding tools do developers actually use at work?](https://blog.jetbrains.com/research/2026/04/which-ai-coding-tools-do-developers-actually-use-at-work/) 2026. januári felmérés, versengő eszközök gyártójától.
- [JetBrains, AI coding agent adoption 2026](https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/) és [How much code do developers really let agents write?](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/) 2026. május–júliusi felmérés, ugyanattól a gyártótól.
- [The Pragmatic Engineer, AI tooling for software engineers in 2026](https://newsletter.pragmaticengineer.com/p/ai-tooling-2026) és [The impact of AI on software engineers in 2026](https://newsletter.pragmaticengineer.com/p/the-impact-of-ai-on-software-engineers-2026). Olvasói felmérés, egy fizetős jelentés ingyenes részei.
- [Stack Overflow, Agents on a leash](https://stackoverflow.blog/2026/05/27/agents-on-a-leash-agentic-ai-remains-mostly-monitored-at-work). 2026. áprilisi gyorsfelmérés.
- [Stack Overflow, The results of the 2026 Developer Survey](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/). Éves felmérés, összefoglaló cikk.
- [METR, tanulmány tapasztalt nyílt forráskódú fejlesztőkről](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), 2025, és a [2026. február 24-i frissítés](https://metr.org/blog/2026-02-24-uplift-update/). Randomizált kontrollált kísérlet és folytatása.
- [InfoQ a DORA ROI of AI-assisted Software Development című jelentéséről](https://www.infoq.com/news/2026/05/dora-roi-ai-assisted-dev-report/). Hírcikk; maga a jelentés letöltési űrlap mögött van.
- [Pinna, Gong, Williams és Sarro, Comparing AI Coding Agents](https://arxiv.org/abs/2602.08915). Kutatási tanulmány.
- [LeadDev, AI Code Review Report 2026](https://leaddev.com/wp-content/uploads/2026/11/FINALL-AI-Code-Review-Report-2026.pdf). Gyártó által szponzorált felmérés.
- [Cloud Security Alliance, AI Coding Assistants as Attack Surface](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-coding-assistant-attack-surface-2026040/). Kutatási jegyzet.
- [Maloyan és Namiot, Prompt Injection Attacks on Agentic Coding Assistants](https://arxiv.org/abs/2601.17548). 78 tanulmány áttekintése.
- [The New Stack, Claude Code vs. Cursor vs. Codex vs. Antigravity, six months in](https://thenewstack.io/claude-code-vs-cursor-vs-codex-vs-antigravity-2026/) és [útmutatója a nyílt forráskódú alternatívákhoz](https://thenewstack.io/claude-code-antigravity-codex-open-source/). Szaksajtó.
- [The Register, cikk arról, hogyan pontosította az Anthropic a külső hozzáférés tilalmát](https://www.theregister.com/2026/02/20/anthropic_clarifies_ban_third_party_claude_access). Szaksajtó.

*Tájékoztatás: a cikk megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített. A Claude Code is az Anthropic terméke.*
