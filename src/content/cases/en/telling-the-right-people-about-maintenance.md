---
title: Telling the right people about maintenance
industry: Airport operator
description: Records decide who is affected by a maintenance job. AI explains what it means for their shift, and picks a good moment to say so.
order: 2
date: 2026-12-29
ledger:
  baseline: { value: 4 of 31 notices, text: a month had anything to do with a colleague’s work }
  owner: { value: The maintenance planner, text: approves anything that touches safety or passengers }
  measure: { value: 6 of 8 notices, text: 'relevant, after six months' }
steps:
  - { who: rule, what: 'Take the asset, time and work from the approved maintenance record', by: 'Without a record there is no notice' }
  - { who: rule, what: Work out which places and which shifts are affected, by: 'Uses the asset map and the roster' }
  - { who: ai, what: 'Write a message for each affected role: what stops, what it means for the shift, what to do instead', by: 'Uses only the record and the approved fallback plan' }
  - { who: rule, what: 'Compare every time, place and asset in the message with the record', by: A difference blocks the message }
  - { who: person, what: Approve anything that touches safety or passenger flow, by: The maintenance planner }
  - { who: ai, what: 'Show the message in the system the colleague is using, when they have just finished a task and are still paying attention', by: 'Urgent and safety notices do not wait' }
  - { who: person, what: 'Press “this isn’t about my work” when a notice misses', by: The colleague who received it }
messages:
  before: { label: 'Before: everyone, by email', text: 'Planned works BHS line 3, VSD firmware upgrade and PM, 14/11 02:00 to 04:30. Queries to Engineering Control.' }
  after: { label: 'After: the check-in supervisor, on screen, just after finishing a task', text: 'Baggage belt 3 will be stopped tonight from 02:00 to 04:30. Your 03:45 opening at desks 21 to 30 is affected. Please open desks 31 to 40 instead, which use belt 4. Questions: Engineering Control, extension 4410.' }
figures:
  - kind: windows
    title: One window is one notice a month
    buildings:
      - label: 'Before: 31 per colleague'
        columns: 4
        groups:
          - { look: ai, count: 4, text: relevant to their work }
          - { look: empty, count: 27, text: not relevant }
      - label: 'After: 8 per colleague'
        columns: 4
        groups:
          - { look: ai, count: 6, text: relevant to their work }
          - { look: empty, count: 2, text: not relevant }
  - kind: bars
    title: 'Disruptions in six months where the team had not been told'
    rows:
      - { look: person, value: 11, label: Before, text: '11' }
      - { look: ai, value: 4, label: After, text: '4' }
results:
  - [Notices per colleague per month, '31', '8']
  - ['Notices relevant to their work, by survey', 4 of 31, 6 of 8]
  - ['Planner’s time per notice, including review', 35 minutes, 10 minutes]
  - [Disruptions where the affected team had not been told, '11', '4']
  - [Drafts blocked by the automatic comparison, none, '35 of 1,150']
published:
  - { value: 53%, text: 'less time spent writing incident updates for executives at Google, with AI drafts', source: Google, url: 'https://security.googleblog.com/2024/04/accelerating-incident-response-using.html' }
  - { value: Almost half, text: 'of all alarms on one cruise ship removed in six months, with no new technology', source: 'Lloyd’s Register', url: 'https://www.lr.org/en/knowledge/press-room/press-listing/press-release/2026/alarm-overload-is-undermining-safety-at-sea-as-new-research-shows-crews-face-tens-of-thousands-of-daily-alerts/' }
  - { value: Up to 60.7%, text: 'more clicks on well-timed app notifications, in a test with 382,518 people', source: Yahoo Japan, url: 'https://research.lycorp.co.jp/en/publications/376' }
---

## The situation

An airport operator has 3,500 staff across two terminals. Baggage belts, check-in desks, lifts and the rostering app all need maintenance, and the need shows up in different places: a sensor reports wear, a supplier announces an update, a security patch falls due.

Every notice went out by email to broad distribution lists, in the engineers' own words. In a typical month a colleague received 31 of them, and a survey found that about 4 had anything to do with their work. People stopped reading. In six months, 11 disruptions were made worse because the affected team said they had not known.

## Who does what

{{steps}}

If nobody is affected, nobody is told. Safety instructions for technicians are never written by AI. Their message links to the approved document.

Choosing the moment means following what people do on screen, so the operator set limits first. The AI sees whether a task is open or finished, and nothing is kept about a person's pace or performance. Staff were told how it works before it was switched on.

