# Planerix Pro Personal 1.4 for ChatGPT

**22 December 2026 · Product news · Planerix**

A restaurant promotion brought in 20 more buyers. It also left the restaurant with 500 PLN less. Would you run it again?

We built three Personal plugins to help teams check decisions like this. With version 1.4, you can import monthly figures into a separate offline journal and see how a decision held up. Try any of the questions below in ChatGPT using the matching plugin. All figures here are fictional.

[Get the 1.4 release and checksums](https://github.com/Planerix/planerix-experts/releases/tag/pro-personal-v1.4.0) · [Download five CSV exercises](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.4.0/Planerix-Pro-Examples-1.4.0.zip) · [Download the offline journal](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.4.0/Planerix-Review.html)

## Planerix REST Pro

### Did the promotion earn its place on the menu?

> We invited 500 guests to each of two offers. For A, 100 bought a meal with 65 PLN left per buyer after discounts and variable costs. For B, 120 bought with 50 PLN left each. Each offer cost 500 PLN to promote. Compare contribution per invited guest. How many buyers would B need to match A?

**A earned 12 PLN per invitation. B earned 11 PLN.** After campaign spend, A contributed 6,000 PLN and B contributed 5,500 PLN. At the same margin, B needs 130 buyers to tie. Before repeating it, check whether the groups and time windows were comparable.

[Download REST Pro ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.4.0/Planerix-REST-Pro-Personal.zip) · [Restaurant guide](../personal/rest.md)

## Planerix Beauty Pro

### Is the salon earning 110 PLN an hour or 88?

> Our team was scheduled for 100 hours and booked for 80. We had 8,800 PLN left after direct costs. Compare contribution per booked hour with contribution per staffed hour. How many extra visits at 100 PLN contribution each would bring the staffed rate to 90 PLN, with no extra shifts?

**Both rates are correct.** The 110 PLN booked rate describes time with clients. The 88 PLN staffed rate includes gaps in the calendar. Two more visits cover the 200 PLN gap if they fit into existing shifts. Check the duration and cleanup time before opening new slots.

[Download Beauty Pro ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.4.0/Planerix-Beauty-Pro-Personal.zip) · [Salon guide](../personal/beauty.md)

## Planerix LEG Pro

### Does a matching bank transfer close an invoice?

> Invoice A is 1,500 PLN. A verified 400 PLN payment belongs to A. Another 1,100 PLN transfer has no allocation. What can we mark as paid? Then recalculate if a payment breakdown assigns 250 PLN to A and 850 PLN to invoice B.

**A still has 1,100 PLN open until the allocation arrives.** Once the breakdown is verified, A has 850 PLN open. To compute the balance on B, you still need its amount and any other allocations. Keep the evidence for your bookkeeper.

[Download LEG Pro ZIP](https://github.com/Planerix/planerix-experts/releases/download/pro-personal-v1.4.0/Planerix-LEG-Pro-Personal.zip) · [Bookkeeping guide](../personal/leg.md)

## Try one decision this month

1. Download one plugin ZIP and leave it compressed. In [ChatGPT on the web](https://chatgpt.com/plugins), choose **Add → Upload plugin archive** if your workspace supports it. Connect the plugin and start a new chat.
2. Paste a question above. Compare the calculation with the worked answer. For your own business, use anonymized totals only. Personal has no live access to your accounts, POS, bank or booking calendar.
3. Open the **offline journal** locally. Select your product and get its **Monthly CSV** template. Use one location per file, preview the import, confirm the company, then export the journal to keep your history. The five exercises above use separate formats.
4. Bring back a verified result next month. Did the measure improve? What happened to costs or capacity? Record any missing evidence before changing the plan.

## Discuss a decision with the Planerix team

- [What do you recalculate every month?](https://www.reddit.com/r/Planerix/comments/1yr6p1i/what_business_decision_do_you_find_yourself/) Bring a restaurant, salon or bookkeeping question to r/Planerix.
- [Which hours count when you plan a shift?](https://www.reddit.com/r/PlanerixBeauty/comments/1yr6ma5/our_salon_earns_110_pln_per_booked_hour_why_does/) Compare the 88 and 110 PLN rates in r/PlanerixBeauty.
- [Would you repeat a promotion that brought in more buyers but left less money?](https://www.reddit.com/r/PlanerixREST/comments/1yr6zz0/our_restaurant_promotion_brought_in_20_more/) Work through the numbers in r/PlanerixREST.
- [Does a matching transfer close an invoice?](https://www.reddit.com/r/PlanerixLEG/comments/1yr6zzc/a_transfer_matches_the_open_balance_exactly_would/) Discuss what counts as evidence in r/PlanerixLEG.

Use fictional figures only. Reddit discussions are public.

Have a case that produces a surprising answer? [Share a fictional example with the team](https://github.com/Planerix/planerix-experts/issues/new/choose). Keep names, identifiers and original financial records out of public issues.
