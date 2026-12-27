# Penny (`askpenny.bot`)

**Meet your private family CFO for iPhone & Apple Silicon.**

Connect **Quicken Simplifi** (or Monarch, YNAB, and Copilot) in one tap via official OAuth 2.1 MCP. Voice transcription (**Hex Local Voice**) and household budget reasoning (**Apple Silicon Intelligence**) run 100% on your device with zero OpenAI, Grok, or Claude chat logs.

---

## Highlights

- **Mobile-First 5-Tab iPhone Experience**: `Home`, `Budget`, center `Penny` voice/action orb, `Bills` (with 5-month price-creep sparkline & card-block safety check), and `Family & Sports`.
- **1-Click Financial MCPs (Zero Plaid Keys)**: Direct OAuth 2.1 + Dynamic Client Registration (RFC 7591) + PKCE S256 against `https://mcp.quicken.com/api/mcp`, plus Monarch, YNAB, Copilot, or offline Bank CSV imports.
- **Kids' Sports & School Connectors (Zero Email Access Needed)**: Sync **PlayMetrics**, **GameChanger**, **TeamSnap**, and **ParentSquare** via direct `.ics` calendar feeds without granting inbox read permissions.
- **Opt-In Bill Cancellation & Rate Negotiation Calls**: Approve a pre-call script so Penny waits on hold to cancel unused subscriptions or negotiate lower monthly internet/mobile rates, returning a full call receipt and transcript.
- **On-Device Encrypted `.pennyvault`**: Web Crypto `PBKDF2-SHA256` + `AES-256-GCM` portable encrypted vault files for iCloud Drive or Files.

---

## Quick Start (Local Mac / Linux / Windows CLI)

```bash
npx askpenny
```

Starts a local-only server bound strictly to `http://127.0.0.1:8420`:
- `http://127.0.0.1:8420/` - Product overview & interactive 3-iPhone showcase
- `http://127.0.0.1:8420/app.html` - Standalone Penny iPhone / PWA app

---

## Repository Layout

- `apps/web/` - Zero-dependency mobile-first `askpenny.bot` showcase & offline-capable iPhone PWA (`app.html`).
- `packages/quicken-mcp/` - `@askpenny/quicken-mcp` standalone OAuth 2.1 DCR + PKCE + Streamable HTTP client for `https://mcp.quicken.com/api/mcp`.
- `packages/cli/` - `npx askpenny` local loopback (`127.0.0.1`) launcher and local encrypted state host.
