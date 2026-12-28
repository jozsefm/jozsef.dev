---
title: Measuring what enterprise AI tools deliver
focus: [Measuring, deliver]
note: One AI assistant, four evaluations, and what they teach about tracking results.
description: Four evaluations of the same AI assistant, four experiments that measured real gains, and a practical way to track what enterprise AI delivers.
date: 2026-12-28
---

How much time does an AI assistant save? For Microsoft 365 Copilot, published evaluations give 26 minutes a day, 19 minutes a day, 1.4 hours a week on email alone, and no robust evidence that the time turned into productivity. The product is the same. What changes is who was asked, who they were compared with, and what was counted.

I compared these four evaluations, added four experiments that measured gains elsewhere, then looked at how teams measure coding tools and customer service agents. My conclusion is that most of the work of measuring AI happens before the rollout, and that no single number is enough.

## One tool, four measurements

| Evaluation | How it was measured | Result |
| --- | --- | --- |
| [UK government, 12 organisations](https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report/microsoft-365-copilot-experiment-cross-government-findings-report-html), 20,000 licences | Users picked a range for the time they thought they saved | 26 minutes a day |
| [UK Department for Work and Pensions](https://www.gov.uk/government/publications/an-evaluation-of-dwps-microsoft-copilot-365-trial/an-evaluation-of-dwps-microsoft-365-copilot-trial), 3,549 licences | Survey of users and non-users, compared statistically across eight routine tasks | 19 minutes a day |
| [UK Department for Business and Trade](https://assets.publishing.service.gov.uk/media/68adbe409e1cebdd2c96a19d/dbt-microsoft-365-copilot-evaluation.pdf), 1,000 licences | Diaries, interviews, usage data and a few observed tasks | Savings on writing and summarising, but no robust evidence of higher productivity |
| [Microsoft Research and Harvard](https://arxiv.org/abs/2504.11436), 7,137 workers in 66 firms | Licences assigned at random, activity read from product logs | 1.4 hours a week less on email, no significant change in meeting time |

These results can't be ranked against each other. The workforces differ, and the last row covers email and meetings rather than the whole job. The Department for Business and Trade also notes that productivity was not a key aim of its evaluation, so it collected little data on it. Read together, they still show how much the method shapes the answer.

## What the four evaluations teach

**A felt saving is an opinion.** The 26 minutes are self-reported. In a survey with 7,115 responses, people chose a band, from under five minutes to more than an hour. The average uses the middle of each band and counts the top one as 60 minutes. The report says so openly, and adds that it could not identify how the saved time was spent.

**A comparison group helps, but it needs a baseline.** The Department for Work and Pensions compared answers from 1,716 users and 2,535 non-users. It also names its own weak spots: licences went to volunteers and nominees, and nothing was measured before Copilot was introduced. Neither gap can be closed afterwards.

**Unused output is a cost.** The Department for Business and Trade counted a task as extra work if the output was not used, or if the task was only done because the tool was there. With that adjustment, image generation went from 1.5 hours saved per task to half an hour lost. Drafting documents barely moved, from 1.5 hours to 1.3.

**Random allocation gives the cleanest answer to the narrowest question.** In the Microsoft and Harvard study, chance decided who got a licence, so the drop in email time can be credited to the tool. The 1.4 hours are an average over everyone given a licence, and those who used it saved about two hours. The authors also state that they saw neither the content of the work nor any measure of productivity. Three of the four work at Microsoft, which sells the product.

## Where gains were measured well

Gains can be shown when the comparison is set up for it. I looked for studies that report positive results, compare groups chosen at random, and count something other than opinions. They are a selection of positive results, not an average of all AI projects.

| Study | What was compared | Gain | What it leaves open |
| --- | --- | --- | --- |
| [Online retail platform](https://arxiv.org/abs/2510.12049), 44,614 customers | An AI chatbot for questions before a purchase, or an automatic notice that no help was available | 16.3% more sales | The cost of running the chatbot, and the effect after two months |
| [Recruitment for customer service jobs](https://arxiv.org/abs/2607.28222), about 70,000 applicants | An interview led by an AI voice agent or by a recruiter | 12% more job offers, 18% more people starting the job | Whether it holds for other kinds of role |
| [Software developers](https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf) at Microsoft, Accenture and a third company, 4,867 people | Access to GitHub Copilot now or later | 26% more completed tasks for those using it | The exact size, as the margin of error is wide |
| [Physicians at UCLA Health](https://pubmed.ncbi.nlm.nih.gov/41497288/), 238 people | One of two AI scribes, or the usual way of writing notes | 9.5% less time per note with one scribe, no significant change with the other | Whether it holds beyond one centre and two months |

**The comparison defines the gain.** The chatbot was measured against customers who got no help before buying, because the platform kept its human agents for questions after the sale. The 16.3% shows the value of filling that gap, not of replacing people. It was also the best of seven uses tested at the same company, and two of the others showed no significant effect on sales. Two of the authors were consultants to the platform, and a third worked there.

**Quality was checked next to speed and volume.** In the recruitment study, human recruiters made every hiring decision. More of the applicants interviewed by AI were still in the job after 30 days, 5.9% against 5.0% of all applicants, and those hired did the work no less productively. One of the two authors has since accepted an unpaid role at the recruitment company.

**An average can hide a wide range.** The 26% combines three experiments that began in 2022 and 2023, and only the one at Microsoft was statistically significant on its own. The share of successful builds showed no significant change. Two of the six authors work at Microsoft, which owns GitHub.

**The product matters as well as the method.** The UCLA trial turns the Copilot comparison around: the method was the same, and the product changed. One scribe saved time and the other showed no significant saving. Both may also ease the strain on physicians, but the authors want larger trials to confirm that.

In all four, the comparison group was part of the rollout and not an afterthought.

## Where tracking goes wrong

**Usage becomes the target.** In April 2026, [Fortune reported](https://fortune.com/2026/04/09/meta-killed-employee-ai-token-dashboard/) on a leaderboard that a Meta employee had built without the company's involvement. It ranked colleagues by the AI tokens they consumed and gave out titles such as "Token Legend". It went offline two days after the news broke. Token counts are useful for managing cost. As a score for people, they reward spending.

**The control group disappears.** [METR](https://metr.org/blog/2026-02-24-uplift-update/), which runs controlled trials of coding tools, reports that 30% to 50% of its developers chose not to submit some tasks, because they did not want to do them without AI. It calls its data "only very weak evidence" for how much the speedup has grown. Once a tool is popular, a fair comparison is hard to get back.

**Similar metrics give different answers.** Two vendors of engineering analytics published telemetry this year. [Faros](https://www.faros.ai/research/ai-acceleration-whiplash) compared low and high AI adoption within the same organisations, in data from 22,000 developers, and found 242.7% more incidents per pull request. [Its next edition](https://www.faros.ai/blog/ai-speed-trap-takeaways), built on a different comparison, put the rise at 14.5%. [DX](https://getdx.com/uploads/state-of-ai-impact-in-engineering-q3-report.pdf) followed more than 500 organisations and saw the share of failed changes edge up from one quarter to the next, by an amount that was not statistically significant. The definitions and comparisons differ, so an outside benchmark can't replace your own trend.

**Few measure in money.** [Google Cloud asked 2,403 executives](https://services.google.com/fh/files/misc/google_cloud_roi_of_ai_2026.pdf) how they measure AI. 36% named operational improvements, 21% direct financial outcomes, and 12% a formal value-tracking framework or executive reporting. Spend is better covered: 98% of respondents to the [State of FinOps 2026](https://data.finops.org/) survey now manage AI spend.

## Four layers to track

I would track four layers, because each one explains the next. This is my synthesis, not a published standard.

| Layer | Example measure | Where the data comes from | What it can't tell you alone |
| --- | --- | --- | --- |
| Use | Share of the intended group using it weekly, by task | Product logs | Whether the use was worth anything |
| Quality | Share of outputs accepted without rework | Review samples, automated checks | Whether the process got better |
| Process | Cases completed per hour, time from start to finish, share reopened | The ticketing, case or delivery system | Whether the company gained |
| Business | Cost per case that stays closed, customer satisfaction, revenue | Finance and customer systems | Whether AI was the cause |

The process layer is the one I would build first. It uses records that exist whether or not AI is involved, so it has a history to compare with. A study of [5,172 customer support agents](https://arxiv.org/abs/2304.11771) worked this way. It counted issues resolved per hour and found a 15% average gain. It looked at quality too: less experienced staff improved in both speed and quality, while the most experienced gained a little speed and lost a little quality.

### Unit cost, with everything in it

The figure that connects process and business is the cost of one good result:

**Cost per case = (model usage + licences + human review + rework) ÷ cases that stay closed**

The last words matter. Take an invented example. AI closes 700 cases in a month at a total cost of £4,000, or £5.71 each. If 100 of them are reopened, the real figure is £6.67. A dashboard that counts closures reports the first number.

## Tracking agents in production

An agent changes with every new prompt, model or tool, so its results have to be measured release by release.

Nubank has published a clear account of how. Its [2026 paper](https://arxiv.org/abs/2606.08867) describes customer service agents at a bank with more than 100 million users. New versions are first scored offline by AI judges. Those that pass go to live A/B tests, starting at 1% of traffic, and are measured on customer satisfaction and on self-service rate.

Three of its findings apply well beyond banking.

- **Two measures keep each other honest.** Sending hard cases to people can raise satisfaction while lowering automation. The product explainer agent gained 12.3 points in satisfaction but lost 1.5 in self-service, which the authors trace to failed model requests. The satisfaction score alone would have hidden that.
- **The human benchmark stays on the chart.** The card delivery agent gained 37 points in satisfaction over earlier versions, and was still 10 points below expert staff.
- **The judge needs testing too.** One AI judge first matched the human labels 68.9% of the time. Always giving the most common answer would have scored 77.8%. After tuning, it reached 88.9%.

The paper claims lower operating costs but gives no figure, so the financial layer is missing even here.

Few teams are sure of their monitoring. In [LangChain's latest survey](https://www.langchain.com/state-of-agent-engineering?report=2027), with 1,106 responses, 87% of teams run evaluations, but only 12% are very confident they would quickly detect a meaningful drop in quality in production. LangChain sells evaluation tools.

### What to record

OpenTelemetry, an open standard for monitoring data, now has conventions for AI: tokens, duration, agent runs and tool calls. They are [still marked as in development](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained), so names can change between releases. The guide I used lists no field for cost or for business outcome.

I would add three fields to every agent run: the case number from the business system, the version of the prompt and model, and the final outcome. The case number matters most. Without it, the technical data and the business data can't be joined later.

## What I would set up first

1. **Record the baseline before anyone gets access.** Four to eight weeks of volume, completion time, reopened cases and cost per case is a reasonable start.
2. **Roll out in waves, in random order where possible.** Teams that are waiting become the comparison group, and nobody is refused the tool for good.
3. **Write down the decision rule.** Agree which result means expand, change or stop, and who decides, before the first figures arrive.
4. **Pair every speed measure with a quality measure.** Cases per hour belongs next to cases reopened.
5. **Match the rhythm to the layer.** Quality weekly, process and unit cost monthly, business results quarterly with finance in the room.
6. **Measure teams and processes, not individuals.** A personal score invites people to perform for the score.
7. **Keep surveys, and label them.** They show where a tool frustrates people. They do not prove what it saved.

The weeks and intervals are my starting points, not findings from the sources. If only one of these steps is possible, I would choose the first. The other six can be improved later, but the baseline can't be recovered.

## Sources

All sources are public. Links and figures are as of 28 December 2026.

- [UK Government, Microsoft 365 Copilot Experiment: Cross-Government Findings Report](https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report/microsoft-365-copilot-experiment-cross-government-findings-report-html). Trial of 30 September to 31 December 2024.
- [Department for Work and Pensions, evaluation of its Microsoft 365 Copilot trial](https://www.gov.uk/government/publications/an-evaluation-of-dwps-microsoft-copilot-365-trial/an-evaluation-of-dwps-microsoft-365-copilot-trial), January 2026. Trial of October 2024 to March 2025.
- [Department for Business and Trade, Evaluation of the M365 Copilot pilot](https://assets.publishing.service.gov.uk/media/68adbe409e1cebdd2c96a19d/dbt-microsoft-365-copilot-evaluation.pdf), August 2025. Pilot of October to December 2024, with 300 diaries and 11 people in the observed tasks.
- [Dillon, Jaffe, Immorlica and Stanton, Shifting Work Patterns with Generative AI](https://arxiv.org/abs/2504.11436), version of November 2025. Field experiment of 2023 and 2024.
- [Brynjolfsson, Li and Raymond, Generative AI at Work](https://arxiv.org/abs/2304.11771), version of November 2024. Research paper.
- [Fang, Yuan, Zhang, Donati and Sarvary, Generative AI and Sales Productivity](https://arxiv.org/abs/2510.12049), version of June 2026, also published in Management Science. Seven field experiments of 2023 and 2024.
- [Jabarian and Henkel, Voice AI in Firms](https://arxiv.org/abs/2607.28222), version of September 2026. Field experiment in the Philippines. The figures for starting and staying in the job are from [an earlier version](https://business.columbia.edu/sites/default/files-efs/imce-uploads/ai/images/Jabarian_Voice%20AI%20in%20Firms.pdf).
- [Cui, Demirer, Jaffe, Musolff, Peng and Salz, The Effects of Generative AI on High-Skilled Work](https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf). Draft of a paper [published in Management Science](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2025.00535).
- [Ambient AI Scribes in Clinical Practice: A Randomized Trial](https://pubmed.ncbi.nlm.nih.gov/41497288/), NEJM AI, December 2025. Trial of November 2024 to January 2025, dates from [UCLA Health](https://www.uclahealth.org/news/release/ucla-study-finds-ai-scribes-may-reduce-documentation-time).
- [METR, update on its developer productivity study](https://metr.org/blog/2026-02-24-uplift-update/), February 2026.
- [Faros, AI Engineering Report Q2 2026](https://www.faros.ai/research/ai-acceleration-whiplash) and [takeaways from the Q3 edition](https://www.faros.ai/blog/ai-speed-trap-takeaways), September 2026. Vendor telemetry.
- [DX, State of AI Impact in Engineering, Q3 2026](https://getdx.com/uploads/state-of-ai-impact-in-engineering-q3-report.pdf). Vendor telemetry and surveys.
- [Google Cloud, ROI of AI 2026](https://services.google.com/fh/files/misc/google_cloud_roi_of_ai_2026.pdf). Vendor survey.
- [FinOps Foundation, State of FinOps 2026](https://data.finops.org/). Survey of 1,192 respondents.
- [Nubank, Building Customer Support AI Agents at 100M-User Scale](https://arxiv.org/abs/2606.08867), KDD 2026. The company's data on its own agents.
- [LangChain, 2027 State of Agent Engineering](https://www.langchain.com/state-of-agent-engineering?report=2027). Vendor survey of November and December 2026.
- [Dash0, OpenTelemetry GenAI semantic conventions explained](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained), September 2026. Vendor guide.
- [Fortune on the token leaderboard at Meta](https://fortune.com/2026/04/09/meta-killed-employee-ai-token-dashboard/), April 2026. Press report.

*Disclosure: this article was drafted with the help of Claude, an AI system made by Anthropic.*
