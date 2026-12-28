---
title: "Old laws, new systems: where enterprise AI meets legal trouble"
focus: [laws, systems, legal]
note: Six surveys and six cases compared, and how companies are dealing with the legal side.
description: A cross-read of six 2026 surveys, six legal cases and the current EU and Colorado rules on enterprise AI, how companies are responding, and where to start.
date: 2026-12-28T15:00:00Z
---

Much of the talk about AI and the law is about new AI rules. I compared six surveys from 2026, six legal cases and the current rules in the EU and Colorado to see what companies are dealing with today. None of the six cases rests on an AI-specific law. They rest on privacy, discrimination, consumer protection, wiretapping and copyright. The AI-specific rules are arriving more slowly, and some of the most important ones were postponed or rewritten this year.

I am an engineer, not a lawyer. This is a comparison of public sources, not legal advice.

## What the surveys report

| Who was asked | What they said |
| --- | --- |
| 303 US in-house lawyers, HR leaders and executives ([Littler](https://littler.com/sites/default/files/2026-04/2026_littler_employer_survey_report.pdf?vphc4vt25y=), March) | 79% are concerned about AI-related litigation in the next 12 months |
| 135 US corporate counsel in four industries ([Norton Rose Fulbright](https://www.nortonrosefulbright.com/en/news/press-releases/2026/06/midyear-litigation-trends-survey-finds-cyber-ai-threats-intensifying-corporate-litigation-exposure), June) | 46% report more exposure to AI disputes at federal level |
| About 200 legal leaders ([Diligent Institute and Wilson Sonsini](https://www.businesswire.com/news/home/20261112031994/en/Nearly-60-of-Legal-Leaders-Say-AI-Adoption-is-Outpacing-Governance-Diligent-Institute-Report-Finds), July to September) | Nearly 60% say governance is struggling to keep pace with adoption |
| 576 in-house legal professionals worldwide ([ACC](https://www.lexpert.ca/news/technology-law/gap-between-ai-adoption-and-effective-governance-widening-acc-report/394638), July) | 41% of legal departments do not audit for unauthorised AI use |
| 697 AI leaders ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-12-14-gartner-survey-finds-only-41-percent-of-organizations-have-a-formal-ai-governance-framework), July and August) | 92% of organisations use AI, 41% have a formal governance framework |
| 130 executives, mostly at US public companies ([The Conference Board](https://www.conference-board.org/press/governing-AI-2026), published in April) | 9% call their company very prepared to comply with AI regulation |

The questions differ, so the percentages can't be ranked against each other. They do point the same way: AI is in use, the legal worry is real, and the controls are still being built. Littler and Norton Rose Fulbright are law firms, and Diligent and Gartner sell governance products or advice, so each has an interest in the subject.

## Six cases, and the law behind each

I chose these because each shows a different problem. They are examples, not a sample of all AI litigation.

| Case | Law it rests on | Where it stands in December 2026 |
| --- | --- | --- |
| Uber, Netherlands | EU data protection (GDPR) | Fine of €824,990,000. Uber has appealed. |
| Mobley v. Workday, US | Age, disability and other discrimination law | Ongoing. No court has decided whether the tools discriminated. |
| Aesthetify, Germany | Unfair competition | Decided in May, final according to the consumer association that sued |
| Moffatt v. Air Canada, Canada | Negligent misrepresentation | Decided in 2024 |
| Thomson Reuters v. Ross, US | Copyright | Appeal decided in September. Ross plans to ask the Supreme Court to review it. |
| Otter.ai, US | Wiretapping and biometric privacy | Ongoing. The main claims survived a motion to dismiss. |

Three of these are about a company that used the system, and three are about the vendor that built it. Buying a tool does not settle who answers for it, and neither does selling one.

### Decisions about people

Uber's software [deactivated drivers' accounts](https://www.edpb.europa.eu/news/dutch-dpa-fines-uber-eur-824-990-000-for-unlawful-automated-decision-making-and-insufficient_en) over suspected fraud or low ratings between 2018 and 2022. The French regulator, which took part in the case, cites a [complete absence of human intervention](https://cnil.fr/en/automated-decisions-uber-fined-nearly-eur-825-million). The case is about fully automated decisions, whether or not anyone would call the software AI. Uber has since stopped the practice.

In the Workday case, job applicants say its screening tools put them at a disadvantage because of age and other protected characteristics. Workday says [more than 15,000 people](https://ailawsuittracker.com/cases/mobley-v-workday-3-23-cv-00770-rfl/) have joined the age claim, and it has asked the court to break up the group. In June the judge rejected the argument that Workday's liability under California law [depends on that of its customers](https://blogs.duanemorris.com/classactiondefense/2026/06/24/california-federal-court-grants-in-part-and-denies-in-part-workdays-motion-to-dismiss-in-mobley-v-workday/).

Hiring will get more attention in Europe too. The EU's data protection authorities have chosen [automated decisions in recruitment](https://www.edpb.europa.eu/news/edpb-adopts-statement-on-review-of-the-republic-of-korea-adequacy-processor-bcr_en) as the theme of their joint enforcement action for 2027.

### What AI says to customers

Aesthetify's website chatbot described its two managing doctors as specialists, a title they did not hold. The higher regional court in Hamm held the [company itself responsible](https://www.verbraucherzentrale.nrw/urteile/zurechnung-von-falschangaben-eines-kichatbots-auf-einer-webseite-123347). It noted that the question was foreseeable, and that the company could stop the false answers once it knew about them.

Two years earlier a Canadian tribunal had reached a similar result. Air Canada denied liability for what its chatbot had told a passenger. The tribunal answered that the airline is ["responsible for all the information on its website"](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do) and ordered it to pay C$812.02. The sum is small, but the reasoning would fit a much larger one.

### Copyright

Ross Intelligence used summaries from Thomson Reuters' Westlaw service to train a competing legal search tool. A US appeals court held that this [was not fair use](https://www.ballardspahr.com/insights/alerts-and-articles/2026/10/third-circuit-addresses-fair-use-in-ai-training-but-leaves-generative-ai-questions-unresolved). The tool was not generative AI, and the court left that question open.

In a widely followed generative AI case, a lower court found that training on books could be fair use but keeping pirated copies was not. Anthropic settled for $1.5 billion, [approved in July](https://techcrunch.com/2026/07/20/anthropics-landmark-1.5b-copyright-settlement-is-approved/). My reading for a company building its own tools is simple: know where the training and reference material came from, and what you are allowed to do with it.

### Confidential conversations

People recorded by Otter's meeting assistant claim that it listened in unlawfully. In August a US judge [let the main claims continue](https://storage.courtlistener.com/recap/gov.uscourts.cand.454675/gov.uscourts.cand.454675.68.0.pdf), because the complaint plausibly says Otter used the conversations for its own purposes, including training its models. That is an allegation, not a finding.

Chats with AI can also end up as evidence. In February a US court held that a defendant's conversations with the publicly available version of Claude were [not protected by legal privilege](https://orrick.com/en/Insights/2026/03/Court-Rules-AI-Conversations-Are-Not-Privileged-What-United-States-v-Heppner-Means-for-You). Other courts have [protected AI-assisted preparation](https://www.akingump.com/en/insights/alerts/federal-courts-issue-diverging-rulings-on-the-use-of-generative-ai-in-the-context-of-privilege-work-product-and-protective-orders) in civil cases, so the question is not settled.

### Who pays when it goes wrong

Standard terms leave a gap. [Anthropic](https://www.anthropic.com/legal/commercial-terms) and [OpenAI](https://cdn.openai.com/osa/openai-services-agreement.pdf) both offer business customers cover against intellectual property claims, outside their general liability cap. For most other claims, that cap is the fees paid over the previous 12 months. A discrimination claim could cost far more. Negotiated contracts may differ.

The cover has conditions as well. For Azure OpenAI, Microsoft requires customers, among other things, to [test for copied content and keep the report](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/customer-copyright-commitment).

Insurance may not fill the gap. Since January 2026, US insurers have had [standard optional wording](https://www.independentagent.com/vu_resource/verisk-to-roll-out-new-general-liability-exclusions-for-generative-ai-exposures/) for excluding generative AI from general liability policies. Regulators have reportedly approved [more than 80% of requests](https://www.pymnts.com/artificial-intelligence-2/2026/big-insurance-backs-away-from-ai-risk-and-startups-rush-in/) by Berkshire Hathaway, Chubb and Travelers to exclude AI-related damage.

## The AI rules, and how they moved

| Date | What applies |
| --- | --- |
| 2 August 2026 | [EU transparency rules](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50). People must be told when they are dealing with an AI system, unless it is obvious. Deepfakes must be disclosed, and so must AI-written text that informs the public on matters of public interest, unless a person reviewed it and someone holds editorial responsibility. |
| 2 December 2026 | [End of the extra time](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force) for generative systems already on the EU market before August. Their providers must now mark output in a machine-readable way. |
| 1 January 2027 | [Colorado's law on automated decisions](https://www.mayerbrown.com/insights/publications/2026/05/colorado-enacts-new-admt-law-replacing-colorado-ai-act), in areas such as jobs, lending and housing. People get notice, an explanation within 30 days of an adverse decision, and a route to human review where commercially reasonable. |
| 2 December 2027 | [EU rules for high-risk systems](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) in sensitive areas. Companies using them will need [trained human oversight and logs](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26) kept for at least six months. |
| 2 August 2028 | The EU's high-risk rules for AI built into products such as lifts or toys. |

The EU moved its high-risk dates this summer. Colorado [repealed its broader 2024 AI Act](https://www.carpedatumlaw.com/2026/05/colorados-ai-reset-two-weeks-a-white-house-callout-and-a-pivot-away-from-the-eu-model/) before it took effect. The attorney general has said his office [will not enforce the new law](https://natlawreview.com/article/colorado-ai-rules-take-effect-january-14-2027-amid-ag-concerns) for its first three months, and a [court order](https://hooglaw.com/ai-compliance/colorado-ai-law-enforcement-stay-final-rules.html) could extend that pause.

Waiting for these rules to settle would be a mistake, in my view. None of the six cases above needed them.

## How companies are tackling it

### Policies first, checks later

In Littler's survey, 68% of employers now have a formal AI policy. A year earlier 38% had a specific one, though the wording may not match exactly. The work of checking is less common: 45% carry out due diligence on AI vendors, 45% have an oversight committee, and 13% have no measures at all.

### Sorting use cases by risk before launch

Unilever is the clearest named example I found, although the account dates from 2023. Each new AI application is [reviewed before development](https://medium.com/mit-initiative-on-the-digital-economy/unilever-takes-ai-ethics-from-policy-to-process-b662501aa4c4) and rated red, yellow or green. Red means it should not be deployed. Yellow means the business owner must acknowledge the risk and own it. A board that includes legal, HR and technology makes the final decisions. Of several hundred cases, only a handful were rated red, and all of those were later changed enough to reach yellow.

### Contracts that name AI

TermScout, which sells contract analysis, says about [42% of new vendor contracts](https://abovethelaw.com/wp-content/uploads/sites/4/2026/04/AI-Clauses-Vendor-Contracts-2026-Olga-Mack-TermScout.pdf) include AI-specific terms, and that 58% of buyers restrict training on their data. It does not give the sample size, so I would treat these as a direction.

Contracts have limits too. Colorado's new law makes a clause void if it [shields a party from its own discrimination](https://leg.colorado.gov/bill_files/116489/download) in these automated decisions, with an exception for developers whose product was used in unintended ways.

### People who carry the responsibility

The rules on both sides of the Atlantic keep coming back to a person who can step in. The Uber case turned on the absence of one. Colorado asks for meaningful human review, and the EU will require overseers with the competence, training and authority to do the job.

I don't read this as a formality. People decide to build and use these systems, and staying in control of them is how we carry the responsibility. We don't always do it well. A reviewer with too many cases, or no power to change the outcome, is there in name only. Time, information and authority are what make the role real.

### Telling the board and the market

The share of S&P 500 companies that list AI as a risk in their disclosures rose [from 12% in 2023 to 83% in 2025](https://www.conference-board.org/press/governing-AI-2026). Internal reporting looks thinner. In the Diligent survey, only 23% said legal regularly briefs the board or senior leadership on AI risks.

## Where I would start

1. **List the systems that matter most.** Start with those that decide about people, speak to customers or handle confidential information. Include AI features inside software you already bought.
2. **Ask which existing law applies to each.** Bring in the colleagues who know privacy, employment, consumer and copyright law, before anyone writes an AI-specific checklist.
3. **Name the person who can change the outcome.** Give them the time, the information and the authority, and record what they decided and why.
4. **Read three clauses in every AI contract.** Can the vendor train on your data? What must you do to keep the copyright cover? How far does the liability cap go?
5. **Ask your insurer in writing** whether AI-related claims are covered, and check again at each renewal.
6. **Keep the evidence.** Test results, logs and decisions are easier to collect as you go than after a complaint.

The legal team can't do this alone, and neither can engineering. If you do one thing this quarter, put both in a room with that first list.

## What this can't show

Most of the surveys and four of the six cases come from North America. The Uber, Workday and Otter cases are still open, and Ross may still reach the Supreme Court. Several rulings are described here through law firm summaries rather than the judgments themselves. Dates and outcomes are as of 28 December 2026.

## Sources

- Surveys: [Littler Annual Employer Survey](https://littler.com/sites/default/files/2026-04/2026_littler_employer_survey_report.pdf?vphc4vt25y=), May 2026; [Norton Rose Fulbright midyear pulse](https://www.nortonrosefulbright.com/en/news/press-releases/2026/06/midyear-litigation-trends-survey-finds-cyber-ai-threats-intensifying-corporate-litigation-exposure), June 2026; [Diligent Institute GC Risk Index](https://www.businesswire.com/news/home/20261112031994/en/Nearly-60-of-Legal-Leaders-Say-AI-Adoption-is-Outpacing-Governance-Diligent-Institute-Report-Finds), November 2026; [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-12-14-gartner-survey-finds-only-41-percent-of-organizations-have-a-formal-ai-governance-framework), December 2026; [The Conference Board](https://www.conference-board.org/press/governing-AI-2026), April 2026. The ACC survey is quoted through [Lexpert](https://www.lexpert.ca/news/technology-law/gap-between-ai-adoption-and-effective-governance-widening-acc-report/394638), October 2026.
- Uber: [European Data Protection Board](https://www.edpb.europa.eu/news/dutch-dpa-fines-uber-eur-824-990-000-for-unlawful-automated-decision-making-and-insufficient_en), October 2026, and [CNIL](https://cnil.fr/en/automated-decisions-uber-fined-nearly-eur-825-million), August 2026.
- Workday: [AI Lawsuit Tracker](https://ailawsuittracker.com/cases/mobley-v-workday-3-23-cv-00770-rfl/), December 2026, and [Duane Morris](https://blogs.duanemorris.com/classactiondefense/2026/06/24/california-federal-court-grants-in-part-and-denies-in-part-workdays-motion-to-dismiss-in-mobley-v-workday/), June 2026.
- Chatbots: [Verbraucherzentrale NRW](https://www.verbraucherzentrale.nrw/urteile/zurechnung-von-falschangaben-eines-kichatbots-auf-einer-webseite-123347) and [RSM Ebner Stolz](https://www.ebnerstolz.de/de/unser-angebot/leistungen/rechtsberatung/ip-recht-und-wettbewerbsrecht/ki-chatbot-haftung-107270.html) on the Hamm ruling of 12 May 2026, both in German, and the [Moffatt v. Air Canada decision](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do), 2024.
- Copyright: [Ballard Spahr](https://www.ballardspahr.com/insights/alerts-and-articles/2026/10/third-circuit-addresses-fair-use-in-ai-training-but-leaves-generative-ai-questions-unresolved), October 2026, [Courthouse News](https://www.courthousenews.com/third-circuit-skips-redo-of-landmark-ai-copyright-case), December 2026, and [TechCrunch](https://techcrunch.com/2026/07/20/anthropics-landmark-1.5b-copyright-settlement-is-approved/), July 2026.
- Privacy and privilege: the [order in the Otter.ai case](https://storage.courtlistener.com/recap/gov.uscourts.cand.454675/gov.uscourts.cand.454675.68.0.pdf), 13 August 2026; [Orrick](https://orrick.com/en/Insights/2026/03/Court-Rules-AI-Conversations-Are-Not-Privileged-What-United-States-v-Heppner-Means-for-You), March 2026; [Akin](https://www.akingump.com/en/insights/alerts/federal-courts-issue-diverging-rulings-on-the-use-of-generative-ai-in-the-context-of-privilege-work-product-and-protective-orders), 2026.
- EU rules: [European Commission overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), [Article 26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26) and [Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) of the AI Act, and [Goodwin](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force), August 2026.
- Colorado: [text of SB 26-189](https://leg.colorado.gov/bill_files/116489/download), [Mayer Brown](https://www.mayerbrown.com/insights/publications/2026/05/colorado-enacts-new-admt-law-replacing-colorado-ai-act), May 2026, and [National Law Review](https://natlawreview.com/article/colorado-ai-rules-take-effect-january-14-2027-amid-ag-concerns), December 2026.
- Contracts and insurance: [Anthropic](https://www.anthropic.com/legal/commercial-terms), [OpenAI](https://cdn.openai.com/osa/openai-services-agreement.pdf) and [Microsoft](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/customer-copyright-commitment) terms, read in December 2026; [TermScout](https://abovethelaw.com/wp-content/uploads/sites/4/2026/04/AI-Clauses-Vendor-Contracts-2026-Olga-Mack-TermScout.pdf), March 2026; [Big I](https://www.independentagent.com/vu_resource/verisk-to-roll-out-new-general-liability-exclusions-for-generative-ai-exposures/) on the insurance wording; [PYMNTS](https://www.pymnts.com/artificial-intelligence-2/2026/big-insurance-backs-away-from-ai-risk-and-startups-rush-in/), May 2026, citing The Information.
- Unilever: [Davenport and Bean](https://medium.com/mit-initiative-on-the-digital-economy/unilever-takes-ai-ethics-from-policy-to-process-b662501aa4c4), December 2023.

*Disclosure: this article was drafted with the help of Claude, an AI system made by Anthropic. Anthropic's terms and two cases that involve the company or its product are among the sources.*
