# Problem: Customer orders

> **Step 1 of the RGF method: understand the problem.**
>
> Module: `orders` · Started: 2026-12-14 · _Worked example: a small water-delivery business._

## Context

Customers order water jugs by phone and WhatsApp. The office writes each order
in a shared spreadsheet and the drivers get a printed list every morning. The
business went from 40 to 180 orders a day in a year, and the spreadsheet no
longer keeps up.

## Who has the problem

| User          | What they need                                       | How they solve it today                                   |
| ------------- | ---------------------------------------------------- | --------------------------------------------------------- |
| Office staff  | Capture an order fast while the customer is talking  | Type it in a spreadsheet tab, then copy it to the day tab |
| Drivers       | Know what to deliver, where, and what is already paid | A printed list, updated by phone during the day           |
| Owner         | See how many orders are pending or late today        | Counts rows by hand at the end of the day                 |

## Evidence

- Over two weeks, 23 orders were delivered twice or not at all (office log).
- Capturing an order takes 2–4 minutes; customers hang up while waiting.
- "I call the office five times a day to ask if an order was cancelled." (driver interview)

## Cost of not solving it

About 11 failed deliveries a week, each one a refund or a lost customer, plus
roughly 2 hours a day of office time spent copying and calling.

## How we will know it is solved

| Metric                          | Today     | Target   |
| ------------------------------- | --------- | -------- |
| Time to capture an order        | 2–4 min   | < 45 s   |
| Failed deliveries per week      | ~11       | < 2      |
| Calls from drivers to the office | ~25 / day | < 5 / day |

## Constraints

- Drivers use low-end Android phones with patchy signal.
- Office staff are not technical; training time is one afternoon.
- Must launch before the summer peak (March).

## Open questions

_None. Resolved during interviews on 2026-12-10._

---

### Ready to move on when

- [x] Every user in the table was talked to (or observed) at least once.
- [x] The problem can be explained in one sentence without naming a feature.
- [x] There is at least one metric with a current value.
- [x] The person who owns the problem agrees with this page.
