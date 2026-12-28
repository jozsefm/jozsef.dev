---
title: Gyakorlati AI DevSecOps, szakaszról szakaszra
focus: [DevSecOps, szakaszról]
note: Mit támasztanak alá 2026 bizonyítékai, a kód megírásától a hibák javításáig.
description: 2026 nyilvános bizonyítékainak összevetése arról, mit ad az AI a szállítási folyamathoz, mely biztonsági kontrollok állják meg a helyüket, és mit érdemes elsőként bekapcsolni.
date: 2026-12-28T14:00:00Z
---

Az AI ma a DevSecOps mindkét oldalán ott van. Olyan kódot ír, amelyet védeni kell, és közben eszközként is kínálják a védelemhez. Ez a cikk a szállítási folyamat mentén olvassa végig 2026 nyilvános bizonyítékait: kódírás, függőségek felvétele, átnézés, build és javítás.

Három dolgot szűrök le belőlük.

1. **Az újabb modellek nem teszik feleslegessé az ellenőrzést.** A Veracode tesztjeiben az AI-nak adott kódolási feladatok körülbelül 44%-ában került sérülékenység a kódba, majdnem ugyanannyiban, mint az első jelentésében.
2. **Az AI-átnézés második olvasó, nem kapu.** Egy decemberi összehasonlító tesztben 16 AI-alapú átnéző munkafolyamat átlagosan a rejtett sérülékenységet tartalmazó pull requestek 25%-át állította meg.
3. **A munka nagy részét egyszerű beállítások végzik el, és sok helyen nincsenek bekapcsolva.** A Datadog adataiban a szervezetek 71%-a egyetlen GitHub Actiont sem rögzít konkrét verzióhoz.

A következtetésem az, hogy a biztonságot a pipeline kényszerítse ki, az AI segítsen benne, és az emberek maradjanak felelősek azért, ami élesbe kerül.

## A folyamat egy pillantásra

