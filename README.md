# Planerix Business Experts

Which sales can you tie to a campaign? Did a busier week leave less after ingredients? How many appointments actually happened after rescheduling? This collection of eight English workflows helps owners, operators, marketers and bookkeeping teams work through those questions. They can answer in the language you use.

[Download the ChatGPT and Claude editions and try the six-report example](https://github.com/Planerix/planerix-experts/releases/latest). These are direct downloads from Planerix.

## A first review

Paste the relevant redacted rows as labelled tables directly in one request. Include stable anonymous IDs and the reporting date. This edition works on the figures you provide in the request and does not extract attachments or review chat history.

Try one of these fictional requests.

- “Restaurant owner. During five trading days we sold 50 portions at 40 PLN, with ingredient cost 23 each. Then we sold 56 at 44, ingredients 34 each, and spent 125 on advertising. No earlier ad spend. Explain the change.”
- “Salon manager. Appointment V1 moved from Tuesday to Friday and was completed. Its payment P1 was 100 PLN. Refund R1 against P1 was 30 PLN. Show the visit count and retained cash.”
- “Bookkeeping. Invoice A was 1,200 PLN and 800 was explicitly allocated to it. A separate 400 PLN bank line lacks a reference. What is outstanding and what evidence should I request?”

## Choose a workflow

| Workflow | Example decision |
|---|---|
| [Planerix Report Review](skills/planerix-graph/SKILL.md) | Reconcile reports across operations, payments and marketing |
| [Restaurant Owner](skills/restaurant-owner/SKILL.md) | Explain a change in restaurant sales, dish contribution or ingredient costs |
| [Restaurant Manager](skills/restaurant-manager/SKILL.md) | Plan a restaurant shift with reservations, table capacity, walk-ins, staffing, kitchen constraints and stock |
| [Restaurant Marketing](skills/restaurant-marketing/SKILL.md) | Measure restaurant marketing against reservations, seated parties and paid checks |
| [Salon Owner](skills/salon-owner/SKILL.md) | Calculate salon service economics, staff time, material cost and the minimum extra appointments needed to justify a promotion |
| [Salon Manager](skills/salon-manager/SKILL.md) | Review appointment histories and availability for a beauty or tattoo studio |
| [Salon Marketing](skills/salon-marketing/SKILL.md) | Measure salon campaign receipts, Direct referrals, new visits and repeat customers |
| [LEG Reconciliation](skills/leg-reconciliation/SKILL.md) | Prepare a document and payment review for an owner or bookkeeper |

## What to expect

Start with the business decision, branch, dates, currency and available figures. A joint review returns a source inventory, confirmed paths, unresolved links, formulas, reconciled amounts and the next check to make. Ask for the working graph in JSON to inspect nodes and edges. The seven attribution models describe how to allocate value. Only a credible comparison can address causation.

There is no live Planerix connection, automatic import, bank access or write-back. Confirm the results with the original records and a qualified reviewer before accounting, tax or legal decisions. Never provide private identifiers or credentials. All examples are fictional.

## Install with Claude Code

Add the Planerix marketplace, then install the package in the scope of your choice.

```sh
claude plugin marketplace add Planerix/planerix-experts
claude plugin install planerix-experts@planerix
```

Start a new session and try `/planerix-experts:planerix-graph`. You can also read a workflow directly from the skills directory. This is a publisher-maintained marketplace. An installation through this repository is independent of the Anthropic directory.

[Worked examples](EXAMPLES.md) · [Privacy](PRIVACY.md) · [Terms of use](LICENSE)

For support use help@planerix.com with a fictional example.
