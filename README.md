![Planerix Business Experts. Synthetic examples show 1,340 PLN in salon contribution, 120 PLN retained on a restaurant check and 1,300 PLN in open receivables.](docs/planerix-business-experts.png)

<p align="center">
  <a href="#choose-a-plugin"><strong>Download</strong></a> &nbsp; · &nbsp;
  <a href="#try-a-case">Try a case</a> &nbsp; · &nbsp;
  <a href="#business-experts">All 8 workflows</a> &nbsp; · &nbsp;
  <a href="#install-with-claude-code">Claude Code</a> &nbsp; · &nbsp;
  <a href="https://github.com/Planerix/planerix-experts/issues/new/choose">Give feedback</a>
</p>

# Planerix Business Experts

**A matching amount can be misleading.** A restaurant collects 150 PLN, refunds 30 and sees a deposit for 70. How much did it keep? Which payment reached the bank? Try the example below and check where the evidence runs out.

## Choose a plugin

| ChatGPT Personal | What you can check | Download | MCP video |
| :--- | :--- | :--- | :--- |
| **Beauty Pro** | Service margins, available slots, repeat visits | [Beauty ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.0.0/Planerix-Beauty-Pro-Personal.zip) | [Watch 1:29](https://beauty-mcp.planerix.com/review/f8528a049918fa3d782b.webm) |
| **REST Pro** | Menu costs, reservations, split checks and refunds | [REST ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.0.0/Planerix-REST-Pro-Personal.zip) | [Watch 1:29](https://rest-mcp.planerix.com/review/eba052722de951db4bb3.webm) |
| **LEG Pro** | Open invoices, receipts, supplier discrepancies | [LEG ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.0.0/Planerix-LEG-Pro-Personal.zip) | [Watch 1:29](https://leg-mcp.planerix.com/review/9994b2f773ca6c6f08fc.webm) |

**Install in ChatGPT** — Download one ZIP and keep it compressed. In [Plugins](https://chatgpt.com/plugins), if your account supports ZIP import, choose **Add → Upload plugin archive**. Select the ZIP, add and connect it, then start a new chat. You can also read the instructions for [Beauty](docs/personal/beauty.md), [REST](docs/personal/rest.md) or [LEG](docs/personal/leg.md) before installing.

The [Personal downloads](https://github.com/Planerix/planerix-experts/releases/tag/pro-personal-v1.0.0) use anonymous figures you provide in the conversation. They have no connection to Planerix, your bank or your booking system. The videos replay separate Model Context Protocol (MCP) tools with synthetic inputs. Each shows five calculations and three cases where the tool rejects incomplete or inconsistent inputs.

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
