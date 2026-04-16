---
description: Sales Navigator people search with Focused Account gate enforcement. Applies geography, headcount, and title filters. Extracts prospect details, cross-checks against exclusion list and existing tracker entries. Monday only.
---

## PHASE 1 — SALES NAVIGATOR RESEARCH

Open Chrome. Navigate to: https://www.linkedin.com/sales/search/people

### Search filters to apply in Sales Nav:
- Geography: Singapore, Indonesia
- Company headcount: 500+
- **Function filter**: "Information Technology" (use the Function dropdown — NOT keyword search)
- **Seniority filter**: Director, VP, CXO
- Optional keyword (ONE word only): "infrastructure" or "ITSM" or "CMDB"

⚠️ **DO NOT use multi-word keyword search** (e.g. "IT CIO technology infrastructure"). Sales Nav uses AND logic — requires ALL words, returns 0 results. Use Function + Seniority filters instead. See `_shared/learnings-ops.md` [2026-03-18] for details.

### For each result page:
- Extract: Full name, Job title, Company name, Company LinkedIn URL, Profile LinkedIn URL, any visible signals
- Cross-check company against Focused Accounts list — **if NOT matched, drop immediately**
- Cross-check company against Exclusion List — skip if matched
- Pull up to 25 raw candidates; after filtering, only Focused Account matches proceed

### ⚠️ SINGAPORE VERTICAL CHECK — MANDATORY

**For Singapore prospects ONLY:** Before adding any SG prospect to the candidate list, check their company's industry against Keith's 2026 vertical ownership in `_shared/product-rules.md`.

- Keith's SG verticals: Telco, Financial Services, Business Services, Government, Non-Profit, Software & Internet, Energy & Utilities, Travel/Recreation/Leisure, Insurance, Agriculture & Mining, Media & Entertainment, Computers & Electronics → **OK**
- NOT Keith's: Wholesale, Manufacturing, Retail, Consumer Services, Transportation, Education, Healthcare/Pharma, Real Estate → **SKIP**

**This does NOT apply to Indonesia** — Keith can prospect any industry in ID.

### Matching logic for company names:
Case-insensitive partial matching. "ST Engineering Ltd" matches "st engineering". Prefer inclusion over exclusion for ambiguous cases.

### Also check Prospect Tracker for follow-ups due today:
- Filter: **Source = "Weekly"** (column 6) AND Next Action Date ≤ today AND Approval Status = Approved
- **Skip all On-Demand rows** — not this task's responsibility.
