# Planerix Pro Personal 1.5 · Try a decision

[Download the examples pack](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.5.0/Planerix-Pro-Examples-1.5.0.zip) and unzip it separately. The six new source CSVs are [here](../personal/1.5.0/cases). Open Planerix-Offer-Lab.html in a browser. Use English, Polish or Russian. Choose Estimate, Team, Beauty or Campaign. The first two share one event. Adjust offer searches whole percentage steps. Test late payment before agreeing an advance. The cash check covers the period before the final customer payment. The printout includes internal costs. Do not send it to customers.

For a guided review use one Personal plugin ZIP in a supported chat. Paste the figures or attach one of the files below if the chat supports it. All data is fictional. Replace one scenario at a time with anonymized totals. Do not put these files into the monthly journal importer. The journal accepts its own template only.

| File | Ask | Expected result |
|---|---|---|
| event.csv | Can we offer 10% off and take a 30% advance? Food is paid first. Other costs follow final collection. Ignore taxes and fees. | Costs 4,080 PLN. Margin 24.44%. Reserve gap 200. Try 9% off and 34% down. Margin 25.27%, final payment 3,603.60. |
| team.csv | What does each team cost per month? Use the single team commission once. | REST 11,520 PLN with 4,680 available. Beauty 7,800 PLN, 800 above its limit. |
| openings.csv | Compare the limited offer with regular sales in each alternative. | A adds 220 PLN, B loses 60. These are alternative assumptions about one shift. |
| stock.csv | Convert usage to supplier packs. Assume timely stock, no delivery fee or minimum. | Beauty 3 packs for 90 PLN. REST 4 packs for 168. |
| variance.csv | What is the overrun after removing the fulfilled part of the order? | 5,500 PLN at completion vs 5,300 revised. The gap is 200. |
| timing.csv | Start at 1,500 PLN with 1,000 reserve. Compare normal_day and late_day as alternatives. | First breach on day 2. Normal reserve gap 200, late gap 1,960. Both end at 2,820. |

Use the same currency and confirmed tax basis. The payroll examples use full employer cost, excluding separately listed commissions and bonuses. The figures are planning aids. A person should check the source records and applicable accounting, tax and payroll treatment before using a result.

## More examples · Five checks you can reproduce

Open Planerix-Review.html for the monthly CSV importer. Select your product and download its synthetic template. The five raw examples below serve separate calculations.

These examples are synthetic. Download a Personal plugin separately. Where your ChatGPT account supports ZIP import, install just the plugin ZIP. Extract this example pack separately. Open Planerix-Pro-Interactive.html in a browser to explore 33 precomputed examples and change selected assumptions. The preview needs no network and does not read your documents.

## Try a document

Attach one CSV file to a conversation with the corresponding plugin if your host supports file analysis. Otherwise paste its rows as a labelled table. All monetary values in the CSV files are in major units of PLN. A blank is unknown. Use a single currency, location and period. Never post customer data in a public issue.

### Beauty Pro · beauty-loyalty.csv

How many customers returned within 60 days? How many genuinely additional visits cover the cost of the program? Show what the report cannot prove.

**Check** · 80 / 200 = 40% of customers returned. 50 / 200 = 25% redeemed. Rewards plus fixed costs total 800 PLN, requiring 20 additional visits at 40 PLN each. The 105 repeat visits alone do not establish incremental demand.

### REST Pro · rest-offer.csv

The groups were distinct and independently randomized. Was this single preplanned 30-day offer worth scaling? Show the contribution bridge, how much conversion changed, and the number of paying guests needed to break even.

**Check** · 20% vs 15% is an increase of 5 percentage points. The offer contributes 6,500 PLN less 700 PLN in spend. Control contributes 6,000 PLN. The difference is −200 PLN. The offer needs at least 104 conversions to cover 6,700 PLN at 65 PLN each.

### LEG Pro · leg-cash.csv

There are no other movements. At which day-end do we first fall below the reserve? What is the smallest buffer that closes the gap?

**Check** · 300 PLN at day 2 is 200 PLN below reserve. Day 5 closes at 1,500 PLN. These are closing balances. Intraday liquidity is untested.

### All three · vat-lines.csv

Group these lines by the supplied VAT rates. Round the tax on each line half up to grosze. Subtract the credit once and cite the source lines.

**Check** · Lines L1 and L3 together give 900 net, 207 VAT and 1,107 gross. L2 gives 500 net, 40 VAT and 540 gross. Total PLN 1,400 + 247 = 1,647. Rates are fictional inputs for the exercise. Verify classification, rounding and local obligations with a qualified professional.

### All three · monthly-plan.csv

What volume breaks even, what does feasible capacity support, and what price would deliver our target at existing capacity? Draft a one-page operating plan and list the assumptions we still need.

**Check** · 100 units break even. 120 units earn 2,000 PLN before unlisted costs and taxes. 130 units would meet the target but exceed capacity. The minimum net price at capacity is 188.34 PLN assuming the unit cost stays flat.

## Read results carefully

The downloadable Personal editions guide the assistant in your chat. File interpretation depends on the host and the input quality. Ask for the sheet, rows or page behind each figure and compare the result with your source. The offline preview illustrates a separately implemented MCP interface. The ZIP does not connect to a live Planerix server. For help, use help@planerix.com with fictional figures.
