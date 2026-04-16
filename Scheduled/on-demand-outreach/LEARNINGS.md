# Effectiveness Learnings — On-Demand Outreach

> This file tracks messaging effectiveness for On-Demand prospects only.
> Operational/navigation learnings are in `_shared/learnings-ops.md` (shared across both tasks).
>
> **Outreach outcome format:**
> `[YYYY-MM-DD] OUTCOME | Name | Company | Title | Industry | Score | Days-to-Accept | Hook Used | Cialdini Principle | CTA Style | Result`
> Results: ACCEPTED, REPLIED-POSITIVE, REPLIED-NEUTRAL, REPLIED-NEGATIVE, NO-RESPONSE, MEETING-BOOKED
>
> **Reply-handling outcome format (for objection/challenge replies using Template G):**
> `[YYYY-MM-DD] REPLY-OUTCOME | Name | Company | Objection Type | Reply Approach | Cialdini Used | Result`
> Objection Types: VENDOR-LOCK-IN, TIMING, AUTHORITY-REDIRECT, BUSY-BRUSHOFF, BUDGET-PRIORITY, CURIOSITY-HESITATION
> Reply Results: CONVERTED-TO-MEETING, RE-ENGAGED (replied again positively), WENT-SILENT, HARD-NO, REDIRECTED (gave another contact)
>
> **Never delete entries. Only append.**

---

## OUTREACH EFFECTIVENESS

### Outcome Log

[2026-03-13] OUTCOME | Saleem Mohammed | M1 Limited | Enterprise Architect - Strategy | Telecommunications | 5/10 | 1 day | CMDB pain point + Device42 value | Authority (specific use case) | connection-only | ACCEPTED
[2026-03-13] OUTCOME | Prem Pal Gangwar | UOB | FVP Infrastructure Architecture & Governance | FSI / Banking | 9/10 | <1 day | peer infra governance + FSI compliance | Social Proof | connection-only | ACCEPTED
[2026-03-13] OUTCOME | Marko Cetkovic | M1 Limited | Head of IT Operations | Telecommunications | 4/10 | N/A (already 1st degree) | CMDB discovery + telco ops | Reciprocity (insight share) | direct-message | ACCEPTED
[2026-03-13] OUTCOME | Jason Chin | Keppel Ltd. | IT Director | Conglomerate / Infrastructure | 5/10 | N/A | N/A | N/A | N/A | PROFILE-404 (URL broken, connection not possible)

[2026-03-16] OUTCOME | Saleem Mohammed | M1 Limited | Enterprise Architect - Strategy | Telecommunications | 5/10 | N/A | M1 divestiture CMDB angle | Authority (specific use case) | direct-message-first | REPLIED-NEGATIVE (Price objection: <3/4 ServiceNow cost required)
[2026-03-16] OUTCOME | Marko Cetkovic | M1 Limited | Head of IT Operations | Telecommunications | 4/10 | N/A | CMDB/Device42 benchmark | Reciprocity (insight share) | direct-message-first | Day-7-sent (no Day-3 reply; Day-7 hook: M1→Simba ownership transition)

### Reply-Handling Outcome Log

