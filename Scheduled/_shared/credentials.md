---
description: Telegram bot credentials, Google Calendar ID, Zoom link, tracker file location, and LinkedIn session config. Read at the start of every run by both daily and on-demand tasks.
---

## Credentials & Config

- **Telegram Bot Token**: 8756135484:AAF4Sr6BiY29oaWjGk0cumbZaYB_JRXq0PI
- **Telegram Chat ID**: 611800790
- **Google Calendar ID**: lkahfai2000@gmail.com (Asia/Singapore timezone — used for reading/writing calendar events)
- **Keith's work email**: keith.liew@freshworks.com (use this as Keith's attendee email on ALL calendar invites sent to prospects)
- **Zoom Meeting Link**: https://freshworks.zoom.us/j/6592371648
- **LinkedIn**: use the existing logged-in session in Chrome (do not log in fresh — use current session)
- **Master Hub File**: freshworks_prospecting_hub.xlsx
  - Location: same folder as the task SKILL.md's parent directory — find it with: `glob("/sessions/*/mnt/Scheduled/freshworks_prospecting_hub.xlsx")` or `glob("/Users/*/Documents/Claude/Scheduled/freshworks_prospecting_hub.xlsx")`
  - Sheet "Focused Accounts" — 300+ prioritised target accounts (daily task uses this as mandatory gate)
  - Sheet "Prospect Tracker" — full outreach log (bot reads & writes)
  - Sheet "ICP Filters" — live filter config including Call Day slots (bot reads every run)
