---
title: Four coding agents, one year of real use
focus: [agents, coding]
note: "Claude Code, Copilot, Codex and Cursor: who uses what, and what the data shows."
description: A cross-read of the public surveys, studies and security reports of 2026 on Claude Code, GitHub Copilot, Codex and Cursor, plus the newcomers, and what to decide on.
date: 2026-12-28
---

Choosing a coding agent looks like a product comparison between Claude Code, GitHub Copilot, OpenAI Codex and Cursor. This article reads the public evidence of 2026 side by side: six surveys, two attempts to measure productivity, one study of 7,156 pull requests and two security reviews.

The evidence supports three statements.

1. **The ranking is unstable.** In JetBrains' data, Claude Code went from 18% of developers in January to about 39% by mid-year and passed Copilot. Other surveys give other shares, and some a different order, depending on whom they asked.
2. **Nobody has measured the gain cleanly.** METR, which ran a controlled trial, calls its own 2026 data unreliable, and the return figure published by DORA comes from a model.
3. **The weaknesses are shared.** Prompt injection, review load and cost per engineer apply to all four agents.

My conclusion is that the choice of agent matters less than the tasks it is given, and the review and controls around it.

## Who uses what

Five surveys asked developers which agents they use, and no two agree on the shares.

| Survey | Who answered | When | Claude Code | Copilot | Codex | Cursor |
| --- | --- | --- | --- | --- | --- | --- |
| [JetBrains AI Pulse](https://blog.jetbrains.com/research/2026/04/which-ai-coding-tools-do-developers-actually-use-at-work/) | 10,000+ professional developers, weighted | January 2026 | 18% | 29% | 3% | 18% |
| [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/ai-tooling-2026), smallest companies only | 906 newsletter subscribers in total | January to February 2026 | 75% | 35% | 26% | 42% |
| [Stack Overflow pulse survey](https://stackoverflow.blog/2026/05/27/agents-on-a-leash-agentic-ai-remains-mostly-monitored-at-work) | 1,100 developers and working professionals | Late April 2026 | 26% | 41% | 22% | 22% |
| [JetBrains Developer Ecosystem Survey](https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/) | 15,000+ professional developers, weighted | May to July 2026 | about 39% | 21% | 16% | 12% |
| [Stack Overflow Developer Survey](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/) | 30,000+ respondents | Published October 2026 | 66% | 59% | not reported | not reported |

The surveys agree on direction.

- **Claude Code rose fastest.** JetBrains measured about 3% in spring 2025, 18% in January 2026 and about 39% by mid-year, with 47% in the United States. The Pragmatic Engineer's readers already named it their most used tool in February.
- **Copilot holds the large companies.** Its share was 40% at companies with more than 5,000 employees in the January JetBrains data, against 29% overall. The Pragmatic Engineer found 56% at companies above 10,000 employees and attributes this to "enterprise procurement, not individual preference".
- **Codex climbed late and steeply.** It moved from 3% to 16% between the two JetBrains waves.
- **Cursor lost share** in the JetBrains data, from 18% to 12%.

They disagree on levels. Copilot stands at 21% in the JetBrains survey of mid-2026 and at 59% in the Stack Overflow survey published in October. The reasons are the audience and the question. JetBrains asks about use at work and reweights its sample. The Pragmatic Engineer surveys its own subscribers, who are senior and mostly in Europe and the United States. Stack Overflow's summary does not state the base of its two figures.

Two further cautions apply. JetBrains sells its own coding tools, which about 9% of its respondents use, and its report does not address that position. The shares also overlap: in the mid-year JetBrains data they add up to more than the 90% who use any agent, so many developers use several.

I read these surveys for direction, not for market share. The direction says that the leader changed within one year. It also says that what developers choose freely and what large companies license are different lists.

## The newcomers

Two newer agents appear in the usage data, and both compete on model choice and price.

**OpenCode** is an open source agent that runs in the terminal and connects to more than 75 model providers, including models on the developer's own machine, according to [The New Stack](https://thenewstack.io/claude-code-antigravity-codex-open-source/). JetBrains measured 7% use at work by mid-year. The Pragmatic Engineer calls it the most popular open source coding agent and found 13% at the smallest companies.

Its freedom has a limit set by others. In February 2026 Anthropic clarified that sign-ins from Claude subscriptions may be used only in its own products, and OpenCode removed that support, as [The Register](https://www.theregister.com/2026/02/20/anthropic_clarifies_ban_third_party_claude_access) reported. Claude models in OpenCode now need a pay-per-use API key.

**Google Antigravity** launched in November 2025 and stood at 6% in both JetBrains waves, with 15% in India. Version 2.0 arrived in May 2026 with a desktop app, a command line tool, an SDK and an enterprise layer for Google Cloud customers. [The New Stack's six-month review](https://thenewstack.io/claude-code-vs-cursor-vs-codex-vs-antigravity-2026/) notes tighter quotas since March, setups broken by the removal of the original editor as default, and remaining "preview risk".

None of the sources below measures the results of either tool. Every outcome figure in the next sections concerns the four established agents, or coding agents in general.

## What the agents deliver

No public source in 2026 gives a reliable figure for the productivity gain from coding agents. Four sources come close, and each measures something else.

**The controlled trial.** [METR's 2025 study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) is still quoted against agents: 16 experienced open source developers took 19% longer with AI on 246 real tasks, while believing they were 20% faster. That study used Cursor with the models of early 2025. In its [February 2026 update](https://metr.org/blog/2026-02-24-uplift-update/), METR reports a second round with 57 developers and more than 800 tasks, using agents such as Claude Code and Codex. The estimate is an 18% speedup for returning developers and 4% for new ones, and both confidence intervals include zero.

METR calls this data an unreliable signal. Developers increasingly refused to work without AI, and 30% to 50% said they skipped tasks they did not want to do without it. METR believes the true speedup is higher than in 2025 and is changing its method. The design broke down because too few developers will still work without AI, and that tells more than the figure does.

**The return model.** DORA, Google Cloud's software delivery research group, published "The ROI of AI-assisted Software Development" in spring 2026. As [InfoQ reports](https://www.infoq.com/news/2026/05/dora-roi-ai-assisted-dev-report/), its example of 500 engineers returns 39% in the first year on an investment of 8.4 million dollars. This is a worked model with assumed inputs, not a measurement. Its useful parts are the costs it names: a productivity dip during adoption, a "verification tax" for reviewing generated code, and an assumed rise in failed changes from 5% to 6%.

**The share of code.** In the [JetBrains survey](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/), developers said agents fully generated about 47% of their work code in the previous month, and 22% of developers put it above 80%. JetBrains notes that such self-reports may not be accurate. The figure describes volume, not value.

**The review queue.** [LeadDev's AI Code Review Report](https://leaddev.com/wp-content/uploads/2026/11/FINALL-AI-Code-Review-Report-2026.pdf) surveyed 377 respondents in autumn 2026. 45% name review capacity as their biggest delivery bottleneck since adopting AI, and half report at least 25% more pull requests per developer. On defects that reach production, 19% saw a decrease, 22% an increase and 42% no change. The report was sponsored by CodeRabbit, which sells AI code review.

Taken together, the sources show more code, a longer review queue and no settled effect on quality or speed.

## Where the agents differ

The one study that compares the agents on the same measure finds that the type of task matters more than the agent. [Pinna and colleagues](https://arxiv.org/abs/2602.08915) analysed 7,156 agent-written pull requests in public repositories with at least 100 stars, and counted how many were accepted.

| Agent | Pull requests | Accepted |
| --- | --- | --- |
| OpenAI Codex | 2,002 | 77.9% |
| Cursor | 569 | 74.5% |
| Claude Code | 139 | 71.9% |
| GitHub Copilot | 2,194 | 68.0% |
| Devin | 2,252 | 61.6% |

The authors note that the gap between task types exceeds the typical gap between agents. Documentation changes were accepted 82.1% of the time and new features 66.1%. No agent led everywhere: Claude Code led on documentation and features, Cursor on fixes, and Codex was consistently high across all nine task types.

The authors state three limits. Acceptance is not quality, since merged code can still contain defects. The data covers only eight months. The Claude Code sample, 139 pull requests, is too sparse to be reliable. I would add a fourth: the agents have changed since the data was collected.

The JetBrains data adds a difference in how the tools are used. 42% of Codex users report that agents generate more than 80% of their code, against 32% for Claude Code and 28% for Cursor.

The remaining differences are of form, and for a company they matter more than the acceptance table. Claude Code runs in the terminal on Anthropic's models and asks for approval before risky steps. Cursor is an editor that works with several model vendors. Codex is bundled into ChatGPT plans, including the Business and Enterprise ones. Copilot works inside GitHub, where the issues, reviews and pipelines already are. These descriptions follow [The New Stack's review](https://thenewstack.io/claude-code-vs-cursor-vs-codex-vs-antigravity-2026/) of June 2026.

## The weaknesses they share

The sources name three weaknesses, and none of them belongs to one vendor.

**Prompt injection.** An agent reads issues, web pages and configuration files, and instructions hidden in that content can steer it. The [Cloud Security Alliance's research note](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-coding-assistant-attack-surface-2026040/) of April 2026 lists published vulnerabilities for each of the four: remote code execution in Copilot (CVE-2025-53773) and Cursor (CVE-2025-54135), and command injection in the Codex command line tool (CVE-2025-61260) and Claude Code (CVE-2025-54795). It also cites research that found all ten AI-assisted editors it tested open to prompt injection.

Defences are weak so far. A [review of 78 studies](https://arxiv.org/abs/2601.17548) by Maloyan and Namiot found that adaptive attacks succeed more than 85% of the time against current defences. The Cloud Security Alliance note also cites GitGuardian data in which AI-assisted commits leaked secrets at 3.2%, against a baseline of 1.5%.

**Review load.** Review is where the extra output queues up. In the LeadDev survey, only 26% are very confident that they understand an AI-generated pull request as thoroughly as a human one. 82% still review most or all generated code by hand before merging.

**Cost and limits.** The Pragmatic Engineer's [follow-up report](https://newsletter.pragmaticengineer.com/p/the-impact-of-ai-on-software-engineers-2026) puts company plans for heavy users of Claude Code, Cursor and Codex at 100 to 200 dollars per engineer per month, against about 20 dollars for Copilot. About 30% of its respondents had hit usage limits, most of them on the 20 dollar plans.

Developers respond with caution. In Stack Overflow's April survey, 63% rarely or never let agents run fully on their own, and 60% block agents from making system changes without approval.

## What I would decide on

The evidence does not name a best agent, so I would not start a rollout by choosing one. I would decide five things in this order.

1. **Fit and control before popularity.** Where the agent runs, which models it may call, what it logs and what the existing contracts already cover narrow the list faster than any survey. The leader changed within one year, so the instructions, rules and tests a team writes for one agent should stay usable with another.
2. **Tasks before tools.** Acceptance differs more by task type than by agent. Documentation and fixes are the place to start, and new features deserve closer review.
3. **Review capacity before licences.** The queue moves to review. Review time, pull request size and defects that reach production should be measured before the rollout and again after it. How fast the work feels is not a measure, as the 2025 METR study showed.
4. **The agent as a privileged account.** The Cloud Security Alliance note recommends patching the agents, keeping a list of approved tools and extensions, and requiring human approval for commands outside a safe list. It also recommends moving secrets out of local files and treating agent instruction files as sensitive.
5. **A realistic budget.** Heavy use costs 100 to 200 dollars per engineer per month in the sources above, not 20, and usage limits interrupt work on the cheaper plans.

The evidence has limits. Most of it is self-reported, the pull request data comes from public repositories, and no public source compares business results between the four agents. A company that measures its own review times and defects before and after will know more than any of these surveys can say.

## Sources

All sources are public. Links and figures are as of 28 December 2026.

- [JetBrains, Which AI coding tools do developers actually use at work?](https://blog.jetbrains.com/research/2026/04/which-ai-coding-tools-do-developers-actually-use-at-work/) Survey of January 2026, by a vendor of competing tools.
- [JetBrains, AI coding agent adoption 2026](https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/) and [How much code do developers really let agents write?](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/) Survey of May to July 2026, same vendor.
- [The Pragmatic Engineer, AI tooling for software engineers in 2026](https://newsletter.pragmaticengineer.com/p/ai-tooling-2026) and [The impact of AI on software engineers in 2026](https://newsletter.pragmaticengineer.com/p/the-impact-of-ai-on-software-engineers-2026). Reader survey, the free parts of a paid report.
- [Stack Overflow, Agents on a leash](https://stackoverflow.blog/2026/05/27/agents-on-a-leash-agentic-ai-remains-mostly-monitored-at-work). Pulse survey of April 2026.
- [Stack Overflow, The results of the 2026 Developer Survey](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/). Annual survey, summary article.
- [METR, study of experienced open source developers](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), 2025, and its [update of 24 February 2026](https://metr.org/blog/2026-02-24-uplift-update/). Randomised controlled trial and follow-up.
- [InfoQ on DORA's ROI of AI-assisted Software Development](https://www.infoq.com/news/2026/05/dora-roi-ai-assisted-dev-report/). News report; the report itself sits behind a download form.
- [Pinna, Gong, Williams and Sarro, Comparing AI Coding Agents](https://arxiv.org/abs/2602.08915). Research paper.
- [LeadDev, AI Code Review Report 2026](https://leaddev.com/wp-content/uploads/2026/11/FINALL-AI-Code-Review-Report-2026.pdf). Survey sponsored by a vendor.
- [Cloud Security Alliance, AI Coding Assistants as Attack Surface](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-coding-assistant-attack-surface-2026040/). Research note.
- [Maloyan and Namiot, Prompt Injection Attacks on Agentic Coding Assistants](https://arxiv.org/abs/2601.17548). Review of 78 studies.
- [The New Stack, Claude Code vs. Cursor vs. Codex vs. Antigravity, six months in](https://thenewstack.io/claude-code-vs-cursor-vs-codex-vs-antigravity-2026/) and [its guide to open source alternatives](https://thenewstack.io/claude-code-antigravity-codex-open-source/). Trade press.
- [The Register, Anthropic clarifies its ban on third-party access](https://www.theregister.com/2026/02/20/anthropic_clarifies_ban_third_party_claude_access). Trade press.

*Disclosure: this article was drafted with the help of Claude, an AI system made by Anthropic, which also makes Claude Code.*
