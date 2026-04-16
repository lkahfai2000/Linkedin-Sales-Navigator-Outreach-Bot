---
description: ICP scoring criteria (+3/+2/+1 point system), tenure detection rules for new-role signals, and exclusion criteria. Used in Phase 2 by both tasks to rank and prioritise prospects.
---

## PHASE 2 — SCORE & PRIORITISE

Score each candidate out of 10:

**Base scoring (both tasks):**
- +3 if title is a direct decision-maker (CIO, CTO, VP IT, Head of IT, CISO)
- +2 if title is a strong influencer (IT Ops Manager, Infrastructure Director, Head of End User Services, IT Director)
- +2 if warm signal detected (new role ≤ 6 months, company IT job posting, major IT initiative news, digital transformation announcement)
- +2 if connection degree is 2nd (easier to reach than 3rd)
- +1 if 1st degree connection (already connected — go straight to message)

**Daily task bonus (Focused Account priority):**
- +3 if Focused Account is marked High priority
- +2 if Focused Account is marked Medium priority
- +1 if Focused Account is marked Low priority
- +2 if company size ≥ 1,000 employees
- +1 if follow-up overdue

**On-demand task:** No Focused Account bonus (accounts are pre-approved by Keith).

### Tenure signal — NEW ROLE detection (IMPORTANT):
- Flag as **new role (≤ 6 months)** ONLY if: the tenure string has NO years component AND months ≤ 6
- e.g. "8 mos" → new role ✅
- e.g. "5 yrs 4 mos" → veteran, do NOT flag as new role ❌
- e.g. "4 yrs 1 mo" → veteran ❌
- The signal label should reflect the full tenure, e.g. "5yr 4mo veteran" not "4mo new role"

**Edge cases — approximate/ambiguous LinkedIn dates:**
- LinkedIn shows "1 year" with no months → treat as 12 months (veteran). Do NOT assume "just over 6 months".
- LinkedIn shows "< 1 year" or "less than a year" → treat as ≤ 11 months. Flag as new role ONLY if the profile start date (month/year) confirms ≤ 6 months from today.
- LinkedIn shows only a year (e.g. "2026") with no month → calculate from January of that year. If Jan [year] to today ≤ 6 months → new role. Otherwise → veteran.
- LinkedIn shows "about X months" or "~ X months" → use the stated number at face value.
- If tenure cannot be determined at all (no dates, no duration string) → do NOT award the +2 new role bonus. Note "tenure unclear" in the signal field.

### Exclude immediately:
- Any prospect from the Exclusion List (see product-rules.md)
- Replied, Disqualified, or touched within last 2 days

Sort by score descending. Select top prospects per the task's volume rules.
