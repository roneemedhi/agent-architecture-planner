# Agent Architecture Planner

> Agent, or just agentic? Design the simplest safe system that does the job.

Teams overbuild multi-agent systems for single-task jobs, then inherit the cost, latency and failure modes. This planner helps you choose an architecture with autonomy and control trade-offs, gates and failure modes in one plan.

🚀 **Live Interactive Demo:** [Launch App](https://agentarch.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![Agent Architecture Planner blueprint showing sense, decide, act and verify swimlanes with the approval gate](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

Builders and AI architects scoping a new agent workflow, especially where a human approval point matters.

## What it does

- Architecture blueprint, sense, decide, act and verify swimlanes with the approval gate drawn in.
- Autonomy and capacity scoring, single agent against multi-agent, in the open.
- Load sample or enter your own inputs, state saves on this device only.
- Recommendations with export report and copy summary.
- AI Concept Atlas, 710 terms, English, Hindi and Spanish.

## What to try first

1. Describe the workflow and where a human must approve.
2. Compare the simplest architecture against a multi-agent one.
3. Export the plan with gates and failure modes named.

## Status

Free to use, no sign-up, no payments. Premium help is enquiry only via [productbyronee.me](https://productbyronee.me).

## Run locally

```bash
python3 -m http.server 8000
# visit http://localhost:8000
npm test
```

## Tech stack

JavaScript, HTML and CSS, static site with no backend and no database. State saves on your device only. Searchable AI Concept Atlas, 710 terms across 12 categories, verified in source. English, Hindi and Spanish, dark and light, reduced-motion support.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, keep changes focused, and describe how you tested them. Never commit secrets, API keys or personal information.

## Licence

MIT, see [LICENSE](LICENSE).
