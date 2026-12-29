---
title: Answering leave requests by the rules
industry: Manufacturer
description: AI understands the request and explains the answer. The policy decides, and a person handles every refusal.
order: 3
date: 2026-12-29
ledger:
  baseline: { value: 3 days, text: 'median wait for an answer' }
  owner: { value: A named HR adviser, text: handles every refusal and every exception }
  measure: { value: 4 hours, text: 'for clear cases, after six months' }
steps:
  - { who: ai, what: 'Read the request, in the employee’s language, and ask for anything missing', by: 'Never asked to interpret the policy' }
  - { who: rule, what: 'Look up country, contract and start date', by: 'From the HR system. The AI never guesses these' }
  - { who: rule, what: 'Decide: allowed, not allowed, or needs a person', by: Written and owned by the HR policy team }
  - { who: ai, what: 'Explain the answer in plain language, with a link to the policy paragraph', by: 'Quotes the rule that decided' }
  - { who: rule, what: Enter an approved request in the HR system, by: Only for a clear yes }
  - { who: person, what: 'Handle every refusal and every exception, and anything about health, bereavement or a dispute', by: 'A named HR adviser, who receives a summary of the case' }
  - { who: rule, what: 'Log the facts, the version of the rule and the outcome of every request', by: Open to HR experts at any time }
figures:
  - kind: windows
    title: One window is one request in a hundred
    buildings:
      - label: Who completed the requests
        columns: 10
        groups:
          - { look: ai, count: 58, text: 'clear approvals, completed on fixed rules' }
          - { look: person, count: 42, text: handled by an HR adviser }
  - kind: bars
    title: Median wait for an answer
    rows:
      - { look: person, value: 72, label: Before, text: 3 days }
      - { look: person, value: 36, label: 'After, with an adviser', text: 1.5 days }
      - { look: ai, value: 4, label: 'After, clear cases', text: 4 hours }
results:
  - ['Median wait, clear cases', 3 days, 4 hours]
  - ['Median wait, cases handled by an adviser', 3 days, 1.5 days]
  - [Requests completed without an adviser, none, 58%]
  - ['Requests that did not follow the policy, in an audit of 500', '20', '6']
  - [Refusals decided by a person, all, all]
published:
  - { value: 94%, text: 'of common HR questions at IBM resolved without passing them on', source: IBM, url: 'https://ibm.com/case-studies/ibm-askhr' }
  - { value: '−35', text: 'net promoter score of IBM’s HR in the first year after staff were told to use it', source: Fortune, url: 'https://fortune.com/2024/07/12/ibm-chro-ai-chatbot-rollout-strategy-lessons/' }
  - { value: Under half, text: 'of tasks with written company rules completed by a leading model in a 2024 test', source: τ-bench, url: 'https://arxiv.org/abs/2406.12045v1' }
---

## The situation

A manufacturer employs 9,000 people in the UK, Germany and Hungary. Its HR service team handles 2,600 leave requests a month that go beyond ordinary holiday: parental leave, time to care for a relative, bereavement, long illness. The right answer depends on the country, the contract, the length of service and the local union agreement.

The median wait for an answer was three days. An internal audit of 500 finished requests found 20 that did not follow the policy, mostly because two advisers had read the same paragraph differently.

## Who does what

{{steps}}

The AI is never asked to interpret the policy. When the rules do not cover a case, it goes to a person.

A clear approval does not wait for an expert to confirm it. Every one is logged, though, and an expert can check any of them at any time.

## What went wrong first

Turning the policies into rules took nine weeks, much longer than building the assistant. The company had 14 local versions, and two of them contradicted each other on leave for part-time carers. HR had to settle that first. The team now sees it as the most useful part of the project.

At the pilot site, the assistant replaced the HR phone line. Employees in difficult situations felt they were being sent to a machine, and said so. The phone line came back within a month, and every reply now offers a named person.

## The result

{{figures}}

The 58% is low by design. A higher share would mean sending fewer refusals and sensitive cases to people.

{{results}}

## The real cases behind it

{{published}}

- **IBM** says its HR assistant resolves [94% of common questions](https://ibm.com/case-studies/ibm-askhr) without passing them on, and that human advisers take the complex ones. IBM sells the technology behind it. The start was hard. After staff were told to use it instead of contacting HR, the department's [net promoter score fell to −35](https://fortune.com/2024/07/12/ibm-chro-ai-chatbot-rollout-strategy-lessons/) within the first year. By 2024 IBM reported high satisfaction again, and people still handle misconduct and low performance.
- **Microsoft** advises checking HR content for [outdated or duplicate material](https://www.microsoft.com/insidetrack/blog/deploying-the-employee-self-service-agent-our-blueprint-for-enterprise-scale-success) before an assistant uses it. When it gathered everything about one policy change into a single document, satisfaction with answers on that subject rose from 85% to 98%. Microsoft sells the product and gives no sample size.
- **The University of Iowa** ran a pilot [for its own HR staff only](https://its.uiowa.edu/node/9916), using vetted internal documents and with HR experts reviewing. The work exposed gaps in the documentation, which were then addressed.
- **Research** shows why the rules sit outside the AI. In a 2024 test of assistants that must follow a company's written rules, a leading model of the time completed [fewer than half of the tasks](https://arxiv.org/abs/2406.12045v1). In the retail tasks, it succeeded in all of eight attempts less than a quarter of the time. Newer models have replaced it, so test a current one before relying on the figure. A fixed rule gives the same answer every time.

In the EU, AI used to manage working relationships can count as high-risk, with obligations [from 2 December 2027](https://www.mccannfitzgerald.com/knowledge/technology/employment-spotlight-eu-ai-act-draft-guidelines-on-high-risk-ai-classification). The Commission's draft guidelines of May 2026 give an onboarding chatbot that answers policy questions as an example outside that group. Leave decisions are not mentioned in the summary I read, so a project like this needs its own legal check.

## From my own work

I keep people in the loop because AI systems are inherently non-deterministic: the same input can lead to a different answer. That is a known risk, and a well-controlled process manages its known risks. The best way I have found to handle this one is an expert in the process being automated.

## Sources

- IBM, [Transforming HR support with agentic AI](https://ibm.com/case-studies/ibm-askhr). The company's report on its own product.
- Fortune, [interview with IBM's head of HR](https://fortune.com/2024/07/12/ibm-chro-ai-chatbot-rollout-strategy-lessons/), July 2024.
- Microsoft, [Deploying the Employee Self-Service Agent](https://www.microsoft.com/insidetrack/blog/deploying-the-employee-self-service-agent-our-blueprint-for-enterprise-scale-success), March 2026. The company's report on its own product.
- University of Iowa, [Human Resource Assistant chatbot pilot](https://its.uiowa.edu/node/9916), 2025. It gives no accuracy figure.
- [τ-bench](https://arxiv.org/abs/2406.12045v1), June 2024. Research benchmark by Sierra, which sells AI agents, with models of that time.
- McCann FitzGerald, [summary of the draft EU guidelines](https://www.mccannfitzgerald.com/knowledge/technology/employment-spotlight-eu-ai-act-draft-guidelines-on-high-risk-ai-classification), 2026. A law firm's reading.

*Disclosure: this case study was drafted with the help of Claude, an AI system made by Anthropic.*
