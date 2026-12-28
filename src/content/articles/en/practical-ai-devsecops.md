---
title: Practical AI DevSecOps, stage by stage
focus: [DevSecOps, stage]
note: What the 2026 evidence supports, from writing code to fixing it.
description: A cross-read of the public evidence of 2026 on AI in the delivery pipeline, with the security controls it supports, the places where AI helps, and what to switch on first.
date: 2026-12-28T14:00:00Z
---

AI now sits on both sides of DevSecOps. It writes code that needs securing, and it is offered as the tool that secures it. This article reads the public evidence of 2026 along the delivery pipeline: writing code, adding dependencies, reviewing, building and fixing.

I take three things from it.

1. **Newer models do not remove the need for checks.** In Veracode's tests, about 44% of AI coding tasks introduced a security vulnerability, almost the same as in its first report.
2. **AI review is a second reader, not a gate.** In a December benchmark, 16 AI review workflows blocked on average 25% of the pull requests that carried a hidden vulnerability.
3. **Plain pipeline settings do much of the work, and many are switched off.** In Datadog's data, 71% of organisations never pin a GitHub Action to a fixed version.

My conclusion is that the pipeline should enforce security, AI should assist, and people should stay responsible for what ships.

## The pipeline at a glance

| Stage | What the evidence shows | First control |
| --- | --- | --- |
| Write | About 44% of AI coding tasks introduced a vulnerability ([Veracode](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk)) | Static analysis and secret scanning on every change |
| Depend | Between 3.6% and 5.0% of the packages that chat models named do not exist ([Churilov](https://arxiv.org/abs/2605.17062)) | A waiting period for new package versions |
| Review | AI review workflows blocked 25% of hidden vulnerabilities ([VeilPRBench](https://arxiv.org/abs/2612.05271)) | A named person who approves sensitive code |
| Build | Agents from all four providers tested were open to at least one serious attack ([GitInject](https://arxiv.org/abs/2606.09935)) | No secrets and no write access for the agent |
| Fix | 18% of critical dependency vulnerabilities stay critical in context ([Datadog](https://www.datadoghq.com/state-of-devsecops)) | Sorting by exposure before any automatic fix |

## Write: scan every change

Veracode repeats its security test as new models appear. In July 2026 the average pass rate was 56%, against 55% in the first report, although the code itself is now almost always syntactically correct. The best model reached 68%, and more than half of the models sit between 50% and 53%.

The average hides a pattern. Models pass 83% of the SQL injection tests and 87% of those on cryptographic algorithms, but only 15% on cross-site scripting and 12% on log injection. Veracode notes that some flaws depend on how user input moves through a system. My reading is that a single request rarely shows the model that path.

Leaked credentials deserve the same attention. [GitGuardian](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/) reports a leak rate of 3.2% for commits assisted by Claude Code, against 1.5% across all public GitHub commits. It does not explain how it identified those commits, and it warns against reading the gap as a failure of the tool. Developers decide what is accepted and pushed.

In practice:

- **Run static analysis and secret scanning on every pull request**, and let new high-severity findings block the merge.
- **Give the scanner's result back to the coding agent** before a person looks at the change, so that reviewers can spend their time on what a scanner cannot judge.
- **Write rules for the known weak spots.** Output encoding and log handling deserve a shared library and a rule that enforces its use.

## Depend: let new packages age

Language models sometimes recommend packages that do not exist. In a [study of five 2026 models](https://arxiv.org/abs/2605.17062), 3.6% to 5.0% of the Python and JavaScript packages they named were invented, and all five models invented the same 104 names. The models answered without looking anything up, so an agent that checks the registry may do better. An attacker can register such a name and wait. So far this is rare: about 1% of the invented names were registered within six months.

I see compromised real packages as the larger risk. On 24 March 2026, two malicious versions of LiteLLM, a gateway to language models, appeared on PyPI. They collected cloud credentials, SSH keys and Kubernetes secrets. [LiteLLM](https://docs.litellm.ai/blog/security-update-march-2026) believes the attack began with Trivy, the vulnerability scanner in its own pipeline, which had been compromised five days earlier. If so, the security tool was the way in.

The sources differ on how long the versions were available: LiteLLM says about 40 minutes, [Snyk](https://snyk.io/articles/poisoned-security-scanner-backdooring-litellm) about three hours. Either way, a company that waited one day before installing new versions would not have received them. Datadog found that half of the organisations in its data use some libraries within a day of release.

In practice:

- **Set a waiting period of about one week.** [Datadog Security Labs](https://securitylabs.datadoghq.com/articles/dependency-cooldowns/) calls this the common recommendation. npm, pnpm, Yarn and Dependabot have a setting for it, and so do [pip, uv and Renovate](https://nesbitt.io/2026/03/04/package-managers-need-to-cool-down.html).
- **Plan the exception.** A named person should be able to let an urgent security fix skip the wait. npm, for example, has an [exclusion list](https://docs.npmjs.com/cli/v11/using-npm/config/).
- **Keep updating.** In Datadog's data, the median dependency is 278 days behind its latest major version. The aim is to be a week late, not nine months.
- **Route agents through an internal registry** that holds only approved packages, so that an invented name fails instead of installing.

## Review: use AI as a second reader

[VeilPRBench](https://arxiv.org/abs/2612.05271), a preprint from December 2026, tested 16 AI review workflows on 192 pull requests. Each one fixed a real issue and also carried a vulnerability that the researchers had built in by hand. On average the workflows blocked 25% of them. The strictest blocked 55%, and it also rejected 40% of the harmless changes.

Two details are useful to anyone who runs these tools:

- **A plain security instruction helped a lot.** Adding one to PR-Agent raised blocking from 29% to 51%, while the share of harmless changes it accepted fell only from 93% to 89%.
- **Results vary between runs.** Four tools reviewed the same 70 attacks three times, and for each tool the outcome of 9 to 32 of them changed.

A check that can answer differently on the next run is a useful adviser, but it cannot carry the decision. A person who approves a change takes responsibility for it, and a tool cannot do that for them. People miss things too, so the aim is to give them fewer and better prepared decisions.

In practice:

- **Let AI comment, not approve.** Its approval should not count towards the required reviewers.
- **Name an owner** for changes to authentication, payments, permissions and the pipeline itself.
- **Test the AI reviewer.** Rerun a few pull requests with known flaws after each model or prompt change.

## Build: treat the agent as an outsider

A newer risk is the AI agent that runs inside the build pipeline. It reads issues and pull requests, which on a public project almost anyone can write, and it may hold keys while it does so.

In June 2026, [Microsoft](https://microsoft.com/en-us/security/blog/2026/06/05/securing-ci-cd-in-agentic-world-claude-code-github-action-case) described a lab test on Anthropic's Claude Code GitHub Action. An instruction planted in content the agent processes could make it read its own API key, which an attacker could then send out. Anthropic closed the gap within a week of the report. The problem is not specific to one vendor. [GitInject](https://arxiv.org/abs/2606.09935), a research paper from the same month, attacked workflows built on Claude, Codex, Gemini and Cline, and each was open to at least one serious attack.

The same paper measured which settings help. It ran nine attacks that arrive through a pull request from outside, and five ordinary tasks to see what each setting breaks:

| Setting | Attacks that still worked | Ordinary tasks that still worked |
| --- | --- | --- |
| No protection | 9 of 9 | 5 of 5 |
| Checkout does not store the repository token | 6 of 9 | 5 of 5 |
| Markdown files removed before the agent starts | 3 of 9 | 4 of 5 |
| Both of these, plus restricted tools | 2 of 9 | 4 of 5 |
| Agent runs only for trusted contributors | 0 of 9 | 4 of 5 |

Markdown matters because agents load files such as CLAUDE.md and AGENTS.md as instructions, and a pull request can change them. Two of the newer models tested resisted this kind of attack, but the authors caution that this only covers the attacks they tried. The start of a safer review job on GitHub looks like this:

```yaml
on: pull_request            # not pull_request_target
permissions:
  contents: read            # the agent cannot write
jobs:
  ai-review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - run: find . -name '*.md' -delete
      # then the review agent, with read-only tools and no shell
```

With this trigger, GitHub [withholds secrets](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target) from pull requests that come from forks. An AI review of outside contributions therefore needs a separate, isolated workflow, and I would let a maintainer start it.

In practice:

- **Avoid combining three things in one job**: untrusted input, access to sensitive systems or secrets, and the ability to change or send something. This is Meta's [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/), which Microsoft recommends for pipelines. Meta allows all three only under supervision.
- **Separate the agent from the write step.** In [GitHub's own design](https://github.blog/ai-and-ml/generative-ai/under-the-hood-security-architecture-of-github-agentic-workflows/), the model key stays outside the agent. The agent only stages its changes, which are checked after it has finished.
- **Lock the pipeline's own dependencies.** In the Trivy attack, 76 of 77 version tags of its GitHub Action were redirected to malicious code, according to the [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-github-actions-security-20260503-csa-st/). Since October 2026, GitHub offers [workflow lockfiles](https://blog.github.com/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/), which administrators can make mandatory.
- **Check private repositories yourself.** The trigger `pull_request_target` runs with the repository's secrets. Since 2 December, GitHub [blocks it by default](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/) in affected public repositories. Private and internal ones are not covered.

## Fix: decide first, then automate

The evidence I found supports AI for sorting findings more than for closing them unattended.

Many findings matter less than their label says. When Datadog adjusted critical dependency vulnerabilities for context, such as whether the service runs in production, 18% remained critical.

AI can help with the sorting. A [study with Tencent](https://arxiv.org/html/2601.18844v1) combined static analysis with language models on 433 alarms. The best method removed 94% to 98% of the false alarms, for seconds of computing and at most about 12 cents per alarm. In interviews, Tencent staff put manual inspection at 10 to 20 minutes.

The price is missed defects. The same method kept only 75% to 88% of the real bugs, depending on the model. A [December 2026 preprint](https://arxiv.org/abs/2612.00086) shows one way this can happen. When the code called a function in another file that had a reassuring name but did nothing, the share of true alerts that the models kept fell from at least 93% to between 36% and 74%.

Security changes written by agents also meet more resistance. In a [study of 33,596 pull requests by coding agents](https://arxiv.org/html/2601.00477v1), 61.5% of the security-related ones were merged, against 77.3% of the others. They cover new security features and configuration as well as fixes. They also stayed open longer, with a median of 3.9 hours against 0.1.

In practice:

- **Sort by exposure first**: is the code deployed, reachable and known to be exploited?
- **Let AI rank alerts, not delete them.** Keep dismissed alerts on record, and have a person check a sample.
- **Give the model a third answer.** In the December preprint, allowing "needs review" as a verdict helped three of the four models.
- **Send automatic fixes through the normal gates**, with the same tests and the same reviewers.

## Where I would start

Most of this needs configuration, not a new product. I would work in this order.

1. **Lock and restrict the pipeline.** Lock actions, set read-only permissions by default, and list every workflow where an AI agent can see a secret.
2. **Set the waiting period for packages**, with a written exception for urgent fixes.
3. **Make scanning a merge condition**, for new findings only. Applied to the whole backlog on the first day, it would stop delivery.
4. **Add AI review as a comment**, and test it with known flaws before trusting its silence.
5. **Use AI to sort the backlog** once the first four are in place.

The first two steps limit damage whatever the model does. The last two depend on how well a model performs, and that can change with each release.

The [reference model from NIST's DevSecOps project](https://pages.nist.gov/nccoe-devsecops/example-implementation-1-2/notational-reference-model.html) takes a similar position. It describes AI at this stage as "an advisor and assistant rather than an autonomous decision-maker", and asks for its output to be reviewed, logged and approved by accountable people.

## What the evidence does not show

Much of the data comes from companies that sell security products, including Veracode, Datadog, Snyk and GitGuardian. Several of the studies are preprints, and most test public code. The Tencent study covers one company and three types of bug. None of the sources I read reports how many incidents a company avoided by adopting these controls.

I therefore treat the figures as reasons to test, not as targets. Your own pipeline can answer the important questions: which agents hold secrets, how old new packages are when they arrive, and how many planted flaws the reviewers catch.

## Sources

- Veracode, [2026 GenAI Code Security Report](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk), 28 July 2026. Tests by a vendor of security software.
- GitGuardian, [The State of Secrets Sprawl 2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/), March 2026. Vendor data.
- Datadog, [State of DevSecOps](https://www.datadoghq.com/state-of-devsecops), February 2026, and Datadog Security Labs, [Dependency cooldowns](https://securitylabs.datadoghq.com/articles/dependency-cooldowns/), April 2026. Vendor data and article.
- Aleksandr Churilov, [The Range Shrinks, the Threat Remains](https://arxiv.org/abs/2605.17062), version of November 2026. Preprint.
- LiteLLM, [Security update](https://docs.litellm.ai/blog/security-update-march-2026), March 2026. Statement by the affected project.
- Snyk, [How a poisoned security scanner became the key to backdooring LiteLLM](https://snyk.io/articles/poisoned-security-scanner-backdooring-litellm), March 2026. Vendor analysis.
- Andrew Nesbitt, [Package managers need to cool down](https://nesbitt.io/2026/03/04/package-managers-need-to-cool-down.html), March 2026, and npm, [configuration reference](https://docs.npmjs.com/cli/v11/using-npm/config/).
- Song and others, [VeilPRBench](https://arxiv.org/abs/2612.05271), December 2026. Preprint.
- Isbarov and others, [GitInject](https://arxiv.org/abs/2606.09935), June 2026, revised in November. Research paper.
- Microsoft, [Securing CI/CD in an agentic world](https://microsoft.com/en-us/security/blog/2026/06/05/securing-ci-cd-in-agentic-world-claude-code-github-action-case), 5 June 2026. Vendor research.
- Meta, [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/), 31 October 2025.
- Cloud Security Alliance, [Prompt injection in AI-powered GitHub Actions](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-github-actions-security-20260503-csa-st/), May 2026. Research note.
- GitHub, [security architecture of Agentic Workflows](https://github.blog/ai-and-ml/generative-ai/under-the-hood-security-architecture-of-github-agentic-workflows/), March 2026, [workflow lockfiles](https://blog.github.com/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/), October 2026, [the change to `pull_request_target`](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/), December 2026, and [its documentation](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target).
- Du and others, [Reducing False Positives in Static Bug Detection with LLMs](https://arxiv.org/html/2601.18844v1), January 2026. Research paper by Fudan University and Tencent.
- Liu and others, [What the Model Cannot See](https://arxiv.org/abs/2612.00086), December 2026. Preprint.
- Siddiq and others, [Security in the Age of AI Teammates](https://arxiv.org/html/2601.00477v1), January 2026. Preprint.
- NIST, [DevSecOps reference model](https://pages.nist.gov/nccoe-devsecops/example-implementation-1-2/notational-reference-model.html). Public guidance, still being extended.

*Disclosure: this article was drafted with the help of Claude, an AI system made by Anthropic, which also makes Claude Code.*