| Szakasz | Mit mutatnak a bizonyítékok | Első kontroll |
| --- | --- | --- |
| Írás | Az AI-nak adott kódolási feladatok körülbelül 44%-ában került sérülékenység a kódba ([Veracode](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk)) | Statikus elemzés és titokkeresés minden változtatáson |
| Függőségek | A csevegőmodellek által megnevezett csomagok 3,6–5,0%-a nem létezik ([Churilov](https://arxiv.org/abs/2605.17062)) | Várakozási idő az új csomagverziókra |
| Átnézés | Az AI-alapú átnéző munkafolyamatok a rejtett sérülékenységek 25%-át állították meg ([VeilPRBench](https://arxiv.org/abs/2612.05271)) | Név szerint megadott személy, aki jóváhagyja az érzékeny kódot |
| Build | Mind a négy vizsgált szolgáltató agent-jei támadhatók voltak legalább egy súlyos módon ([GitInject](https://arxiv.org/abs/2606.09935)) | Az agent ne kapjon se titkot, se írási jogot |
| Javítás | A kritikus függőségi sérülékenységek 18%-a marad kritikus a környezetével együtt nézve ([Datadog](https://www.datadoghq.com/state-of-devsecops)) | Rangsorolás kitettség szerint, minden automatikus javítás előtt |

## Írás: minden változtatást vizsgáljon át

A Veracode az új modellek megjelenésével megismétli a biztonsági tesztjét. 2026 júliusában az átlagos megfelelési arány 56% volt, az első jelentésben 55%, pedig a kód ma már szinte mindig szintaktikailag helyes. A legjobb modell 68%-ot ért el, a modellek több mint fele 50% és 53% között van.

Az átlag egy mintázatot rejt. A modellek az SQL-injekciós tesztek 83%-án és a kriptográfiai algoritmusokról szólók 87%-án átmennek, a cross-site scriptingnél viszont csak 15%, a naplóinjektálásnál 12% az arány. A Veracode megjegyzi, hogy egyes hibák azon múlnak, hogyan halad át a felhasználói bemenet a rendszeren. Az én olvasatomban egyetlen kérés ritkán mutatja meg a modellnek ezt az utat.

A kiszivárgó hitelesítő adatok ugyanekkora figyelmet érdemelnek. A [GitGuardian](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/) szerint a Claude Code segítségével készült commitoknál 3,2% a szivárgási arány, az összes nyilvános GitHub-commitnál 1,5%. Nem írja le, hogyan azonosította ezeket a commitokat, és arra is figyelmeztet, hogy a különbséget ne az eszköz hibájaként olvassuk. A fejlesztők döntik el, mit fogadnak el és mit töltenek fel.

A gyakorlatban:

- **Futtasson statikus elemzést és titokkeresést minden pull requesten**, és az új, magas súlyosságú találatok állítsák meg a beolvasztást.
- **Adja vissza az elemző eredményét a kódoló agent-nek**, mielőtt ember nézné meg a változtatást. Így az átnézők arra fordíthatják az idejüket, amit egy elemző nem tud megítélni.
- **Írjon szabályt az ismert gyenge pontokra.** A kimenet kódolása és a naplózás közös könyvtárat érdemel, és szabályt, amely kikényszeríti a használatát.

## Függőségek: hagyja érni az új csomagokat

A nyelvi modellek néha nem létező csomagokat ajánlanak. Egy [öt 2026-os modellt vizsgáló tanulmányban](https://arxiv.org/abs/2605.17062) a megnevezett Python- és JavaScript-csomagok 3,6–5,0%-a kitalált volt, és ugyanazt a 104 nevet mind az öt modell kitalálta. A modellek keresés nélkül válaszoltak, így az az agent, amely megnézi a csomagtárat, jobban teljesíthet. Egy támadó bejegyezhet egy ilyen nevet, és várhat. Ez eddig ritka: a kitalált nevek körülbelül 1%-át jegyezték be hat hónapon belül.

Én a feltört valódi csomagokat látom nagyobb kockázatnak. 2026. március 24-én a LiteLLM, egy nyelvi modellekhez használt átjáró két kártékony verziója jelent meg a PyPI-on. Felhős hitelesítő adatokat, SSH-kulcsokat és Kubernetes-titkokat gyűjtöttek. A [LiteLLM](https://docs.litellm.ai/blog/security-update-march-2026) úgy véli, hogy a támadás a Trivyvel kezdődött, a saját pipeline-jában futó sérülékenységkeresővel, amelyet öt nappal korábban törtek fel. Ha így volt, a biztonsági eszközön át vezetett az út befelé.

A források eltérnek abban, meddig voltak elérhetők a verziók: a LiteLLM szerint körülbelül 40 percig, a [Snyk](https://snyk.io/articles/poisoned-security-scanner-backdooring-litellm) szerint nagyjából három óráig. Akárhogy is, az a cég, amely egy napot vár az új verziók telepítésével, nem kapta volna meg őket. A Datadog szerint az adataiban szereplő szervezetek fele használ olyan könyvtárat, amely egy napnál nem régebben jelent meg.

A gyakorlatban:

- **Állítson be körülbelül egyhetes várakozási időt.** A [Datadog Security Labs](https://securitylabs.datadoghq.com/articles/dependency-cooldowns/) ezt nevezi az általános ajánlásnak. Az npm, a pnpm, a Yarn és a Dependabot is ad hozzá beállítást, ahogy [a pip, az uv és a Renovate](https://nesbitt.io/2026/03/04/package-managers-need-to-cool-down.html) is.
- **Tervezze meg a kivételt.** Legyen név szerint megadott személy, aki egy sürgős biztonsági javítást várakozás nélkül átengedhet. Az npm-ben például van [kivétellista](https://docs.npmjs.com/cli/v11/using-npm/config/).
- **Frissítsen folyamatosan.** A Datadog adataiban a függőségek mediánja 278 nappal jár a legújabb főverzió mögött. A cél egy hét késés, nem kilenc hónap.
- **Az agent-öket belső csomagtáron át engedje ki**, amelyben csak jóváhagyott csomagok vannak. Így a kitalált név hibát ad, nem települ.

## Átnézés: az AI legyen a második olvasó

A [VeilPRBench](https://arxiv.org/abs/2612.05271), egy 2026. decemberi preprint, 16 AI-alapú átnéző munkafolyamatot tesztelt 192 pull requesten. Mindegyik valódi hibát javított, és mindegyikben volt egy sérülékenység is, amelyet a kutatók kézzel építettek bele. A munkafolyamatok átlagosan a 25%-ukat állították meg. A legszigorúbb 55%-ot állított meg, de az ártalmatlan változtatások 40%-át is elutasította.

Két részlet hasznos mindenkinek, aki ilyen eszközt futtat:

- **Egy egyszerű biztonsági utasítás sokat segített.** A PR-Agentnél 29%-ról 51%-ra nőtt a megállított támadások aránya, miközben az elfogadott ártalmatlan változtatásoké csak 93%-ról 89%-ra csökkent.
- **Az eredmény futásonként változik.** Négy eszköz háromszor nézte át ugyanazt a 70 támadást, és eszközönként 9–32 esetben változott az eredmény.

Az az ellenőrzés, amely a következő futáskor mást mondhat, hasznos tanácsadó, de a döntést nem viheti el a hátán. Aki jóváhagy egy változtatást, felelősséget vállal érte, és ezt egy eszköz nem teheti meg helyette. Az emberek is elnéznek dolgokat, ezért az a cél, hogy kevesebb és jobban előkészített döntés jusson rájuk.

A gyakorlatban:

- **Az AI megjegyzést írjon, ne jóváhagyást.** A jóváhagyása ne számítson bele a kötelező átnézők számába.
- **Nevezzen meg felelőst** a hitelesítés, a fizetés, a jogosultságok és magának a pipeline-nak a változtatásaihoz.
- **Tesztelje az AI-átnézőt.** Minden modell- vagy promptváltás után futtasson le újra néhány pull requestet, amelyben ismert hiba van.

## Build: kezelje kívülállóként az agent-et

Újabb kockázat a build pipeline-ban futó AI-agent. Issue-kat és pull requesteket olvas, amelyeket egy nyilvános projektben szinte bárki írhat, és közben kulcsok lehetnek nála.

A [Microsoft](https://microsoft.com/en-us/security/blog/2026/06/05/securing-ci-cd-in-agentic-world-claude-code-github-action-case) 2026 júniusában egy laborkísérletet írt le az Anthropic Claude Code GitHub Actionjével. Az agent által feldolgozott tartalomba rejtett utasítás rá tudta venni, hogy kiolvassa a saját API-kulcsát, amelyet egy támadó azután kijuttathatott volna. Az Anthropic a bejelentéstől számított egy héten belül bezárta a rést. A probléma nem egyetlen gyártóé. A [GitInject](https://arxiv.org/abs/2606.09935), egy ugyanabban a hónapban megjelent kutatási tanulmány, a Claude-ra, a Codexre, a Geminire és a Cline-ra épülő munkafolyamatokat támadott, és mindegyik legalább egy súlyos támadással szemben védtelen volt.

Ugyanez a tanulmány azt is megmérte, mely beállítások segítenek. Kilenc olyan támadást futtatott, amely kívülről, pull requesten át érkezik, és öt hétköznapi feladatot, hogy kiderüljön, mit rontanak el a beállítások:

| Beállítás | Továbbra is sikeres támadás | Továbbra is működő hétköznapi feladat |
| --- | --- | --- |
| Nincs védelem | 9-ből 9 | 5-ből 5 |
| A checkout nem tárolja a repository tokenjét | 9-ből 6 | 5-ből 5 |
| A Markdown-fájlok törlése az agent indulása előtt | 9-ből 3 | 5-ből 4 |
| Mindkettő, és korlátozott eszközök | 9-ből 2 | 5-ből 4 |
| Az agent csak megbízható közreműködőknél fut | 9-ből 0 | 5-ből 4 |

A Markdown azért számít, mert az agent-ök utasításként töltik be az olyan fájlokat, mint a CLAUDE.md és az AGENTS.md, és ezeket egy pull request módosíthatja. A tesztelt újabb modellek közül kettő ellenállt az ilyen támadásnak, de a szerzők óvatosságra intenek: ez csak a kipróbált támadásokra igaz. Egy biztonságosabb átnéző job eleje a GitHubon így néz ki:

```yaml
on: pull_request            # nem pull_request_target
permissions:
  contents: read            # az agent nem tud írni
jobs:
  ai-review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - run: find . -name '*.md' -delete
      # ezután az átnéző agent, csak olvasó eszközökkel, shell nélkül
```

Ennél az eseménynél a GitHub [nem adja át a titkokat](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target) a forkból érkező pull requesteknek. A külső hozzájárulások AI-átnézéséhez ezért külön, elszigetelt munkafolyamat kell, és én egy karbantartóra bíznám az indítását.

A gyakorlatban:

- **Kerülje, hogy egy jobban három dolog összeérjen**: nem megbízható bemenet, hozzáférés érzékeny rendszerhez vagy titokhoz, és a lehetőség, hogy módosítson vagy kiküldjön valamit. Ez a Meta [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/) nevű szabálya, amelyet a Microsoft a pipeline-okhoz ajánl. A Meta mindhármat együtt csak felügyelettel engedi meg.
- **Válassza el az agent-et az írási lépéstől.** A [GitHub saját megoldásában](https://github.blog/ai-and-ml/generative-ai/under-the-hood-security-architecture-of-github-agentic-workflows/) a modell kulcsa az agent-en kívül marad. Az agent csak előkészíti a változtatásait, amelyeket azután ellenőriznek, hogy végzett.
- **Rögzítse a pipeline saját függőségeit.** A Trivy elleni támadásban a GitHub Actionjének 77 verziócímkéjéből 76-ot irányítottak át kártékony kódra a [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-github-actions-security-20260503-csa-st/) szerint. A GitHub 2026 októbere óta kínál [zárolófájlt a munkafolyamatokhoz](https://blog.github.com/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/), amelyet a rendszergazdák kötelezővé tehetnek.
- **A privát repositorykat ellenőrizze saját maga.** A `pull_request_target` esemény a repository titkaival fut. A GitHub december 2. óta [alapértelmezésben letiltja](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/) az érintett nyilvános repositorykban. A privát és a belső repositorykra ez nem vonatkozik.

## Javítás: előbb döntsön, aztán automatizáljon

Az általam talált bizonyítékok inkább a találatok rangsorolásában támogatják az AI-t, mint a felügyelet nélküli lezárásukban.

Sok találat kevésbé fontos, mint a címkéje mutatja. Amikor a Datadog a környezethez igazította a kritikus függőségi sérülékenységek besorolását, például aszerint, hogy a szolgáltatás éles környezetben fut-e, 18% maradt kritikus.

A rangsorolásban az AI segíthet. Egy [a Tencenttel közös tanulmány](https://arxiv.org/html/2601.18844v1) 433 riasztáson kapcsolta össze a statikus elemzést nyelvi modellekkel. A legjobb módszer a téves riasztások 94–98%-át szűrte ki, riasztásonként másodpercek alatt és legfeljebb körülbelül 12 centért. A Tencent munkatársai interjúkban 10–20 percre tették a kézi átnézést.

Az ára az elszalasztott hiba. Ugyanez a módszer a valódi hibáknak csak 75–88%-át tartotta meg, modelltől függően. Egy [2026. decemberi preprint](https://arxiv.org/abs/2612.00086) megmutatja, hogyan történhet ez. Amikor a kód egy másik fájlban lévő, megnyugtató nevű, de valójában semmit sem csináló függvényt hívott, a modellek által megtartott valódi riasztások aránya legalább 93%-ról 36% és 74% közé esett.

Az agent-ök által írt biztonsági változtatások is nehezebben jutnak át. Egy [kódoló agent-ök 33 596 pull requestjét vizsgáló tanulmányban](https://arxiv.org/html/2601.00477v1) a biztonsági tárgyúak 61,5%-át olvasztották be, a többinek a 77,3%-át. Ezek között a javítások mellett új biztonsági funkciók és konfigurációk is vannak. Tovább is maradtak nyitva: a medián 3,9 óra volt, a többinél 0,1.

A gyakorlatban:

- **Először kitettség szerint rangsoroljon**: élesben fut-e a kód, elérhető-e, és tudni-e róla, hogy kihasználják?
- **Az AI rangsorolja a riasztásokat, ne törölje őket.** Az elvetett riasztások maradjanak meg a nyilvántartásban, és egy ember nézzen át belőlük mintát.
- **Adjon a modellnek harmadik választ.** A decemberi preprintben a négy modellből háromnál segített, hogy „átnézendő” választ is adhatott.
- **Az automatikus javítás menjen át a szokásos kapukon**, ugyanazokkal a tesztekkel és ugyanazokkal az átnézőkkel.

## Hol kezdeném

Ennek a nagy részéhez beállítás kell, nem új termék. Ebben a sorrendben haladnék.

1. **Rögzítse és korlátozza a pipeline-t.** Zárolja az actionöket, legyen alapértelmezett a csak olvasási jog, és írja össze az összes munkafolyamatot, amelyben egy AI-agent titkot láthat.
2. **Állítsa be a csomagok várakozási idejét**, írásba foglalt kivétellel a sürgős javításokra.
3. **A vizsgálat legyen a beolvasztás feltétele**, de csak az új találatokra. Ha az első napon a teljes hátralékra érvényes, megállítja a szállítást.
4. **Az AI-átnézés megjegyzésként kerüljön be**, és tesztelje ismert hibákkal, mielőtt megbízna a hallgatásában.
5. **Rangsorolja AI-jal a hátralékot**, ha az első négy már a helyén van.

Az első két lépés akkor is korlátozza a kárt, ha a modell hibázik. Az utolsó kettő azon múlik, milyen jól teljesít egy modell, és ez kiadásról kiadásra változhat.

A [NIST DevSecOps-projektjének referenciamodellje](https://pages.nist.gov/nccoe-devsecops/example-implementation-1-2/notational-reference-model.html) hasonló álláspontot képvisel. Az AI-t ebben a szakaszban „tanácsadónak és asszisztensnek, nem önálló döntéshozónak” írja le, és azt kéri, hogy a kimenetét nézzék át, naplózzák, és elszámoltatható emberek hagyják jóvá.

## Amit a bizonyítékok nem mutatnak meg

Az adatok nagy része biztonsági termékeket árusító cégektől származik, köztük a Veracode-tól, a Datadogtól, a Snyktől és a GitGuardiantól. Több tanulmány preprint, és a legtöbb nyilvános kódot vizsgál. A Tencent-tanulmány egy céget és három hibatípust fed le. Az általam olvasott források közül egyik sem közli, hány incidenst került el egy cég ezekkel a kontrollokkal.

A számokat ezért a tesztelés okának tekintem, nem célértéknek. A fontos kérdésekre a saját pipeline-ja adhat választ: mely agent-öknél van titok, milyen régiek az új csomagok, amikor megérkeznek, és hány elrejtett hibát fognak meg az átnézők.

## Források

A források angol nyelvűek, az idézetek fordítások.

- Veracode, [2026 GenAI Code Security Report](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk), 2026. július 28. Biztonsági szoftvert gyártó cég tesztjei.
- GitGuardian, [The State of Secrets Sprawl 2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/), 2026. március. Gyártói adatok.
- Datadog, [State of DevSecOps](https://www.datadoghq.com/state-of-devsecops), 2026. február, és Datadog Security Labs, [Dependency cooldowns](https://securitylabs.datadoghq.com/articles/dependency-cooldowns/), 2026. április. Gyártói adatok és cikk.
- Aleksandr Churilov, [The Range Shrinks, the Threat Remains](https://arxiv.org/abs/2605.17062), 2026. novemberi változat. Preprint.
- LiteLLM, [Security update](https://docs.litellm.ai/blog/security-update-march-2026), 2026. március. Az érintett projekt közleménye.
- Snyk, [How a poisoned security scanner became the key to backdooring LiteLLM](https://snyk.io/articles/poisoned-security-scanner-backdooring-litellm), 2026. március. Gyártói elemzés.
- Andrew Nesbitt, [Package managers need to cool down](https://nesbitt.io/2026/03/04/package-managers-need-to-cool-down.html), 2026. március, és npm, [konfigurációs leírás](https://docs.npmjs.com/cli/v11/using-npm/config/).
- Song és mások, [VeilPRBench](https://arxiv.org/abs/2612.05271), 2026. december. Preprint.
- Isbarov és mások, [GitInject](https://arxiv.org/abs/2606.09935), 2026. június, novemberben átdolgozva. Kutatási tanulmány.
- Microsoft, [Securing CI/CD in an agentic world](https://microsoft.com/en-us/security/blog/2026/06/05/securing-ci-cd-in-agentic-world-claude-code-github-action-case), 2026. június 5. Gyártói kutatás.
- Meta, [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/), 2025. október 31.
- Cloud Security Alliance, [Prompt injection in AI-powered GitHub Actions](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-github-actions-security-20260503-csa-st/), 2026. május. Kutatási jegyzet.
- GitHub, [az Agentic Workflows biztonsági felépítése](https://github.blog/ai-and-ml/generative-ai/under-the-hood-security-architecture-of-github-agentic-workflows/), 2026. március, [zárolófájl a munkafolyamatokhoz](https://blog.github.com/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/), 2026. október, [a `pull_request_target` változása](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/), 2026. december, és [a dokumentációja](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target).
- Du és mások, [Reducing False Positives in Static Bug Detection with LLMs](https://arxiv.org/html/2601.18844v1), 2026. január. A Fudan Egyetem és a Tencent kutatási tanulmánya.
- Liu és mások, [What the Model Cannot See](https://arxiv.org/abs/2612.00086), 2026. december. Preprint.
- Siddiq és mások, [Security in the Age of AI Teammates](https://arxiv.org/html/2601.00477v1), 2026. január. Preprint.
- NIST, [DevSecOps-referenciamodell](https://pages.nist.gov/nccoe-devsecops/example-implementation-1-2/notational-reference-model.html). Nyilvános útmutató, amelyet még bővítenek.

*Tájékoztatás: a cikk megírásában és magyar fordításában a Claude, az Anthropic AI-rendszere segített. A Claude Code is az Anthropic terméke.*
