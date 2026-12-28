---
title: AI wrote the code. Who answers for it?
focus: [answers, code]
note: Ownership, copying, vendor cover and liability for code written with generative AI.
description: A cross-read of court decisions, vendor terms and new EU rules on code written with generative AI, covering who owns it, what the vendors cover, who is liable, and where to start.
date: 2026-12-28T16:00:00Z
---

In a [JetBrains survey](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/) from mid-2026, developers estimated that agents had written about 47% of their work code in the previous month. The law has not settled what that code is. This article reads court decisions, vendor terms and new EU rules side by side, for software written with generative AI only. The wider picture is in [Old laws, new systems](/articles/old-laws-new-systems).

I take three things from the sources.

1. **Ownership is uncertain.** In the US and the EU, code that nobody shaped beyond a prompt will probably not be protected by copyright.
2. **Copying is still an open question.** The best-known lawsuit over GitHub Copilot lost its main claim in September, but the court did not say whether Copilot's output can infringe copyright.
3. **Responsibility stays with the company that ships.** Vendors offer some cover, with conditions that differ and, at Microsoft, changed this year.

I am an engineer, not a lawyer. This is a comparison of public sources, not legal advice.

## The questions at a glance

| Question | Where it stands in December 2026 | First step |
| --- | --- | --- |
| Do we own it? | Human authorship is required in the US and expected in the EU. How much is undecided. | Record what people designed, chose and changed |
| Did it copy someone? | Rare in the tests I found, but not zero. The Copilot ruling left the question open. | Switch on matching against public code |
| Can AI rewrite a licence away? | I found no court decision | Treat the original licence as still in force |
| Does the vendor cover us? | Yes on many business plans, with exclusions | Ask about modified code, in writing |
| Is our code still secret? | Depends on the account and its terms | Business accounts only |
| Who pays if it fails? | In the EU, the maker of the product, under rules that took effect on 9 December | A named person who approves the release |

## Do we own what the agent wrote?

