---
title: Finding the cause of an incident
industry: Payments company
description: When card payments slow down at night, AI lists the likely causes with the evidence for each. The engineer on call decides.
order: 1
date: 2026-12-29
ledger:
  baseline: { value: 84 minutes, text: from the first alert to normal service }
  owner: { value: The engineer on call, text: checks the evidence and chooses the fix }
  measure: { value: 73 minutes, text: 'after six months, over 110 incidents' }
steps:
  - { who: rule, what: 'Collect recent releases, configuration changes, logs and measurements for the affected service and everything it depends on', by: 'Written by the engineers who know each service' }
  - { who: rule, what: Drop the changes that could not have reached the affected service, by: 'Uses a map of services and owners' }
  - { who: ai, what: 'Rank up to three likely causes, with the evidence for each and a way to check it', by: 'Can read production data, and cannot change anything' }
  - { who: ai, what: 'Say “no confident answer” when the evidence is weak', by: 'The team sets the threshold' }
  - { who: person, what: 'Check the evidence, choose the fix and carry it out', by: The engineer on call }
  - { who: person, what: 'Record the confirmed cause, which becomes a new test for the assistant', by: 'The team, in the incident review' }
figures:
  - kind: windows
    title: One window is one incident
    buildings:
      - label: 110 incidents in six months
        columns: 10
        groups:
          - { look: ai, count: 47, text: the confirmed cause was among the suggestions }
          - { look: soft, count: 27, text: 'suggestions made, the cause was not among them' }
          - { look: empty, count: 36, text: no confident answer }
  - kind: bars
    title: Median time from alert to normal service
    rows:
      - { look: person, value: 84, label: Before, text: 84 minutes }
      - { look: ai, value: 73, label: After, text: 73 minutes }
results:
  - [Serious incidents, '120', '110']
  - [Incidents where the assistant offered an answer, none, 74 of 110]
  - [Confirmed cause was among its suggestions, none, 47 of those 74]
  - [Median time from alert to normal service, 84 minutes, 73 minutes]
published:
  - { value: 42%, text: 'of past investigations at Meta had the real cause among the top five suggestions', source: Meta, url: 'https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/' }
  - { value: 10%, text: 'less time to mitigate an incident at Google, on average, from a suggestion alone', source: Google, url: 'https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/' }
  - { value: 11%, text: 'of 335 failures solved by the best model in a 2025 research benchmark', source: OpenRCA, url: 'https://iclr.cc/virtual/2025/poster/32093' }
---

## The situation

A European payments company runs 140 services, looked after by 25 engineering teams. When card payments slow down at two in the morning, the engineer on call opens six different tools to work out what changed. The fix is often quick. Finding out what to fix is not.

The company measured this before building anything. Over six months it had 120 serious incidents. The median time from the first alert to customers being served normally again was 84 minutes, and 50 of those went on finding the cause.

## Who does what

An assistant starts working when the alert fires, so its findings are ready when the engineer opens the incident. It can read production data but cannot change anything.

{{steps}}

## What went wrong first

The first test looked excellent. The team replayed 40 past incidents and the assistant found the cause in 29. But each replay contained only the logs that had turned out to matter. With the full noise of a normal night put back in, it found 19.

In the third week of live use, a confident and wrong suggestion cost an engineer 25 minutes. The team then changed the screen to show the evidence before the conclusion, and raised the threshold for giving an answer at all.

## The result

{{figures}}

The confirmed cause was among the suggestions in 43% of all incidents, and the median recovery time fell by 13%. The company does not claim that AI caused all of the improvement, because the comparison is before and after, without a control group. It does not credit the assistant with the lower number of incidents either.

{{results}}

## The real cases behind it

{{published}}

- **Meta** tested a similar design on past investigations in its main web codebase. The real cause was [among the top five suggestions 42% of the time](https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/), using only what was known when the investigation began. Meta warns that wrong suggestions can mislead engineers, and holds back answers with low confidence.
- **Google** gives its on-call engineers one likely cause and steps to verify it. In an A/B test, that information alone [cut the average time to mitigate an incident by 10%](https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/). Google does not publish the sample size.
- **Microsoft** has engineers write the rules that collect the evidence. That part of its system had been [used by more than 30 teams for over four years](https://arxiv.org/pdf/2305.15778) when the paper came out in 2023. The AI part, which predicts the type of cause, had reached one service.
- **Datadog**, which sells an incident assistant, found that [test cases without realistic noise made its results look better than they were](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/). Its pass rate fell by about 11% when it corrected them.

The range of published claims is wide. In a 2025 research benchmark, the best model of the time [solved 11% of 335 failures](https://iclr.cc/virtual/2025/poster/32093). A vendor, Traversal, reports [82% accuracy at an unnamed financial company](https://www.traversal.com/blog/ai-sre-root-cause-analysis-accuracy), measured by itself on the applications included in the project.

## From my own work

I have worked with engineering teams that adopted a similar AI-native approach, to take some of the mental load of production support off the engineers. It made the work more efficient, and the benefits held up over many months. We also learned how to improve it further, by giving the agents doing the work better instructions.

## Sources

- Meta, [Leveraging AI for efficient incident response](https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/), June 2024. The company's report on its own internal tool.
- Google, [AI engineering for reliable operations](https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/), undated. The company's report on its own internal tools.
- Microsoft, [Automatic root cause analysis via large language models for cloud incidents](https://arxiv.org/pdf/2305.15778), 2023. Research paper on Microsoft's own incidents.
- Datadog, [evaluation platform for its incident agent](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/). The vendor's report on its own product.
- [OpenRCA](https://iclr.cc/virtual/2025/poster/32093), ICLR 2025. Research benchmark, with models of that time.
- Traversal, [How accurate are AI SRE agents at root cause analysis?](https://www.traversal.com/blog/ai-sre-root-cause-analysis-accuracy), undated. The vendor's report on its own product.

*Disclosure: this case study was drafted with the help of Claude, an AI system made by Anthropic.*
