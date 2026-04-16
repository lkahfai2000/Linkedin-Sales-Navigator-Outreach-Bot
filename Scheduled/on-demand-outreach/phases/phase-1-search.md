---
description: Sales Navigator search per Keith-specified account. No Focused Account gate (Keith pre-approved). Includes pre-check against existing tracker to avoid duplicates, re-approach flow for ended cycles, and account-level research for accounts without Keith-provided context.
---

## PHASE 1 — LINKEDIN SEARCH PER ACCOUNT

Open Chrome. Navigate to: https://www.linkedin.com/sales/search/people

### ⚠️ MANDATORY PRE-CHECK — Read Prospect Tracker BEFORE searching

### Pre-Search Check: Re-approach Disambiguation
Before searching for NEW contacts at any account, check the tracker for existing prospects at that company:
1. Read tracker → filter by Company name (fuzzy match — "Bank Sinarmas" matches "PT Bank Sinarmas Tbk")
2. If existing prospects found with Stage = "No Response", "Cycle Complete", or "X - Closed":
   - Send Telegram to Keith: "Found [N] existing contacts at [Company]: [Name 1] ([Stage]), [Name 2] ([Stage]). Should I: (a) re-approach these existing contacts, (b) search for new contacts only, or (c) both?"
   - Wait for Keith's swipe-reply (60-min polling, timeout=0)
   - Do NOT proceed with search until Keith replies
3. If no existing prospects → proceed with new search directly

**Why:** On 2026-04-01, "Try Sinarmas bank" was ambiguous — agent didn't know if Keith meant re-approach existing No Response contacts or find new ones. Also, MIND ID was confused with Sinarmas Mining (completely different companies). Always disambiguate.

### Company Name Deduplication Check
When Keith provides account names, verify exact company identity before searching:
1. Search Sales Nav for the company name → confirm the Company ID and full legal name
2. Cross-check tracker for ANY variant of this name (e.g. "Sinarmas" could match "Bank Sinarmas", "Sinarmas Mining", "MIND ID")
3. If multiple entities share similar names → send Telegram to Keith listing them: "Found multiple companies matching '[name]': [Company A] (Sales Nav ID: X), [Company B] (Sales Nav ID: Y). Which one?"
4. Do NOT proceed until Keith confirms which specific entity to target

**Why:** On 2026-04-01, MIND ID (state-owned mining holding) was confused with Sinarmas Mining (private coal company). These are completely different entities. Partial name matching causes false positives.

---

1. Open freshworks_prospecting_hub.xlsx → "Prospect Tracker" sheet
2. Read ALL rows. Build lookup by Company name.
3. For each target account, check for existing prospects:

| Sequence Stage | Status | Action |
|---|---|---|
| Connection Sent, Day 3/7/14 Sent | ACTIVE CYCLE | DROP — search for OTHER contacts |
| Meeting Booked | CONVERTED | DROP — never re-approach |
| Completed, No Response, Dropped | CYCLE ENDED | ASK KEITH via re-approach flow |

**Stage matching:** Prefix-tolerant, case-insensitive. "A - Connection Sent" matches "Connection Sent".

### Re-approach flow
If ended-cycle prospects found at a target account:
```
🔄 *Re-approach check — [Account Name]*

These contacts were previously prospected:
• [Name] — [Title] | Last touched: [date] | Stage: [stage]

Reply:
• *RE-APPROACH ALL*
• *RE-APPROACH [Name]*
• *SKIP* — find new contacts only

⤴️ _Swipe-reply to this message._
```
RE-APPROACH = flag `re_approach = true`, use different messaging variants. SKIP = find new contacts.

### Search filters per account:
- **Company name**: [account name]
- **Geography**: Singapore, Indonesia
- **Function filter**: "Information Technology" (use the Function dropdown — NOT keyword search)
- **Seniority filter**: Director, VP, CXO (optional — use if too many results)
- NO headcount filter — account is pre-approved

⚠️ **DO NOT use multi-word keyword search** (e.g. "IT CIO technology infrastructure"). Sales Nav uses AND logic — it requires ALL words to appear, returning 0 results. Use Function + Seniority filters instead. See `_shared/learnings-ops.md` entry [2026-03-18] for details.

### ⚠️ SINGAPORE VERTICAL CHECK — MANDATORY

**For Singapore prospects ONLY:** Before adding any SG prospect to the candidate list, check their company's industry against Keith's 2026 vertical ownership in `_shared/product-rules.md`.

- If the industry is in Keith's verticals (Telco, FSI, Business Services, Government, etc.) → OK to prospect
- If the industry is NOT Keith's (Wholesale, Manufacturing, Retail, Consumer Services, Transportation, Education, Healthcare/Pharma, Real Estate) → **SKIP — do not prospect**
- If the industry is ambiguous → check the company's Sales Nav industry tag

**This does NOT apply to Indonesia** — Keith can prospect any industry in ID.

---

Collect up to `prospects_per_account × 2` raw candidates (backup options).

### Account-level research (if `has_user_context = false`)
**Hard cap: 3 minutes per account.**
1. ONE web search: `"[Account name]" IT ITSM CIO infrastructure 2025 OR 2026`
2. Check Sales Nav company page for IT role growth, job postings
3. Synthesise 1–2 sentence account narrative → store as `account_context[account_name]`

If nothing found: store "no specific signal — use generic industry angle". Move on.