In the US, copyright needs a human author. A federal appeals court confirmed this in *Thaler v. Perlmutter*, and in March 2026 the Supreme Court [declined to review it](https://www.bakerdonelson.com/supreme-court-denies-certiorari-in-thaler-v-perlmutter-ai-cannot-be-an-author-under-the-copyright-act). That case was about a picture for which a machine was named as the only author, so it did not decide [how much human work is enough](https://copyrightlately.com/thaler-is-dead-ai-copyright-questions/).

The [US Copyright Office](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf) says that, with today's technology, prompts alone do not give a person enough control. What people arrange or modify creatively can be protected, case by case. A [European Parliament briefing](https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/796995/EPRS_BRI(2026)796995_EN.pdf) from October reads EU law in a similar way.

The UK is an exception for now. Its law names an author for computer-generated works, but the government [proposed in March](https://www.hsfkramer.com/notes/ip/2026-03/uk-government-report-on-copyright-and-ai-concludes-more-evidence-is-needed-although-s9-3-cdpa-could-go) to remove that rule unless evidence shows its value.

Vendor contracts do not close the gap. [Anthropic](https://www.anthropic.com/legal/commercial-terms) and [OpenAI](https://cdn.openai.com/osa/openai-services-agreement.pdf) both assign their rights in the output to the customer, "if any". A vendor cannot hand over a right that does not exist.

How much this matters depends on the software. For an internal tool, I think it matters little. For a product that is sold or licensed, or a company that may be bought, I would expect someone to ask what is protected. The useful answer is a record: design decisions, rejected versions, and the parts people wrote or reworked.

## Did it copy someone else's code?

The measured rates are low. GitHub says that [less than 1%](https://copilot.github.trust.page/faq) of Copilot's output may match its training code, based on its own research. In [LiCoEval](https://www.arxiv.org/pdf/2408.02487), an academic test of 14 models last revised in early 2025, the top models produced strikingly similar code in 0.88% to 2.01% of cases. The harder problem was attribution: most models gave no correct information about copyleft licences. These are the licences, such as the GPL, that can require derived code to stay open.

The best-known court case is *Doe v. GitHub*, brought by programmers against GitHub, Microsoft and OpenAI. On 16 September the [Ninth Circuit](https://cdn.ca9.uscourts.gov/datastore/opinions/2026/09/16/24-7700.pdf) rejected the claim that Copilot unlawfully strips author and licence details from code. A tool that writes new code has not removed anything from an existing copy, the court reasoned.

That helps the vendors, but it leaves two questions open:

- **Infringement.** The court expressed "no view" on whether similar output could be copyright infringement.
- **Licence terms.** Two contract claims are still pending. The case is [back in the lower court](https://chatgptiseatingtheworld.com/2026/12/02/doe-1-v-github-is-back-in-district-court-parties-dispute-over-contract-claim/), where the parties dispute whether there is a valid contract claim at all.

Europe may take a different path. In November 2025 a [Munich court](https://ailawsuittracker.com/cases/gema-v-openai/) held that song lyrics memorised by OpenAI's models count as copies that the exception for data mining does not cover. It held OpenAI, not its users, responsible for the output. The case is about lyrics, not code, and OpenAI has appealed.

Licence conflicts are common in any case, and one large set of audits shows them growing. [Black Duck](https://assets.blackduck.com/image/upload/rep-ossra.pdf) found them in 68% of the 947 codebases it audited, up from 56% in its previous report. It names the growing number of components as the main driver, and AI assistants as a further source. In its separate survey, 76% of respondents said their organisations check AI-generated code for security risks, but only 54% check it for intellectual property and licence risks. Black Duck sells such checks.

## Can AI rewrite a licence away?

In March 2026 the Python library chardet became the test case. Its maintainer used Claude to rewrite it and [changed the licence](https://www.theregister.com/software/2026/03/06/chardet-dispute-shows-how-ai-will-kill-software-licensing/4118822) from the LGPL, which carries sharing duties, to the permissive MIT licence. He reported less than 1.3% similarity to any earlier version. A person posting as the original author objected that a rewrite by people who knew the old code is not independent. I found no court decision on it.

A [November preprint](https://arxiv.org/abs/2611.07887) shows why a similarity score is weak evidence. Researchers had AI models rewrite six copyleft Python projects. In the main repeated test, 42 of 54 ground-up rewrites scored below 25% similarity. When the same setup ran three times, the results landed on both sides of that line in 7 of 18 cases. The authors argue that a claim of independence should rest on records of how the code was made.

For a company, I would keep the rule simple: when an agent has seen the original, its rewrite keeps the original licence until a lawyer says otherwise.

## What does the vendor cover?

Several vendors promise to defend business customers against intellectual property claims. I read the exclusions first, because code is rarely shipped exactly as it was generated.

| Vendor | Covered | Not covered, among other things |
| --- | --- | --- |
| [Anthropic](https://www.anthropic.com/legal/commercial-terms), commercial terms | Paid use and the output | Claims to the extent they arise from the customer's changes, from combination with other technology, or from a patent used in the output |
| [OpenAI](https://openai.com/policies/service-terms/), API and Enterprise | Use and distribution of the output | Output that was modified or combined with products from elsewhere, or where citation or safety features were ignored or switched off |
| [Microsoft](https://www.microsoft.com/licensing/terms/en-US/product/ForOnlineServices/all), including GitHub Copilot on business plans | Use and distribution of the output | Filters switched off, or output changed or used in a way the customer should know is likely to infringe |
| [Cursor](https://cursor.com/terms/msa), business agreement | The service and its suggestions | Changes by others where the claim relates to the change, or safety systems switched off |

The plan matters too. OpenAI names its API customers and its Enterprise, Edu and Healthcare plans in the clauses on output. I did not find ChatGPT Business there. GitHub's FAQ promises cover to Copilot Business and Enterprise customers.

The conditions also move. Since 3 April 2026, Microsoft [no longer requires](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/customer-copyright-commitment) Copilot's filter for matching public code as a condition of its cover. The version of [GitHub's own FAQ](https://copilot.github.trust.page/faq) that I read still asks for the filter, or for following the licences it cites, and speaks of "unmodified outputs". When two pages from one group differ, I would ask for the answer in writing.

I would keep the filter on either way, because cover only helps after a claim has arrived.

## Is our code still a secret?

In January 2026 a US court dismissed a trade secret claim by a user who had developed her ideas in a public AI tool. She had [shared them voluntarily](https://www.dlapiper.com/en/insights/publications/2026/10/trinidad-v-openai-trade-secret-protection) with a company that owed her no confidentiality. She represented herself, the ruling does not bind other courts, and it did not address business accounts with confidentiality terms. I still read it as a warning about personal accounts.

The account type decides what happens to the code. Since 24 April, GitHub uses interaction data from [Copilot Free, Pro and Pro+](https://blog.github.com/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/) to train its models unless the user opts out. Business and Enterprise are excluded. [Claude Code](https://code.claude.com/docs/en/data-usage) draws a similar line: data from personal plans is used for training when that setting is on, while data from commercial plans is not, unless the customer chooses to take part.

## Who answers when the code fails?

Two EU rules make this concrete for companies that sell software or connected products. Both put the main duty on the manufacturer. As I read them, it makes no difference whether a person or an agent wrote the code.

- **Product liability.** The new [directive](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32024L2853) covers products placed on the market from 9 December 2026, and it treats software as a product. A person who is harmed can claim without proving fault, and a contract cannot take that right away. Damage to property used only for professional purposes is excluded. Some countries, France and Spain among them, [had not yet passed](https://theeuropeanpost.eu/european-affairs/product-liability-directive-puts-software-makers-on-notice-this-week/) their national laws by late November. Hungary finished ahead of the deadline.
- **Security reporting.** Under the [Cyber Resilience Act](https://www.arthurcox.com/knowledge/countdown-to-compliance-the-cyber-resilience-act-reporting-deadline-has-arrived/), manufacturers of products with digital elements must send an early warning within 24 hours of learning that a vulnerability is being actively exploited. This has applied since 11 September 2026, and the act applies in full from 11 December 2027.

The tool vendors do not take over the checking. Cursor's terms, for example, say the customer is "responsible for evaluating all risks" of using a suggestion.

## What already helps

The picture is not only one of open questions. Three practices stand out.

- **A person signs.** The [Linux kernel](https://github.com/torvalds/linux/blob/master/Documentation/process/coding-assistants.rst) accepts AI-assisted code. An agent may not sign it off. A human must review it, check the licence and take "full responsibility for the contribution". [Red Hat](https://www.redhat.com/en/blog/ai-assisted-development-and-open-source-navigating-legal-issues) reads the sign-off in the same spirit: its real point is responsibility.
- **Matches are flagged.** Copilot can block suggestions that match public code, or show the source and any licence information it has. According to the same GitHub FAQ, the blocking filter does not apply to its coding agent, so I would scan agent output separately.
- **Licences lead to action.** A [November preprint](https://arxiv.org/abs/2611.23299) found that coding agents often miss licence duties. They did better when the licence information led to a concrete step, such as replacing a dependency or holding back a release.

I like the kernel's rule best, because it does not pretend that the tool can be responsible. We decide to build and ship the software, and staying in control of it is how we carry that responsibility. We do this imperfectly. Few people read the thousandth generated line as carefully as the first, so the person who signs needs smaller changes, good tooling and the right to say no.

## Where I would start

1. **Move everyone to business accounts.** Block personal ones for company code. The account affects both what happens to the code and whether the vendor covers it.
2. **Read the cover for modified code.** Ask each vendor in writing whether edited and combined code is covered, and which settings are required.
3. **Scan what agents write.** Check snippets as well as declared dependencies, and let a licence conflict stop the build.
4. **Keep a light record.** Note which tool was used, what people decided and who approved it. Commit messages and pull requests can hold most of this.
5. **Mark the code that matters most.** For the parts that set the product apart, let people do more of the design and the writing, and keep the proof.
6. **Check before contributing.** Open source projects differ. [Gentoo](https://wiki.gentoo.org/wiki/Project:Council/AI_policy), for example, does not accept contributions made with AI tools.

Most of this is ordinary engineering discipline, applied earlier. If you do one thing this month, sit down with a lawyer and look at one real pull request together.

## What this comparison can't show

Most of the case law here is American, and several cases are open. I found no public case against a company for using code that an AI assistant wrote for it, but that is the result of a search, not proof that none exists. The two November papers are preprints, and I read only the summary of the second. Some rulings are described through law firm summaries. Negotiated contracts may differ from the public terms. Everything is as of 28 December 2026.

## Sources

- Usage: [JetBrains](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/), August 2026, self-reported.
- Ownership: [Baker Donelson](https://www.bakerdonelson.com/supreme-court-denies-certiorari-in-thaler-v-perlmutter-ai-cannot-be-an-author-under-the-copyright-act) and [Copyright Lately](https://copyrightlately.com/thaler-is-dead-ai-copyright-questions/) on Thaler; [US Copyright Office, Part 2 report](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf), January 2025; [European Parliamentary Research Service](https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/796995/EPRS_BRI(2026)796995_EN.pdf), October 2026; [Herbert Smith Freehills Kramer](https://www.hsfkramer.com/notes/ip/2026-03/uk-government-report-on-copyright-and-ai-concludes-more-evidence-is-needed-although-s9-3-cdpa-could-go), March 2026.
- Copying: [Doe v. GitHub opinion](https://cdn.ca9.uscourts.gov/datastore/opinions/2026/09/16/24-7700.pdf), September 2026; [ChatGPT Is Eating the World](https://chatgptiseatingtheworld.com/2026/12/02/doe-1-v-github-is-back-in-district-court-parties-dispute-over-contract-claim/), December 2026; [AI Lawsuit Tracker on GEMA v. OpenAI](https://ailawsuittracker.com/cases/gema-v-openai/); [LiCoEval](https://www.arxiv.org/pdf/2408.02487), 2025; [Black Duck OSSRA report](https://assets.blackduck.com/image/upload/rep-ossra.pdf), 2026, by a vendor of code scanning.
- Rewriting: [The Register on chardet](https://www.theregister.com/software/2026/03/06/chardet-dispute-shows-how-ai-will-kill-software-licensing/4118822), March 2026; [Moumoula and colleagues](https://arxiv.org/abs/2611.07887), November 2026.
- Vendor terms, read in December 2026, some through copies saved since October: [Anthropic](https://www.anthropic.com/legal/commercial-terms), OpenAI [agreement](https://cdn.openai.com/osa/openai-services-agreement.pdf) and [service terms](https://openai.com/policies/service-terms/), Microsoft [product terms](https://www.microsoft.com/licensing/terms/en-US/product/ForOnlineServices/all) and [required mitigations](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/customer-copyright-commitment), [GitHub Copilot FAQ](https://copilot.github.trust.page/faq), [Cursor](https://cursor.com/terms/msa).
- Confidentiality: [DLA Piper on Trinidad v. OpenAI](https://www.dlapiper.com/en/insights/publications/2026/10/trinidad-v-openai-trade-secret-protection), October 2026; [GitHub](https://blog.github.com/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/), March 2026; [Claude Code documentation](https://code.claude.com/docs/en/data-usage).
- EU rules: [Directive (EU) 2024/2853](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32024L2853); [The European Post](https://theeuropeanpost.eu/european-affairs/product-liability-directive-puts-software-makers-on-notice-this-week/), December 2026; [Arthur Cox on the Cyber Resilience Act](https://www.arthurcox.com/knowledge/countdown-to-compliance-the-cyber-resilience-act-reporting-deadline-has-arrived/).
- Practice: [Linux kernel documentation](https://github.com/torvalds/linux/blob/master/Documentation/process/coding-assistants.rst); [Red Hat](https://www.redhat.com/en/blog/ai-assisted-development-and-open-source-navigating-legal-issues), October 2025; [Narayanan and Vishwakarma](https://arxiv.org/abs/2611.23299), November 2026; [Gentoo AI policy](https://wiki.gentoo.org/wiki/Project:Council/AI_policy).

*Disclosure: this article was drafted with the help of Claude, an AI system made by Anthropic, which also makes Claude Code. Anthropic's terms are among the sources, and Claude was the tool used in the chardet rewrite.*