## One job, before and after

{{messages}}

The security team in the other terminal receives nothing.

## What went wrong first

In the second week, 22 people were sent to the wrong desks. The message was well written and matched the record. The asset map was out of date, because a belt had been moved during a refit. Each asset now has an owner who confirms its entry every quarter, and the "this isn't about my work" button sends errors to that owner.

The planner also gets a nightly list of teams that were not told about each job. A missing notice is harder to spot than a wrong one.

## The result

{{figures}}

{{results}}

## The real cases behind it

{{published}}

- **Fidelity Investments** faced the same problem with notices about its cloud systems, more than 150,000 of them in two years. According to a published summary of its 2025 talk with Amazon Web Services, its first system sent emails that [engineers ended up ignoring](https://www.zenml.io/llmops-database/enterprise-scale-cloud-event-management-with-generative-ai-for-operational-intelligence). The later version adds context about what depends on what, lets people choose how they are notified, and uses AI to summarise events and suggest a response.
- **Amazon Web Services** published a design in 2026 that finds the affected systems and their owners, and [stops without notifying anyone when there is no impact](https://aws.amazon.com/blogs/mt/use-aws-devops-agent-to-triage-and-route-aws-health-event-impact/). It is a vendor's design with no customer named.
- **Google** used AI to draft updates about security incidents. It cut the time spent on [messages for executives by 53%](https://security.googleblog.com/2024/04/accelerating-incident-response-using.html). A person reviews every draft, and the AI is not used when there is too little input, because it had filled the gaps with invention.
- **Lloyd's Register** studied alarms on 11 ships and found crews overloaded. On one cruise ship, [total alarms fell by almost half in six months](https://www.lr.org/en/knowledge/press-room/press-listing/press-release/2026/alarm-overload-is-undermining-safety-at-sea-as-new-research-shows-crews-face-tens-of-thousands-of-daily-alerts/) with no new technology. Removing needless notices comes before any AI.
- **Timing** matters too. A 2008 study found that notices shown at a natural break between tasks [cause less frustration and get a faster reaction](https://www.sciweavers.org/node/202226) than notices shown at once. In 2019, Yahoo Japan timed its app notifications by estimating when each user could be interrupted, and raised the click rate [by up to 60.7%](https://research.lycorp.co.jp/en/publications/376). Those were consumers on their phones, not staff at work.

This is the least documented of the three scenarios. I found no published case that measures AI-written maintenance messages for frontline staff, so the closest evidence comes from IT and security teams.

Following staff activity also has a legal side. The UK regulator's guidance asks employers to [choose the least intrusive way, tell workers, and seek their views](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/data-protection-and-monitoring-workers/). It requires a data protection impact assessment when the risk to workers is likely to be high.

## From my own work

I have worked with a solution where the AI chose the moment as well as the message. It followed what colleagues were doing in the system, and showed the notification when they had just finished a task and were still paying active attention.

## Sources

- ZenML, [summary of a talk by Fidelity Investments and AWS](https://www.zenml.io/llmops-database/enterprise-scale-cloud-event-management-with-generative-ai-for-operational-intelligence), 2025. Second-hand: I could not open [the recording](https://www.youtube.com/watch?v=tWULplELhxI) itself.
- Amazon Web Services, [design for routing maintenance events](https://aws.amazon.com/blogs/mt/use-aws-devops-agent-to-triage-and-route-aws-health-event-impact/), August 2026. A vendor's design.
- Google, [Accelerating incident response using generative AI](https://security.googleblog.com/2024/04/accelerating-incident-response-using.html), April 2024. The company's report on its own internal tool.
- Lloyd's Register, [press release on its alarm study](https://www.lr.org/en/knowledge/press-room/press-listing/press-release/2026/alarm-overload-is-undermining-safety-at-sea-as-new-research-shows-crews-face-tens-of-thousands-of-daily-alerts/), January 2026. The study does not involve AI.
- Iqbal and Bailey, [Effects of intelligent notification management on users and their tasks](https://www.sciweavers.org/node/202226), 2008. Research paper, read as an abstract only.
- Yahoo Japan, [adaptive push notification scheduling](https://research.lycorp.co.jp/en/publications/376), 2019. The company's research on its own app.
- UK Information Commissioner's Office, [guidance on monitoring workers](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/data-protection-and-monitoring-workers/).

*Disclosure: this case study was drafted with the help of Claude, an AI system made by Anthropic.*
