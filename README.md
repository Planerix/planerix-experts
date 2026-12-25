![Planerix Business Experts. Synthetic examples show 1,340 PLN in salon contribution, 120 PLN retained on a restaurant check and 1,300 PLN in open receivables.](docs/planerix-business-experts.png)

<p align="center">
  <a href="#choose-a-plugin"><strong>Download</strong></a> &nbsp; · &nbsp;
  <a href="#try-a-case">Try a case</a> &nbsp; · &nbsp;
  <a href="#business-experts">All 8 workflows</a> &nbsp; · &nbsp;
  <a href="#install-with-claude-code">Claude Code</a> &nbsp; · &nbsp;
  <a href="https://github.com/Planerix/planerix-experts/issues/new/choose">Give feedback</a>
</p>

# Planerix Business Experts

**25 Dec 2026 · [Planerix Pro Personal 1.5 for ChatGPT](docs/news/planerix-pro-1.5.md)**

A customer wants 10% off an event for 40. Can you pay the team, buy supplies and keep a 25% margin? [Download Offer Lab](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-Offer-Lab.html) and open it locally. Try **Adjust offer**, then change when the client pays. Use English, Polish or Russian.

**Start with a public business link, a question or a redacted report.** Beauty Pro, REST Pro and LEG Pro help you decide what to fix first. Try the [1.5 example pack](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-Pro-Examples-1.5.0.zip) with 11 CSV files, Offer Lab, the monthly journal and a preview of 33 synthetic cases.

