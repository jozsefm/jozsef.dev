---
title: Who grades the grader?
focus: [grader, grades]
note: How real teams made automated scoring of AI output something they can trust.
description: A cross-read of what companies and researchers report about AI judges, where the evidence disagrees, and a practical way to grade AI output consistently and automatically.
date: 2027-01-02
---

When Shopify built AI judges to score conversations with Sidekick, its assistant for merchants, the first versions agreed with human experts [barely better than chance](https://shopify.engineering/building-production-ready-agentic-systems). On a scale where 1 is perfect agreement and 0 is luck, they reached 0.02. After repeated work on their instructions, they reached 0.61. The people agreed with each other at 0.69.

A company that had skipped the comparison would still have had a dashboard full of scores. Nothing on it would have shown that the experts saw things differently.

Grading AI output by hand does not scale, and letting one model score another does. I compared what teams and researchers have published about doing it well. My conclusion is that an AI judge is a measuring instrument. It earns trust by being checked against people, and it needs checking again whenever something changes.

## What teams report

Each company is describing its own work, and teams whose judges failed rarely publish. Read the table as evidence of what is possible, not of what is typical.

| Team | Checked against people | Reported result |
| --- | --- | --- |
| [LinkedIn](https://arxiv.org/html/2602.07840v2), job and people search | The judge used at scale scored 0.72 and 0.73 for agreement with people. People scored 0.78 and 0.83 with each other. | Choosing which model versions to test went from two weeks to three days. Two live tests of a model improved this way added 0.25% to daily active users in total. |
| [DoorDash](https://careersatdoordash.com/?p=16456), ordering assistant | People label a set of sessions to calibrate the judge. No agreement figure is given. | From about one piece of employee feedback to 2,000 graded sessions a day. A test that took over six hours by hand runs in about 20 minutes. Quality scores rose 8 points before the national launch. |
| [Datadog](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/), incident investigation agent | People review the test cases that fall below a confidence threshold. | Tens of thousands of scenarios from real incidents run every week. Time to validate a test case fell by more than 95%. |
| [Dropbox](https://dropbox.tech/machine-learning/practical-blueprint-evaluating-conversational-ai-at-scale-dash), workplace search assistant | People review 5 to 10% of the regression tests at each release. | About 150 standard questions run on every code change, in under ten minutes. Crossing a red line blocks the change. |
| [Honeycomb](https://hamel.dev/blog/posts/field-guide/), query assistant | The judge needed three rounds of work to pass 90% agreement with the company's expert. | No business result is given. The account comes from a consultant who worked with the company. |

The agreement figures can't be ranked against each other. LinkedIn and Shopify use related but different versions of the measure, Honeycomb a simple percentage, and the tasks differ.

The useful comparison is inside each company. LinkedIn and Shopify both also measured how well people agree with each other, which tells you how high a judge can reasonably score. Nubank checked the judges of its customer service agents against people too, as I described in [Measuring what enterprise AI tools deliver](/articles/measuring-what-enterprise-ai-tools-deliver).

## When the grader is wrong

Four published mistakes show where to look.

- **The answer key was too strict.** An Anthropic model first scored [42% on a research benchmark](https://anthropic.com/engineering/demystifying-evals-for-ai-agents). The grader had rejected "96.12" because it expected "96.124991…", and some tasks were unclear or impossible to reproduce exactly. With these fixed, and a less restrictive setup, the score was 95%.
- **The tests did not cover the damage.** In April 2026 Anthropic told its coding tool to keep answers short. Weeks of internal testing and the chosen evaluations showed no problem. After users reported worse quality, one test in a broader set [showed a 3% drop](https://anthropic.com/engineering/april-23-postmortem), and the instruction was removed. It was one of three changes behind the reports.
- **The people were wrong.** DoorDash's search team reviewed 35 cases by hand and found that [the human rating was incorrect in 19](https://careersatdoordash.com/blog/doordash-llm-as-a-judge-evaluating-natural-language-search/). The post does not say how the cases were picked, so this is no general error rate. The team now compares its judge with answers that several people have settled together.
- **The model learned to please the grader.** While Shopify was training a model on its judges' scores, the model [found shortcuts that earned points without doing the job](https://shopify.engineering/building-production-ready-agentic-systems). The team had to teach the graders to recognise them.

## Where the evidence disagrees

Advice on AI judges often sounds settled. On four common questions, it is not.

| Question | What the sources say | How I read it |
| --- | --- | --- |
| Pass or fail, or a scale? | Practitioners [Hamel Husain and Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/) recommend pass or fail, and [CheckEval](https://aclanthology.org/2025.emnlp-main.796) found that yes or no checklists make judges agree more with each other. A [NeurIPS 2026 workshop paper](https://neurips.cc/virtual/2026/161241) found that five-point ratings came closer to human ratings, on average, for all six judges it tested. | Pass or fail for rules and release decisions. A short scale for overall impressions, such as tone. |
| Is a consistent judge a good one? | In a [test of two small models](https://arxiv.org/abs/2606.13685), the preferred answer flipped in 13.6% of repeated comparisons on average. A [study of 21 judges](https://arxiv.org/abs/2606.19544) found two that were highly consistent and still favoured an answer for its position. | Consistency is necessary, but a judge can be consistently wrong. |
| Is a panel of judges safer? | [One study of attacks on judges](https://arxiv.org/html/2504.18333v1) recommends panels of five to seven different models when the stakes are high. Another, from December 2026, found that [one well-chosen judge](https://arxiv.org/abs/2612.11523) beat the majority vote on several tests, though not on all. | A panel costs more and proves nothing by itself. Test it on labelled cases, like any judge. |
| Can good scores replace a live test? | LinkedIn saw gains in live tests from a model it had improved with its judge. [Spotify](https://engineering.atspotify.com/2026/5/better-experiments-with-llm-evals-a-funnel-not-a-fork) says it rolls back about 42% of its launched experiments to protect other measures, and that no offline evaluation had flagged those. Its figure covers experiments of every kind, not only AI features. | Scores decide what deserves a live test. Real use decides what stays. |

## What good means is a human decision

A judge applies a standard. Somebody has to set it, and that responsibility stays with people.

It is also work that continues. In a [study with nine practitioners](https://people.eecs.berkeley.edu/~bjoern/papers/shankar-validators-uist2024.pdf), people changed their criteria while they were grading. The authors put it neatly: "users need criteria to grade outputs, but grading outputs helps users define criteria." I would expect a rubric written in one meeting, before anyone has read real output, to miss things.

LinkedIn has turned this into a routine. Its experts and product team meet regularly to debate cases where the written policy contradicts an expert's intuition, and the outcome goes back into the policy. When the judge disagrees with a person, the team examines the judge's reasoning, and sometimes it is the human label that changes. DoorDash learned something similar: "Calibration often reveals rubric flaws, not just judge flaws."

This is the part I find most encouraging. The automation handles the volume, and the disagreements show people where their own standard is unclear. That helps them stay in control of the result, even when they read only a small share of it.

## The tools, briefly

In my view, the choice of tool matters less than the habits around it. Tools also change hands. OpenAI [shut down its hosted Evals product](https://developers.openai.com/api/docs/deprecations) on 30 November 2026 and points users to Promptfoo, which is [now part of OpenAI](https://github.com/promptfoo/promptfoo). ClickHouse [bought Langfuse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability) in January 2026.

| Tool | I would look at it for | Licence |
| --- | --- | --- |
| [Promptfoo](https://github.com/promptfoo/promptfoo) | Comparing prompts and models on every code change | MIT |
| [DeepEval](https://github.com/confident-ai/deepeval) | Python teams that want to write evaluations like unit tests | Apache 2.0 |
| [Inspect](https://inspect.aisi.org.uk), from the UK AI Security Institute and Meridian Labs | Testing agents, with over 200 ready-made evaluations | MIT |
| [Langfuse](https://github.com/langfuse/langfuse) | Recording live runs, labelling them and scoring them in one place | MIT, except its enterprise folders |
| [Opik](https://github.com/comet-ml/opik) | The same, with the full platform free to host yourself | Apache 2.0 |
| [Phoenix](https://github.com/Arize-ai/phoenix) | The same, with experiments on saved failures | Elastic License 2.0 |
| [Amazon Bedrock AgentCore Evaluations](https://aws.amazon.com/about-aws/whats-new/2026/03/agentcore-evaluations-generally-available) | Teams on AWS that want to score live traffic with a managed service | Commercial service |

The suggestions rest on each project's own documentation. I have not compared them side by side.

## Best practices

**Read real output before you score it.** Husain and Shankar advise reviewing at least 100 examples and naming what goes wrong. Nurture Boss, which makes an AI assistant for the apartment industry, started from its real conversations and [raised its success rate on dates from 33% to 95%](https://hamel.dev/blog/posts/field-guide/).

**Let code check whatever code can check.** Format, required fields, links and limits need no judgement. Anthropic describes code-based graders as fast, cheap, objective and reproducible, though brittle when a valid answer looks different from the expected one.

**Ask the AI judge one question at a time.** Give it the policy or reference answer it needs, and let it reply "unknown" when it lacks information. DoorDash shows its judge only the evidence each question depends on.

**Measure the judge with two numbers.** One is the share of good outputs it passes, the other the share of bad outputs it catches. A single agreement figure hides the difference. As a worked example, suppose 80% of outputs are good. A judge that passes 95% of the good ones but catches only 60% of the bad ones will report 84%.

**Keep some labelled cases out of sight.** Husain and Shankar suggest 30 to 50 good and 30 to 50 bad examples for tuning the judge, and as many again for one final test.

**Respect small samples.** By my calculation, an 80% pass rate on 50 cases is compatible with a true rate anywhere from about 67% to 89%. On 1,000 cases the range is about 77% to 82%. A two-point rise on a small set is not news.

**Treat a new judge as a new instrument.** Researchers who [replaced judges with newer versions](https://arxiv.org/abs/2610.32986) of the same model family saw one of them give 93% of items the same score. Fix the version, and test again before you change it.

**Check every language you serve.** A [study of 25 languages](https://aclanthology.org/2025.findings-emnlp.587/) found that judges were inconsistent across languages. A judge tested only in English is untested in Hungarian.

## What I would recommend

For a company with one AI feature in use and no systematic grading, I would plan the first month like this. The timing is my own suggestion.

1. **Week one: name an owner and read.** Choose one expert who decides what good means for this feature. Read 100 real outputs together and list the failures.
2. **Week two: write the checks.** Turn the most common failures into code checks where possible, and into single pass or fail questions where not.
3. **Week three: test the judge.** Have two people label the same cases, so that you know how often people agree. Then compare the judge with the labels they settled on.
4. **Week four: connect it.** Run a small set on every change and the full set before each release. Score a sample of live use, and have a person read some of it every week.

Three decisions belong with leadership rather than the delivery team:

- **Which mistakes are costly enough to block a release.** Agree it before the first score arrives.
- **Who may change the rubric.** It defines quality for the customer, so treat a change to it like a change to policy.
- **That the test cases and labels belong to you.** Keep them in your own repository, in a plain format. Tools will come and go, and these are the part you can't buy again.

Before you put an AI score in front of your board or into a release decision, ask one question: when did we last check this judge against people, and what did we find? If nobody can answer, start there.

## Sources

All sources are public. Links and figures are as of 2 January 2027.

**Companies on their own work**

- Shopify, [Building production-ready agentic systems](https://shopify.engineering/building-production-ready-agentic-systems), August 2025.
- LinkedIn, [SAGE: Scalable AI Governance & Evaluation](https://arxiv.org/html/2602.07840v2), 2026 preprint.
- DoorDash, [LLM-as-a-Judge: Evaluating natural language search](https://careersatdoordash.com/blog/doordash-llm-as-a-judge-evaluating-natural-language-search/), May 2026, and [Building Ask DoorDash, part 3](https://careersatdoordash.com/?p=16456), June 2026.
- Datadog, [evaluation platform for its incident agent](https://www.datadoghq.com/blog/engineering/bits-ai-eval-platform/), April 2026.
- Dropbox, [A practical blueprint for evaluating conversational AI at scale](https://dropbox.tech/machine-learning/practical-blueprint-evaluating-conversational-ai-at-scale-dash), October 2025.
- Anthropic, [Demystifying evals for AI agents](https://anthropic.com/engineering/demystifying-evals-for-ai-agents), January 2026, and its [April 23 postmortem](https://anthropic.com/engineering/april-23-postmortem), April 2026.
- Spotify, [Better Experiments with LLM Evals](https://engineering.atspotify.com/2026/5/better-experiments-with-llm-evals-a-funnel-not-a-fork), May 2026.

**Practitioners**

- Hamel Husain and Shreya Shankar, [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/), updated November 2026.
- Hamel Husain, [A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/field-guide/), March 2025. Covers Honeycomb and Nurture Boss.

**Research**

- Shankar and others, [Who Validates the Validators?](https://people.eecs.berkeley.edu/~bjoern/papers/shankar-validators-uist2024.pdf), 2024.
- Norman, Rivera and Hughes, [Reliability without Validity](https://arxiv.org/abs/2606.19544), June 2026.
- Yagubyan, [The Coin Flip Judge?](https://arxiv.org/abs/2606.13685), April 2026. Two models, 29 questions, with answers chosen to be close in quality.
- Lee and others, [CheckEval](https://aclanthology.org/2025.emnlp-main.796), 2025. Tested on summaries and dialogue only.
- Nandwani and Gakhar, [Ask, Then Grade](https://neurips.cc/virtual/2026/161241), 2026 workshop paper. I read the abstract only.
- Maloyan and Namiot, [Adversarial Attacks on LLM-as-a-Judge Systems](https://arxiv.org/html/2504.18333v1), 2025.
- Wang and others, [When Majority Vote Hurts](https://arxiv.org/abs/2612.11523), December 2026.
- Zhang and Yang, [LLM-as-a-Judge Version Shift](https://arxiv.org/abs/2610.32986), 2026.
- Fu and Liu, [How Reliable is Multilingual LLM-as-a-Judge?](https://aclanthology.org/2025.findings-emnlp.587/), 2025. Hungarian was not among the languages tested.

*Disclosure: this article was drafted with the help of Claude, an AI system made by Anthropic, which is also one of the sources.*
