# AskPennyBot (`askpenny.bot`)

**Build Your Own Private Family Household Bot That Runs the Chaos and Pinches Every Penny.**

Live Blueprint & 1-Click Starter Prompt: **https://askpenny.bot**

## What AskPennyBot Runs (6 Household Pillars)
1. **Budget & Cash-Floor Defense** - Hard checking safety floor, weekly spend caps, pre-purchase simulator, and Monday 7:30 AM weekly pacing emails to both partners.
2. **Penny-Pincher Deal Hunter** - Audits past spending leaks (shipping fees, delivery markups, forgotten subscriptions with 1-click cancel links) and automatically harvests active promo codes from retail emails for kids clothes, shoes, cleats, and household essentials.
3. **School & Youth Sports Schedules** - Connects school calendars, TeamSnap, and GameChanger `.ics` feeds to flag carpool overlaps and early dismissals ahead of time.
4. **Bills, Utilities & Property Taxes** - Extracts utility statements and property tax installments directly from first-party emails and PDFs.
5. **Encrypted Shared Vault & Paperwork** - `AES-256-GCM` + `HKDF-SHA256` encrypted storage for household portal logins (employer/work domains excluded), insurance policies, and warranties.
6. **Shopping, Important Dates & Trips** - Return-window closing alerts, 14-day birthday/registration countdowns, and trip logistics gap checks.

## Zero-Leak Privacy Design
- Self-hosted inside your family's own encrypted sandbox (`AES-256-GCM` master key owned exclusively by you).
- Zero reliance on third-party budgeting subscriptions or ad-funded AI clouds.
- Cryptographic `SPF` / `DKIM` / `DMARC` family sender verification and strict outbound network egress allowlisting.
