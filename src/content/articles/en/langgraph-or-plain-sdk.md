---
title: LangGraph or a plain SDK? What teams learned
focus: [LangGraph, SDK]
note: When a graph framework pays off, and when a provider SDK is enough.
description: 'Public studies, vendor guidance and engineering accounts compared on one question: when LangGraph earns its place, and when plain code on a provider SDK is the better choice.'
date: 2026-12-28
---

For an agent that finishes its task in one sitting, plain code on a provider SDK is enough. Most public evidence points that way. A graph framework such as LangGraph earns its place when the work must pause, wait for a person and resume after a restart.

That line is less controversial than the debate suggests. Anthropic, OpenAI and LangChain argued about frameworks in public through 2024 and 2025. Read side by side, with the studies and engineering accounts that followed, they agree on most of it.

## Two questions hiding in one

"Plain SDK" covers two different things, and "framework" is not the opposite of either. The options differ in who writes the agent loop and where the state lives. The loop is the cycle in which the model picks a tool, code runs it, and the result goes back to the model.

| Option | Who writes the loop | Where state lives |
| --- | --- | --- |
| Client SDK: the Anthropic or OpenAI API client | You | Wherever your code puts it |
| Provider agent SDK: [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview), [OpenAI Agents SDK](https://developers.openai.com/docs/guides/agents) | The vendor | Local session files or your own storage |
| Graph runtime: [LangGraph](https://www.langchain.com/blog/langchain-langgraph-1dot0) | You, as nodes and edges | A checkpoint store the runtime writes to as the graph runs |

LangChain draws the same lines. Its [October 2025 taxonomy](https://www.langchain.com/blog/agent-frameworks-runtimes-and-harnesses-oh-my) files LangGraph under runtimes, next to durable execution engines such as Temporal. It treats the Claude Agent SDK as a harness, a layer that ships with prompts and tools included.

So the question splits in two. Do I want to own the loop? And does the work need state that outlives the process?

## What the sources say

Nine sources carry most of the argument. Each has an interest worth keeping in mind, so the last column names it.

| Source | Based on | What it says | Interest |
| --- | --- | --- | --- |
| [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), December 2024 | Work with "dozens of teams" | The most successful implementations used simple, composable patterns, not complex frameworks. Start with the LLM API directly. | Sells a model and its own agent SDK |
| [OpenAI, A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), 2025 | "Numerous customer deployments" | Graphs of nodes and edges "can quickly become cumbersome" as workflows grow dynamic. Prefers code first, and one agent before many. | Sells a model and its own agent SDK |
| [LangChain, How to think about agent frameworks](https://www.langchain.com/blog/how-to-think-about-agent-frameworks), April 2025 | Essay by its CEO, Harrison Chase | The hard part is giving the model the right context at each step. LangGraph's value is orchestration: persistence, human approval, streaming. | Maintains LangGraph and sells the platform around it |
| [UC Berkeley and partners, Measuring Agents in Production](https://arxiv.org/html/2512.04123v3), December 2025 | 20 case-study interviews and a survey of 306 practitioners | 17 of 20 case-study teams build in-house on direct API calls. In the survey, 61% of deployed agents use a framework, on 29 answers. | Academic, small samples |
| [Datadog, State of AI Engineering](https://www.datadoghq.com/state-of-ai-engineering/), April 2026 | Telemetry from its customers | Organisations running an agent framework rose from just over 9% to almost 18% in a year. | Sells observability, customers skew to heavy cloud users |
| [Thoughtworks Technology Radar, LangGraph](https://www.thoughtworks.com/radar/languages-and-frameworks/langgraph), April 2025 to April 2026 | Its consultants' project experience | Moved LangGraph to Adopt in November 2025 and back to Trial in April 2026. | Consultancy that also offers its own agent platform, [Agent/works](https://www.thoughtworks.com/about-us/news/2026/thoughtworks-launches-agent-works) |
| [LinkedIn Engineering](https://news.linkedin.com/2025/linkedin-s-ai-stack--expanding-to-build-tomorrow-s-agents), September 2025 | Its own agent platform | Adopted LangGraph and connected it to its own messaging and memory systems through custom providers. | Describes one platform, gives no metrics |
| [Grid Dynamics](https://temporal.io/blog/prototype-to-prod-ready-agentic-ai-grid-dynamics), September 2025 | One research agent for a manufacturer | LangGraph with Redis state and custom retry code was "incredibly brittle in practice". The team moved to Temporal. | Published on the blog of the vendor it moved to |
| [Temporal, State of Development 2026](https://temporal.io/reports/state-of-developement-2026), August 2026 | Survey of 554 engineers who use agents | Tracking state is the top blocker, named by 35.7%. | Sells a durable execution engine |

Four practitioner posts add detail from single teams: [Octomind](https://octomind.dev/blog/why-we-no-longer-use-langchain-for-building-our-ai-agents) and [Vettio](https://dev.to/tufailkhan457/why-we-replaced-langchain-with-the-raw-anthropic-sdk-in-production-3611) on leaving LangChain, and two developers on [leaving LangGraph](https://dev.to/deadlocker/why-i-stopped-using-langgraph-4jo2) and on [keeping it through three rewrites](https://dev.to/elenarevicheva/three-langgraph-rewrites-what-production-checkpointing-actually-costs-i3f).

## Where they agree

**Start without a framework.** Anthropic suggests developers "start by using LLM APIs directly". OpenAI's recommendation is to "maximize a single agent's capabilities first". Chase writes that a team with no need for persistence, human approval and streaming "may not need" a framework at all. Microsoft's [ISE engineering team](https://devblogs.microsoft.com/ise/earning-agentic-complexity/) goes further and asks for "a simple prompt-based, fixed-path solution" as the benchmark any added complexity has to beat.

**Hidden prompts are the real cost.** Anthropic warns that frameworks can obscure the underlying prompts and responses, which makes them harder to debug. Chase names the same problem from the other side: the hard part is "making sure the LLM has the appropriate context at each step", and agent abstractions get in the way. The practitioner posts describe the symptom. At Vettio, one framework call crossed 14 internal stack frames before the team replaced it with a direct loop.

**Production agents are short and supervised.** In the Berkeley study, 68% of deployed agents ran fewer than 10 steps before a person stepped in, and 47% fewer than 5. Dex Horthy, who spoke with at least 100 SaaS builders for [12-Factor Agents](https://github.com/humanlayer/12-factor-agents), writes that most products billed as AI agents are not very agentic, and that many are "mostly deterministic code, with LLM steps sprinkled in at just the right points". A loop that short rarely needs a graph.

## Where they disagree

**How many teams use a framework.** The numbers look contradictory until the populations are separated. Berkeley's 20 case-study teams mostly build in-house, while 61% of its surveyed deployed agents use a framework, on only 29 answers. Datadog counts organisations, finds frameworks from the dependencies of instrumented services, and reports almost 18%.

My reading is that framework use is growing quickly from a low base, and that the teams studied most closely still mostly own their loop. Two of the Berkeley case-study teams prototyped on CrewAI and rebuilt in plain code for production. The reasons given were flexibility, simplicity and security.

**Graphs or code.** OpenAI argues that declaring every branch as a graph becomes cumbersome. Chase answers that this rests on "false dichotomies", because LangGraph mixes declarative and imperative styles. Thoughtworks changed its mind in public. Five months after moving LangGraph to Adopt, it wrote: "we no longer see it as the default choice for building every agentic system." Its reason is that one global shared state is not always the best design. Simple agents that see only the state they need are easier to test and debug.

**Where durability belongs.** LangGraph 1.0 put durable state at the centre in October 2025: a workflow resumes where it stopped after a server restart. Two adopters placed that job elsewhere. LinkedIn kept the graph, but its own messaging system delivers messages in order and retries them persistently. Grid Dynamics turned its graph nodes into Temporal activities, and names the chance to delete "thousands of lines of custom retry and error handling code" as one of the most satisfying parts of the move. Both treat durable state as infrastructure, so it is worth checking what your platform team already operates before adding another layer.

## What each option gives and costs

Every option moves work somewhere else. Plain code moves it to your team, an agent SDK to one vendor, and a runtime into a dependency you must learn and operate.

| Option | Reported strengths | Reported weaknesses |
| --- | --- | --- |
| Client SDK and plain code | A loop that fits on one screen, with prompts, tokens and errors in full view. Vettio reports integration code down from 812 to 187 lines, from a two-week comparison on one service. Its author also offers consulting on such work. | Retries, persistence and approvals are yours to build. Vettio's published loop shows none of them. Grid Dynamics moved to Temporal to be rid of custom retry and state code. |
| Provider agent SDK | Loop, tools, permissions and sessions come included and maintained by the vendor. | Designed first for its own vendor's models. Claude Agent SDK [session files](https://code.claude.com/docs/en/agent-sdk/sessions) "are local to the machine that created them" unless a session store is added. For OpenAI's SDK, Temporal documents a [separate integration](https://docs.temporal.io/develop/python/integrations/openai-agents-sdk) for surviving worker restarts. |
| LangGraph | Built-in persistence, resume after a restart and pauses for human approval. Explicit control flow. No breaking changes promised until 2.0. | A steeper learning curve, per Thoughtworks. State handling that can fail silently: one developer ran about three weeks of jobs with incomplete context because of a missing state setting. On simple pipelines, another found "the overhead of the framework was exceeding the complexity of the actual problem". |

Two costs apply to any framework. Datadog notes that frameworks "can also introduce costly operational complexity" and advises using telemetry to find imported logic worth replacing with bespoke workflows.

The second is the supply chain. On 24 March 2026, two LiteLLM releases on PyPI carried a credential stealer. [LiteLLM's own report](https://docs.litellm.ai/blog/security-update-march-2026) lists projects that pull the library in indirectly, through agent frameworks, among those exposed. The Berkeley study adds that enterprise security policies sometimes prohibit certain external libraries. Fewer layers mean fewer packages to pin and audit.

## How I would decide

My recommendation follows the two questions from the start: who owns the loop, and whether state must outlive the process.

| If the work | Choose | Because |
| --- | --- | --- |
| Finishes in one request, in a handful of steps | Client SDK and plain code | The loop stays readable and nothing hides the prompt. Most deployed agents in the Berkeley study run fewer than 10 steps. |
| Matches what a vendor's harness was built for, such as coding or file work | That vendor's agent SDK | Tools and permissions come built in. Accept the tie to one vendor knowingly. |
| Waits hours or days for an approval, or must survive a deployment | A runtime: LangGraph, or the workflow engine you already operate | Hand-built retry and state code is where the failure accounts in this comparison begin. |
| Is a prototype | Whatever is fastest, with a rewrite in the budget | Two Berkeley teams prototyped on a framework and rebuilt for production. |

Three habits hold in every row.

1. Build the fixed-path version first, and make every added layer beat it on a measured result.
2. Keep every prompt and model call visible in traces, whichever layer sends it.
3. Keep persisted state small, and pin every dependency.

The framework is rarely what decides the outcome. In [LangChain's latest survey](https://www.langchain.com/state-of-agent-engineering) of 1,106 respondents, 41% say business logic takes the most engineering time before production. A third name security and compliance as their top blocker, up from 16% a year earlier. Only 12% are very confident they would quickly notice a quality regression in production.

So I would choose the least machinery that fits the work, and spend the saved effort on tests and controls.

## Sources

All pages were read on 28 December 2026.

### Vendor guidance

- Anthropic, [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), 19 December 2024, page updated October 2026
- OpenAI, [A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), 2025, no date on the document
- Harrison Chase, LangChain, [How to think about agent frameworks](https://www.langchain.com/blog/how-to-think-about-agent-frameworks), 20 April 2025
- Harrison Chase, LangChain, [Agent frameworks, runtimes, and harnesses](https://www.langchain.com/blog/agent-frameworks-runtimes-and-harnesses-oh-my), 25 October 2025
- LangChain, [LangChain and LangGraph 1.0](https://www.langchain.com/blog/langchain-langgraph-1dot0), 22 October 2025
- Anthropic, Claude Agent SDK [overview](https://code.claude.com/docs/en/agent-sdk/overview) and [sessions](https://code.claude.com/docs/en/agent-sdk/sessions)
- OpenAI, [Agents guide](https://developers.openai.com/docs/guides/agents), and Temporal, [OpenAI Agents SDK integration](https://docs.temporal.io/develop/python/integrations/openai-agents-sdk)

### Studies and data

- Pan et al., UC Berkeley, Intesa Sanpaolo, UIUC, Stanford and IBM Research, [Measuring Agents in Production](https://arxiv.org/html/2512.04123v3), version 3, February 2026
- Datadog, [State of AI Engineering](https://www.datadoghq.com/state-of-ai-engineering/), 21 April 2026
- Thoughtworks, [Technology Radar: LangGraph](https://www.thoughtworks.com/radar/languages-and-frameworks/langgraph), entries of April 2025, November 2025 and April 2026
- Temporal, [The State of Development Report 2026](https://temporal.io/reports/state-of-developement-2026), 25 August 2026
- LangChain, [2027 State of Agent Engineering](https://www.langchain.com/state-of-agent-engineering), surveyed 3 November to 7 December 2026

### Engineering accounts

- LinkedIn, [The LinkedIn Generative AI Application Tech Stack: Extending to Build AI Agents](https://news.linkedin.com/2025/linkedin-s-ai-stack--expanding-to-build-tomorrow-s-agents), 10 September 2025
- Mezhensky, Larko and Steinberg, Grid Dynamics, [From prototype to production-ready agentic AI solution](https://temporal.io/blog/prototype-to-prod-ready-agentic-ai-grid-dynamics), 29 September 2025
- Michael Lanzetta, Microsoft ISE, [Earning agentic complexity](https://devblogs.microsoft.com/ise/earning-agentic-complexity/), 9 September 2024
- Dex Horthy, HumanLayer, [12-Factor Agents](https://github.com/humanlayer/12-factor-agents), 2025
- Fabian Both, Octomind, [Why we no longer use LangChain for building our AI agents](https://octomind.dev/blog/why-we-no-longer-use-langchain-for-building-our-ai-agents), 2024
- Tufail Khan, Vettio, [Why we replaced LangChain with the raw Anthropic SDK in production](https://dev.to/tufailkhan457/why-we-replaced-langchain-with-the-raw-anthropic-sdk-in-production-3611), April 2026
- DeadLocker, [Why I stopped using LangGraph](https://dev.to/deadlocker/why-i-stopped-using-langgraph-4jo2), April 2026
- Elena Revicheva, [Three LangGraph rewrites: what production checkpointing actually costs](https://dev.to/elenarevicheva/three-langgraph-rewrites-what-production-checkpointing-actually-costs-i3f), undated
- LiteLLM, [Security update: suspected supply chain incident](https://docs.litellm.ai/blog/security-update-march-2026), March 2026

*Disclosure: this article was drafted with the help of Claude, an AI system made by Anthropic, which also makes the Claude Agent SDK and published one of the guides compared above.*