_(Log every time Template G or H is used to respond to a prospect's reply. This tracks which reply approaches convert objections into meetings.)_

[2026-03-16] REPLY-OUTCOME | Saleem Mohammed | M1 Limited | BUDGET-PRIORITY | TCO peer social proof + easy-fit acknowledgement + soft 2-slot meeting ask | Social Proof (telco peer TCO savings) | WENT-SILENT (no reply to objection reply or Day 14 break-up. Re-engage queued 2026-04-06 using Template I.)

### Keith's Approved Messaging Rules (2026-03-17 — direct corrections during draft review)

These override any template defaults. Apply to ALL future connection note drafts:

1. **NEVER "a few [industry] leaders"** — Just use the category: "Banks in SG", "FSI banks in Indonesia", "conglomerates in Indonesia". Do NOT say "a few FSI IT leaders" or "a few group-level IT heads".
2. **NEVER "[Company] is on our radar"** — Too sales-pitchy. Avoid.
3. **NEVER "[Company] is a natural fit"** — Too sales-pitchy. Avoid.
4. **Connection note close** — Use "keen to connect and hear [Company]'s perspective" OR "keen to connect and exchange notes" instead of "Worth connecting."
5. **No role references** — Don't reference the prospect's role in connection notes. Reference the COMPANY context only.
6. **Social proof opener** — "[Category] in [region] have been [doing X]" — then bridge to company — then close with "keen to connect".

**Correct pattern:**
"Hi [Name], [category] in [region] have been [social proof topic] — [keen to connect close + company perspective].\n\nKeith, Freshworks."

**Example (approved):**
"Hi Bishanda, banks in SG have been rethinking CMDB visibility — keen to connect and hear how UOB's approaching it.\n\nKeith, Freshworks."

---

### Patterns Detected

_(Agent: analyze each funnel stage independently — only when that stage has 30+ resolved outcomes. Tag patterns by stage: CONNECTION, DAY3, DAY7-14, OBJECTION-REPLY, MEETING. Just collect until each stage qualifies. Re-evaluate every 20 new entries per stage.)_

**OBJECTION-REPLY stage patterns** — once 30+ reply-handling outcomes exist, analyze:
- Which objection types convert best (e.g. VENDOR-LOCK-IN may convert better than TIMING)
- Which social proof angles work per objection type
- Which Cialdini secondary principle helps most (Authority data vs Commitment small-step)
- Whether certain industries respond better to specific reply approaches
- Feed winning patterns back into Template G's "Structure by objection type" examples

---

## RUN LOG — 2026-03-17 On-Demand Outreach

**Accounts:** UOB (SG), Bank Sinarmas (ID), MIND ID (ID)
**Connection requests sent:** 6/6 ✅
**Execution time:** ~5:30pm SGT (evening run — triggered by Keith directly)
**Notes used:** v6 (social-proof opener, category not "a few leaders", Keith's corrections applied)
**Context compaction events:** 2 (mid-run — each resumed correctly from run-state-today.md checkpoint)

### Execution learnings (operational — also copy to _shared/learnings-ops.md):

1. **JavaScript textarea injection for modal note entry** — when typing multi-line text (with \n) into LinkedIn's Send Invitation modal, the `type` action sends literal Enter keypresses which DISMISS the modal. Workaround confirmed working: use `javascript_tool` to set textarea value via `HTMLTextAreaElement.prototype.value` setter + `input` + `change` events. Modal stays open, char counter updates correctly. Use this approach for ALL future connection note entry.

2. **EOD scheduled task cannot be created from inside a scheduled task session** — `create_scheduled_task` throws "Cannot create scheduled tasks from within a scheduled task session." Workaround: daily 9am task (daily-linkedin-prospecting) handles Day 3 follow-ups automatically. No EOD check needed if run completes after 5pm SGT — daily task picks up same-day acceptances next morning.

3. **"..." overflow menu** — `find` tool with ref + `left_click` ref is most reliable method to open the 3-dot menu. Direct coordinate clicks sometimes miss if page has scrolled. Use `find "Open actions overflow menu"` → click ref.

4. **Context compaction checkpoint recovery** — run-state-today.md checkpoint with all v6 notes verbatim enabled clean resumption from exact mid-step position twice. Critical: always store all approved notes + Day 3 messages in checkpoint before execution.

### Pending outcomes to log (check tomorrow via daily task):
- [2026-03-17] SENT | Bishanda Alwis | UOB | IT Operations | FSI | 8/10 | Social proof (banks in SG rethinking CMDB) | Social Proof | connection-only | PENDING
- [2026-03-17] SENT | Arjun Karnik | UOB | IT Infrastructure | FSI | 7/10 | Social proof (FSI infra CMDB mapping) | Social Proof | connection-only | PENDING
- [2026-03-17] SENT | Hana Meilianty | PT Bank Sinarmas Tbk | VP IT Operations | FSI | 8/10 | Social proof (major banks already on CMDB) | Social Proof | connection-only | PENDING
- [2026-03-17] SENT | Albertus Rendy | PT Bank Sinarmas Tbk | IT Infrastructure Lead | FSI | 7/10 | Social proof (major banks already on CMDB) | Social Proof | connection-only | PENDING
- [2026-03-17] SENT | Widiya Kumoro | Mining Industry Indonesia (MIND ID) | Head of ITSM | Mining | 8/10 | Social proof (conglomerates investing in ITSM) | Social Proof | connection-only | PENDING
- [2026-03-17] SENT | Andoko Wicaksono | Mining Industry Indonesia (MIND ID) | Group Head IT & Digital | Mining | 8/10 | Social proof (conglomerates investing in ITSM) | Social Proof | connection-only | PENDING

---
*Last updated: 2026-03-17*

[2026-03-19] OUTCOME | Bishanda Alwis | UOB | Assistant Vice President - ITSM & Strategic Leader | FSI | 8/10 | <1 day | Social proof (banks in SG rethinking CMDB visibility, hear UOB's perspective) | Social Proof | connection-only | ACCEPTED
[2026-03-19] DAY3-SENT | Bishanda Alwis | UOB | Day 3 sent 2026-03-19 10:25 AM SGT | Hook: banks in SG working with us on CMDB visibility | CTA: Mon 23 Mar or Thu 26 Mar 2–4pm SGT | PENDING

---

## Run: 2026-04-01 (On-Demand — Indonesian accounts batch)

**Trigger:** Keith via Telegram (6 ID accounts: Mandiri, Pertamina, Sinarmas, APP, LIPO, Bank Indonesia)
**Accounts processed:** 3 sent (Mandiri, Pertamina, Sinarmas Mining), 3 skipped (APP, LIPO, Bank Indonesia)
**Connection requests sent:** 3 new (Anthony Kurniawan, Yoke SUSATYO, Ravinder Mawa)
**Day 14 break-ups sent:** 3 (Prem/UOB, Mohan/M1, Bishanda/UOB)
**Context compaction events:** 1 (mid-run, resumed from run-state-today.md)
**Bank Sinarmas:** Pending re-approach decision from Keith (msg_id=197 unanswered at EOD)

### Execution learnings (operational):

1. **Sales Nav company ID via network requests** — when the company filter Include button is not clickable via JS (React virtual DOM not in standard DOM), navigate to the company's LinkedIn page and inspect `voyager/api` network calls. The `voyagerOrganizationDashInformationCallout` request contains `urn:li:fsd_organizationalPage:NUMERIC_ID`. Use that ID to construct the Sales Nav people search URL directly:
   `https://www.linkedin.com/sales/search/people?query=(filters:List((type:CURRENT_COMPANY,values:List((id:NUMERIC_ID,...)))))`
   This bypasses the filter UI entirely.

2. **Sales Nav API for lead data** — `salesApiLeadSearch` endpoint returns full profile data including title (`currentPositions[0].title`), connection degree (`degree` field — NOT `connectionDegree`), and tenure (`currentPositions[0].tenureAtPosition.numYears/numMonths`). Fetch with `credentials:'include'` + `csrf-token` header (JSESSIONID cookie value without quotes). Async IIFE pattern needed — result via `window._variable` then separate read call.

3. **Indonesia FSI vs non-FSI routing confirmed:**
   - Bank Mandiri, Bank Sinarmas → Device42 only (IT asset visibility/audit angle)
   - Pertamina (energy), Sinarmas Mining (mining) → Full ITSM (IT operations modernisation angle)

4. **Bank Sinarmas re-approach complexity** — existing No Response contacts from prior runs need explicit Keith direction before re-sending. "Try Sinarmas bank" is ambiguous (new search vs re-approach). Always send re-approach check to Keith separately from new-contact shortlists.

5. **MIND ID ≠ Sinarmas Mining** — Mining Industry Indonesia (MIND ID) is the state-owned mining holding company. "Sinarmas Mining" is PT Sinarmas Coalmining — completely different entity. Tracker had MIND ID entries from a prior session; these should NOT be sent without fresh Keith direction.

### Pending outcomes to log (check via daily task):
- [2026-04-01] SENT | Anthony Kurniawan | Bank Mandiri | Dept Head IT DB & Platform | FSI | 6/10 | 5mo new role; 2nd degree | Social Proof (banks investing in IT visibility) | connection-only | PENDING
- [2026-04-01] SENT | Yoke SUSATYO | Pertamina | SVP Enterprise IT | Energy | 5/10 | 2yr 7mo veteran; 7 mutual | Social Proof (energy companies modernising IT ops) | connection-only | PENDING
- [2026-04-01] SENT | Ravinder Mawa | Sinarmas Mining | CIO | Mining | 5/10 | 9yr 4mo veteran; 2nd degree; 11 mutual | Social Proof (mining enterprises modernising IT) | connection-only | PENDING

*Last updated: 2026-04-01*

---

## Run: 2026-04-06 (On-Demand — Re-engage)

**Trigger:** Keith via Cowork (Saleem Mohammed re-engage after silent post-objection)
**Re-engage messages sent:** 1 (Saleem Mohammed / M1 Limited)

[2026-04-06] OUTCOME | Saleem Mohammed | M1 Limited | Enterprise Architect - Strategy | Telecommunications | 5/10 | N/A | Template I re-engage (ultra low-commitment 20-min explore call) | Commitment (small step) | re-engage | REPLIED-NEGATIVE (same cost objection repeated, escalated tone: "lets not waste time")

[2026-04-07] REPLY-OUTCOME | Saleem Mohammed | M1 Limited | BUDGET-PRIORITY (repeated, escalated) | Keith-crafted proof-point reply: ComfortDelGro 50% savings, unnamed APAC telco ITOM at 1/3 ServiceNow cost, multiple BMC/ServiceNow migration references | Authority + Social Proof (named client + regional proof) | RE-ENGAGED (prospect did own research, sent Google pricing screenshot, asked "what price can you come down to")

[2026-04-07] REPLY-OUTCOME | Saleem Mohammed | M1 Limited | BUDGET-PRIORITY (3rd round — self-researched, asking for pricing) | Keith-crafted G2 proof-point reply: ServiceNow insider pricing knowledge (fulfillers vs approvers $90-$150), Freshworks no approver charge, discovery/CMDB SKU lower, 50% enterprise savings, discretionary discounts for strategic partnerships, Friday meeting CTA | Authority (insider experience) + Social Proof (enterprise savings) | PENDING (meeting CTA sent — awaiting Saleem's reply)

### Pattern: Repeated Cost Objection After Re-engage

**Situation:** Prospect doubled down on BUDGET-PRIORITY objection after Template I re-engage. Same objection as first reply but firmer tone ("lets not waste time").
**Keith's approach:** Did NOT re-argue. Instead countered with hard proof points — named client savings (ComfortDelGro 50%), unnamed telco (1/3 cost), and volume reference (many more moving from BMC/ServiceNow). Closed with graceful exit ("happy to leave it here").
**Key learning:** When prospect repeats cost objection, don't soften — bring receipts. Named clients + concrete numbers > generic "we're competitive" claims. Always give them an easy out at the end.
**Template implications:** This pattern is NOT covered by Template G (first objection reply). It's a second-round objection reply that requires Keith's direct input — do NOT auto-draft. Show Keith the reply, wait for instructions.

### Pattern: Self-Researching Prospect Returns With Pricing Ask (G2 Template)

**Situation:** After Keith's proof-point reply (ComfortDelGro 50%, APAC telco 1/3 cost), Saleem did his own Google research, found Freshworks pricing breakdown ($19/$49/$95/$119 tiers), sent a screenshot, and asked "We operate at enterprise level it is $119, what the final price you can come down.. Based on that I will tell you we have a case or not."
**Keith's approach:** New template structure (G2) — (1) thank for doing research, (2) confirm their own findings support the value case, (3) insider credibility (Keith worked at ServiceNow — breakdown of their pricing: fulfillers/agents vs business users/approvers at $90-$150, ITOM/CMDB per CI), (4) Freshworks differentiators (no approver charges, lower discovery/CMDB SKU, 50% enterprise savings, discretionary discounts for strategic partnerships), (5) specific meeting CTA ("Friday before lunch, 20-min chat").
**Key learning:** When a prospect who previously said "don't waste my time" comes back having done their own research, they are self-qualifying. Match their energy with insider knowledge and concrete proof points. Never share exact pricing on LinkedIn — always steer toward discovery call. The fact they researched means they're serious — respect that by being direct and knowledgeable, not soft.
**Template implications:** Now documented as Template G2 in messaging-framework.md. Use this structure for any prospect who returns after a cost objection with their own research or pricing questions.

*Last updated: 2026-04-07*