**Community discussions** · [Planerix](https://www.reddit.com/r/Planerix/) · [Beauty](https://www.reddit.com/r/PlanerixBeauty/) · [REST](https://www.reddit.com/r/PlanerixREST/) · [LEG](https://www.reddit.com/r/PlanerixLEG/)

## Choose a plugin

| ChatGPT Personal | What you can check | Download | MCP video |
| :--- | :--- | :--- | :--- |
| **Beauty Pro** | Price a package, compare discounts and budget commissions and supplies | [Beauty ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-Beauty-Pro-Personal.zip) | [Watch 1:29](https://beauty-mcp.planerix.com/review/f8528a049918fa3d782b.webm) |
| **REST Pro** | Quote a catered event, budget shifts and order recipe ingredients | [REST ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-REST-Pro-Personal.zip) | [Watch 1:29](https://rest-mcp.planerix.com/review/eba052722de951db4bb3.webm) |
| **LEG Pro** | Trace cost overruns, payroll dates and cash reserve gaps | [LEG ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-LEG-Pro-Personal.zip) | [Watch 1:29](https://leg-mcp.planerix.com/review/9994b2f773ca6c6f08fc.webm) |

**Install in ChatGPT** — Download one ZIP and keep it compressed. In [Plugins](https://chatgpt.com/plugins), if your account supports ZIP import, choose **Add → Upload plugin archive**. Select the ZIP, add and connect it, then start a new chat. You can also read the instructions for [Beauty](docs/personal/beauty.md), [REST](docs/personal/rest.md) or [LEG](docs/personal/leg.md) before installing.

The [Personal downloads](https://github.com/Planerix/planerix-experts/releases/tag/pro-personal-v1.5.0) use anonymized inputs in your chat. File analysis, web search and scheduling depend on the features your host makes available. They have no connection to Planerix, your bank or your booking system. The videos replay the original 1.0 Model Context Protocol (MCP) tools with synthetic inputs. Each shows five calculations and three cases where the tool rejects incomplete or inconsistent inputs.

## New in 1.5 · Price the work and plan the payments

Each plugin now includes six skills. Three new planning workflows join company mapping, report review and outcome tracking. Start with one question and the figures you already know.

| Ask | Try it with fictional data |
|---|---|
| Would those two slots have filled without the discount? | [Beauty openings](personal/1.5.0/cases/openings.csv) |
| What is the smallest advance that protects the reserve? | [REST event](personal/1.5.0/cases/event.csv) |
| Can we afford an extra paid hour for the whole team? | [Team budget](personal/1.5.0/cases/team.csv) |
| How many packs do we need after yield and available stock? | [Supply plan](personal/1.5.0/cases/stock.csv) |
| Did we count the same purchase order and invoice twice? | [LEG overrun](personal/1.5.0/cases/variance.csv) |
| What if the final receipt comes after payroll? | [LEG payment calendar](personal/1.5.0/cases/timing.csv) |

[Expected results and assumptions](personal/1.5.0/start.md) · [Rebuild the release](personal/1.5.0/README.md) · [Previous release notes](docs/news/planerix-pro-1.4.md)

Team costs are planning estimates using the employer costs you supply. Verify actual pay, tax treatment and payment terms separately. The offline simulator is a separate example. It does not send quotes or update accounts. Keep printed cost sheets internal.

## Bring monthly results into the journal

[Download the offline journal](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-Review.html) and open it locally. Select Beauty, REST or LEG. In **Monthly CSV**, download your example and replace the synthetic rows with your own anonymous monthly KPI values. The template uses PLN, decimal points and one location per file.

Preview the scope, months, verified observations and guardrail breaches. A conflict rejects the whole import. Keep an unknown result blank and set verified to false. Confirm the company before merging, then export the journal to keep your history. The five raw CSV walkthroughs below are separate calculation exercises.

### Compare verified months

**Did the improvement hold up?** Open the [offline journal](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-Review.html). Select your product, replace the example values and add a verified month. Set the guardrail and compare the next period. A breach pauses the recommendation even when the target is reached.

The journal shows up to three similar past observations and traces each decision to its report. Numeric similarity helps you choose cases to inspect. It cannot establish causation. Export the journal to keep it. Use a separate file for each company and location.

**Developers** can also try the [local MCP preview](connected/README.md). It checks Planerix owner membership on every call and stores outcomes in a private local SQLite file. An optional local Qdrant index ranks numeric vectors for earlier verified cases. Tests use synthetic membership responses. Live authorization is pending. This optional process is separate from the Personal downloads.

### Review a single month

Ask **“Turn this report into a portable company snapshot. Which experiment should we check next?”** Keep the snapshot and bring it back with your next redacted report. Each plugin can now track the decision, baseline, target, result and source. No background sync or model training.

[Download the offline review card](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-Review.html) and open it locally. Try one of three synthetic examples. Change the values and export a private JSON file to resume one metric later. The optional priority score uses your evidence ratings and previous target attainment. A higher score does not prove a business effect.

| Workflow | Example | Decision |
| --- | --- | --- |
| [Beauty](docs/personal/beauty-outcome.md) | 80 → 88 PLN per staffed hour | Check the 2 PLN gap to target |
| [REST](docs/personal/rest-outcome.md) | 12 → 11 PLN per eligible guest | Check costs before repeating the offer |
| [LEG](docs/personal/leg-outcome.md) | 1,400 → 350 PLN unmatched | Check the remaining links and verify matches |

## Company research and calculations

**Company map.** Start your first message with a public business profile or a name and city. Ask which links lead to the official site, the relevant directory and the next step for a customer. Check claimed hours and offers against dated sources. The workflow asks for three to five comparable businesses before drawing a numeric comparison. It marks restricted pages as unknown and suggests two tests and a first draft. You stay in control of follow-ups.

> Map my business from this public link. Check our listings, compare equivalent local offers and show me the first change you would make. Give me the source behind each finding and a two-week test.

[Salon intake](docs/personal/beauty-map.md) · [Restaurant intake](docs/personal/rest-map.md) · [Business and bookkeeping intake](docs/personal/leg-map.md)

**Bring a document.** Where supported, select a redacted spreadsheet or readable PDF and ask for the relevant sheet, page or row behind each figure. The workflow flags unreadable portions and missing evidence. If access is limited, paste the relevant rows. Keep confidential records and identifiers private. Confirm a reminder only if you want one. A proposed follow-up date does not schedule a task.

**Test the numbers.** All three include monthly planning, break-even and VAT arithmetic using supplied rates. Beauty and REST also cover reward costs and marketing tests. LEG separates open amounts, collection scenarios and cash timing. Ask for a short answer first, then a formula, assumptions and a specific next action.

| Try this fictional question | What to check |
| --- | --- |
| [Beauty · Are 105 repeat visits enough?](examples/beauty-loyalty.csv) | 800 PLN in rewards and program costs need 20 genuinely extra visits at 40 PLN contribution each. |
| [REST · Is higher conversion profitable?](examples/rest-offer.csv) | Conversion moved from 15% to 20%. After extra spend, the offer left 200 PLN less than control. |
| [LEG · Could cash fall below reserve?](examples/leg-cash.csv) | The business finishes with 1,500 PLN but misses the reserve by 200 PLN on day two. |
| [VAT · Which basis applies?](examples/vat-lines.csv) | With the supplied fictional rates and a credit applied once, 1,400 PLN net plus 247 PLN VAT gives 1,647 PLN gross. |
| [Plan · Can capacity cover the target?](examples/monthly-plan.csv) | Break-even needs 100 units. The target needs 130 and the team can handle only 120. |

[All walkthroughs](examples/START-HERE.md) · [Download the interactive examples](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-Pro-Examples-1.5.0.zip) · [Previous Personal ZIPs](https://github.com/Planerix/planerix-experts/releases/tag/pro-personal-v1.4.0)

The separate offline preview uses precomputed examples and adjustable assumptions. The Personal plugins provide instructions for ChatGPT. They do not install the interactive MCP interface or connect to live business accounts.

## Try a case

Copy a request into the corresponding plugin. Expand the answer to check the arithmetic. All figures below are fictional.

### Beauty Pro

**Who should get the discount?**

```text
Our salon has 8 bookings at 200 PLN and 4 open slots.
A 15% offer brings in 2 more completed visits in either scenario.
Each visit costs 60 PLN in materials and variable pay. No campaign fee.
Compare giving everyone the offer with discounting only the 2 extra visits.
What changes if we keep the 8 existing bookings at full price?
```

<details>
<summary><strong>Check the result</strong> · What does the offer cost?</summary>

| Offer | Calculation after direct costs | Contribution |
| --- | --- | ---: |
| No promotion | 8 × (200 − 60) | 1,120 PLN |
| All ten visits | 10 × (170 − 60) | 1,100 PLN |
| Two extra visits only | 8 × (200 − 60) + 2 × (170 − 60) | **1,340 PLN** |

The targeted offer preserves **240 PLN** on the eight visits already booked. A blanket discount leaves the salon 20 PLN below its original contribution despite two more visits. Fixed overhead still needs to be covered.

[Discuss salon discounts on Reddit](https://www.reddit.com/user/Planerix/comments/1yr185y/can_a_salon_measure_true_visit_profitability/)

</details>

### REST Pro

**When does a payment count as settled?**

```text
One restaurant, one shift, PLN. Party V1 has check O1 for 150.
P1 captured 100 for O1. P2 captured 50 for O1.
R1 refunded 30 against P1. Bank deposit B1 is 70 with no reference.
At close, show retained payments and explain what B1 proves.
```

<details>
<summary><strong>Check the result</strong> · Can we match the deposit?</summary>

The restaurant retained **120 PLN** across the two payments. P1 accounts for 70 after its refund and P2 for 50. B1 happens to equal the remainder of P1. Keep the deposit separate until a payout report or another reliable reference connects them. Counting B1 again would inflate the result to 190 PLN.

[Discuss split checks on Reddit](https://www.reddit.com/user/Planerix/comments/1yr18w2/from_reservations_to_paid_checks_restaurant/)

</details>

### LEG Pro

**Which invoices are overdue?**

```text
At today's cutoff, receivables in PLN are I1 for 1,200, due 10 days ago,
and I2 for 900, due in 5 days. Allocation A1 applies 800 from P1 to I1.
Another receipt P2 for 400 has no reference. No credits or other events.
Show open, overdue and unallocated amounts separately.
```

<details>
<summary><strong>Check the result</strong> · Can the overdue invoice be closed?</summary>

I1 has **400 PLN overdue**. I2 has **900 PLN open** and is still within terms. Together they leave **1,300 PLN open**. P2 remains a separate unallocated receipt of 400 PLN. An approved allocation to I1 would bring total open receivables down to 900 PLN.

[Discuss payment evidence on Reddit](https://www.reddit.com/user/Planerix/comments/1yr194m/when_is_an_invoice_actually_settled_lets_check/)

</details>

## Business Experts

For a review across departments, use the [eight-workflow collection](https://github.com/Planerix/planerix-experts/releases/tag/v1.0.0). The [fictional bistro pack](https://github.com/Planerix/planerix-experts/releases/download/v1.0.0/Planerix-Demo-Reports.zip) includes six reports, an allocation table and a graph you can check against your answer.

[ChatGPT ZIP](https://github.com/Planerix/planerix-experts/releases/download/v1.0.0/Planerix-ChatGPT-1.0.0.zip) · [Claude Code ZIP](https://github.com/Planerix/planerix-experts/releases/download/v1.0.0/Planerix-Claude-1.0.0.zip) · [Standalone instructions](https://github.com/Planerix/planerix-experts/releases/download/v1.0.0/Planerix-Business-Experts.md) · [More worked examples](EXAMPLES.md)

<details>
<summary><strong>Explore the eight workflows</strong></summary>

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

</details>

Begin with one business decision, branch, cutoff, currency and comparable figures. Paste labelled, redacted tables directly into one request with stable anonymous IDs. For a joint review, ask for a source list, confirmed links, gaps, formulas and the next check. Ask for the graph in JSON to inspect nodes and edges. The seven attribution models allocate value. Measuring cause and effect requires a credible comparison.

## Install with Claude Code

Add the Planerix marketplace, then install the package in the scope of your choice.

```sh
claude plugin marketplace add Planerix/planerix-experts
claude plugin install planerix-experts@planerix
```

Start a new session and try `/planerix-experts:planerix-graph`. You can also read a workflow directly from the skills directory. This is a publisher-maintained marketplace. An installation through this repository is independent of the Anthropic directory.

## Share a case

Found a calculation that needs a better explanation? [Send a fictional example](https://github.com/Planerix/planerix-experts/issues/new/choose) with your expected result. If one of these checks helped you, **star this repository** so you can find it again.

Keep real customer records, financial documents, private messages, identifiers and credentials out of examples and issues. Your assistant provider processes your conversation under its own terms. Have a qualified reviewer check accounting, tax or legal decisions against the original records.

[Planerix](https://planerix.com) · [Privacy](PRIVACY.md) · [Terms of use](LICENSE) · [Support](mailto:help@planerix.com)
