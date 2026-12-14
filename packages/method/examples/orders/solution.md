# Solution: Customer orders

> **Step 2 of the RGF method: find the solution.**
>
> Module: `orders` · Problem: [problem.md](./problem.md)

## Summary

A shared order list that the office fills in while on the phone and drivers
check on their phones, where every order has a clear status (pending, on the
way, delivered, cancelled) and payment state.

## Options considered

| Option                         | Pros                           | Cons                                              | Decision |
| ------------------------------ | ------------------------------ | ------------------------------------------------- | -------- |
| Keep the spreadsheet, add rules | No cost, no training           | Does not fix copying or the driver's stale list    | Rejected |
| Off-the-shelf delivery app     | Fast to start                  | Monthly cost per driver, no fit for jug deposits  | Rejected |
| Orders module in our panel     | Fits the process, one source of truth | Needs building (≈ 3 weeks with rgf-ds)        | **Chosen** |

## Chosen solution

1. The office opens **Orders** and presses **New order**. A short form asks for
   the customer, number of jugs, delivery date and whether it is paid.
2. The order appears in the list as **Pending**, for everyone, right away.
3. Drivers filter the list to today and mark each order **Delivered**.
4. Cancelling an order asks for confirmation and keeps it in the list as **Cancelled**.

## What rgf-ds already gives us

| Part of the solution | rgf-ds pattern / components           | Gap                     |
| -------------------- | ------------------------------------- | ----------------------- |
| Order list           | `data-table`: DataTableShell, StatusPill | None                  |
| Today / this week    | Period filter built into DataTableShell | None                  |
| New order            | `form`: Field, Input, Select, DatePicker, Sheet | None          |
| Order detail         | `detail`: Card, Item, StatusPill, Button | None                 |
| Cancel order         | AlertDialog                           | None                    |

## Out of scope

- Customer-facing ordering (customers keep calling).
- Route optimization for drivers.
- Online payments.

## Risks and assumptions

- Assumes drivers have signal at least between deliveries; the list must load fast on 3G.
- Office staff may keep the spreadsheet "just in case" for the first weeks.

---

### Ready to move on when

- [x] At least two options were compared, with a reason for the choice.
- [x] Every part of the solution maps to an rgf-ds pattern, or the gap is written down.
- [x] Out of scope is agreed with the owner of the problem.
